var Df=0,ru=1,Lf=2;var su=1,nc=2,Ri=3,mn=0,gn=1,Nt=2,fn=0,Dr=1,Wr=2,au=3,ou=4,ic=5,Xn=100,Ff=101,Uf=102,Nf=103,kf=104,qr=200,Of=201,Bf=202,zf=203,Oo=204,Bo=205,Va=206,Vf=207,Ga=208,Gf=209,Hf=210,Wf=211,qf=212,Xf=213,jf=214,rc=0,sc=1,ac=2,Lr=3,oc=4,cc=5,lc=6,uc=7,cu=0,Yf=1,Kf=2,Zi=0,Jf=1,Zf=2,$f=3,Qf=4,ed=5,hc=6,td=7,Xl="attached",nd="detached",lu=300,Xr=301,jr=302,fc=303,dc=304,Ha=306,Mn=1e3,ti=1001,Ts=1002,Qt=1003,pc=1004;var Yr=1005;var Rt=1006,Os=1007;var on=1008;var jn=1009,uu=1010,hu=1011,Bs=1012,mc=1013,pr=1014,dn=1015,Xt=1016,gc=1017,bc=1018,mr=1020,fu=35902,du=35899,pu=1021,mu=1022,Ln=1023,As=1026,gr=1027,zs=1028,vc=1029,gu=1030,xc=1031;var _c=1033,Wa=33776,qa=33777,Xa=33778,ja=33779,yc=35840,Mc=35841,Sc=35842,wc=35843,Tc=36196,Ac=37492,Ec=37496,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Dc=37812,Lc=37813,Fc=37814,Uc=37815,Nc=37816,kc=37817,Oc=37818,Bc=37819,zc=37820,Vc=37821,Vs=36492,Gc=36494,Hc=36495,Wc=36283,qc=36284,Xc=36285,jc=36286;var Fr=2300,Ur=2301,ko=2302,jl=2400,Yl=2401,Kl=2402,id=2500;var bu=0,Ya=1,Gs=2,rd=3200,sd=3201;var Yc=0,ad=1,$i="",Ft="srgb",an="srgb-linear",ba="linear",St="srgb";var Ir=7680;var Jl=519,od=512,cd=513,ld=514,vu=515,ud=516,hd=517,fd=518,dd=519,zo=35044;var xu="300 es",hi=2e3,va=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,ma=Math.PI/180,Nr=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function wm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(_u(i,e*2)-e)}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Im(i,e){return i+Math.random()*(e-i)}function Dm(i){return i*(.5-Math.random())}function Lm(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fm(i){return i*ma}function Um(i){return i*Nr}function Nm(i){return(i&i-1)===0&&i!==0}function km(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke={DEG2RAD:ma,RAD2DEG:Nr,generateUUID:fi,clamp:ot,euclideanModulo:_u,mapLinear:wm,inverseLerp:Tm,lerp:ga,damp:Am,pingpong:Em,smoothstep:Rm,smootherstep:Cm,randInt:Pm,randFloat:Im,randFloatSpread:Dm,seededRandom:Lm,degToRad:Fm,radToDeg:Um,isPowerOfTwo:Nm,ceilPowerOfTwo:km,floorPowerOfTwo:Om,setQuaternionFromProperEuler:Bm,normalize:Mt,denormalize:ui},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],p=s[a+1],g=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==f||l!==p||u!==g){let m=1-o,d=c*f+l*p+u*g+h*b,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let S=Math.sqrt(v),R=Math.atan2(S,d*x);m=Math.sin(m*R)/S,o=Math.sin(o*R)/S}let _=o*x;if(c=c*m+f*_,l=l*m+p*_,u=u*m+g*_,h=h*m+b*_,m===1-o){let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-o*p,e[t+2]=l*g+u*p+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),f=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new V,Yh=new It,st=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],b=r[0],m=r[3],d=r[6],x=r[1],v=r[4],_=r[7],S=r[2],R=r[5],M=r[8];return s[0]=a*b+o*x+c*S,s[3]=a*m+o*v+c*R,s[6]=a*d+o*_+c*M,s[1]=l*b+u*x+h*S,s[4]=l*m+u*v+h*R,s[7]=l*d+u*_+h*M,s[2]=f*b+p*x+g*S,s[5]=f*m+p*v+g*R,s[8]=f*d+p*_+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*s,p=l*s-a*c,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(r*l-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=f*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new st;function yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=Es("canvas");return i.style.display="block",i}var Kh={};function Rs(i){i in Kh||(Kh[i]=!0,console.warn(i))}function md(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Jh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(r.r=ws(r.r),r.g=ws(r.g),r.b=ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?ba:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ft=zm();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Es("canvas")),us.width=e.width,us.height=e.height;let r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,Cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(yl(r[a].image)):s.push(yl(r[a]))}else s=yl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gm=0,Ml=new V,en=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,r=ti,s=Rt,a=on,o=Ln,c=jn,l=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=fi(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=lu;en.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],b=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(p+1)/2,S=(d+1)/2,R=(u+f)/4,M=(h+b)/4,P=(g+m)/4;return v>_&&v>S?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=R/n,s=M/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=R/r,s=P/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=M/s,r=P/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-b)/x,this.z=(f-u)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new en(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xa=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ps=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),po.subVectors(this.max,oa),hs.subVectors(e.a,oa),fs.subVectors(e.b,oa),ds.subVectors(e.c,oa),ir.subVectors(fs,hs),rr.subVectors(ds,fs),Er.subVectors(hs,ds);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Er.z,Er.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Er.z,0,-Er.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Er.y,Er.x,0];return!Sl(t,hs,fs,ds,po)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,hs,fs,ds,po))?!1:(mo.crossVectors(ir,rr),t=[mo.x,mo.y,mo.z],Sl(t,hs,fs,ds,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new V,new V,new V,new V,new V,new V,new V,new V],oi=new V,fo=new dt,hs=new V,fs=new V,ds=new V,ir=new V,rr=new V,Er=new V,oa=new V,po=new V,mo=new V,Rr=new V;function Sl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Rr.fromArray(i,s);let o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),c=e.dot(Rr),l=t.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Hm=new dt,ca=new V,wl=new V,Sn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ca,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(wl)),this.expandByPoint(ca.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new V,Tl=new V,go=new V,sr=new V,Al=new V,bo=new V,El=new V,wi=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(Tl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(go),o=sr.dot(this.direction),c=-sr.dot(go),l=sr.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tl).addScaledVector(go,f),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),r=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,r,s){Al.subVectors(t,e),bo.subVectors(n,e),El.crossVectors(Al,bo);let a=this.direction.dot(El),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sr.subVectors(this.origin,e);let c=o*this.direction.dot(bo.crossVectors(sr,bo));if(c<0)return null;let l=o*this.direction.dot(Al.cross(sr));if(l<0||c+l>a)return null;let u=-o*sr.dot(El);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,r,s,a,o,c,l,u,h,f,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,f,p,g,b,m)}set(e,t,n,r,s,a,o,c,l,u,h,f,p,g,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,b=l*h;t[0]=f+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,b=l*h;t[0]=f-b*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,qm)}lookAt(e,t,n){let r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ar.crossVectors(n,Wn),ar.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ar.crossVectors(n,Wn)),ar.normalize(),vo.crossVectors(Wn,ar),r[0]=ar.x,r[4]=vo.x,r[8]=Wn.x,r[1]=ar.y,r[5]=vo.y,r[9]=Wn.y,r[2]=ar.z,r[6]=vo.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],b=n[6],m=n[10],d=n[14],x=n[3],v=n[7],_=n[11],S=n[15],R=r[0],M=r[4],P=r[8],T=r[12],w=r[1],E=r[5],D=r[9],U=r[13],C=r[2],H=r[6],G=r[10],L=r[14],I=r[3],O=r[7],k=r[11],q=r[15];return s[0]=a*R+o*w+c*C+l*I,s[4]=a*M+o*E+c*H+l*O,s[8]=a*P+o*D+c*G+l*k,s[12]=a*T+o*U+c*L+l*q,s[1]=u*R+h*w+f*C+p*I,s[5]=u*M+h*E+f*H+p*O,s[9]=u*P+h*D+f*G+p*k,s[13]=u*T+h*U+f*L+p*q,s[2]=g*R+b*w+m*C+d*I,s[6]=g*M+b*E+m*H+d*O,s[10]=g*P+b*D+m*G+d*k,s[14]=g*T+b*U+m*L+d*q,s[3]=x*R+v*w+_*C+S*I,s[7]=x*M+v*E+_*H+S*O,s[11]=x*P+v*D+_*G+S*k,s[15]=x*T+v*U+_*L+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],b=e[7],m=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*o*f+n*l*f+r*o*p-n*c*p)+b*(+t*c*p-t*l*f+s*a*f-r*a*p+r*l*u-s*c*u)+m*(+t*l*h-t*o*p-s*a*h+n*a*p+s*o*u-n*l*u)+d*(-r*o*u-t*c*h+t*o*f+r*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],b=e[13],m=e[14],d=e[15],x=h*m*l-b*f*l+b*c*p-o*m*p-h*c*d+o*f*d,v=g*f*l-u*m*l-g*c*p+a*m*p+u*c*d-a*f*d,_=u*b*l-g*h*l+g*o*p-a*b*p-u*o*d+a*h*d,S=g*h*c-u*b*c-g*o*f+a*b*f+u*o*m-a*h*m,R=t*x+n*v+r*_+s*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/R;return e[0]=x*M,e[1]=(b*f*s-h*m*s-b*r*p+n*m*p+h*r*d-n*f*d)*M,e[2]=(o*m*s-b*c*s+b*r*l-n*m*l-o*r*d+n*c*d)*M,e[3]=(h*c*s-o*f*s-h*r*l+n*f*l+o*r*p-n*c*p)*M,e[4]=v*M,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*M,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*d-t*c*d)*M,e[7]=(a*f*s-u*c*s+u*r*l-t*f*l-a*r*p+t*c*p)*M,e[8]=_*M,e[9]=(g*h*s-u*b*s-g*n*p+t*b*p+u*n*d-t*h*d)*M,e[10]=(a*b*s-g*o*s+g*n*l-t*b*l-a*n*d+t*o*d)*M,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*p-t*o*p)*M,e[12]=S*M,e[13]=(u*b*r-g*h*r+g*n*f-t*b*f-u*n*m+t*h*m)*M,e[14]=(g*o*r-a*b*r-g*n*c+t*b*c+a*n*m-t*o*m)*M,e[15]=(a*h*r-u*o*r+u*n*c-t*h*c-a*n*f+t*o*f)*M,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,f=s*l,p=s*u,g=s*h,b=a*u,m=a*h,d=o*h,x=c*l,v=c*u,_=c*h,S=n.x,R=n.y,M=n.z;return r[0]=(1-(b+d))*S,r[1]=(p+_)*S,r[2]=(g-v)*S,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(f+d))*R,r[6]=(m+x)*R,r[7]=0,r[8]=(g+v)*M,r[9]=(m-x)*M,r[10]=(1-(f+b))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ps.set(r[0],r[1],r[2]).length(),a=ps.set(r[4],r[5],r[6]).length(),o=ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let l=1/s,u=1/a,h=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=hi,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===hi)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===va)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=hi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===hi)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===va)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new V,ci=new Ye,Wm=new V(0,0,0),qm=new V(1,1,1),ar=new V,vo=new V,Wn=new V,$h=new Ye,Qh=new It,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,ef=new V,ms=new It,Ni=new Ye,xo=new V,la=new V,jm=new V,Ym=new It,tf=new V(1,0,0),nf=new V(0,1,0),rf=new V(0,0,1),sf={type:"added"},Km={type:"removed"},gs={type:"childadded",child:null},Rl={type:"childremoved",child:null},zt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new wn,n=new It,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new st}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(la,xo,this.up):Ni.lookAt(xo,la,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Ni),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Km),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};zt.DEFAULT_UP=new V(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new V,ki=new V,Cl=new V,Oi=new V,bs=new V,vs=new V,af=new V,Pl=new V,Il=new V,Dl=new V,Ll=new vt,Fl=new vt,Ul=new vt,Mi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){li.subVectors(r,t),ki.subVectors(n,t),Cl.subVectors(e,t);let a=li.dot(li),o=li.dot(ki),c=li.dot(Cl),l=ki.dot(ki),u=ki.dot(Cl),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ll.setScalar(0),Fl.setScalar(0),Ul.setScalar(0),Ll.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ll,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ul,s.z),a}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),ki.subVectors(e,t),li.cross(ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;bs.subVectors(r,n),vs.subVectors(s,n),Pl.subVectors(e,n);let c=bs.dot(Pl),l=vs.dot(Pl);if(c<=0&&l<=0)return t.copy(n);Il.subVectors(e,r);let u=bs.dot(Il),h=vs.dot(Il);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(bs,a);Dl.subVectors(e,s);let p=bs.dot(Dl),g=vs.dot(Dl);if(g>=0&&p<=g)return t.copy(s);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(vs,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return af.subVectors(s,r),o=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(af,o);let d=1/(m+b+f);return a=b*d,o=f*d,t.copy(n).addScaledVector(bs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=_u(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Nl(a,s,e+1/3),this.g=Nl(a,s,e),this.b=Nl(a,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ft.workingToColorSpace(yn.copy(this),e),Math.round(ot(yn.r*255,0,255))*65536+Math.round(ot(yn.g*255,0,255))*256+Math.round(ot(yn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(yn.copy(this),t);let n=yn.r,r=yn.g,s=yn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Ft){ft.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,r=yn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(_o);let n=ga(or.h,_o.h,t),r=ga(or.s,_o.s,t),s=ga(or.l,_o.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ve;Ve.NAMES=gd;var Jm=0,Dn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Dr,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zi=Zm();function Zm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function $m(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),zi.floatView[0]=i;let e=zi.uint32View[0],t=e>>23&511;return zi.baseTable[t]+((e&8388607)>>zi.shiftTable[t])}function Qm(i){let e=i>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[e]+(i&1023)]+zi.exponentTable[e],zi.floatView[0]}var lr=class{static toHalfFloat(e){return $m(e)}static fromHalfFloat(e){return Qm(e)}},$t=new V,yo=new tt,e0=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}};var _a=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},t0=0,Qn=new Ye,kl=new zt,xs=new V,qn=new dt,ua=new dt,hn=new V,qt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?ya:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(qn.min,ua.min),qn.expandByPoint(hn),hn.addVectors(qn.max,ua.max),qn.expandByPoint(hn)):(qn.expandByPoint(ua.min),qn.expandByPoint(ua.max))}qn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)hn.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(e,l),hn.add(xs)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new V,c[P]=new V;let l=new V,u=new V,h=new V,f=new tt,p=new tt,g=new tt,b=new V,m=new V;function d(P,T,w){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,w),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(E),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(E),o[P].add(b),o[T].add(b),o[w].add(b),c[P].add(m),c[T].add(m),c[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,T=x.length;P<T;++P){let w=x[P],E=w.start,D=w.count;for(let U=E,C=E+D;U<C;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new V,_=new V,S=new V,R=new V;function M(P){S.fromBufferAttribute(r,P),R.copy(S);let T=o[P];v.copy(T),v.sub(S.multiplyScalar(S.dot(T))).normalize(),_.crossVectors(R,T);let E=_.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,E)}for(let P=0,T=x.length;P<T;++P){let w=x[P],E=w.start,D=w.count;for(let U=E,C=E+D;U<C;U+=3)M(e.getX(U+0)),M(e.getX(U+1)),M(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new V,s=new V,a=new V,o=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new Ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new Ye,Cr=new wi,Mo=new Sn,cf=new V,So=new V,wo=new V,To=new V,Ol=new V,Ao=new V,lf=new V,Eo=new V,gt=class extends zt{constructor(e=new qt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ao.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(Ol.fromBufferAttribute(h,e),a?Ao.addScaledVector(Ol,u):Ao.addScaledVector(Ol.sub(t),u))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(Mo.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Mo,cf)===null||Cr.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(of.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,S=v;_<S;_+=3){let R=o.getX(_),M=o.getX(_+1),P=o.getX(_+2);r=Ro(this,d,e,n,l,u,h,R,M,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let x=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);r=Ro(this,a,e,n,l,u,h,x,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,S=v;_<S;_+=3){let R=_,M=_+1,P=_+2;r=Ro(this,d,e,n,l,u,h,R,M,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let x=m,v=m+1,_=m+2;r=Ro(this,a,e,n,l,u,h,x,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function n0(i,e,t,n,r,s,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===mn,o),c===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Eo);return l<t.near||l>t.far?null:{distance:l,point:Eo.clone(),object:i}}function Ro(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,So),i.getVertexPosition(c,wo),i.getVertexPosition(l,To);let u=n0(i,e,t,n,So,wo,To,lf);if(u){let h=new V;Mi.getBarycoord(lf,So,wo,To,h),r&&(u.uv=Mi.getInterpolatedAttribute(r,o,c,l,h,new tt)),s&&(u.uv1=Mi.getInterpolatedAttribute(s,o,c,l,h,new tt)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new V,materialIndex:0};Mi.getNormal(So,wo,To,f.normal),u.face=f,u.barycoord=h}return u}var di=class i extends qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function g(b,m,d,x,v,_,S,R,M,P,T){let w=_/M,E=S/P,D=_/2,U=S/2,C=R/2,H=M+1,G=P+1,L=0,I=0,O=new V;for(let k=0;k<G;k++){let q=k*E-U;for(let de=0;de<H;de++){let Ee=de*w-D;O[b]=Ee*x,O[m]=q*v,O[d]=C,l.push(O.x,O.y,O.z),O[b]=0,O[m]=0,O[d]=R>0?1:-1,u.push(O.x,O.y,O.z),h.push(de/M),h.push(1-k/P),L+=1}}for(let k=0;k<P;k++)for(let q=0;q<M;q++){let de=f+q+H*k,Ee=f+q+H*(k+1),Ie=f+(q+1)+H*(k+1),me=f+(q+1)+H*k;c.push(de,Ee,me),c.push(Ee,Ie,me),I+=6}o.addGroup(p,I,T),p+=I,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Kr(i[t]);for(let r in n)e[r]=n[r]}return e}function i0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var br={clone:Kr,merge:En},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ma=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new V,uf=new tt,hf=new tt,Wt=class extends Ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,uf,hf),t.subVectors(hf,uf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=-90,ys=1,Ho=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(_s,ys,e,t);r.layers=this.layers,this.add(r);let s=new Wt(_s,ys,e,t);s.layers=this.layers,this.add(s);let a=new Wt(_s,ys,e,t);a.layers=this.layers,this.add(a);let o=new Wt(_s,ys,e,t);o.layers=this.layers,this.add(o);let c=new Wt(_s,ys,e,t);c.layers=this.layers,this.add(c);let l=new Wt(_s,ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sa=class extends en{constructor(e=[],t=Xr,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wo=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new di(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:fn});s.uniforms.tEquirect.value=t;let a=new gt(r,s),o=t.minFilter;return t.minFilter===on&&(t.minFilter=Rt),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},pn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(l,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kr=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new V,hr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ff=new V,df=new vt,pf=new vt,o0=new V,mf=new Ye,Co=new V,Bl=new Sn,gf=new Ye,zl=new wi,wa=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xl,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bl.copy(this.boundingSphere),Bl.applyMatrix4(r),e.ray.intersectsSphere(Bl)!==!1&&(gf.copy(r).invert(),zl.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;df.fromBufferAttribute(r.attributes.skinIndex,e),pf.fromBufferAttribute(r.attributes.skinWeight,e),ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=pf.getComponent(s);if(a!==0){let o=df.getComponent(s);mf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(o0.copy(ff).applyMatrix4(mf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ni=class extends en{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Qt,u=Qt,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new Ye,c0=new Ye,Ta=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:c0;bf.multiplyMatrices(o,t[s]),bf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ni(t,e,e,Ln,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Ls),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},fr=class extends Ct{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new Ye,vf=new Ye,Po=[],xf=new dt,l0=new Ye,ha=new gt,fa=new Sn,Hi=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,l0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),xf.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),fa.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),vf.multiplyMatrices(n,Ms),ha.matrixWorld=vf,ha.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let c=Po[a];c.instanceId=s,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,zs,dn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vl=new V,u0=new V,h0=new st,ei=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vl.subVectors(n,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||h0.getNormalMatrix(e),r=this.coplanarPoint(Vl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pr=new Sn,f0=new tt(.5,.5),Io=new V,kn=class{constructor(e=new ei,t=new ei,n=new ei,r=new ei,s=new ei,a=new ei){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],b=s[9],m=s[10],d=s[11],x=s[12],v=s[13],_=s[14],S=s[15];if(r[0].setComponents(l-a,p-u,d-g,S-x).normalize(),r[1].setComponents(l+a,p+u,d+g,S+x).normalize(),r[2].setComponents(l+o,p+h,d+b,S+v).normalize(),r[3].setComponents(l-o,p-h,d-b,S-v).normalize(),n)r[4].setComponents(c,f,m,_).normalize(),r[5].setComponents(l-c,p-f,d-m,S-_).normalize();else if(r[4].setComponents(l-c,p-f,d-m,S-_).normalize(),t===hi)r[5].setComponents(l+c,p+f,d+m,S+_).normalize();else if(t===va)r[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=f0.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Io.x=r.normal.x>0?e.max.x:e.min.x,Io.y=r.normal.y>0?e.max.y:e.min.y,Io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qo=new V,Xo=new V,_f=new Ye,da=new wi,Do=new Sn,Gl=new V,yf=new V,Or=class extends zt{constructor(e=new qt,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)qo.fromBufferAttribute(t,r-1),Xo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=qo.distanceTo(Xo);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),Do.radius+=s,e.ray.intersectsSphere(Do)===!1)return;_f.copy(r).invert(),da.copy(e.ray).applyMatrix4(_f);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=u.getX(b),x=u.getX(b+1),v=Lo(this,e,da,c,d,x,b);v&&t.push(v)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(p),d=Lo(this,e,da,c,b,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=Lo(this,e,da,c,b,b+1,b);d&&t.push(d)}if(this.isLineLoop){let b=Lo(this,e,da,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Lo(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,r),Xo.fromBufferAttribute(o,s),t.distanceSqToSegment(qo,Xo,Gl,yf)>n)return;Gl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gl);if(!(l<e.near||l>e.far))return{distance:l,point:yf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new V,Sf=new V,Aa=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mf.fromBufferAttribute(t,r),Sf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new Ye,Zl=new wi,Fo=new Sn,Uo=new V,Ra=class extends zt{constructor(e=new qt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Fo.radius+=s,e.ray.intersectsSphere(Fo)===!1)return;wf.copy(r).invert(),Zl.copy(e.ray).applyMatrix4(wf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,b=p;g<b;g++){let m=l.getX(g);Uo.fromBufferAttribute(h,m),Tf(Uo,m,c,r,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,b=p;g<b;g++)Uo.fromBufferAttribute(h,g),Tf(Uo,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Tf(i,e,t,n,r,s,a){let o=Zl.distanceSqToPoint(i);if(o<t){let c=new V;Zl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends en{constructor(e,t,n,r,s,a,o,c,l,u,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Pa=class extends en{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends en{constructor(e,t,n=pr,r,s,a,o=Qt,c=Qt,l,u=As,h=1){if(u!==As&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ia=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var dr=class i extends qt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,b=[],m=n/2,d=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2));function x(){let _=new V,S=new V,R=0,M=(t-e)/n;for(let P=0;P<=s;P++){let T=[],w=P/s,E=w*(t-e)+e;for(let D=0;D<=r;D++){let U=D/r,C=U*c+o,H=Math.sin(C),G=Math.cos(C);S.x=E*H,S.y=-w*n+m,S.z=E*G,h.push(S.x,S.y,S.z),_.set(H,M,G).normalize(),f.push(_.x,_.y,_.z),p.push(U,1-w),T.push(g++)}b.push(T)}for(let P=0;P<r;P++)for(let T=0;T<s;T++){let w=b[T][P],E=b[T+1][P],D=b[T+1][P+1],U=b[T][P+1];(e>0||T!==0)&&(u.push(w,E,U),R+=3),(t>0||T!==s-1)&&(u.push(E,D,U),R+=3)}l.addGroup(d,R,0),d+=R}function v(_){let S=g,R=new tt,M=new V,P=0,T=_===!0?e:t,w=_===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;let E=g;for(let D=0;D<=r;D++){let C=D/r*c+o,H=Math.cos(C),G=Math.sin(C);M.x=T*G,M.y=m*w,M.z=T*H,h.push(M.x,M.y,M.z),f.push(0,w,0),R.x=H*.5+.5,R.y=G*.5*w+.5,p.push(R.x,R.y),g++}for(let D=0;D<r;D++){let U=S+D,C=E+D;_===!0?u.push(C,C+1,U):u.push(C+1,C,U),P+=3}l.addGroup(d,P,_===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class i extends dr{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class i extends qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,f=t/c,p=[],g=[],b=[],m=[];for(let d=0;d<u;d++){let x=d*f-a;for(let v=0;v<l;v++){let _=v*h-s;g.push(_,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){let v=x+l*d,_=x+l*(d+1),S=x+1+l*(d+1),R=x+1+l*d;p.push(v,_,R),p.push(_,S,R)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ns=class i extends qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new V,f=new V,p=[],g=[],b=[],m=[];for(let d=0;d<=n;d++){let x=[],v=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let R=S/t;h.x=-e*Math.cos(r+R*s)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(r+R*s)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(R+_,1-v),x.push(l++)}u.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let v=u[d][x+1],_=u[d][x],S=u[d+1][x],R=u[d+1][x+1];(d!==0||a>0)&&p.push(v,_,R),(d!==n-1||c<Math.PI)&&p.push(_,S,R)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var La=class i extends qt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],u=new V,h=new V,f=new V;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let b=g/r*s,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let b=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,x=(r+1)*p+g;a.push(b,m,x),a.push(m,d,x)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pi=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fa=class extends Dn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var jo=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function p0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Af(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function bd(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Wi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends Wi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:s=e,o=2*t-n;break;case Kl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=e,c=2*n-t;break;case Kl:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),b=g*g,m=b*g,d=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*b+.5*g,_=p*m-p*b;for(let S=0;S!==o;++S)s[S]=d*a[u+S]+x*a[l+S]+v*a[c+S]+_*a[h+S];return s}},Jo=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[l+f]*h+a[c+f]*u;return s}},Zo=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ur:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&d0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ko,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ur;var qi=class extends On{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="color";var Ti=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};Ti.prototype.ValueTypeName="number";var $o=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)It.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ai=class extends On{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends On{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Fr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};Ei.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],r=id){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(g0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(On.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=p0(c);c=Af(c,1,u),l=Af(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Ti(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,g,b){if(p.length!==0){let m=[],d=[];bd(p,m,d,g),m.length!==0&&b.push(new h(f,m,d))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)p[f[g].morphTargets[b]]=-1;for(let b in p){let m=[],d=[];for(let x=0;x!==f[g].morphTargets.length;++x){let v=f[g];m.push(v.time),d.push(v.morphTarget===b?1:0)}r.push(new Ti(".morphTargetInfluence["+b+"]",m,d))}c=p.length*a}else{let p=".bones["+t[h].name+"]";n(Ei,p+".position",f,"pos",r),n(Ai,p+".quaternion",f,"rot",r),n(Ei,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return Ua;case"quaternion":return Ai;case"bool":case"boolean":return qi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m0(i.type);if(i.times===void 0){let t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Qo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kc=new Qo,mi=class{constructor(e){this.manager=e!==void 0?e:Kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},$l=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Si.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:r});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Bi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,b=0,m=new ReadableStream({start(d){x();function x(){h.read().then(({done:v,value:_})=>{if(v)d.close();else{b+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let R=0,M=u.length;R<M;R++){let P=u[R];P.onProgress&&P.onProgress(S)}d.enqueue(_),x()}},v=>{d.error(v)})}}});return new Response(m)}else throw new $l(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Si.add(`file:${e}`,l);let u=Bi[e];delete Bi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Bi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,ec=class extends mi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Ss.get(a);h===void 0&&(h=[],Ss.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=Es("img");function c(){u(),t&&t(this);let h=Ss.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Ss.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Si.remove(`image:${e}`);let f=Ss.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(h)}Ss.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ka=class extends mi{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new ni,o=new zr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:ti,a.wrapT=l.wrapT!==void 0?l.wrapT:ti,a.magFilter=l.magFilter!==void 0?l.magFilter:Rt,a.minFilter=l.minFilter!==void 0?l.minFilter:Rt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=on),l.mipmapCount===1&&(a.minFilter=Rt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,r),a}},ji=class extends mi{constructor(e){super(e)}load(e,t,n,r){let s=new en,a=new ec(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ks=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Hl=new Ye,Ef=new V,Rf=new V,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=class extends Oa{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Nr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vr=class extends ks{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cf=new Ye,pa=new V,Wl=new V,eu=class extends Oa{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(pa),Wl.copy(n.position),Wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wl),n.updateMatrixWorld(),r.makeTranslation(-pa.x,-pa.y,-pa.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,n.coordinateSystem,n.reversedDepth)}},Yi=class extends ks{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ki=class extends Ma{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tu=class extends Oa{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ba=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ql=new WeakMap,za=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(ql.has(a)===!0)r&&r(ql.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),ql.set(c,l),Si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Su="\\[\\]\\.:\\/",b0=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",v0="[^"+Su.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",wu),_0=/(WCOD+)?/.source.replace("WCOD",v0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),S0=new RegExp("^"+x0+_0+y0+M0+"$"),w0=["material","materials","bones","map"],nu=class{constructor(e,t,n){let r=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);w0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=nu;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Pf=new Ye,Hr=class{constructor(e,t,n=0,r=1/0){this.ray=new wi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,n=[]){return iu(e,this,n,t),n.sort(If),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)iu(e[r],this,n,t);return n.sort(If),n}};function If(i,e){return i.distance-e.distance}function iu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)iu(s[a],e,t,!0)}}function Tu(i,e,t,n){let r=T0(n);switch(t){case pu:return i*e;case zs:return i*e/r.components*r.byteLength;case vc:return i*e/r.components*r.byteLength;case gu:return i*e*2/r.components*r.byteLength;case xc:return i*e*2/r.components*r.byteLength;case mu:return i*e*3/r.components*r.byteLength;case Ln:return i*e*4/r.components*r.byteLength;case _c:return i*e*4/r.components*r.byteLength;case Wa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:case wc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case Sc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vs:case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(i){switch(i){case jn:case uu:return{byteLength:1,components:1};case Bs:case hu:case Xt:return{byteLength:2,components:1};case gc:case bc:return{byteLength:2,components:4};case pr:case mc:case dn:return{byteLength:4,components:1};case fu:case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function E0(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],b=h[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let b=h[p];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )\x20
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )\x20
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
\t
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
\t\t
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`struct PhysicalMaterial {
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
}`,Eg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
\t\t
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,d1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R1=`uniform sampler2D t2D;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,U1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,X1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Y1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,Z1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,eb=`#define TOON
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
}`,tb=`uniform float size;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#include <common>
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
}`,rb=`uniform vec3 color;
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
}`,sb=`uniform float rotation;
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
}`,ab=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:I0,alphatest_fragment:D0,alphatest_pars_fragment:L0,aomap_fragment:F0,aomap_pars_fragment:U0,batching_pars_vertex:N0,batching_vertex:k0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:V0,bumpmap_pars_fragment:G0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:X0,color_fragment:j0,color_pars_fragment:Y0,color_pars_vertex:K0,color_vertex:J0,common:Z0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:rg,colorspace_pars_fragment:sg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:_g,envmap_vertex:ug,fog_vertex:hg,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:vg,lights_pars_begin:xg,lights_toon_fragment:yg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Eg,lights_fragment_maps:Rg,lights_fragment_end:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Lg,map_fragment:Fg,map_pars_fragment:Ug,map_particle_fragment:Ng,map_particle_pars_fragment:kg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Wg,normal_fragment_begin:qg,normal_fragment_maps:Xg,normal_pars_fragment:jg,normal_pars_vertex:Yg,normal_vertex:Kg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:e1,opaque_fragment:t1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:r1,dithering_fragment:s1,dithering_pars_fragment:a1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:u1,shadowmap_vertex:h1,shadowmask_pars_fragment:f1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:b1,specularmap_pars_fragment:v1,tonemapping_fragment:x1,tonemapping_pars_fragment:_1,transmission_fragment:y1,transmission_pars_fragment:M1,uv_pars_fragment:S1,uv_pars_vertex:w1,uv_vertex:T1,worldpos_vertex:A1,background_vert:E1,background_frag:R1,backgroundCube_vert:C1,backgroundCube_frag:P1,cube_vert:I1,cube_frag:D1,depth_vert:L1,depth_frag:F1,distanceRGBA_vert:U1,distanceRGBA_frag:N1,equirect_vert:k1,equirect_frag:O1,linedashed_vert:B1,linedashed_frag:z1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:q1,meshmatcap_frag:X1,meshnormal_vert:j1,meshnormal_frag:Y1,meshphong_vert:K1,meshphong_frag:J1,meshphysical_vert:Z1,meshphysical_frag:$1,meshtoon_vert:Q1,meshtoon_frag:eb,points_vert:tb,points_frag:nb,shadow_vert:ib,shadow_frag:rb,sprite_vert:sb,sprite_frag:ab},Ge={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:En([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:En([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:En([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:En([Ge.points,Ge.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:En([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:En([Ge.common,Ge.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:En([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:En([Ge.sprite,Ge.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:En([Ge.common,Ge.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:En([Ge.lights,Ge.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Jc={r:0,b:0,g:0},Jr=new wn,ob=new Ye;function cb(i,e,t,n,r,s,a){let o=new Ve(0),c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function b(v){let _=!1,S=g(v);S===null?d(o,c):S&&S.isColor&&(d(S,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Ha)?(u===void 0&&(u=new gt(new di(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Kr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,M,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Jr.copy(_.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Jr)),u.material.toneMapped=ft.getTransfer(S.colorSpace)!==St,(h!==S||f!==S.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new gt(new Tn(2,2),new _t({name:"BackgroundMaterial",uniforms:Kr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ft.getTransfer(S.colorSpace)!==St,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,_){v.getRGB(Jc,Mu(i)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,_,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:b,addToRenderList:m,dispose:x}}function lb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(w,E,D,U,C){let H=!1,G=h(U,D,E);s!==G&&(s=G,l(s.object)),H=p(w,U,D,C),H&&g(w,U,D,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(w,E,D,U),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,E,D){let U=D.wireframe===!0,C=n[w.id];C===void 0&&(C={},n[w.id]=C);let H=C[E.id];H===void 0&&(H={},C[E.id]=H);let G=H[U];return G===void 0&&(G=f(c()),H[U]=G),G}function f(w){let E=[],D=[],U=[];for(let C=0;C<t;C++)E[C]=0,D[C]=0,U[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:U,object:w,attributes:{},index:null}}function p(w,E,D,U){let C=s.attributes,H=E.attributes,G=0,L=D.getAttributes();for(let I in L)if(L[I].location>=0){let k=C[I],q=H[I];if(q===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),k===void 0||k.attribute!==q||q&&k.data!==q.data)return!0;G++}return s.attributesNum!==G||s.index!==U}function g(w,E,D,U){let C={},H=E.attributes,G=0,L=D.getAttributes();for(let I in L)if(L[I].location>=0){let k=H[I];k===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));let q={};q.attribute=k,k&&k.data&&(q.data=k.data),C[I]=q,G++}s.attributes=C,s.attributesNum=G,s.index=U}function b(){let w=s.newAttributes;for(let E=0,D=w.length;E<D;E++)w[E]=0}function m(w){d(w,0)}function d(w,E){let D=s.newAttributes,U=s.enabledAttributes,C=s.attributeDivisors;D[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),C[w]!==E&&(i.vertexAttribDivisor(w,E),C[w]=E)}function x(){let w=s.newAttributes,E=s.enabledAttributes;for(let D=0,U=E.length;D<U;D++)E[D]!==w[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function v(w,E,D,U,C,H,G){G===!0?i.vertexAttribIPointer(w,E,D,C,H):i.vertexAttribPointer(w,E,D,U,C,H)}function _(w,E,D,U){b();let C=U.attributes,H=D.getAttributes(),G=E.defaultAttributeValues;for(let L in H){let I=H[L];if(I.location>=0){let O=C[L];if(O===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let k=O.normalized,q=O.itemSize,de=e.get(O);if(de===void 0)continue;let Ee=de.buffer,Ie=de.type,me=de.bytesPerElement,$=Ie===i.INT||Ie===i.UNSIGNED_INT||O.gpuType===mc;if(O.isInterleavedBufferAttribute){let B=O.data,j=B.stride,fe=O.offset;if(B.isInstancedInterleavedBuffer){for(let ee=0;ee<I.locationSize;ee++)d(I.location+ee,B.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ee=0;ee<I.locationSize;ee++)m(I.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ee=0;ee<I.locationSize;ee++)v(I.location+ee,q/I.locationSize,Ie,k,j*me,(fe+q/I.locationSize*ee)*me,$)}else{if(O.isInstancedBufferAttribute){for(let B=0;B<I.locationSize;B++)d(I.location+B,O.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let B=0;B<I.locationSize;B++)m(I.location+B);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let B=0;B<I.locationSize;B++)v(I.location+B,q/I.locationSize,Ie,k,q*me,q/I.locationSize*B*me,$)}}else if(G!==void 0){let k=G[L];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(I.location,k);break;case 3:i.vertexAttrib3fv(I.location,k);break;case 4:i.vertexAttrib4fv(I.location,k);break;default:i.vertexAttrib1fv(I.location,k)}}}}x()}function S(){P();for(let w in n){let E=n[w];for(let D in E){let U=E[D];for(let C in U)u(U[C].object),delete U[C];delete E[D]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let D in E){let U=E[D];for(let C in U)u(U[C].object),delete U[C];delete E[D]}delete n[w.id]}function M(w){for(let E in n){let D=n[E];if(D[w.id]===void 0)continue;let U=D[w.id];for(let C in U)u(U[C].object),delete U[C];delete D[w.id]}}function P(){T(),a=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function ub(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*f[b];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function hb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(M){return!(M!==Ln&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let P=M===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==jn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==dn&&!P)}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:R}}function fb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ei,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let x=s?0:n,v=x*4,_=d.clippingState||null;c.value=_,_=u(g,f,v,p);for(let S=0;S!==v;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let d=p+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==b;++v,_+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function db(i){let e=new WeakMap;function t(a,o){return o===fc?a.mapping=Xr:o===dc&&(a.mapping=jr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===fc||o===dc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Wo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ws=4,vd=[.125,.215,.35,.446,.526,.582],Qr=20,Au=new Ki,xd=new Ve,Eu=null,Ru=0,Cu=0,Pu=!1,$r=(1+Math.sqrt(5))/2,Hs=1/$r,_d=[new V(-$r,Hs,0),new V($r,Hs,0),new V(-Hs,0,$r),new V(Hs,0,$r),new V(0,$r,-Hs),new V(0,$r,Hs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],pb=new V,Xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=pb}=s;Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eu,Ru,Cu),this._renderer.xr.enabled=Pu,e.scissorTest=!1,Zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Xt,format:Ln,colorSpace:an,depthBuffer:!1},r=yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mb(s)),this._blurMaterial=gb(s,e,t)}return r}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,r,s){let c=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(xd),h.toneMapping=Zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let b=new nn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new gt(new di,b),d=!1,x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,d=!0):(b.color.copy(xd),d=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let S=this._cubeSize;Zc(r,_*S,v>2?S:0,S,S),h.setRenderTarget(r),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Xr||e.mapping===jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Zc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=_d[(r-s-1)%_d.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new gt(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Qr-1),b=s/g,m=isFinite(s)?1+Math.floor(u*b):Qr;m>Qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qr}`);let d=[],x=0;for(let M=0;M<Qr;++M){let P=M/b,T=Math.exp(-P*P/2);d.push(T),M===0?x+=T:M<m&&(x+=2*T)}for(let M=0;M<d.length;M++)d[M]=d[M]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[r],S=3*_*(r>v-Ws?r-v+Ws:0),R=4*(this._cubeSize-_);Zc(t,S,R,3*_,2*_),c.setRenderTarget(t),c.render(h,Au)}};function mb(i){let e=[],t=[],n=[],r=i,s=i-Ws+1+vd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Ws?c=vd[a-i+Ws-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,b=3,m=2,d=1,x=new Float32Array(b*g*p),v=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let R=0;R<p;R++){let M=R%3*2/3-1,P=R>2?0:-1,T=[M,P,0,M+2/3,P,0,M+2/3,P+1,0,M,P,0,M+2/3,P+1,0,M,P+1,0];x.set(T,b*g*R),v.set(f,m*g*R);let w=[R,R,R,R,R,R];_.set(w,d*g*R)}let S=new qt;S.setAttribute("position",new Ct(x,b)),S.setAttribute("uv",new Ct(v,m)),S.setAttribute("faceIndex",new Ct(_,d)),e.push(S),r>Ws&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yd(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function gb(i,e,t){let n=new Float32Array(Qr),r=new V(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zu(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Md(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Sd(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function bb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===fc||c===dc,u=c===Xr||c===jr;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Xs(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Xs(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function xb(i,e,t,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,b=0;if(p!==null){let x=p.array;b=p.version;for(let v=0,_=x.length;v<_;v+=3){let S=x[v+0],R=x[v+1],M=x[v+2];f.push(S,R,R,M,M,S)}}else if(g!==void 0){let x=g.array;b=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let S=v+0,R=v+1,M=v+2;f.push(S,R,R,M,M,S)}}else return;let m=new(yu(f)?ya:_a)(f,1);m.version=b;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function _b(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*a,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,b,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*b[x];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Mb(i,e,t){let n=new WeakMap,r=new vt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let T=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let _=o.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*S*4*h),M=new xa(R,_,S,h);M.type=dn,M.needsUpdate=!0;let P=v*4;for(let w=0;w<h;w++){let E=m[w],D=d[w],U=x[w],C=_*S*4*w;for(let H=0;H<E.count;H++){let G=H*P;p===!0&&(r.fromBufferAttribute(E,H),R[C+G+0]=r.x,R[C+G+1]=r.y,R[C+G+2]=r.z,R[C+G+3]=0),g===!0&&(r.fromBufferAttribute(D,H),R[C+G+4]=r.x,R[C+G+5]=r.y,R[C+G+6]=r.z,R[C+G+7]=0),b===!0&&(r.fromBufferAttribute(U,H),R[C+G+8]=r.x,R[C+G+9]=r.y,R[C+G+10]=r.z,R[C+G+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new tt(_,S)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Sb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Gd=new en,wd=new Br(1,1),Hd=new xa,Wd=new Ps,qd=new Sa,Td=[],Ad=[],Ed=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),ln(t,n)}}function Cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),ln(t,n)}}function Pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),ln(t,n)}}function Ib(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Bb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=vu,s=wd):s=Gd,t.setTexture2D(e||s,r)}function zb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wd,r)}function Vb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qd,r)}function Gb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hd,r)}function Hb(i){switch(i){case 5126:return wb;case 35664:return Tb;case 35665:return Ab;case 35666:return Eb;case 35674:return Rb;case 35675:return Cb;case 35676:return Pb;case 5124:case 35670:return Ib;case 35667:case 35671:return Db;case 35668:case 35672:return Lb;case 35669:case 35673:return Fb;case 5125:return Ub;case 36294:return Nb;case 36295:return kb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Gb}}function Wb(i,e){i.uniform1fv(this.addr,e)}function qb(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Xb(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function jb(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Yb(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kb(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jb(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function $b(i,e){i.uniform2iv(this.addr,e)}function Qb(i,e){i.uniform3iv(this.addr,e)}function ev(i,e){i.uniform4iv(this.addr,e)}function tv(i,e){i.uniform1uiv(this.addr,e)}function nv(i,e){i.uniform2uiv(this.addr,e)}function iv(i,e){i.uniform3uiv(this.addr,e)}function rv(i,e){i.uniform4uiv(this.addr,e)}function sv(i,e,t){let n=this.cache,r=e.length,s=el(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Gd,s[a])}function av(i,e,t){let n=this.cache,r=e.length,s=el(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Wd,s[a])}function ov(i,e,t){let n=this.cache,r=e.length,s=el(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qd,s[a])}function cv(i,e,t){let n=this.cache,r=e.length,s=el(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Hd,s[a])}function lv(i){switch(i){case 5126:return Wb;case 35664:return qb;case 35665:return Xb;case 35666:return jb;case 35674:return Yb;case 35675:return Kb;case 35676:return Jb;case 5124:case 35670:return Zb;case 35667:case 35671:return $b;case 35668:case 35672:return Qb;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return cv}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hb(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,r=n.length;for(Iu.lastIndex=0;;){let s=Iu.exec(n),a=Iu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Pd(t,l===void 0?new Du(o,i,e):new Lu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Fu(o),Pd(t,h)),t=h}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);uv(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hv=37297,fv=0;function dv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dd=new st;function pv(i){ft._getMatrix(Dd,ft.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+dv(i.getShaderSource(e),o)}else return s}function mv(i,e){let t=pv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gv(i,e){let t;switch(e){case Jf:t="Linear";break;case Zf:t="Reinhard";break;case $f:t="Cineon";break;case Qf:t="ACESFilmic";break;case hc:t="AgX";break;case td:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new V;function bv(){ft.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function xv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _v(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ka(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(yv,Sv)}var Mv=new Map;function Sv(i,e){let t=Qe[e];if(t===void 0){let n=Mv.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(wv,Tv)}function Tv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Av(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Ev(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xr:case jr:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===jr&&(e="ENVMAP_MODE_REFRACTION"),e}function Cv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cu:e="ENVMAP_BLENDING_MULTIPLY";break;case Yf:e="ENVMAP_BLENDING_MIX";break;case Kf:e="ENVMAP_BLENDING_ADD";break}return e}function Pv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Iv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Av(t),l=Ev(t),u=Rv(t),h=Cv(t),f=Pv(t),p=vv(t),g=xv(s),b=r.createProgram(),m,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),d.length>0&&(d+=`
`)):(m=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),d=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Zi?gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,mv("linearToOutputTexel",t.outputColorSpace),bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Uu(a),a=Fd(a,t),a=Ud(a,t),o=Uu(o),o=Fd(o,t),o=Ud(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=x+m+a,_=x+d+o,S=Id(r,r.VERTEX_SHADER,v),R=Id(r,r.FRAGMENT_SHADER,_);r.attachShader(b,S),r.attachShader(b,R),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function M(E){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(b)||"",U=r.getShaderInfoLog(S)||"",C=r.getShaderInfoLog(R)||"",H=D.trim(),G=U.trim(),L=C.trim(),I=!0,O=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,S,R);else{let k=Ld(r,S,"vertex"),q=Ld(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+k+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||L==="")&&(O=!1);O&&(E.diagnostics={runnable:I,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:L,prefix:d}})}r.deleteShader(S),r.deleteShader(R),P=new qs(r,b),T=_v(r,b)}let P;this.getUniforms=function(){return P===void 0&&M(this),P};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(b,hv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=R,this}var Dv=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ku(e),t.set(e,n)),n}},ku=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Lv(i,e,t,n,r,s,a){let o=new Is,c=new Nu,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,w,E,D,U){let C=D.fog,H=U.geometry,G=T.isMeshStandardMaterial?D.environment:null,L=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),I=L&&L.mapping===Ha?L.image.height:null,O=g[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let k=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,q=k!==void 0?k.length:0,de=0;H.morphAttributes.position!==void 0&&(de=1),H.morphAttributes.normal!==void 0&&(de=2),H.morphAttributes.color!==void 0&&(de=3);let Ee,Ie,me,$;if(O){let De=Ci[O];Ee=De.vertexShader,Ie=De.fragmentShader}else Ee=T.vertexShader,Ie=T.fragmentShader,c.update(T),me=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);let B=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),fe=U.isInstancedMesh===!0,ee=U.isBatchedMesh===!0,Te=!!T.map,Oe=!!T.matcap,N=!!L,we=!!T.aoMap,Z=!!T.lightMap,te=!!T.bumpMap,he=!!T.normalMap,Fe=!!T.displacementMap,Re=!!T.emissiveMap,Be=!!T.metalnessMap,xe=!!T.roughnessMap,Q=T.anisotropy>0,A=T.clearcoat>0,y=T.dispersion>0,W=T.iridescence>0,K=T.sheen>0,le=T.transmission>0,Y=Q&&!!T.anisotropyMap,ie=A&&!!T.clearcoatMap,X=A&&!!T.clearcoatNormalMap,oe=A&&!!T.clearcoatRoughnessMap,pe=W&&!!T.iridescenceMap,J=W&&!!T.iridescenceThicknessMap,be=K&&!!T.sheenColorMap,re=K&&!!T.sheenRoughnessMap,ye=!!T.specularMap,Se=!!T.specularColorMap,Le=!!T.specularIntensityMap,z=le&&!!T.transmissionMap,ue=le&&!!T.thicknessMap,ge=!!T.gradientMap,Ce=!!T.alphaMap,Me=T.alphaTest>0,ce=!!T.alphaHash,Ue=!!T.extensions,ne=Zi;T.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ae={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:Ee,fragmentShader:Ie,defines:T.defines,customVertexShaderID:me,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ee,batchingColor:ee&&U._colorsTexture!==null,instancing:fe,instancingColor:fe&&U.instanceColor!==null,instancingMorph:fe&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:an,alphaToCoverage:!!T.alphaToCoverage,map:Te,matcap:Oe,envMap:N,envMapMode:N&&L.mapping,envMapCubeUVHeight:I,aoMap:we,lightMap:Z,bumpMap:te,normalMap:he,displacementMap:f&&Fe,emissiveMap:Re,normalMapObjectSpace:he&&T.normalMapType===ad,normalMapTangentSpace:he&&T.normalMapType===Yc,metalnessMap:Be,roughnessMap:xe,anisotropy:Q,anisotropyMap:Y,clearcoat:A,clearcoatMap:ie,clearcoatNormalMap:X,clearcoatRoughnessMap:oe,dispersion:y,iridescence:W,iridescenceMap:pe,iridescenceThicknessMap:J,sheen:K,sheenColorMap:be,sheenRoughnessMap:re,specularMap:ye,specularColorMap:Se,specularIntensityMap:Le,transmission:le,transmissionMap:z,thicknessMap:ue,gradientMap:ge,opaque:T.transparent===!1&&T.blending===Dr&&T.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Me,alphaHash:ce,combine:T.combine,mapUv:Te&&b(T.map.channel),aoMapUv:we&&b(T.aoMap.channel),lightMapUv:Z&&b(T.lightMap.channel),bumpMapUv:te&&b(T.bumpMap.channel),normalMapUv:he&&b(T.normalMap.channel),displacementMapUv:Fe&&b(T.displacementMap.channel),emissiveMapUv:Re&&b(T.emissiveMap.channel),metalnessMapUv:Be&&b(T.metalnessMap.channel),roughnessMapUv:xe&&b(T.roughnessMap.channel),anisotropyMapUv:Y&&b(T.anisotropyMap.channel),clearcoatMapUv:ie&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:X&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:J&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:be&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:re&&b(T.sheenRoughnessMap.channel),specularMapUv:ye&&b(T.specularMap.channel),specularColorMapUv:Se&&b(T.specularColorMap.channel),specularIntensityMapUv:Le&&b(T.specularIntensityMap.channel),transmissionMapUv:z&&b(T.transmissionMap.channel),thicknessMapUv:ue&&b(T.thicknessMap.channel),alphaMapUv:Ce&&b(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(he||Q),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Te||Ce),fog:!!C,useFog:T.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:de,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Te&&T.map.isVideoTexture===!0&&ft.getTransfer(T.map.colorSpace)===St,decodeVideoTextureEmissive:Re&&T.emissiveMap.isVideoTexture===!0&&ft.getTransfer(T.emissiveMap.colorSpace)===St,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Nt,flipSided:T.side===gn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ue&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&T.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function d(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)w.push(E),w.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(x(w,T),v(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function x(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function v(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){let w=g[T.type],E;if(w){let D=Ci[w];E=br.clone(D.uniforms)}else E=T.uniforms;return E}function S(T,w){let E;for(let D=0,U=u.length;D<U;D++){let C=u[D];if(C.cacheKey===w){E=C,++E.usedTimes;break}}return E===void 0&&(E=new Iv(i,w,T,s),u.push(E)),E}function R(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function M(T){c.remove(T)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:S,releaseProgram:R,releaseShaderCache:M,programs:u,dispose:P}}function Fv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,p,g,b,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=b,d.group=m),e++,d}function o(h,f,p,g,b,m){let d=a(h,f,p,g,b,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(h,f,p,g,b,m){let d=a(h,f,p,g,b,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||Uv),n.length>1&&n.sort(f||Od),r.length>1&&r.sort(f||Od)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function Nv(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Bd,i.set(n,[a])):r>=s.length?(a=new Bd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ve};break;case"SpotLight":t={position:new V,direction:new V,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bv=0;function zv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){let e=new kv,t=Ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let r=new V,s=new Ye,a=new Ye;function o(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,b=0,m=0,d=0,x=0,v=0,_=0,S=0,R=0,M=0;l.sort(zv);for(let T=0,w=l.length;T<w;T++){let E=l[T],D=E.color,U=E.intensity,C=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=D.r*U,h+=D.g*U,f+=D.b*U;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],U);M++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,I=t.get(E);I.shadowIntensity=L.intensity,I.shadowBias=L.bias,I.shadowNormalBias=L.normalBias,I.shadowRadius=L.radius,I.shadowMapSize=L.mapSize,n.directionalShadow[p]=I,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=E.shadow.matrix,x++}n.directional[p]=G,p++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(D).multiplyScalar(U),G.distance=C,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[b]=G;let L=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,L.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[b]=L.matrix,E.castShadow){let I=t.get(E);I.shadowIntensity=L.intensity,I.shadowBias=L.bias,I.shadowNormalBias=L.normalBias,I.shadowRadius=L.radius,I.shadowMapSize=L.mapSize,n.spotShadow[b]=I,n.spotShadowMap[b]=H,_++}b++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(D).multiplyScalar(U),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=G,m++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let L=E.shadow,I=t.get(E);I.shadowIntensity=L.intensity,I.shadowBias=L.bias,I.shadowNormalBias=L.normalBias,I.shadowRadius=L.radius,I.shadowMapSize=L.mapSize,I.shadowCameraNear=L.camera.near,I.shadowCameraFar=L.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=E.shadow.matrix,v++}n.point[g]=G,g++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(U),G.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==S||P.numLightProbes!==M)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=M,P.directionalLength=p,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=S,P.numLightProbes=M,n.version=Bv++)}function c(l,u){let h=0,f=0,p=0,g=0,b=0,m=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){let v=l[d];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function zd(i){let e=new Vv(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Gv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new zd(i),e.set(r,[o])):s>=a.length?(o=new zd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,e,t){let n=new kn,r=new tt,s=new tt,a=new vt,o=new jo({depthPacking:sd}),c=new Yo,l={},u=t.maxTextureSize,h={[mn]:gn,[gn]:mn,[Nt]:Nt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Hv,fragmentShader:Wv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let d=this.type;this.render=function(R,M,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(fn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=d!==Ri&&this.type===Ri,C=d===Ri&&this.type!==Ri;for(let H=0,G=R.length;H<G;H++){let L=R[H],I=L.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);let O=I.getFrameExtents();if(r.multiply(O),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/O.x),r.x=s.x*O.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/O.y),r.y=s.y*O.y,I.mapSize.y=s.y)),I.map===null||U===!0||C===!0){let q=this.type!==Ri?{minFilter:Qt,magFilter:Qt}:{};I.map!==null&&I.map.dispose(),I.map=new tn(r.x,r.y,q),I.map.texture.name=L.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let k=I.getViewportCount();for(let q=0;q<k;q++){let de=I.getViewport(q);a.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),D.viewport(a),I.updateMatrices(L,q),n=I.getFrustum(),_(M,P,I.camera,L,this.type)}I.isPointLightShadow!==!0&&this.type===Ri&&x(I,P),I.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(T,w,E)};function x(R,M){let P=e.update(b);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new tn(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(M,null,P,f,b,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(M,null,P,p,b,null)}function v(R,M,P,T){let w=null,E=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)w=E;else if(w=P.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let D=w.uuid,U=M.uuid,C=l[D];C===void 0&&(C={},l[D]=C);let H=C[U];H===void 0&&(H=w.clone(),C[U]=H,M.addEventListener("dispose",S)),w=H}if(w.visible=M.visible,w.wireframe=M.wireframe,T===Ri?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:h[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=P}return w}function _(R,M,P,T,w){if(R.visible===!1)return;if(R.layers.test(M.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Ri)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let U=e.update(R),C=R.material;if(Array.isArray(C)){let H=U.groups;for(let G=0,L=H.length;G<L;G++){let I=H[G],O=C[I.materialIndex];if(O&&O.visible){let k=v(R,O,T,w);R.onBeforeShadow(i,R,M,P,U,k,I),i.renderBufferDirect(P,null,U,k,R,I),R.onAfterShadow(i,R,M,P,U,k,I)}}}else if(C.visible){let H=v(R,C,T,w);R.onBeforeShadow(i,R,M,P,U,H,null),i.renderBufferDirect(P,null,U,H,R,null),R.onAfterShadow(i,R,M,P,U,H,null)}}let D=R.children;for(let U=0,C=D.length;U<C;U++)_(D[U],M,P,T,w)}function S(R){R.target.removeEventListener("dispose",S);for(let P in l){let T=l[P],w=R.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var Xv={[rc]:sc,[ac]:lc,[oc]:uc,[Lr]:cc,[sc]:rc,[lc]:ac,[uc]:oc,[cc]:Lr};function jv(i,e){function t(){let z=!1,ue=new vt,ge=null,Ce=new vt(0,0,0,0);return{setMask:function(Me){ge!==Me&&!z&&(i.colorMask(Me,Me,Me,Me),ge=Me)},setLocked:function(Me){z=Me},setClear:function(Me,ce,Ue,ne,Ae){Ae===!0&&(Me*=ne,ce*=ne,Ue*=ne),ue.set(Me,ce,Ue,ne),Ce.equals(ue)===!1&&(i.clearColor(Me,ce,Ue,ne),Ce.copy(ue))},reset:function(){z=!1,ge=null,Ce.set(-1,0,0,0)}}}function n(){let z=!1,ue=!1,ge=null,Ce=null,Me=null;return{setReversed:function(ce){if(ue!==ce){let Ue=e.get("EXT_clip_control");ce?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ue=ce;let ne=Me;Me=null,this.setClear(ne)}},getReversed:function(){return ue},setTest:function(ce){ce?B(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(ce){ge!==ce&&!z&&(i.depthMask(ce),ge=ce)},setFunc:function(ce){if(ue&&(ce=Xv[ce]),Ce!==ce){switch(ce){case rc:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ce}},setLocked:function(ce){z=ce},setClear:function(ce){Me!==ce&&(ue&&(ce=1-ce),i.clearDepth(ce),Me=ce)},reset:function(){z=!1,ge=null,Ce=null,Me=null,ue=!1}}}function r(){let z=!1,ue=null,ge=null,Ce=null,Me=null,ce=null,Ue=null,ne=null,Ae=null;return{setTest:function(De){z||(De?B(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(De){ue!==De&&!z&&(i.stencilMask(De),ue=De)},setFunc:function(De,Pe,We){(ge!==De||Ce!==Pe||Me!==We)&&(i.stencilFunc(De,Pe,We),ge=De,Ce=Pe,Me=We)},setOp:function(De,Pe,We){(ce!==De||Ue!==Pe||ne!==We)&&(i.stencilOp(De,Pe,We),ce=De,Ue=Pe,ne=We)},setLocked:function(De){z=De},setClear:function(De){Ae!==De&&(i.clearStencil(De),Ae=De)},reset:function(){z=!1,ue=null,ge=null,Ce=null,Me=null,ce=null,Ue=null,ne=null,Ae=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,b=!1,m=null,d=null,x=null,v=null,_=null,S=null,R=null,M=new Ve(0,0,0),P=0,T=!1,w=null,E=null,D=null,U=null,C=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,L=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(I)[1]),G=L>=1):I.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),G=L>=2);let O=null,k={},q=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Ee=new vt().fromArray(q),Ie=new vt().fromArray(de);function me(z,ue,ge,Ce){let Me=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<ge;Ue++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ue+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ce}let $={};$[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(Lr),te(!1),he(ru),B(i.CULL_FACE),we(fn);function B(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function j(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function fe(z,ue){return h[z]!==ue?(i.bindFramebuffer(z,ue),h[z]=ue,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ee(z,ue){let ge=p,Ce=!1;if(z){ge=f.get(ue),ge===void 0&&(ge=[],f.set(ue,ge));let Me=z.textures;if(ge.length!==Me.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ue=Me.length;ce<Ue;ce++)ge[ce]=i.COLOR_ATTACHMENT0+ce;ge.length=Me.length,Ce=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ge)}function Te(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Oe={[Xn]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};Oe[Nf]=i.MIN,Oe[kf]=i.MAX;let N={[qr]:i.ZERO,[Of]:i.ONE,[Bf]:i.SRC_COLOR,[Oo]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Ga]:i.DST_COLOR,[Va]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function we(z,ue,ge,Ce,Me,ce,Ue,ne,Ae,De){if(z===fn){b===!0&&(j(i.BLEND),b=!1);return}if(b===!1&&(B(i.BLEND),b=!0),z!==ic){if(z!==m||De!==T){if((d!==Xn||_!==Xn)&&(i.blendEquation(i.FUNC_ADD),d=Xn,_=Xn),De)switch(z){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,v=null,S=null,R=null,M.set(0,0,0),P=0,m=z,T=De}return}Me=Me||ue,ce=ce||ge,Ue=Ue||Ce,(ue!==d||Me!==_)&&(i.blendEquationSeparate(Oe[ue],Oe[Me]),d=ue,_=Me),(ge!==x||Ce!==v||ce!==S||Ue!==R)&&(i.blendFuncSeparate(N[ge],N[Ce],N[ce],N[Ue]),x=ge,v=Ce,S=ce,R=Ue),(ne.equals(M)===!1||Ae!==P)&&(i.blendColor(ne.r,ne.g,ne.b,Ae),M.copy(ne),P=Ae),m=z,T=!1}function Z(z,ue){z.side===Nt?j(i.CULL_FACE):B(i.CULL_FACE);let ge=z.side===gn;ue&&(ge=!ge),te(ge),z.blending===Dr&&z.transparent===!1?we(fn):we(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Ce=z.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function he(z){z!==Df?(B(i.CULL_FACE),z!==E&&(z===ru?i.cullFace(i.BACK):z===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),E=z}function Fe(z){z!==D&&(G&&i.lineWidth(z),D=z)}function Re(z,ue,ge){z?(B(i.POLYGON_OFFSET_FILL),(U!==ue||C!==ge)&&(i.polygonOffset(ue,ge),U=ue,C=ge)):j(i.POLYGON_OFFSET_FILL)}function Be(z){z?B(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function xe(z){z===void 0&&(z=i.TEXTURE0+H-1),O!==z&&(i.activeTexture(z),O=z)}function Q(z,ue,ge){ge===void 0&&(O===null?ge=i.TEXTURE0+H-1:ge=O);let Ce=k[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},k[ge]=Ce),(Ce.type!==z||Ce.texture!==ue)&&(O!==ge&&(i.activeTexture(ge),O=ge),i.bindTexture(z,ue||$[z]),Ce.type=z,Ce.texture=ue)}function A(){let z=k[O];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(z){Ee.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ee.copy(z))}function re(z){Ie.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ie.copy(z))}function ye(z,ue){let ge=l.get(ue);ge===void 0&&(ge=new WeakMap,l.set(ue,ge));let Ce=ge.get(z);Ce===void 0&&(Ce=i.getUniformBlockIndex(ue,z.name),ge.set(z,Ce))}function Se(z,ue){let Ce=l.get(ue).get(z);c.get(ue)!==Ce&&(i.uniformBlockBinding(ue,Ce,z.__bindingPointIndex),c.set(ue,Ce))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,k={},h={},f=new WeakMap,p=[],g=null,b=!1,m=null,d=null,x=null,v=null,_=null,S=null,R=null,M=new Ve(0,0,0),P=0,T=!1,w=null,E=null,D=null,U=null,C=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:B,disable:j,bindFramebuffer:fe,drawBuffers:ee,useProgram:Te,setBlending:we,setMaterial:Z,setFlipSided:te,setCullFace:he,setLineWidth:Fe,setPolygonOffset:Re,setScissorTest:Be,activeTexture:xe,bindTexture:Q,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:pe,texImage3D:J,updateUBOMapping:ye,uniformBlockBinding:Se,texStorage2D:X,texStorage3D:oe,texSubImage2D:K,texSubImage3D:le,compressedTexSubImage2D:Y,compressedTexSubImage3D:ie,scissor:be,viewport:re,reset:Le}}function Yv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):Es("canvas")}function b(A,y,W){let K=1,le=Q(A);if((le.width>W||le.height>W)&&(K=W/Math.max(le.width,le.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(K*le.width),ie=Math.floor(K*le.height);h===void 0&&(h=g(Y,ie));let X=y?g(Y,ie):h;return X.width=Y,X.height=ie,X.getContext("2d").drawImage(A,0,0,Y,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Y+"x"+ie+")."),X}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,y,W,K,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=y;if(y===i.RED&&(W===i.FLOAT&&(Y=i.R32F),W===i.HALF_FLOAT&&(Y=i.R16F),W===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.R8UI),W===i.UNSIGNED_SHORT&&(Y=i.R16UI),W===i.UNSIGNED_INT&&(Y=i.R32UI),W===i.BYTE&&(Y=i.R8I),W===i.SHORT&&(Y=i.R16I),W===i.INT&&(Y=i.R32I)),y===i.RG&&(W===i.FLOAT&&(Y=i.RG32F),W===i.HALF_FLOAT&&(Y=i.RG16F),W===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.RG8UI),W===i.UNSIGNED_SHORT&&(Y=i.RG16UI),W===i.UNSIGNED_INT&&(Y=i.RG32UI),W===i.BYTE&&(Y=i.RG8I),W===i.SHORT&&(Y=i.RG16I),W===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),W===i.UNSIGNED_INT&&(Y=i.RGB32UI),W===i.BYTE&&(Y=i.RGB8I),W===i.SHORT&&(Y=i.RGB16I),W===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),W===i.UNSIGNED_INT&&(Y=i.RGBA32UI),W===i.BYTE&&(Y=i.RGBA8I),W===i.SHORT&&(Y=i.RGBA16I),W===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let ie=le?ba:ft.getTransfer(K);W===i.FLOAT&&(Y=i.RGBA32F),W===i.HALF_FLOAT&&(Y=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Y=ie===St?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(A,y){let W;return A?y===null||y===pr||y===mr?W=i.DEPTH24_STENCIL8:y===dn?W=i.DEPTH32F_STENCIL8:y===Bs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===pr||y===mr?W=i.DEPTH_COMPONENT24:y===dn?W=i.DEPTH_COMPONENT32F:y===Bs&&(W=i.DEPTH_COMPONENT16),W}function S(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==Rt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function R(A){let y=A.target;y.removeEventListener("dispose",R),P(y),y.isVideoTexture&&u.delete(y)}function M(A){let y=A.target;y.removeEventListener("dispose",M),w(y)}function P(A){let y=n.get(A);if(y.__webglInit===void 0)return;let W=A.source,K=f.get(W);if(K){let le=K[y.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(A),Object.keys(K).length===0&&f.delete(W)}n.remove(A)}function T(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let W=A.source,K=f.get(W);delete K[y.__cacheKey],a.memory.textures--}function w(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let le=0;le<y.__webglFramebuffer[K].length;le++)i.deleteFramebuffer(y.__webglFramebuffer[K][le]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=A.textures;for(let K=0,le=W.length;K<le;K++){let Y=n.get(W[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(A)}let E=0;function D(){E=0}function U(){let A=E;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),E+=1,A}function C(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function H(A,y){let W=n.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,A,y);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function G(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){$(W,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function L(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){$(W,A,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function I(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){B(W,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let O={[Mn]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},k={[Qt]:i.NEAREST,[pc]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Os]:i.LINEAR_MIPMAP_NEAREST,[on]:i.LINEAR_MIPMAP_LINEAR},q={[od]:i.NEVER,[dd]:i.ALWAYS,[cd]:i.LESS,[vu]:i.LEQUAL,[ld]:i.EQUAL,[fd]:i.GEQUAL,[ud]:i.GREATER,[hd]:i.NOTEQUAL};function de(A,y){if(y.type===dn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Rt||y.magFilter===Os||y.magFilter===Yr||y.magFilter===on||y.minFilter===Rt||y.minFilter===Os||y.minFilter===Yr||y.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,O[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,O[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,O[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,k[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,k[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,q[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qt||y.minFilter!==Yr&&y.minFilter!==on||y.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ee(A,y){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",R));let K=y.source,le=f.get(K);le===void 0&&(le={},f.set(K,le));let Y=C(y);if(Y!==A.__cacheKey){le[Y]===void 0&&(le[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),le[Y].usedTimes++;let ie=le[A.__cacheKey];ie!==void 0&&(le[A.__cacheKey].usedTimes--,ie.usedTimes===0&&T(y)),A.__cacheKey=Y,A.__webglTexture=le[Y].texture}return W}function Ie(A,y,W){return Math.floor(Math.floor(A/W)/y)}function me(A,y,W,K){let Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,K,y.data);else{Y.sort((J,be)=>J.start-be.start);let ie=0;for(let J=1;J<Y.length;J++){let be=Y[ie],re=Y[J],ye=be.start+be.count,Se=Ie(re.start,y.width,4),Le=Ie(be.start,y.width,4);re.start<=ye+1&&Se===Le&&Ie(re.start+re.count-1,y.width,4)===Se?be.count=Math.max(be.count,re.start+re.count-be.start):(++ie,Y[ie]=re)}Y.length=ie+1;let X=i.getParameter(i.UNPACK_ROW_LENGTH),oe=i.getParameter(i.UNPACK_SKIP_PIXELS),pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let J=0,be=Y.length;J<be;J++){let re=Y[J],ye=Math.floor(re.start/4),Se=Math.ceil(re.count/4),Le=ye%y.width,z=Math.floor(ye/y.width),ue=Se,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Le,z,ue,ge,W,K,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,X),i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function $(A,y,W){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let le=Ee(A,y),Y=y.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+W);let ie=n.get(Y);if(Y.version!==ie.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let X=ft.getPrimaries(ft.workingColorSpace),oe=y.colorSpace===$i?null:ft.getPrimaries(y.colorSpace),pe=y.colorSpace===$i||X===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let J=b(y.image,!1,r.maxTextureSize);J=xe(y,J);let be=s.convert(y.format,y.colorSpace),re=s.convert(y.type),ye=v(y.internalFormat,be,re,y.colorSpace,y.isVideoTexture);de(K,y);let Se,Le=y.mipmaps,z=y.isVideoTexture!==!0,ue=ie.__version===void 0||le===!0,ge=Y.dataReady,Ce=S(y,J);if(y.isDepthTexture)ye=_(y.format===gr,y.type),ue&&(z?t.texStorage2D(i.TEXTURE_2D,1,ye,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,ye,J.width,J.height,0,be,re,null));else if(y.isDataTexture)if(Le.length>0){z&&ue&&t.texStorage2D(i.TEXTURE_2D,Ce,ye,Le[0].width,Le[0].height);for(let Me=0,ce=Le.length;Me<ce;Me++)Se=Le[Me],z?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Se.width,Se.height,be,re,Se.data):t.texImage2D(i.TEXTURE_2D,Me,ye,Se.width,Se.height,0,be,re,Se.data);y.generateMipmaps=!1}else z?(ue&&t.texStorage2D(i.TEXTURE_2D,Ce,ye,J.width,J.height),ge&&me(y,J,be,re)):t.texImage2D(i.TEXTURE_2D,0,ye,J.width,J.height,0,be,re,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){z&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ye,Le[0].width,Le[0].height,J.depth);for(let Me=0,ce=Le.length;Me<ce;Me++)if(Se=Le[Me],y.format!==Ln)if(be!==null)if(z){if(ge)if(y.layerUpdates.size>0){let Ue=Tu(Se.width,Se.height,y.format,y.type);for(let ne of y.layerUpdates){let Ae=Se.data.subarray(ne*Ue/Se.data.BYTES_PER_ELEMENT,(ne+1)*Ue/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ne,Se.width,Se.height,1,be,Ae)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Se.width,Se.height,J.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ye,Se.width,Se.height,J.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Se.width,Se.height,J.depth,be,re,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ye,Se.width,Se.height,J.depth,0,be,re,Se.data)}else{z&&ue&&t.texStorage2D(i.TEXTURE_2D,Ce,ye,Le[0].width,Le[0].height);for(let Me=0,ce=Le.length;Me<ce;Me++)Se=Le[Me],y.format!==Ln?be!==null?z?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ye,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Se.width,Se.height,be,re,Se.data):t.texImage2D(i.TEXTURE_2D,Me,ye,Se.width,Se.height,0,be,re,Se.data)}else if(y.isDataArrayTexture)if(z){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ye,J.width,J.height,J.depth),ge)if(y.layerUpdates.size>0){let Me=Tu(J.width,J.height,y.format,y.type);for(let ce of y.layerUpdates){let Ue=J.data.subarray(ce*Me/J.data.BYTES_PER_ELEMENT,(ce+1)*Me/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,J.width,J.height,1,be,re,Ue)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,be,re,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,J.width,J.height,J.depth,0,be,re,J.data);else if(y.isData3DTexture)z?(ue&&t.texStorage3D(i.TEXTURE_3D,Ce,ye,J.width,J.height,J.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,be,re,J.data)):t.texImage3D(i.TEXTURE_3D,0,ye,J.width,J.height,J.depth,0,be,re,J.data);else if(y.isFramebufferTexture){if(ue)if(z)t.texStorage2D(i.TEXTURE_2D,Ce,ye,J.width,J.height);else{let Me=J.width,ce=J.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,ye,Me,ce,0,be,re,null),Me>>=1,ce>>=1}}else if(Le.length>0){if(z&&ue){let Me=Q(Le[0]);t.texStorage2D(i.TEXTURE_2D,Ce,ye,Me.width,Me.height)}for(let Me=0,ce=Le.length;Me<ce;Me++)Se=Le[Me],z?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,be,re,Se):t.texImage2D(i.TEXTURE_2D,Me,ye,be,re,Se);y.generateMipmaps=!1}else if(z){if(ue){let Me=Q(J);t.texStorage2D(i.TEXTURE_2D,Ce,ye,Me.width,Me.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,re,J)}else t.texImage2D(i.TEXTURE_2D,0,ye,be,re,J);m(y)&&d(K),ie.__version=Y.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function B(A,y,W){if(y.image.length!==6)return;let K=Ee(A,y),le=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let Y=n.get(le);if(le.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+W);let ie=ft.getPrimaries(ft.workingColorSpace),X=y.colorSpace===$i?null:ft.getPrimaries(y.colorSpace),oe=y.colorSpace===$i||ie===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let pe=y.isCompressedTexture||y.image[0].isCompressedTexture,J=y.image[0]&&y.image[0].isDataTexture,be=[];for(let ce=0;ce<6;ce++)!pe&&!J?be[ce]=b(y.image[ce],!0,r.maxCubemapSize):be[ce]=J?y.image[ce].image:y.image[ce],be[ce]=xe(y,be[ce]);let re=be[0],ye=s.convert(y.format,y.colorSpace),Se=s.convert(y.type),Le=v(y.internalFormat,ye,Se,y.colorSpace),z=y.isVideoTexture!==!0,ue=Y.__version===void 0||K===!0,ge=le.dataReady,Ce=S(y,re);de(i.TEXTURE_CUBE_MAP,y);let Me;if(pe){z&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Le,re.width,re.height);for(let ce=0;ce<6;ce++){Me=be[ce].mipmaps;for(let Ue=0;Ue<Me.length;Ue++){let ne=Me[Ue];y.format!==Ln?ye!==null?z?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,Le,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,0,0,ne.width,ne.height,ye,Se,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,Le,ne.width,ne.height,0,ye,Se,ne.data)}}}else{if(Me=y.mipmaps,z&&ue){Me.length>0&&Ce++;let ce=Q(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Le,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(J){z?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,be[ce].width,be[ce].height,ye,Se,be[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,be[ce].width,be[ce].height,0,ye,Se,be[ce].data);for(let Ue=0;Ue<Me.length;Ue++){let Ae=Me[Ue].image[ce].image;z?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,0,0,Ae.width,Ae.height,ye,Se,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,Le,Ae.width,Ae.height,0,ye,Se,Ae.data)}}else{z?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ye,Se,be[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,ye,Se,be[ce]);for(let Ue=0;Ue<Me.length;Ue++){let ne=Me[Ue];z?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,0,0,ye,Se,ne.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,Le,ye,Se,ne.image[ce])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),Y.__version=le.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,W,K,le,Y){let ie=s.convert(W.format,W.colorSpace),X=s.convert(W.type),oe=v(W.internalFormat,ie,X,W.colorSpace),pe=n.get(y),J=n.get(W);if(J.__renderTarget=y,!pe.__hasExternalTextures){let be=Math.max(1,y.width>>Y),re=Math.max(1,y.height>>Y);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Y,oe,be,re,y.depth,0,ie,X,null):t.texImage2D(le,Y,oe,be,re,0,ie,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,le,J.__webglTexture,0,Fe(y)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,le,J.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let K=y.depthTexture,le=K&&K.isDepthTexture?K.type:null,Y=_(y.stencilBuffer,le),ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=Fe(y);Re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,Y,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,A)}else{let K=y.textures;for(let le=0;le<K.length;le++){let Y=K[le],ie=s.convert(Y.format,Y.colorSpace),X=s.convert(Y.type),oe=v(Y.internalFormat,ie,X,Y.colorSpace),pe=Fe(y);W&&Re(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,oe,y.width,y.height):Re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,oe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,oe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);let le=K.__webglTexture,Y=Fe(y);if(y.depthTexture.format===As)Re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(y.depthTexture.format===gr)Re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Te(A){let y=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",le)};K.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=K}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=A.texture.mipmaps;K&&K.length>0?ee(y.__webglFramebuffer[0],A):ee(y.__webglFramebuffer,A)}else if(W){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),fe(y.__webglDepthbuffer[K],A,!1);else{let le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Y)}}else{let K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),fe(y.__webglDepthbuffer,A,!1);else{let le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,y,W){let K=n.get(A);y!==void 0&&j(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Te(A)}function N(A){let y=A.texture,W=n.get(A),K=n.get(y);A.addEventListener("dispose",M);let le=A.textures,Y=A.isWebGLCubeRenderTarget===!0,ie=le.length>1;if(ie||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),Y){W.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[X]=[];for(let oe=0;oe<y.mipmaps.length;oe++)W.__webglFramebuffer[X][oe]=i.createFramebuffer()}else W.__webglFramebuffer[X]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)W.__webglFramebuffer[X]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ie)for(let X=0,oe=le.length;X<oe;X++){let pe=n.get(le[X]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Re(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let X=0;X<le.length;X++){let oe=le[X];W.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[X]);let pe=s.convert(oe.format,oe.colorSpace),J=s.convert(oe.type),be=v(oe.internalFormat,pe,J,oe.colorSpace,A.isXRRenderTarget===!0),re=Fe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,W.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),de(i.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps&&y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)j(W.__webglFramebuffer[X][oe],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe);else j(W.__webglFramebuffer[X],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let X=0,oe=le.length;X<oe;X++){let pe=le[X],J=n.get(pe),be=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(be=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,J.__webglTexture),de(be,pe),j(W.__webglFramebuffer,A,pe,i.COLOR_ATTACHMENT0+X,be,0),m(pe)&&d(be)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,K.__webglTexture),de(X,y),y.mipmaps&&y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)j(W.__webglFramebuffer[oe],A,y,i.COLOR_ATTACHMENT0,X,oe);else j(W.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,X,0);m(y)&&d(X),t.unbindTexture()}A.depthBuffer&&Te(A)}function we(A){let y=A.textures;for(let W=0,K=y.length;W<K;W++){let le=y[W];if(m(le)){let Y=x(A),ie=n.get(le).__webglTexture;t.bindTexture(Y,ie),d(Y),t.unbindTexture()}}}let Z=[],te=[];function he(A){if(A.samples>0){if(Re(A)===!1){let y=A.textures,W=A.width,K=A.height,le=i.COLOR_BUFFER_BIT,Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(A),X=y.length>1;if(X)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);let oe=A.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[pe]);let J=n.get(y[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,le,i.NEAREST),c===!0&&(Z.length=0,te.length=0,Z.push(i.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Z.push(Y),te.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[pe]);let J=n.get(y[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Fe(A){return Math.min(r.maxSamples,A.samples)}function Re(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Be(A){let y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function xe(A,y){let W=A.colorSpace,K=A.format,le=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==an&&W!==$i&&(ft.getTransfer(W)===St?(K!==Ln||le!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function Q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=L,this.setTextureCube=I,this.rebindTextures=Oe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Re}function Kv(i,e){function t(n,r=$i){let s,a=ft.getTransfer(r);if(n===jn)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===pr)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===Ln)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===zs)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===gu)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Wa||n===qa||n===Xa||n===ja)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Mc||n===Sc||n===wc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Tc||n===Ac)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ec)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Fc||n===Uc||n===Nc||n===kc||n===Oc||n===Bc||n===zc||n===Vc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vs||n===Gc||n===Hc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vs)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===qc||n===Xc||n===jc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:Jv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Gi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new Ou,d={},x=t.getContextAttributes(),v=null,_=null,S=[],R=[],M=new tt,P=null,T=new Wt;T.viewport=new vt;let w=new Wt;w.viewport=new vt;let E=[T,w],D=new tc,U=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let B=S[$];return B===void 0&&(B=new Ds,S[$]=B),B.getTargetRaySpace()},this.getControllerGrip=function($){let B=S[$];return B===void 0&&(B=new Ds,S[$]=B),B.getGripSpace()},this.getHand=function($){let B=S[$];return B===void 0&&(B=new Ds,S[$]=B),B.getHandSpace()};function H($){let B=R.indexOf($.inputSource);if(B===-1)return;let j=S[B];j!==void 0&&(j.update($.inputSource,$.frame,l||a),j.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",L);for(let $=0;$<S.length;$++){let B=R[$];B!==null&&(R[$]=null,S[$].disconnect(B))}U=null,C=null,m.reset();for(let $ in d)delete d[$];e.setRenderTarget(v),p=null,f=null,h=null,r=null,_=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",G),r.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,fe=null,ee=null;x.depth&&(ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=x.stencil?gr:As,fe=x.stencil?mr:pr);let Te={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Te),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new tn(f.textureWidth,f.textureHeight,{format:Ln,type:jn,depthTexture:new Br(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new tn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L($){for(let B=0;B<$.removed.length;B++){let j=$.removed[B],fe=R.indexOf(j);fe>=0&&(R[fe]=null,S[fe].disconnect(j))}for(let B=0;B<$.added.length;B++){let j=$.added[B],fe=R.indexOf(j);if(fe===-1){for(let Te=0;Te<S.length;Te++)if(Te>=R.length){R.push(j),fe=Te;break}else if(R[Te]===null){R[Te]=j,fe=Te;break}if(fe===-1)break}let ee=S[fe];ee&&ee.connect(j)}}let I=new V,O=new V;function k($,B,j){I.setFromMatrixPosition(B.matrixWorld),O.setFromMatrixPosition(j.matrixWorld);let fe=I.distanceTo(O),ee=B.projectionMatrix.elements,Te=j.projectionMatrix.elements,Oe=ee[14]/(ee[10]-1),N=ee[14]/(ee[10]+1),we=(ee[9]+1)/ee[5],Z=(ee[9]-1)/ee[5],te=(ee[8]-1)/ee[0],he=(Te[8]+1)/Te[0],Fe=Oe*te,Re=Oe*he,Be=fe/(-te+he),xe=Be*-te;if(B.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(xe),$.translateZ(Be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ee[10]===-1)$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Q=Oe+Be,A=N+Be,y=Fe-xe,W=Re+(fe-xe),K=we*N/A*Q,le=Z*N/A*Q;$.projectionMatrix.makePerspective(y,W,K,le,Q,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function q($,B){B===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(B.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let B=$.near,j=$.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(j=m.depthFar)),D.near=w.near=T.near=B,D.far=w.far=T.far=j,(U!==D.near||C!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,C=D.far),D.layers.mask=$.layers.mask|6,T.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let fe=$.parent,ee=D.cameras;q(D,fe);for(let Te=0;Te<ee.length;Te++)q(ee[Te],fe);ee.length===2?k(D,T,w):D.projectionMatrix.copy(T.projectionMatrix),de($,D,fe)};function de($,B,j){j===null?$.matrix.copy(B.matrixWorld):($.matrix.copy(j.matrixWorld),$.matrix.invert(),$.matrix.multiply(B.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return d[$]};let Ee=null;function Ie($,B){if(u=B.getViewerPose(l||a),g=B,u!==null){let j=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let fe=!1;j.length!==D.cameras.length&&(D.cameras.length=0,fe=!0);for(let N=0;N<j.length;N++){let we=j[N],Z=null;if(p!==null)Z=p.getViewport(we);else{let he=h.getViewSubImage(f,we);Z=he.viewport,N===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let te=E[N];te===void 0&&(te=new Wt,te.layers.enable(N),te.viewport=new vt,E[N]=te),te.matrix.fromArray(we.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(we.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Z.x,Z.y,Z.width,Z.height),N===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),fe===!0&&D.cameras.push(te)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let N=h.getDepthInformation(j[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(ee&&ee.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<j.length;N++){let we=j[N].camera;if(we){let Z=d[we];Z||(Z=new Ia,d[we]=Z);let te=h.getCameraImage(we);Z.sourceTexture=te}}}}for(let j=0;j<S.length;j++){let fe=R[j],ee=S[j];fe!==null&&ee!==void 0&&ee.update(fe,B,l||a)}Ee&&Ee($,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let me=new Vd;me.setAnimationLoop(Ie),this.setAnimationLoop=function($){Ee=$},this.dispose=function(){}}},Zr=new wn,$v=new Ye;function Qv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Mu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,x,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),b(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,x,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===gn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===gn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,Zr.copy(_),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),m.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(Zr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ex(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=r[x.id];_===void 0&&(g(x),_=u(x),r[x.id]=_,x.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(x,S);let R=e.render.frame;s[x.id]!==R&&(f(x),s[x.id]=R)}function u(x){let v=h();x.__bindingPointIndex=v;let _=i.createBuffer(),S=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let v=r[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let R=0,M=_.length;R<M;R++){let P=Array.isArray(_[R])?_[R]:[_[R]];for(let T=0,w=P.length;T<w;T++){let E=P[T];if(p(E,R,T,S)===!0){let D=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],C=0;for(let H=0;H<U.length;H++){let G=U[H],L=b(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+C,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,C),C+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,v,_,S){let R=x.value,M=v+"_"+_;if(S[M]===void 0)return typeof R=="number"||typeof R=="boolean"?S[M]=R:S[M]=R.clone(),!0;{let P=S[M];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return S[M]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(x){let v=x.uniforms,_=0,S=16;for(let M=0,P=v.length;M<P;M++){let T=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,E=T.length;w<E;w++){let D=T[w],U=Array.isArray(D.value)?D.value:[D.value];for(let C=0,H=U.length;C<H;C++){let G=U[C],L=b(G),I=_%S,O=I%L.boundary,k=I+O;_+=O,k!==0&&S-k<L.storage&&(_+=S-k),D.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=L.storage}}}let R=_%S;return R>0&&(_+=S-R),x.__size=_,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Qc=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ft;let R=0,M=0,P=null,T=-1,w=null,E=new vt,D=new vt,U=null,C=new Ve(0),H=0,G=t.width,L=t.height,I=1,O=null,k=null,q=new vt(0,0,G,L),de=new vt(0,0,G,L),Ee=!1,Ie=new kn,me=!1,$=!1,B=new Ye,j=new V,fe=new vt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Oe(){return P===null?I:1}let N=n;function we(F,se){return t.getContext(F,se)}try{let F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let se="webgl2";if(N=we(se,F),N===null)throw we(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Z,te,he,Fe,Re,Be,xe,Q,A,y,W,K,le,Y,ie,X,oe,pe,J,be,re,ye,Se,Le;function z(){Z=new vb(N),Z.init(),ye=new Kv(N,Z),te=new hb(N,Z,e,ye),he=new jv(N,Z),te.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),Fe=new yb(N),Re=new Fv,Be=new Yv(N,Z,he,Re,te,ye,Fe),xe=new db(_),Q=new bb(_),A=new E0(N),Se=new lb(N,A),y=new xb(N,A,Fe,Se),W=new Sb(N,y,A,Fe),J=new Mb(N,te,Be),X=new fb(Re),K=new Lv(_,xe,Q,Z,te,Se,X),le=new Qv(_,Re),Y=new Nv,ie=new Gv(Z),pe=new cb(_,xe,Q,he,W,p,c),oe=new qv(_,W,te),Le=new ex(N,Fe,te,he),be=new ub(N,Z,Fe),re=new _b(N,Z,Fe),Fe.programs=K.programs,_.capabilities=te,_.extensions=Z,_.properties=Re,_.renderLists=Y,_.shadowMap=oe,_.state=he,_.info=Fe}z();let ue=new Bu(_,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=Z.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Z.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(F){F!==void 0&&(I=F,this.setSize(G,L,!1))},this.getSize=function(F){return F.set(G,L)},this.setSize=function(F,se,ve=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=F,L=se,t.width=Math.floor(F*I),t.height=Math.floor(se*I),ve===!0&&(t.style.width=F+"px",t.style.height=se+"px"),this.setViewport(0,0,F,se)},this.getDrawingBufferSize=function(F){return F.set(G*I,L*I).floor()},this.setDrawingBufferSize=function(F,se,ve){G=F,L=se,I=ve,t.width=Math.floor(F*ve),t.height=Math.floor(se*ve),this.setViewport(0,0,F,se)},this.getCurrentViewport=function(F){return F.copy(E)},this.getViewport=function(F){return F.copy(q)},this.setViewport=function(F,se,ve,_e){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,se,ve,_e),he.viewport(E.copy(q).multiplyScalar(I).round())},this.getScissor=function(F){return F.copy(de)},this.setScissor=function(F,se,ve,_e){F.isVector4?de.set(F.x,F.y,F.z,F.w):de.set(F,se,ve,_e),he.scissor(D.copy(de).multiplyScalar(I).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(F){he.setScissorTest(Ee=F)},this.setOpaqueSort=function(F){O=F},this.setTransparentSort=function(F){k=F},this.getClearColor=function(F){return F.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(F=!0,se=!0,ve=!0){let _e=0;if(F){let ae=!1;if(P!==null){let Ne=P.texture.format;ae=Ne===_c||Ne===xc||Ne===vc}if(ae){let Ne=P.texture.type,He=Ne===jn||Ne===pr||Ne===Bs||Ne===mr||Ne===gc||Ne===bc,Ke=pe.getClearColor(),je=pe.getClearAlpha(),$e=Ke.r,et=Ke.g,Je=Ke.b;He?(g[0]=$e,g[1]=et,g[2]=Je,g[3]=je,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=$e,b[1]=et,b[2]=Je,b[3]=je,N.clearBufferiv(N.COLOR,0,b))}else _e|=N.COLOR_BUFFER_BIT}se&&(_e|=N.DEPTH_BUFFER_BIT),ve&&(_e|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),pe.dispose(),Y.dispose(),ie.dispose(),Re.dispose(),xe.dispose(),Q.dispose(),W.dispose(),Se.dispose(),Le.dispose(),K.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",We),ue.removeEventListener("sessionend",rt),ut.stop()};function ge(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let F=Fe.autoReset,se=oe.enabled,ve=oe.autoUpdate,_e=oe.needsUpdate,ae=oe.type;z(),Fe.autoReset=F,oe.enabled=se,oe.autoUpdate=ve,oe.needsUpdate=_e,oe.type=ae}function Me(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ce(F){let se=F.target;se.removeEventListener("dispose",ce),Ue(se)}function Ue(F){ne(F),Re.remove(F)}function ne(F){let se=Re.get(F).programs;se!==void 0&&(se.forEach(function(ve){K.releaseProgram(ve)}),F.isShaderMaterial&&K.releaseShaderCache(F))}this.renderBufferDirect=function(F,se,ve,_e,ae,Ne){se===null&&(se=ee);let He=ae.isMesh&&ae.matrixWorld.determinant()<0,Ke=un(F,se,ve,_e,ae);he.setMaterial(_e,He);let je=ve.index,$e=1;if(_e.wireframe===!0){if(je=y.getWireframeAttribute(ve),je===void 0)return;$e=2}let et=ve.drawRange,Je=ve.attributes.position,ht=et.start*$e,wt=(et.start+et.count)*$e;Ne!==null&&(ht=Math.max(ht,Ne.start*$e),wt=Math.min(wt,(Ne.start+Ne.count)*$e)),je!==null?(ht=Math.max(ht,0),wt=Math.min(wt,je.count)):Je!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,Je.count));let Ht=wt-ht;if(Ht<0||Ht===1/0)return;Se.setup(ae,_e,Ke,ve,je);let Lt,Et=be;if(je!==null&&(Lt=A.get(je),Et=re,Et.setIndex(Lt)),ae.isMesh)_e.wireframe===!0?(he.setLineWidth(_e.wireframeLinewidth*Oe()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(ae.isLine){let Ze=_e.linewidth;Ze===void 0&&(Ze=1),he.setLineWidth(Ze*Oe()),ae.isLineSegments?Et.setMode(N.LINES):ae.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else ae.isPoints?Et.setMode(N.POINTS):ae.isSprite&&Et.setMode(N.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Et.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Ze=ae._multiDrawStarts,Ot=ae._multiDrawCounts,bt=ae._multiDrawCount,Gn=je?A.get(je).bytesPerElement:1,ls=Re.get(_e).currentProgram.getUniforms();for(let Hn=0;Hn<bt;Hn++)ls.setValue(N,"_gl_DrawID",Hn),Et.render(Ze[Hn]/Gn,Ot[Hn])}else if(ae.isInstancedMesh)Et.renderInstances(ht,Ht,ae.count);else if(ve.isInstancedBufferGeometry){let Ze=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Ot=Math.min(ve.instanceCount,Ze);Et.renderInstances(ht,Ht,Ot)}else Et.render(ht,Ht)};function Ae(F,se,ve){F.transparent===!0&&F.side===Nt&&F.forceSinglePass===!1?(F.side=gn,F.needsUpdate=!0,ct(F,se,ve),F.side=mn,F.needsUpdate=!0,ct(F,se,ve),F.side=Nt):ct(F,se,ve)}this.compile=function(F,se,ve=null){ve===null&&(ve=F),d=ie.get(ve),d.init(se),v.push(d),ve.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(d.pushLight(ae),ae.castShadow&&d.pushShadow(ae))}),F!==ve&&F.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(d.pushLight(ae),ae.castShadow&&d.pushShadow(ae))}),d.setupLights();let _e=new Set;return F.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){let Ke=Ne[He];Ae(Ke,ve,ae),_e.add(Ke)}else Ae(Ne,ve,ae),_e.add(Ne)}),d=v.pop(),_e},this.compileAsync=function(F,se,ve=null){let _e=this.compile(F,se,ve);return new Promise(ae=>{function Ne(){if(_e.forEach(function(He){Re.get(He).currentProgram.isReady()&&_e.delete(He)}),_e.size===0){ae(F);return}setTimeout(Ne,10)}Z.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let De=null;function Pe(F){De&&De(F)}function We(){ut.stop()}function rt(){ut.start()}let ut=new Vd;ut.setAnimationLoop(Pe),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(F){De=F,ue.setAnimationLoop(F),F===null?ut.stop():ut.start()},ue.addEventListener("sessionstart",We),ue.addEventListener("sessionend",rt),this.render=function(F,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(se),se=ue.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,se,P),d=ie.get(F,v.length),d.init(se),v.push(d),B.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Ie.setFromProjectionMatrix(B,hi,se.reversedDepth),$=this.localClippingEnabled,me=X.init(this.clippingPlanes,$),m=Y.get(F,x.length),m.init(),x.push(m),ue.enabled===!0&&ue.isPresenting===!0){let Ne=_.xr.getDepthSensingMesh();Ne!==null&&At(Ne,se,-1/0,_.sortObjects)}At(F,se,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,k),Te=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Te&&pe.addToRenderList(m,F),this.info.render.frame++,me===!0&&X.beginShadows();let ve=d.state.shadowsArray;oe.render(ve,F,se),me===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=m.opaque,ae=m.transmissive;if(d.setupLights(),se.isArrayCamera){let Ne=se.cameras;if(ae.length>0)for(let He=0,Ke=Ne.length;He<Ke;He++){let je=Ne[He];rn(_e,ae,F,je)}Te&&pe.render(F);for(let He=0,Ke=Ne.length;He<Ke;He++){let je=Ne[He];kt(m,F,je,je.viewport)}}else ae.length>0&&rn(_e,ae,F,se),Te&&pe.render(F),kt(m,F,se);P!==null&&M===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),F.isScene===!0&&F.onAfterRender(_,F,se),Se.resetDefaultState(),T=-1,w=null,v.pop(),v.length>0?(d=v[v.length-1],me===!0&&X.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function At(F,se,ve,_e){if(F.visible===!1)return;if(F.layers.test(se.layers)){if(F.isGroup)ve=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(se);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Ie.intersectsSprite(F)){_e&&fe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(B);let He=W.update(F),Ke=F.material;Ke.visible&&m.push(F,He,Ke,ve,fe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Ie.intersectsObject(F))){let He=W.update(F),Ke=F.material;if(_e&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),fe.copy(F.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),fe.copy(He.boundingSphere.center)),fe.applyMatrix4(F.matrixWorld).applyMatrix4(B)),Array.isArray(Ke)){let je=He.groups;for(let $e=0,et=je.length;$e<et;$e++){let Je=je[$e],ht=Ke[Je.materialIndex];ht&&ht.visible&&m.push(F,He,ht,ve,fe.z,Je)}}else Ke.visible&&m.push(F,He,Ke,ve,fe.z,null)}}let Ne=F.children;for(let He=0,Ke=Ne.length;He<Ke;He++)At(Ne[He],se,ve,_e)}function kt(F,se,ve,_e){let ae=F.opaque,Ne=F.transmissive,He=F.transparent;d.setupLightsView(ve),me===!0&&X.setGlobalState(_.clippingPlanes,ve),_e&&he.viewport(E.copy(_e)),ae.length>0&&Xe(ae,se,ve),Ne.length>0&&Xe(Ne,se,ve),He.length>0&&Xe(He,se,ve),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function rn(F,se,ve,_e){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[_e.id]===void 0&&(d.state.transmissionRenderTarget[_e.id]=new tn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Xt:jn,minFilter:on,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Ne=d.state.transmissionRenderTarget[_e.id],He=_e.viewport||E;Ne.setSize(He.z*_.transmissionResolutionScale,He.w*_.transmissionResolutionScale);let Ke=_.getRenderTarget(),je=_.getActiveCubeFace(),$e=_.getActiveMipmapLevel();_.setRenderTarget(Ne),_.getClearColor(C),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Te&&pe.render(ve);let et=_.toneMapping;_.toneMapping=Zi;let Je=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),d.setupLightsView(_e),me===!0&&X.setGlobalState(_.clippingPlanes,_e),Xe(F,ve,_e),Be.updateMultisampleRenderTarget(Ne),Be.updateRenderTargetMipmap(Ne),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let wt=0,Ht=se.length;wt<Ht;wt++){let Lt=se[wt],Et=Lt.object,Ze=Lt.geometry,Ot=Lt.material,bt=Lt.group;if(Ot.side===Nt&&Et.layers.test(_e.layers)){let Gn=Ot.side;Ot.side=gn,Ot.needsUpdate=!0,mt(Et,ve,_e,Ze,Ot,bt),Ot.side=Gn,Ot.needsUpdate=!0,ht=!0}}ht===!0&&(Be.updateMultisampleRenderTarget(Ne),Be.updateRenderTargetMipmap(Ne))}_.setRenderTarget(Ke,je,$e),_.setClearColor(C,H),Je!==void 0&&(_e.viewport=Je),_.toneMapping=et}function Xe(F,se,ve){let _e=se.isScene===!0?se.overrideMaterial:null;for(let ae=0,Ne=F.length;ae<Ne;ae++){let He=F[ae],Ke=He.object,je=He.geometry,$e=He.group,et=He.material;et.allowOverride===!0&&_e!==null&&(et=_e),Ke.layers.test(ve.layers)&&mt(Ke,se,ve,je,et,$e)}}function mt(F,se,ve,_e,ae,Ne){F.onBeforeRender(_,se,ve,_e,ae,Ne),F.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ae.onBeforeRender(_,se,ve,_e,F,Ne),ae.transparent===!0&&ae.side===Nt&&ae.forceSinglePass===!1?(ae.side=gn,ae.needsUpdate=!0,_.renderBufferDirect(ve,se,_e,ae,F,Ne),ae.side=mn,ae.needsUpdate=!0,_.renderBufferDirect(ve,se,_e,ae,F,Ne),ae.side=Nt):_.renderBufferDirect(ve,se,_e,ae,F,Ne),F.onAfterRender(_,se,ve,_e,ae,Ne)}function ct(F,se,ve){se.isScene!==!0&&(se=ee);let _e=Re.get(F),ae=d.state.lights,Ne=d.state.shadowsArray,He=ae.state.version,Ke=K.getParameters(F,ae.state,Ne,se,ve),je=K.getProgramCacheKey(Ke),$e=_e.programs;_e.environment=F.isMeshStandardMaterial?se.environment:null,_e.fog=se.fog,_e.envMap=(F.isMeshStandardMaterial?Q:xe).get(F.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&F.envMap===null?se.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",ce),$e=new Map,_e.programs=$e);let et=$e.get(je);if(et!==void 0){if(_e.currentProgram===et&&_e.lightsStateVersion===He)return Gt(F,Ke),et}else Ke.uniforms=K.getUniforms(F),F.onBeforeCompile(Ke,_),et=K.acquireProgram(Ke,je),$e.set(je,et),_e.uniforms=Ke.uniforms;let Je=_e.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Je.clippingPlanes=X.uniform),Gt(F,Ke),_e.needsLights=Pt(F),_e.lightsStateVersion=He,_e.needsLights&&(Je.ambientLightColor.value=ae.state.ambient,Je.lightProbe.value=ae.state.probe,Je.directionalLights.value=ae.state.directional,Je.directionalLightShadows.value=ae.state.directionalShadow,Je.spotLights.value=ae.state.spot,Je.spotLightShadows.value=ae.state.spotShadow,Je.rectAreaLights.value=ae.state.rectArea,Je.ltc_1.value=ae.state.rectAreaLTC1,Je.ltc_2.value=ae.state.rectAreaLTC2,Je.pointLights.value=ae.state.point,Je.pointLightShadows.value=ae.state.pointShadow,Je.hemisphereLights.value=ae.state.hemi,Je.directionalShadowMap.value=ae.state.directionalShadowMap,Je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Je.spotShadowMap.value=ae.state.spotShadowMap,Je.spotLightMatrix.value=ae.state.spotLightMatrix,Je.spotLightMap.value=ae.state.spotLightMap,Je.pointShadowMap.value=ae.state.pointShadowMap,Je.pointShadowMatrix.value=ae.state.pointShadowMatrix),_e.currentProgram=et,_e.uniformsList=null,et}function yt(F){if(F.uniformsList===null){let se=F.currentProgram.getUniforms();F.uniformsList=qs.seqWithValue(se.seq,F.uniforms)}return F.uniformsList}function Gt(F,se){let ve=Re.get(F);ve.outputColorSpace=se.outputColorSpace,ve.batching=se.batching,ve.batchingColor=se.batchingColor,ve.instancing=se.instancing,ve.instancingColor=se.instancingColor,ve.instancingMorph=se.instancingMorph,ve.skinning=se.skinning,ve.morphTargets=se.morphTargets,ve.morphNormals=se.morphNormals,ve.morphColors=se.morphColors,ve.morphTargetsCount=se.morphTargetsCount,ve.numClippingPlanes=se.numClippingPlanes,ve.numIntersection=se.numClipIntersection,ve.vertexAlphas=se.vertexAlphas,ve.vertexTangents=se.vertexTangents,ve.toneMapping=se.toneMapping}function un(F,se,ve,_e,ae){se.isScene!==!0&&(se=ee),Be.resetTextureUnits();let Ne=se.fog,He=_e.isMeshStandardMaterial?se.environment:null,Ke=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:an,je=(_e.isMeshStandardMaterial?Q:xe).get(_e.envMap||He),$e=_e.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,et=!!ve.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Je=!!ve.morphAttributes.position,ht=!!ve.morphAttributes.normal,wt=!!ve.morphAttributes.color,Ht=Zi;_e.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let Lt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Et=Lt!==void 0?Lt.length:0,Ze=Re.get(_e),Ot=d.state.lights;if(me===!0&&($===!0||F!==w)){let Pn=F===w&&_e.id===T;X.setState(_e,F,Pn)}let bt=!1;_e.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ot.state.version||Ze.outputColorSpace!==Ke||ae.isBatchedMesh&&Ze.batching===!1||!ae.isBatchedMesh&&Ze.batching===!0||ae.isBatchedMesh&&Ze.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ze.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ze.instancing===!1||!ae.isInstancedMesh&&Ze.instancing===!0||ae.isSkinnedMesh&&Ze.skinning===!1||!ae.isSkinnedMesh&&Ze.skinning===!0||ae.isInstancedMesh&&Ze.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ze.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ze.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ze.instancingMorph===!1&&ae.morphTexture!==null||Ze.envMap!==je||_e.fog===!0&&Ze.fog!==Ne||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==X.numPlanes||Ze.numIntersection!==X.numIntersection)||Ze.vertexAlphas!==$e||Ze.vertexTangents!==et||Ze.morphTargets!==Je||Ze.morphNormals!==ht||Ze.morphColors!==wt||Ze.toneMapping!==Ht||Ze.morphTargetsCount!==Et)&&(bt=!0):(bt=!0,Ze.__version=_e.version);let Gn=Ze.currentProgram;bt===!0&&(Gn=ct(_e,se,ae));let ls=!1,Hn=!1,aa=!1,Bt=Gn.getUniforms(),Zn=Ze.uniforms;if(he.useProgram(Gn.program)&&(ls=!0,Hn=!0,aa=!0),_e.id!==T&&(T=_e.id,Hn=!0),ls||w!==F){he.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Bt.setValue(N,"projectionMatrix",F.projectionMatrix),Bt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Nn=Bt.map.cameraPosition;Nn!==void 0&&Nn.setValue(N,j.setFromMatrixPosition(F.matrixWorld)),te.logarithmicDepthBuffer&&Bt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Bt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,Hn=!0,aa=!0)}if(ae.isSkinnedMesh){Bt.setOptional(N,ae,"bindMatrix"),Bt.setOptional(N,ae,"bindMatrixInverse");let Pn=ae.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Bt.setValue(N,"boneTexture",Pn.boneTexture,Be))}ae.isBatchedMesh&&(Bt.setOptional(N,ae,"batchingTexture"),Bt.setValue(N,"batchingTexture",ae._matricesTexture,Be),Bt.setOptional(N,ae,"batchingIdTexture"),Bt.setValue(N,"batchingIdTexture",ae._indirectTexture,Be),Bt.setOptional(N,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Bt.setValue(N,"batchingColorTexture",ae._colorsTexture,Be));let $n=ve.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&J.update(ae,ve,Gn),(Hn||Ze.receiveShadow!==ae.receiveShadow)&&(Ze.receiveShadow=ae.receiveShadow,Bt.setValue(N,"receiveShadow",ae.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(Zn.envMap.value=je,Zn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&se.environment!==null&&(Zn.envMapIntensity.value=se.environmentIntensity),Hn&&(Bt.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&ai(Zn,aa),Ne&&_e.fog===!0&&le.refreshFogUniforms(Zn,Ne),le.refreshMaterialUniforms(Zn,_e,I,L,d.state.transmissionRenderTarget[F.id]),qs.upload(N,yt(Ze),Zn,Be)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(qs.upload(N,yt(Ze),Zn,Be),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Bt.setValue(N,"center",ae.center),Bt.setValue(N,"modelViewMatrix",ae.modelViewMatrix),Bt.setValue(N,"normalMatrix",ae.normalMatrix),Bt.setValue(N,"modelMatrix",ae.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let Pn=_e.uniformsGroups;for(let Nn=0,vl=Pn.length;Nn<vl;Nn++){let Ar=Pn[Nn];Le.update(Ar,Gn),Le.bind(Ar,Gn)}}return Gn}function ai(F,se){F.ambientLightColor.needsUpdate=se,F.lightProbe.needsUpdate=se,F.directionalLights.needsUpdate=se,F.directionalLightShadows.needsUpdate=se,F.pointLights.needsUpdate=se,F.pointLightShadows.needsUpdate=se,F.spotLights.needsUpdate=se,F.spotLightShadows.needsUpdate=se,F.rectAreaLights.needsUpdate=se,F.hemisphereLights.needsUpdate=se}function Pt(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(F,se,ve){let _e=Re.get(F);_e.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),Re.get(F.texture).__webglTexture=se,Re.get(F.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:ve,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,se){let ve=Re.get(F);ve.__webglFramebuffer=se,ve.__useDefaultFramebuffer=se===void 0};let sn=N.createFramebuffer();this.setRenderTarget=function(F,se=0,ve=0){P=F,R=se,M=ve;let _e=!0,ae=null,Ne=!1,He=!1;if(F){let je=Re.get(F);if(je.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(N.FRAMEBUFFER,null),_e=!1;else if(je.__webglFramebuffer===void 0)Be.setupRenderTarget(F);else if(je.__hasExternalTextures)Be.rebindTextures(F,Re.get(F.texture).__webglTexture,Re.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Je=F.depthTexture;if(je.__boundDepthTexture!==Je){if(Je!==null&&Re.has(Je)&&(F.width!==Je.image.width||F.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(F)}}let $e=F.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(He=!0);let et=Re.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(et[se])?ae=et[se][ve]:ae=et[se],Ne=!0):F.samples>0&&Be.useMultisampledRTT(F)===!1?ae=Re.get(F).__webglMultisampledFramebuffer:Array.isArray(et)?ae=et[ve]:ae=et,E.copy(F.viewport),D.copy(F.scissor),U=F.scissorTest}else E.copy(q).multiplyScalar(I).floor(),D.copy(de).multiplyScalar(I).floor(),U=Ee;if(ve!==0&&(ae=sn),he.bindFramebuffer(N.FRAMEBUFFER,ae)&&_e&&he.drawBuffers(F,ae),he.viewport(E),he.scissor(D),he.setScissorTest(U),Ne){let je=Re.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+se,je.__webglTexture,ve)}else if(He){let je=se;for(let $e=0;$e<F.textures.length;$e++){let et=Re.get(F.textures[$e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+$e,et.__webglTexture,ve,je)}}else if(F!==null&&ve!==0){let je=Re.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,ve)}T=-1},this.readRenderTargetPixels=function(F,se,ve,_e,ae,Ne,He,Ke=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Re.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&He!==void 0&&(je=je[He]),je){he.bindFramebuffer(N.FRAMEBUFFER,je);try{let $e=F.textures[Ke],et=$e.format,Je=$e.type;if(!te.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=F.width-_e&&ve>=0&&ve<=F.height-ae&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ke),N.readPixels(se,ve,_e,ae,ye.convert(et),ye.convert(Je),Ne))}finally{let $e=P!==null?Re.get(P).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(F,se,ve,_e,ae,Ne,He,Ke=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Re.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&He!==void 0&&(je=je[He]),je)if(se>=0&&se<=F.width-_e&&ve>=0&&ve<=F.height-ae){he.bindFramebuffer(N.FRAMEBUFFER,je);let $e=F.textures[Ke],et=$e.format,Je=$e.type;if(!te.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.bufferData(N.PIXEL_PACK_BUFFER,Ne.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ke),N.readPixels(se,ve,_e,ae,ye.convert(et),ye.convert(Je),0);let wt=P!==null?Re.get(P).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,wt);let Ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await md(N,Ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ne),N.deleteBuffer(ht),N.deleteSync(Ht),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,se=null,ve=0){let _e=Math.pow(2,-ve),ae=Math.floor(F.image.width*_e),Ne=Math.floor(F.image.height*_e),He=se!==null?se.x:0,Ke=se!==null?se.y:0;Be.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,ve,0,0,He,Ke,ae,Ne),he.unbindTexture()};let Zt=N.createFramebuffer(),cs=N.createFramebuffer();this.copyTextureToTexture=function(F,se,ve=null,_e=null,ae=0,Ne=null){Ne===null&&(ae!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=ae,ae=0):Ne=0);let He,Ke,je,$e,et,Je,ht,wt,Ht,Lt=F.isCompressedTexture?F.mipmaps[Ne]:F.image;if(ve!==null)He=ve.max.x-ve.min.x,Ke=ve.max.y-ve.min.y,je=ve.isBox3?ve.max.z-ve.min.z:1,$e=ve.min.x,et=ve.min.y,Je=ve.isBox3?ve.min.z:0;else{let $n=Math.pow(2,-ae);He=Math.floor(Lt.width*$n),Ke=Math.floor(Lt.height*$n),F.isDataArrayTexture?je=Lt.depth:F.isData3DTexture?je=Math.floor(Lt.depth*$n):je=1,$e=0,et=0,Je=0}_e!==null?(ht=_e.x,wt=_e.y,Ht=_e.z):(ht=0,wt=0,Ht=0);let Et=ye.convert(se.format),Ze=ye.convert(se.type),Ot;se.isData3DTexture?(Be.setTexture3D(se,0),Ot=N.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Be.setTexture2DArray(se,0),Ot=N.TEXTURE_2D_ARRAY):(Be.setTexture2D(se,0),Ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,se.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,se.unpackAlignment);let bt=N.getParameter(N.UNPACK_ROW_LENGTH),Gn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=N.getParameter(N.UNPACK_SKIP_PIXELS),Hn=N.getParameter(N.UNPACK_SKIP_ROWS),aa=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let Bt=F.isDataArrayTexture||F.isData3DTexture,Zn=se.isDataArrayTexture||se.isData3DTexture;if(F.isDepthTexture){let $n=Re.get(F),Pn=Re.get(se),Nn=Re.get($n.__renderTarget),vl=Re.get(Pn.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,Nn.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let Ar=0;Ar<je;Ar++)Bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,ae,Je+Ar),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(se).__webglTexture,Ne,Ht+Ar)),N.blitFramebuffer($e,et,He,Ke,ht,wt,He,Ke,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ae!==0||F.isRenderTargetTexture||Re.has(F)){let $n=Re.get(F),Pn=Re.get(se);he.bindFramebuffer(N.READ_FRAMEBUFFER,Zt),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,cs);for(let Nn=0;Nn<je;Nn++)Bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$n.__webglTexture,ae,Je+Nn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$n.__webglTexture,ae),Zn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pn.__webglTexture,Ne,Ht+Nn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pn.__webglTexture,Ne),ae!==0?N.blitFramebuffer($e,et,He,Ke,ht,wt,He,Ke,N.COLOR_BUFFER_BIT,N.NEAREST):Zn?N.copyTexSubImage3D(Ot,Ne,ht,wt,Ht+Nn,$e,et,He,Ke):N.copyTexSubImage2D(Ot,Ne,ht,wt,$e,et,He,Ke);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zn?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Ot,Ne,ht,wt,Ht,He,Ke,je,Et,Ze,Lt.data):se.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,Ne,ht,wt,Ht,He,Ke,je,Et,Lt.data):N.texSubImage3D(Ot,Ne,ht,wt,Ht,He,Ke,je,Et,Ze,Lt):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ne,ht,wt,He,Ke,Et,Ze,Lt.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ne,ht,wt,Lt.width,Lt.height,Et,Lt.data):N.texSubImage2D(N.TEXTURE_2D,Ne,ht,wt,He,Ke,Et,Ze,Lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,bt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Gn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),N.pixelStorei(N.UNPACK_SKIP_ROWS,Hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,aa),Ne===0&&se.generateMipmaps&&N.generateMipmap(Ot),he.unbindTexture()},this.initRenderTarget=function(F){Re.get(F).__webglFramebuffer===void 0&&Be.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Be.setTextureCube(F,0):F.isData3DTexture?Be.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Be.setTexture2DArray(F,0):Be.setTexture2D(F,0),he.unbindTexture()},this.resetState=function(){R=0,M=0,P=null,he.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function Ja(i){let e=new Set;return i.traverse(t=>{if(t.isMesh)for(let n of[].concat(t.material))e.add(n)}),[...e]}function Xd({toast:i,sound:e,changed:t,shadows:n,random:r=Math.random}={}){let s=[],a=new It,o=!1,c=!1;function l(p,{floatXZ:g,ceilingY:b,radius:m,surface:d="wood",room:x}){let v=p.position.clone(),_=p.quaternion.clone(),S=b-m-.08-v.y;if(!(S>0))return;let R=r()*2*Math.PI,M=new V(Math.cos(R),0,Math.sin(R)).normalize(),P=[];p.traverse(w=>{w.isMesh&&w.castShadow&&P.push(w)});let T={node:p,home:v,rest:_,axis:M,phase:R,top:S,dx:g?g[0]-v.x:0,dz:g?g[1]-v.z:0,room:x,surface:d,casters:P,lift:Ja(p).map(w=>w.uDynamicLift).filter(Boolean),speed:.35+r()*.65,angle:0,y:0,v:0,t:0,contact:!1,delay:r()*.6,landed:!1,done:!o};s.push(T),o&&(c=!0,u(T,!1),n?.())}function u(p,g){for(let b of p.casters)b.castShadow=g}function h(p){if(o!==p){o=p,c=!!s.length;for(let g of s)g.delay=r()*(p?.6:.32),g.done=g.contact=g.landed=!1,g.v=0,g.startY=g.y,g.startAngle=Math.atan2(Math.sin(g.angle),Math.cos(g.angle)),u(g,!1);n?.(),t?.(p),i?.(p?"Gravity Inverted \xB7 Press G to restore":"Gravity Restored"),e?.(p?"antigrav_on":"antigrav_off",null,.14)}}function f(p){if(!c)return!1;let g=!1;for(let b=0;b<s.length;b++){let m=s[b],d=m.node;if(m.done||(g=!0,d.userData.inspecting))continue;let x=p;if(m.delay>0){if(m.delay-=x,m.delay>0)continue;x=-m.delay}m.t+=x;let v=m.phase+m.t*.81;if(o&&m.contact){let M=Math.max(0,m.top-.026-.015*Math.sin(v*2));m.v+=((M-m.y)*45-m.v*9)*x,m.y=ke.clamp(m.y+m.v*x,0,m.top)}else{let M=o?1.85:-4.6;if(m.y+=(m.v+.5*M*x)*x,m.v+=M*x,o&&m.y>=m.top)m.y=m.top,m.v*=-.17,m.contact=!0;else if(!o&&m.y<=0&&(m.y=0,!m.landed&&m.startY>.04&&e?.({fabric:"rug",ceramic:"tile"}[m.surface]??"wood",d,.044,m.room),m.landed=!0,m.v*=.13,m.v<.11)){m.done=!0,d.position.copy(m.home),d.quaternion.copy(m.rest),m.angle=0;for(let P of m.lift)P.value=0;continue}}let _=Math.min(1,m.y/.65);o?m.angle=Math.PI*ke.smoothstep(m.y/m.top,0,.94):m.angle=m.startY?m.startAngle*ke.smoothstep(m.y,0,m.startY):0;let S=ke.smoothstep(m.y,0,Math.min(1.3,m.top));d.position.set(m.home.x+S*m.dx+.04*_*Math.sin(v),m.home.y+m.y,m.home.z+S*m.dz+.035*_*Math.cos(.83*v)),d.quaternion.copy(m.rest).multiply(a.setFromAxisAngle(m.axis,m.angle)),d.rotateY(_*(.47*Math.sin(v)+.68*Math.sin(m.t*m.speed)));let R=ke.smoothstep(Math.hypot(m.y,d.position.x-m.home.x,d.position.z-m.home.z),0,.25);for(let M=0;M<m.lift.length;M++)m.lift[M].value=R}if(!g){c=!1;for(let b of s)u(b,!0);n?.()}return!0}return{register:l,update:f,set:h,toggle:()=>h(!o),get inverted(){return o},get active(){return c}}}function jd({camera:i,onActive:e,shadows:t}){let n=new V,r=new V,s=new V,a=new It,o=new It,c=new wn,l,u,h,f,p,g,b,m,d,x,v=new Map,_=(E,D)=>{h+=E*.009,f=ke.clamp(f+D*.009,-Math.PI/2,Math.PI/2)},S=E=>{p=ke.clamp(p*E,.62,1.65)};function R(E,D){if(typeof document>"u")return;let U=u=document.createElement("div");U.setAttribute("role","dialog"),U.setAttribute("aria-modal","true"),U.setAttribute("aria-label",E),U.tabIndex=-1,U.style.cssText="position:fixed;inset:0;z-index:9999;touch-action:none;user-select:none;cursor:grab;outline:none;background:radial-gradient(ellipse,transparent 30%,#05050770);display:flex;align-items:flex-end;justify-content:center";let C=document.createElement("div");C.style.cssText="margin:0 14px max(6vh,env(safe-area-inset-bottom));padding:12px 26px;border:1px solid #ffffff30;border-radius:36px;background:#121214cf;backdrop-filter:blur(16px);color:white;text-align:center;font:500 14px/1.5 system-ui;pointer-events:none",C.textContent=[E,D].filter(Boolean).join(" \xB7 ");let H=document.createElement("div");H.style.cssText="font-size:12px;color:#fffc;font-weight:400",H.textContent="Drag to rotate \xB7 ESC or Click to put back",C.append(H),U.append(C),document.body.append(U),document.exitPointerLock?.(),U.focus({preventScroll:!0}),window.addEventListener("keydown",M,!0);let G=0;function L(){let[I,O]=v.values();return Math.max(1,Math.hypot(I.clientX-O.clientX,I.clientY-O.clientY))}U.onpointerdown=I=>{U.setPointerCapture(I.pointerId),v.set(I.pointerId,I),G=v.size>1?1/0:0,U.style.cursor="grabbing"},U.onpointermove=I=>{let O=v.get(I.pointerId);if(!O)return;let k=v.size===2&&L();if(v.set(I.pointerId,I),k)return S(L()/k);let q=I.clientX-O.clientX,de=I.clientY-O.clientY;G+=Math.hypot(q,de),_(q,de)},U.onpointercancel=U.onpointerup=I=>{v.delete(I.pointerId)&&(v.size||(U.style.cursor="grab"),I.type==="pointerup"&&G<5&&T())},U.onwheel=I=>{I.preventDefault(),S(Math.exp(-I.deltaY*.0015))}}function M(E){E.stopImmediatePropagation(),E.code==="Escape"&&(E.preventDefault(),T())}function P(E,{title:D=E?.name,subtitle:U,scale:C=1,rotation:H=[0,0,0]}={}){if(l||!E)return!1;E.updateWorldMatrix(!0,!0);let G=new dt().setFromObject(E,!0);if(G.isEmpty())return!1;G.getCenter(n);let L=G.getSize(s).length()*.5;E.worldToLocal(n);let I=[];E.traverse(k=>{k.isMesh&&k.castShadow&&(I.push(k),k.castShadow=!1)});let O=Ja(E).map(k=>[k,k.uDynamicLift?.value??0]);return l={node:E,mats:O,casters:I,scale:C,radius:L,position:E.position.clone(),q:E.quaternion.clone(),s:E.scale.clone(),closing:!1,orient:new It().setFromEuler(new wn(...H))},E.userData.inspecting=!0,d=x=g=b=h=f=0,p=m=1,e?.(!0),t?.(),R(D,U),!0}function T(){l&&(l.closing=!0)}function w(E){if(!l)return;let{node:D,q:U,s:C,position:H,radius:G,mats:L,closing:I,orient:O}=l,k=I?0:1,q=17,de=x+q*(d-k),Ee=Math.exp(-q*E);if(d=k+(d-k+de*E)*Ee,x=(x-q*de*E)*Ee,I&&d<5e-4){D.position.copy(H),D.quaternion.copy(U),D.scale.copy(C);for(let[j,fe]of L)j.uDynamicLift&&(j.uDynamicLift.value=fe),j.uInspect&&(j.uInspect.value=0);for(let j of l.casters)j.castShadow=!0;delete D.userData.inspecting,l=null,v.clear(),u&&(window.removeEventListener("keydown",M,!0),u.remove(),u=null),t?.(),e?.(!1);return}g=ke.damp(g,f,18,E),b=ke.damp(b,h,18,E),m=ke.damp(m,p,16,E);let Ie=.66,me=Ie*Math.tan(i.getEffectiveFOV()*Math.PI/360)*Math.min(1,i.aspect),$=Math.min(Ie*.74,me*.7*l.scale*m)/Math.max(G,1e-4);i.localToWorld(r.set(0,0,-Ie)),i.getWorldQuaternion(o),D.parent&&(D.parent.worldToLocal(r),o.premultiply(D.parent.getWorldQuaternion(a).invert())),o.multiply(a.setFromEuler(c.set(g,b,0,"YXZ"))).multiply(O),D.scale.copy(C).multiplyScalar(ke.lerp(1,$,d)),D.quaternion.copy(U).slerp(o,d),s.copy(n).multiply(C).applyQuaternion(U).add(H),D.position.lerpVectors(s,r,d).sub(s.copy(n).multiply(D.scale).applyQuaternion(D.quaternion));let B=ke.smoothstep(D.position.distanceTo(H),0,.25);for(let[j,fe]of L)j.uDynamicLift&&(j.uDynamicLift.value=Math.max(fe,B)),j.uInspect&&(j.uInspect.value=d)}return{open:P,close:T,update:w,rotate:_,magnify:S,get active(){return!!l}}}function Yd(i,e,t){let n=new dt().setFromObject(i),r=new _t({uniforms:{t,center:{value:n.getCenter(new V)},span:{value:n.getSize(new V).x}},transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0,vertexShader:`
      uniform vec3 center; uniform float span;
      varying vec2 coord;
      void main(){
        coord=${e?"((modelMatrix*vec4(position,1.)).xz-center.xz)/span+.5":"vec2(uv.x,1.-uv.y)"};
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float t;
      varying vec2 coord;
      void main(){
        ${e?`
          float r=length(coord-.5)*2.;
          float crest=pow(.5+.5*cos(22.*r-t*8.),7.);
          float a=crest*(1.-smoothstep(.18,1.,r))*.52;
        `:`
          float phase=coord.y*32.+t*17.;
          float glint=sin(coord.x*37.699+sin(phase*.31)*.55);
          float a=.19+.33*pow(.5+.5*glint,6.)+.07*sin(phase+glint*2.);
        `}
        gl_FragColor=vec4(.68,.86,1.,a);
        #include <colorspace_fragment>
      }`});i.traverse(s=>{s.isMesh&&(s.material=r,s.castShadow=!1,s.userData.glass=!0)})}function Kd(i,e,t){let n=new Ba,r=new Tn(1,1);n.index=r.index,n.attributes=r.attributes,n.instanceCount=12;let s=new _t({uniforms:{t},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float t;
      varying vec2 coord;
      varying float age;
      void main(){
        float i=float(gl_InstanceID);
        age=fract(t*(.38+.07*sin(i))+i/12.);
        float turn=i*2.4+age*1.8;
        vec3 p=vec3(cos(turn),0.,sin(turn))*(.019+.043*age);
        p.y=age*.32;
        vec4 v=modelViewMatrix*vec4(p,1.);
        v.xy+=position.xy*vec2(.065,.14)*(.6+age);
        coord=uv-.5;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 coord;
      varying float age;
      void main(){
        vec2 q=coord;
        q.x+=.13*sin(q.y*7.+age*10.);
        float a=.22*exp(-18.*dot(q,q))*sin(age*3.14159);
        gl_FragColor=vec4(.90,.94,1.,a);
        #include <colorspace_fragment>
      }`}),a=new gt(n,s);return a.position.copy(e),a.userData.glass=!0,a.userData.eggDynamic=!0,a.visible=!1,a.frustumCulled=!1,i.add(a),a}function Jd(i,e,t){let n=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"/fairy",i.onBeforeCompile=function(s,a){n.call(this,s,a),s.uniforms.fairyTime=e,s.uniforms.fairyMode=t,s.vertexShader=`varying vec3 bulbAt;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
bulbAt=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`varying vec3 bulbAt; uniform float fairyTime, fairyMode;
`+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float p=dot(bulbAt,vec3(8.7,11.2,7.1));
        if(fairyMode==1.){
          float twinkle=pow(.5+.5*sin(p+fairyTime*3.+.55*sin(p*2.+fairyTime)),4.);
          totalEmissiveRadiance*=mix(vec3(.25,.32,.52),vec3(1.5,2.1,3.8),twinkle);
        } else if(fairyMode==2.){
          totalEmissiveRadiance*=vec3(1.,.64,.32)*(.72+.16*sin(p+fairyTime*6.)+.12*sin(p*1.7+fairyTime*13.));
        }`)},i.needsUpdate=!0}function Zd(i,e){let t=i?.masterNode?.();if(!t||!e)return;let n=t.context,r=n.currentTime,s=n.createGain(),a=n.createPanner(),o=e.getWorldPosition(new V);a.positionX.value=o.x,a.positionY.value=o.y,a.positionZ.value=o.z,s.connect(a).connect(t),s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(.022,r+.65),s.gain.exponentialRampToValueAtTime(1e-5,r+7.9);for(let c of[50,57,61,64,69])for(let l of[-4,4]){let u=n.createOscillator();u.frequency.value=440*2**((c-69)/12),u.detune.value=l,u.connect(s),u.start(r),u.stop(r+8)}}function $d(i){let e=i.onBeforeCompile,t=i.customProgramCacheKey();i.customProgramCacheKey=()=>t+"/studio",i.onBeforeCompile=function(n,r){e.call(this,n,r),n.uniforms.uInspect=i.uInspect,n.fragmentShader=`uniform float uInspect;
`+n.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float keyLight=max(0.,dot(geometryNormal,normalize(vec3(-.57,.74,.8))));
        float rim=pow(1.-saturate(dot(geometryNormal,geometryViewDir)),3.);
        reflectedLight.indirectDiffuse+=uInspect*material.diffuseColor*(vec3(.14)+vec3(.48,.43,.37)*keyLight);
        reflectedLight.indirectSpecular+=uInspect*material.specularColor*
          (vec3(.58,.71,.88)*rim+vec3(.38,.35,.30)*pow(keyLight,8.));`)}}var tx="water_tap fridge_chime microwave_hum microwave_ding toaster_pop simmer_loop fan_hum printer_step shredder antigrav_on antigrav_off globe_spin gift_chime vinyl_drop tardis_warp";function tp(i,e="audio/"){for(let t of tx.split(" "))i.audio.clips[t]=[e+t+".wav"]}var Qd={hallEasterBunny:["Golden Collectible Bunny","A gift from the Hall"],officeGlobeSpin:["Vintage World Globe","23.5\xB0 axial tilt"],printerPostcard:["Greetings from New York","Apartment postcard"],zerog_kitchen_enamel_pot:["Enamel Dutch Oven","Kitchen"],zerog_living_pillow_geo:["Mid-Century Pillow","Mid-century textile"],zerog_living_plush_bear:["Plush Bear","Living room"],zerog_music_piano_bowl:["Turned Piano Bowl","Music room"],zerog_office_binoculars:["Vintage Binoculars","Manhattan"],zerog_office_bull:["Desk Bull","Office"]},Ys={faucetHandle:"Turn On Faucet",fridgeDoor:"Open Fridge",microwaveDoor:"Open Microwave",microwaveStart:"Run Microwave \xB7 10s",toasterLever:"Pop Toast",stoveBurner:"Simmer Pot",potLid:"Lift Lid",xmas_tree_fairy_lights:"Cycle Tree Lights",hallGiftLid:"Open Gift Box",hallCredenzaL:"Open Credenza",hallCredenzaR:"Open Credenza",pianoDemo:"Play Satie Demo",tardisPoster:"Invert Gravity (G)",daw:"Play Studio Loop",bedroomFanBlades:"Cycle Fan Speed",printer:"Print NYC Postcard",closetDoorL:"Open Closet",closetDoorR:"Open Closet",bedroomShadeL:"Roll Shade",bedroomShadeR:"Roll Shade",officeFanBlades:"Toggle Desk Fan",officeGlobeSpin:"Spin Globe \xB7 F Inspect",shredderPaper:"Shred Memo",zerog_office_binoculars:"Telephoto \xB7 F Inspect"},ep={deskFanPick:"officeFanBlades",fanHub:"bedroomFanBlades",treePick:"xmas_tree_fairy_lights",potPick:"stoveBurner",tapPick:"faucetHandle",hallGiftBase:"hallGiftLid",zerog_kitchen_toaster_body:"toasterLever",toasterToast:"toasterLever",potSimmer:"stoveBurner",studioMidi:"daw",studioMonitor:"daw",printerSlot:"printer",xmas_tree_star:"xmas_tree_fairy_lights"},nx={nyc_office:[["deskFanPick","officeFanBlades",[-2.051,.79,4.361],[.23,.23,.21]]],nyc_living_room:[["treePick","xmas_tree_fairy_lights",[-5.13,1.19,-2.12],[.59,1.49,.62]]],nyc_music_bedroom:[["tardisPoster","tardisGlow",[-7.757,2.012,3.553],[.008,.817,.545]],["pianoDemo","pianoKeyGlow",[-4.899,.902,2.649],[.035,.069,1.36]]],nyc_kitchen_dining:[["potPick","potLid",[-13.33,.997,.368],[.235,.116,.235]],["tapPick","faucetHandle",[-13.08,1.014,1.806],[.11,.18,.09]],["microwaveStart","microwaveDoor",[-13.464,1.598,.242],[.032,.37,.138]]],nyc_bedroom:[["fanHub","bedroomFanBlades",[1.78,2.537,-5.284],[.29,.27,.29]],["printer","printerPostcard",[3.678,.621,-4.014],[.345,.397,.423]]]},ix=["Warm Classic","Starlight Twinkle","Cozy Candle Flicker","Off"],rx={nyc_living_room:3.09764,nyc_office:2.7685,nyc_bedroom:2.78964,nyc_music_bedroom:2.99453,nyc_kitchen_dining:2.9046},np=[0,1,0],sx=new V(...np),Vu=2*Math.PI,Ks=(i,e=0,t=1)=>ke.smoothstep(i,e,t),vr=[];for(let i=0;i<10;i++){let e=i*3,t=i%2===0;vr.push([e,t?43:38,.41]),(t?[59,62,66]:[57,61,66]).forEach((r,s)=>vr.push([e+1+s*.019,r,.32+s*.038]))}[78,81,79,78,73,71,73,74,69].forEach((i,e)=>vr.push([13+e,i,.59-.014*e]));vr.sort((i,e)=>i[0]-e[0]);function ax(i,e,t){let n=new di(1,1,1),r=new Hi(n,new nn({color:16760169,transparent:!0,opacity:.76,depthWrite:!1}),16);r.userData.glass=r.userData.eggDynamic=!0,r.frustumCulled=!1,r.visible=!1,i.add(r);let s=new Ye,a=new Map,[o,c]=e;return{play(l){a.set(l,0)},update(l){if(!a.size)return;let u=0;for(let[h,f]of a){if(f>.57){a.delete(h);continue}a.set(h,f+l);let p=h-21,g=p%12,b=Math.floor(p/12)*7+[0,.5,1,2,2.5,3,3.5,4,5,5.5,6,6.5][g],m=b%1!==0,d=o+(b+.5)*(c-o)/52,x=(m?.092:.135)*(1-Ks(f,.26,.57)),v=t?.[h-21];if(v?(s.makeScale(...v.size).setPosition(...v.center),s.elements[0]*=1-Ks(f,.26,.57)):(s.makeScale(x,.001,m?.012:.019),s.setPosition(-5.028+(d-o)*.021+(m?.021:0),m?.711:.693,d)),r.setMatrixAt(u++,s),u===16)break}r.count=u,r.visible=u>0,r.instanceMatrix.needsUpdate=!0}}}function ip({camera:i,audio:e,lights:t,screens:n,player:r,input:s,toast:a,shadows:o,invalidate:c,manifest:l=[],piano:u,keyPositions:h,setFov:f,random:p}={}){let g=new Map,b=new Map,m=new Map,d={value:0},x={value:0},v={tree:0,fan:0,deskFan:!1,microwave:0,toaster:0,printed:!1,demo:!1,zoom:!1,water:!1,simmer:!1,gift:!1,fridge:!1},_=0,S,R,M,P,T,w,E=0,D=0,U=0,C=0,H=0,G=!1,L=0,I=0,O=0,k=0,q=Q=>g.get(Q),de=Q=>q(Q)?.node;function Ee(Q,A,y=.12,W,K=!1){let le=typeof A=="string"?de(A):A;if(!(!le&&!i))return e?.play?.(Q,le??i,new V,{room:W,volume:y,loop:K})}function Ie(Q,A,y,W=.075,K=1){let le=b.get(Q);if(le)y?(le.rate=K,le.voice?.source.playbackRate.setTargetAtTime(K,le.voice.source.context.currentTime,.2)):(b.delete(Q),le.voice&&me(le.voice));else if(y){let Y={rate:K};b.set(Q,Y),Promise.resolve(Ee(A,Q,W,q(Q)?.room,!0)).then(ie=>{if(ie){if(b.get(Q)!==Y)return me(ie);Y.voice=ie,ie.source.playbackRate.value=Y.rate}})}}function me(Q){Q.volume=0,Q.source.stop(Q.source.context.currentTime+.4)}let $=Xd({toast:a,sound:Ee,shadows:o,random:p,changed:Q=>{P&&(P.checked=Q)}}),B=jd({camera:i,shadows:o,onActive:Q=>{Q&&(r?.interrupt(),r?.keys.clear(),s?.reset()),c?.()}});function j(Q,A){A.updateWorldMatrix(!0,!0);let y=new Map,W=new Map,K=[],le=[];A.traverse(Y=>{if(Y.parent?.name.startsWith("zerog_")&&!Y.userData.part)return;Y.name&&y.set(Y.name,Y);let ie=Y.material?.name;ie==="Xmas Fairy Glow"&&y.set("xmas_tree_fairy_lights",Y),ie==="Xmas Star Glow"&&y.set("xmas_tree_star",Y),(ie==="Evergreen"||ie==="Evergreen.001")&&K.push(Y);let X=Y.userData.egg??Y.name;X==="pianoKeyGlow"&&(Y.visible=!1,Y.userData.glass=!0,g.set(X,{node:Y})),(Ys[X]||Qd[X]||ep[X]||Y.userData.inspectable||Y.userData.zerog||X.startsWith("zerog_")||/^(faucetWater|faucetRipple|fridgeInterior|fridgeLight|microwaveLight|microwavePlate|toasterCoils|toasterToast|xmas_tree_star|turntableArm|turntableLed|tardisGlow)$/.test(X))&&W.set(X,{id:X,node:Y.name,...Y.userData})});for(let Y of["xmas_tree_fairy_lights","xmas_tree_star"])y.has(Y)&&!W.has(Y)&&W.set(Y,{id:Y});for(let[Y,ie,X,oe]of nx[Q]??[]){if(!y.has(ie)||y.has(Y))continue;let pe=new gt(new di(...oe),new nn({visible:!1}));pe.name=Y,pe.position.fromArray(X),A.add(pe),y.set(Y,pe),W.set(Y,{id:Y})}for(let Y of l){if(Y.room&&Y.room!==Q)continue;let ie=Y.id??Y.node;ie!==Y.node&&W.delete(Y.node),W.set(ie,{...W.get(ie),...Y,id:ie})}for(let[Y,ie]of W){let X=y.get(ie.node??Y)??y.get(xt.sanitizeNodeName(ie.node??Y));if(!X||g.has(Y)||Y==="pianoKeyGlow")continue;let oe=new dt().setFromObject(X);if(oe.isEmpty())continue;let pe=oe.getCenter(new V),J=new pn;A.add(J),J.position.copy(pe),ie.pivot||ie.restCenter?J.position.fromArray(ie.pivot??ie.restCenter):X.userData.part===Y&&X.position.lengthSq()&&J.position.copy(X.position),J.attach(X);let be=ie.zerog??Y.startsWith("zerog_"),re=Ja(J),[ye,Se]=Qd[Y]??[],Le=ie.inspectable??!!ye,z=Le?{title:ye??ie.label??Y,subtitle:Se,...Le===!0?ie:Le}:null;if(z||be||ie.travel||ie.displacement)for(let ce of re)ce.uDynamicLift={value:0},ce.uInspect={value:0},z&&!ce.lightMap&&ce.isMeshStandardMaterial&&$d(ce);Y==="printerPostcard"&&(z.scale=1.38),(Y==="zerog_living_pillow_geo"||Y==="zerog_living_plush_bear")&&(z.rotation=[0,-1.42,0]),Y==="hallEasterBunny"&&(z.rotation=[.4,-.25,0]),Y==="officeGlobeSpin"&&(z.scale=1.67),Y==="hallEasterBunny"&&(z.title="Golden Bunny");let ue=ie.action??ep[Y]??Y,ge=Ys[ue]??(z?"Inspect \xB7 "+z.title:null);ge&&(J.userData.action={kind:"egg",id:Y,room:Q,label:ge});let Ce=ie.axis??(Y==="officeGlobeSpin"?[.39875,.91706,0]:Y==="officeFanBlades"?[0,0,1]:np),Me={...ie,id:Y,node:J,room:Q,mats:re,info:z,action:ue,axis:new V(...Ce).normalize(),home:J.position.clone(),value:0,angle:0};if(g.set(Y,Me),J.traverse(ce=>{ce.isMesh&&(ce.userData.eggDynamic=!0,ce.userData.glass=!ge)}),be){let ce=ie.radius??oe.getSize(new V).length()*.5,Ue=ie.surface??(/bear|pillow|throw|towel|plush/.test(Y)?"fabric":/mug|pot|plate|glass/.test(Y)?"ceramic":"wood"),ne=ie.ceilingY??(Y.startsWith("zerog_hall_")?2.90461:rx[Q]);le.push({n:J,room:Q,radius:ce,ceilingY:ne,surface:Ue,carry:ie.carry,floatXZ:ie.floatXZ})}if((Y==="faucetWater"||Y==="faucetRipple")&&(Yd(J,Y==="faucetRipple",d),J.visible=v.water),Y==="xmas_tree_fairy_lights"){let ce=re.filter(Ue=>/fairy glow/i.test(Ue.name));for(let Ue of ce.length?ce:re)Jd(Ue,d,x)}if(Y==="stoveBurner"){let ce=ie.steamOrigin?new V(...ie.steamOrigin):pe.clone().addScaledVector(sx,.17);R=Kd(A,ce,d)}if(["fridgeLight","microwaveLight","toasterCoils","stoveBurner","turntableLed","tardisGlow"].includes(Y)&&ee(Y,0),Y==="microwaveDoor"){let ce=new gt(new Tn(.42,.21),new pi({color:3221798,roughness:.23,transparent:!0,opacity:1,side:Nt,forceSinglePass:!0}));ce.rotation.y=Math.PI/2,ce.position.set(.006,-.021,-.3055),ce.userData.glass=ce.userData.eggDynamic=!0,J.add(ce),Me.pane=ce.material;for(let Ue of re){if(Ue.name==="MetalChrome")continue;let ne=Ue.customProgramCacheKey(),Ae=Ue.onBeforeCompile;Ue.customProgramCacheKey=()=>ne+"/microwaveWindow",Ue.onBeforeCompile=(De,Pe)=>{Ae.call(Ue,De,Pe),De.vertexShader=`varying vec3 atDoor;
`+De.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
atDoor=position;`),De.fragmentShader=`varying vec3 atDoor;
`+De.fragmentShader.replace("void main() {",`void main() {
              if(abs(atDoor.z-.617)<.209&&abs(atDoor.y-1.579)<.104)discard;`)}}}if(Y==="fridgeInterior")for(let ce of re)ce.userData.bakedGI&&(ce.emissiveIntensity=.08);if(Y==="toasterCoils"&&(J.position.y+=.006,J.visible=!1),Y==="tardisGlow"){let ce=new gt(new Tn(.59,.87),new _t({uniforms:{strength:{value:0}},transparent:!0,depthWrite:!1,blending:Wr,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float strength;
          void main(){vec2 d=(.5-abs(v-.5))*vec2(.59,.87);
          float edge=min(d.x,d.y);
          gl_FragColor=vec4(.02,.59,1.,strength*smoothstep(0.,.026,edge)*(.09+.9*exp(-32.*abs(edge-.03))));}`}));ce.rotation.y=Math.PI/2+.006,ce.position.set(.009,0,0),ce.userData.glass=!0,J.add(ce),S=ce.material.uniforms.strength,J.visible=!1,X.visible=!0;for(let Ue of re)Ue.opacity=.82,Ue.depthWrite=!1,Ue.transparent=!0}Y==="hallEasterBunny"&&fe(Y,!0),Y==="turntableLed"&&J.scale.setScalar(1.45),["fridgeInterior","fridgeLight","hallCredenzaInterior","microwavePlate","printerPostcard"].includes(Y)&&(J.visible=!1)}for(let Y of le){if(Y.carry)for(let ie of Y.carry){let X=q(ie);X&&(Y.n.attach(X.node),X.home.copy(X.node.position))}$.register(Y.n,Y)}if(de("xmas_tree_fairy_lights"))for(let Y of K)Y.userData.action=de("xmas_tree_fairy_lights").userData.action;u?.room===Q&&!M&&(M=ax(A,u.keyRange,h))}function fe(Q,A){de(Q)?.traverse(y=>{y.isMesh&&(y.visible=!A)}),c?.()}function ee(Q,A,y=16755288){let W=q(Q);if(W)for(let K of W.mats)K.emissive&&(K.emissive.set(y),K.emissiveIntensity=A)}function Te(Q,A){!Q||Q.node.userData.inspecting||(Q.angle=A%Vu,Q.node.quaternion.setFromAxisAngle(Q.axis,Q.angle))}function Oe(Q,A,y=0,W=0){let K=q(Q);if(!K||K.node.userData.inspecting)return;K.value=A;let le=K.displacement??K.travel??W;if(K.scaleY!=null){K.node.scale.y=ke.lerp(1,K.scaleY,A);return}Array.isArray(le)?K.node.position.copy(K.home).addScaledVector(K.delta??=new V(...le),A):le&&K.node.position.copy(K.home).addScaledVector(K.axis,le*A);let Y=K.openAngle??y;Y&&Te(K,Y*A);let ie=K.node.position.distanceTo(K.home);if((ie||le)&&!($.active&&K.node.parent===de("zerog_kitchen_toaster_body")))for(let X of K.mats)X.uDynamicLift&&(X.uDynamicLift.value=Ks(ie,0,.25))}function N(Q,A,y,W=0){let K=q(Q);K&&m.set(Q,{from:K.value,to:Number(A),angle:y,travel:W,t:0})}function we(Q){v.microwave=Q,q("microwaveDoor").pane.opacity=Q?.26:1,de("microwavePlate").visible=!!Q||v.door,ee("microwaveLight",Q?3:0);for(let A of["microwaveInterior","microwavePlate"])for(let y of q(A).mats)y.emissive.copy(y.color).multiply(new Ve(1,.71,.39)),y.emissiveIntensity=Q?.66:0;Ie("microwaveDoor","microwave_hum",Q>0,.054)}function Z(){v.zoom=!v.zoom,v.zoom&&(w=r?.fov??i?.fov??68);let Q=v.zoom?24:w;f?f(Q):i&&(i.fov=Q,i.updateProjectionMatrix()),!(typeof document>"u")&&(T||(T=document.createElement("div"),T.style.cssText="position:fixed;inset:0;pointer-events:none;background:#020207ca;mask:radial-gradient(circle at 37% 50%,transparent 30vmin,black 48vmin),radial-gradient(circle at 63% 50%,transparent 30vmin,black 48vmin);mask-composite:intersect;transition:opacity .24s;opacity:0",document.body.append(T)),T.style.opacity=v.zoom?"1":"0",v.zoom&&a?.("Telephoto \xB7 ESC to exit"))}function te(Q,A=!1){let y=q(Q);if(!y||B.active||(_++,Q==="hallEasterBunny"&&!v.gift))return!1;if(Q==="printerPostcard"&&!v.printed&&de("printer"))return te("printer");if(y.info&&(A||!Ys[y.action])&&(Q!=="printerPostcard"||v.printed))return B.open(y.node,y.info);switch(y.action){case"faucetHandle":v.water=!v.water,N("faucetHandle",v.water,-.67);for(let W of["faucetWater","faucetRipple"])de(W)&&(de(W).visible=v.water);Ie("faucetHandle","water_tap",v.water,.15);break;case"fridgeDoor":v.fridge=!v.fridge,de("fridgeInterior").visible=de("fridgeLight").visible=!0,N(Q,v.fridge,1.55),ee("fridgeLight",v.fridge?4:0,16768949);for(let W of q("fridgeInterior").mats)W.userData.bakedGI&&(W.emissive.copy(W.color).multiply(new Ve(1,.8,.54)),W.emissiveIntensity=v.fridge?.8:.08);Ie(Q,"microwave_hum",v.fridge,.035,.66),Ee(v.fridge?"fridge_chime":"cabinet_close",Q,.095);break;case"microwaveDoor":case"microwaveStart":v.door=y.action==="microwaveDoor"&&!v.door,N("microwaveDoor",v.door,-1.56),we(v.door?0:10);break;case"toasterLever":v.toaster||(L=0,v.toaster=4,N("toasterLever",!0,0,-.036),N("toasterToast",!1,0,.055),de("toasterCoils").visible=!0,ee("toasterCoils",9,16726277),ee("toasterToast",.17,16729860),Ee("click",Q));break;case"potLid":v.lid=!v.lid,N(Q,v.lid,-.32,.096);break;case"stoveBurner":v.simmer=!v.simmer,v.lid=v.simmer,N("potLid",v.lid),ee("stoveBurner",v.simmer?2.6:0,16729360),R&&(R.visible=v.simmer),Ie("stoveBurner","simmer_loop",v.simmer,.11);break;case"xmas_tree_fairy_lights":{v.tree=x.value=(v.tree+1)%4;let W=t?.fixtures?.xmas;W?W.override=[null,.93,.66,0][v.tree]:ee("xmas_tree_fairy_lights",[3,4,3,0][v.tree]),W||ee("xmas_tree_star",[2.4,3,1.8,0][v.tree]),a?.(ix[v.tree]),Ee("gift_chime",Q,.067);break}case"hallGiftLid":v.gift=!v.gift,N("hallGiftLid",v.gift,-.52,y.openAngle==null?.21:0),fe("hallEasterBunny",!v.gift),Ee(v.gift?"gift_chime":"cabinet_close",Q);break;case"hallCredenzaL":case"hallCredenzaR":case"closetDoorL":case"closetDoorR":{let W=y.action.slice(0,-1);v[W]=!v[W],W==="hallCredenza"&&(de("hallCredenzaInterior").visible=!0),N(W+"L",v[W],1.44),N(W+"R",v[W],-1.44),Ee(v[W]?"cabinet":"cabinet_close",Q);break}case"bedroomShadeL":case"bedroomShadeR":v[Q]=!v[Q],N(Q,v[Q],0,1.05);break;case"pianoDemo":v.demo=!v.demo,E=D=0;break;case"tardisPoster":k=1.65,de("tardisGlow")&&(de("tardisGlow").visible=!0),Ee("tardis_warp",Q,.15),$.toggle();break;case"daw":n?.startDAW?.(),Zd(e,y.node);break;case"bedroomFanBlades":v.fan=(v.fan+1)%4,Ie("bedroomFanBlades","fan_hum",!!v.fan,.082,[0,.64,.96,1.31][v.fan]),a?.(["Off","Gentle","Medium","High"][v.fan]);break;case"printerPostcard":case"printer":if(v.printed)return te("printerPostcard");I||(de("printerPostcard").visible=!0,I=2.5,Ie("printerPostcard","printer_step",!0,.09));break;case"officeFanBlades":v.deskFan=!v.deskFan,Ie("officeFanBlades","fan_hum",v.deskFan,.07,1.32);break;case"officeGlobeSpin":H=Math.min(10,H+5.8),Ee("globe_spin",Q,.08);break;case"shredderPaper":O||(O=.78,Ee("shredder",Q));break;case"zerog_office_binoculars":Z();break;default:return!1}return!0}function he(Q,A){M?.play(Q),n?.notifyPianoNote?.(Q,A)}function Fe(Q,A,y,W){if(!A&&!y)return 0;A=ke.damp(A,y,y?2.1:1.34,W);let K=q(Q);return K&&Te(K,K.angle+A*W),A<.005?0:A}function Re(Q){($.active||B.active||m.size||I||O||L||v.toaster||v.microwave||U||C)&&_++,d.value+=Q;let A=d.value,y=$.active&&$.update(Q);B.active&&B.update(Q);let W=!!e?.musicState?.().playing;if(W!==G&&(G=W,N("turntableArm",W,-.46),ee("turntableLed",W?3:0,16728609),W&&de("turntableArm")&&Ee("vinyl_drop","turntableArm",.12)),G&&ee("turntableLed",2.4+1.3*Math.sin(23*A),16747551),m.size){for(let[K,le]of m){le.t=Math.min(1,le.t+Q/(K.startsWith("bedroomShade")?1.05:.58));let Y=Ks(le.t);K==="hallGiftLid"&&le.to&&(Y=le.t===1?1:1-Math.exp(-6*le.t)*(Math.cos(10*le.t)+.6*Math.sin(10*le.t))),Oe(K,ke.lerp(le.from,le.to,Y),le.angle,le.travel),le.t===1&&(m.delete(K),K==="fridgeDoor"&&!v.fridge&&(de("fridgeInterior").visible=de("fridgeLight").visible=!1),K==="hallCredenzaL"&&!v.hallCredenza&&(de("hallCredenzaInterior").visible=!1))}c?.(),o?.(!0)}else(y||I||O||L)&&c?.();if(v.microwave){let K=q("microwavePlate");K&&Te(K,K.angle+Math.min(Q,v.microwave)*Vu/10),v.microwave-=Q,v.microwave<1e-8&&(we(0),Ee("microwave_ding","microwaveDoor",.14),a?.("DING!"))}if(v.toaster)v.toaster-=Q,v.toaster<1e-8&&(v.toaster=0,ee("toasterCoils",0),ee("toasterToast",0),de("toasterCoils").visible=!1,N("toasterLever",!1,0,-.036),Ee("toaster_pop","toasterLever",.16),Oe("toasterToast",1,0,.055),L=.48);else if(L){L=Math.max(0,L-Q);let K=.48-L;Oe("toasterToast",1+.42*Math.sin(K*29)*Math.exp(-9*K)*Ks(L,0,.12),0,.055)}if(U=Fe("bedroomFanBlades",U,[0,3.8,7.9,13.8][v.fan],Q),C=Fe("officeFanBlades",C,v.deskFan?23:0,Q),H&&!de("officeGlobeSpin")?.userData.inspecting){let K=q("officeGlobeSpin");K&&Te(K,K.angle+H*Q),H*=Math.exp(-.86*Q),H<.013&&(H=0)}if(I){I=I-Q<1e-8?0:I-Q;let K=1-I/2.5;Oe("printerPostcard",K-.002*Math.sin(Vu*24*K),0,[0,0,.18]),I||(v.printed=!0,Ie("printerPostcard","printer_step",!1))}if(O&&(O=Math.max(0,O-Q),Oe("shredderPaper",O?Ks(1-O/.78):0,0,-.214)),k&&(k=Math.max(0,k-Q),S.value=2*Math.sin(Math.PI*k/1.65),ee("tardisGlow",Math.sin(Math.PI*k/1.65)*(3.4+1.1*Math.sin(25*A)),2740223),!k&&de("tardisGlow")&&(de("tardisGlow").visible=!1)),M?.update(Q),v.demo){for(E+=Q*76/60;D<vr.length&&vr[D][0]<=E;){let[,K,le]=vr[D++];e?.piano?.(K,le),he(K,le)}D===vr.length&&(v.demo=!1)}}function Be(Q,A=()=>!1){P=Q;let y=new AbortController,{signal:W}=y;return P&&(P.checked=$.inverted,P.addEventListener("change",()=>$.set(P.checked),{signal:W})),window.addEventListener("keydown",K=>{if(!(K.repeat||K.altKey||K.ctrlKey||K.metaKey||K.defaultPrevented||B.active||A()||K.target.matches?.("input,select,textarea,[contenteditable=true]"))){if(K.code==="KeyG")$.toggle();else if(K.code==="Escape"&&v.zoom)Z();else return;K.preventDefault()}},{capture:!0,signal:W}),()=>y.abort()}function xe(Q){let{action:A,info:y}=q(Q);return A==="printerPostcard"||A==="printer"?v.printed?"Inspect \xB7 NYC Postcard":Ys.printer:A==="faucetHandle"&&v.water?"Turn Off Faucet":A==="fridgeDoor"&&v.fridge?"Close Fridge":A==="microwaveDoor"&&v.door?"Close & Run \xB7 10s":A==="hallGiftLid"&&v.gift?"Close Gift Box":A==="stoveBurner"&&v.simmer?"Stop Simmering":A==="potLid"&&v.lid?"Lower Lid":A==="tardisPoster"&&$.inverted?"Restore Gravity (G)":A==="pianoDemo"&&v.demo?"Stop Satie Demo":A==="zerog_office_binoculars"&&v.zoom?"Exit Telephoto \xB7 ESC":v[A.slice(0,-1)]&&/^(closetDoor|hallCredenza)/.test(A)?Ys[A].replace("Open","Close"):Ys[A]??"Inspect \xB7 "+y.title}return{get revision(){return _},manifest:l,bind:j,activate:te,prompt:xe,controls:Be,update:Re,inspect:B,gravity:$,state:v,note:he,node:de,highlight:Q=>M?.play(Q)}}var Gu=[[-.1095,3.9696,-.091,3.9694],[-.3603,3.9719,-.404,3.9723],[-.2536,4.0147,-.254,3.971],[-.2628,2.9658,-.254,3.971],[-.0896,4.1194,-.0956,4.1195],[.0597,4.0372,.0604,4.118],[-.3603,3.9719,-.254,3.971],[-.1095,3.9696,-.254,3.971],[-.0956,4.1195,-.2526,4.121],[-.404,3.9723,-.4254,1.5285],[-.4254,1.5285,-.4311,.88],[-.2843,.522,-.2628,2.9658],[-.328,.5223,-.2843,.522],[-.328,.5223,-.408,.523],[4.6673,2.9103,4.578,2.911],[4.7261,2.6753,4.728,2.9098],[4.5767,2.7514,4.5748,2.517],[4.6355,2.5165,4.7248,2.5158],[4.6446,.1424,4.5554,.1431],[-.2532,4.0517,-.2536,4.0147],[-.2526,4.121,-.2532,4.0517],[.0597,4.0372,.059,3.968],[4.728,2.9098,4.6673,2.9103],[4.578,2.911,4.5767,2.7514],[4.7248,2.5158,4.7261,2.6753],[4.5748,2.517,4.6355,2.5165],[4.7054,.1419,4.6446,.1424],[-.2945,-.6419,-.2943,-.618],[-.3387,-.6996,-.295,-.7],[-.2943,-.618,-.3864,-.6172],[-.2945,-.6419,-.295,-.7],[4.5536,-.074,4.551,-.393],[4.7028,-.1771,4.7054,.1419],[4.6117,-.3935,4.701,-.3942],[-.3387,-.6996,-.396,-.6991],[-.396,-.6171,-.3864,-.6172],[4.5554,.1431,4.5536,-.074],[4.7028,-.1771,4.701,-.3942],[4.6117,-.3935,4.551,-.393],[-2.66,-2.86,-2.7108,-2.86],[-2.76,-2.96,-2.76,-3.6417],[-2.66,-4.3,-2.66,-3.6183],[-2.76,-4.4,-2.7092,-4.4],[-2.7108,-2.86,-2.76,-2.86],[-2.66,-3.6183,-2.66,-2.86],[-2.76,-3.6417,-2.76,-4.4],[-2.7092,-4.4,-2.66,-4.4],[-1.309,-3.381,-1.309,-3.2673],[-1.386,-3.381,-1.3587,-3.381],[-1.309,-3.2207,-1.309,-3.2661],[-1.41,-2.86,-1.41,-3.1244],[-1.309,-2.86,-1.3603,-2.86],[-1.309,-3.2661,-1.309,-3.2673],[-1.41,-3.381,-1.4094,-3.381],[-1.4094,-3.381,-1.386,-3.381],[-1.3587,-3.381,-1.309,-3.381],[-1.41,-3.1244,-1.41,-3.381],[-1.309,-3.1166,-1.309,-3.2207],[-1.3603,-2.86,-1.41,-2.86],[-1.309,-2.96,-1.309,-3.1166],[-.0896,4.1219,-.0896,4.1194],[-.0082,4.1866,-.089,4.1874],[-.0217,3.9687,.059,3.968],[.0607,4.1491,.0604,4.118],[-.0082,4.1866,.0111,4.1865],[-.089,4.1874,-.0896,4.1219],[.061,4.186,.0607,4.1491],[.0111,4.1865,.061,4.186],[-.091,3.9694,-.0217,3.9687],[4.6039,4.1424,4.535,4.143],[4.6791,3.4789,4.685,4.1417],[4.5299,3.5747,4.524,2.912],[4.5299,3.5747,4.5313,3.7333],[4.5932,2.9114,4.674,2.9107],[4.6157,4.1423,4.6039,4.1424],[4.685,4.1417,4.6157,4.1423],[4.5313,3.7333,4.535,4.143],[4.674,2.9107,4.6791,3.4789],[4.5932,2.9114,4.578,2.9115],[4.4637,-.5423,4.4872,-.5425],[4.4421,-.3921,4.315,-.391],[4.5504,-.462,4.551,-.393],[4.4421,-.3921,4.4726,-.3923],[4.4872,-.5425,4.5497,-.543],[4.5503,-.4737,4.5504,-.462],[4.4726,-.3923,4.551,-.393],[4.5497,-.543,4.5503,-.4737],[-.2102,-1.0092,-.2105,-1.09],[2.2234,-.9481,-.21,-.94],[1.8761,-1.0969,4.3095,-1.105],[4.3097,-1.0358,4.31,-.955],[-.2102,-1.0092,-.21,-.94],[-.2105,-1.09,1.8761,-1.0969],[2.2234,-.9481,4.31,-.955],[4.3095,-1.105,4.3097,-1.0358],[-2.66,-4.4,-1.9748,-4.4],[-1.41,-4.3,-1.9952,-4.3],[-1.31,-4.3492,-1.31,-4.3487],[-1.31,-4.4,-1.31,-4.3492],[-1.9952,-4.3,-2.66,-4.3],[-1.9748,-4.4,-1.31,-4.4],[-1.31,-4.3,-1.31,-4.3487],[-.295,-.7002,-.295,-.7003],[-.2696,-.7003,-.295,-.7],[-.295,-.7002,-.295,-.7],[-.2482,-.7005,-.2696,-.7003],[-.208,-.701,-.2482,-.7005],[-5.5132,.92,-5.6253,.92],[-5.509,.8247,-5.509,.8609],[-5.88,.908,-5.88,.9],[-5.86,.8,-5.6917,.8],[-5.509,.92,-5.5132,.92],[-5.509,.9194,-5.509,.92],[-5.509,.8609,-5.509,.9194],[-5.5132,.8,-5.509,.8],[-5.509,.8,-5.509,.8247],[-5.6253,.92,-5.6973,.92],[-5.6917,.8,-5.5132,.8],[-5.88,.92,-5.88,.908],[-5.6973,.92,-5.88,.92],[-1.961,.8915,-1.961,.8591],[-1.9566,.8,-1.5486,.8],[-1.9566,.92,-1.961,.92],[-1.961,.92,-1.961,.8915],[-1.961,.8591,-1.961,.8007],[-1.961,.8,-1.9566,.8],[-1.961,.8007,-1.961,.8],[-.45,.92,-1.2169,.92],[-1.2169,.92,-1.9566,.92],[-1.5486,.8,-1.1941,.8],[-1.1941,.8,-.45,.8],[-.45,.8895,-.45,.92],[-.45,.88,-.45,.8895],[-5.86,-2.9473,-5.86,-2.96],[-5.86,-2.96,-4.2358,-2.96],[-2.76,-2.86,-4.2842,-2.86],[-4.2842,-2.86,-5.86,-2.86],[-5.86,-2.94,-5.86,-2.9473],[-2.76,-2.96,-4.2358,-2.96],[-1.309,-2.96,-.9227,-2.96],[-.45,-2.86,-.9373,-2.86],[-.9227,-2.96,-.45,-2.96],[-1.309,-2.86,-.9373,-2.86],[-1.333,-4.097,-1.3603,-4.097],[-1.41,-4.0992,-1.41,-4.154],[-1.309,-4.3,-1.309,-4.197],[-1.3095,-4.3,-1.309,-4.3],[-1.41,-4.097,-1.41,-4.0992],[-1.3603,-4.097,-1.41,-4.097],[-1.3093,-4.097,-1.333,-4.097],[-1.309,-4.097,-1.3093,-4.097],[-1.309,-4.0992,-1.309,-4.097],[-1.41,-4.2,-1.41,-4.154],[-1.309,-4.197,-1.309,-4.0992],[-1.41,-4.3,-1.41,-4.2],[-1.3095,-4.3,-1.31,-4.3],[.0619,4.275,.061,4.186],[.6246,4.3306,.0624,4.336],[.4458,4.1823,1.008,4.1769],[1.0085,4.2378,1.0094,4.3269],[3.2797,4.2441,3.2789,4.1551],[4.026,4.2979,3.2803,4.3051],[3.7893,4.1502,4.535,4.143],[4.5356,4.2039,4.5364,4.293],[.0624,4.336,.0619,4.275],[.4458,4.1823,.061,4.186],[1.0094,4.3269,.6246,4.3306],[1.008,4.1769,1.0085,4.2378],[3.2803,4.3051,3.2797,4.2441],[3.2789,4.1551,3.7893,4.1502],[4.5364,4.293,4.026,4.2979],[4.5356,4.2039,4.535,4.143],[4.5531,2.9115,4.578,2.911],[4.578,2.911,4.578,2.9114],[4.5531,2.9115,4.5489,2.9115],[4.5489,2.9115,4.524,2.912],[4.578,2.9115,4.578,2.9114],[4.4627,-.6554,4.4637,-.5423],[4.3127,-.6514,4.31,-.955],[4.3792,-.9556,4.46,-.9563],[4.4623,-.696,4.4627,-.6554],[4.46,-.9563,4.4623,-.696],[4.315,-.391,4.3127,-.6514],[4.3792,-.9556,4.31,-.955],[-.295,-.7003,-.3079,-.7002],[-.3589,-.8101,-.36,-.9387],[-.2091,-.8297,-.208,-.701],[-.2907,-.9393,-.21,-.94],[-.3079,-.7002,-.358,-.6997],[-.358,-.6997,-.3589,-.8101],[-.36,-.9387,-.2907,-.9393],[-.2091,-.8297,-.21,-.94],[-5.9489,.465,-5.9142,.465],[-5.88,.9,-5.9158,.9],[-5.86,.465,-5.86,.6203],[-5.97,.9,-5.97,.6792],[-5.97,.465,-5.9697,.465],[-5.9697,.465,-5.9489,.465],[-5.97,.4677,-5.97,.465],[-5.9142,.465,-5.86,.465],[-5.86,.6203,-5.86,.6225],[-5.97,.6792,-5.97,.4677],[-5.9158,.9,-5.97,.9],[-5.86,.6225,-5.86,.6858],[-5.86,.6858,-5.86,.8],[-5.8811,-.465,-5.9158,-.465],[-5.97,-.4691,-5.97,-1.2499],[-5.97,-.465,-5.97,-.4691],[-5.9158,-.465,-5.97,-.465],[-5.8605,-.465,-5.8811,-.465],[-5.86,-.465,-5.8605,-.465],[-5.86,-.4691,-5.86,-.465],[-5.86,-2.86,-5.86,-1.6837],[-5.97,-2.94,-5.9142,-2.94],[-5.9142,-2.94,-5.9002,-2.94],[-5.86,-1.6837,-5.86,-.4691],[-5.97,-1.2499,-5.97,-1.7213],[-5.97,-1.7213,-5.97,-2.94],[-5.9002,-2.94,-5.86,-2.94],[-.45,.8,-.45,.6937],[-.4409,.513,-.4287,.513],[-.408,.513,-.408,.5165],[-.4311,.88,-.4396,.88],[-.45,.6937,-.45,.513],[-.408,.5165,-.408,.523],[-.45,.513,-.4409,.513],[-.4287,.513,-.4267,.513],[-.4267,.513,-.4257,.513],[-.4257,.513,-.408,.513],[-.4396,.88,-.4417,.88],[-.4417,.88,-.45,.88],[-.4077,-.612,-.4234,-.612],[-.45,-.612,-.45,-1.3114],[-.396,-.6166,-.396,-.612],[-.4459,-.612,-.45,-.612],[-.4234,-.612,-.4459,-.612],[-.396,-.612,-.4077,-.612],[-.396,-2.96,-.396,-1.7682],[-.396,-1.4754,-.396,-1.7682],[-.45,-2.96,-.4226,-2.96],[-.396,-.6171,-.396,-.6166],[-.45,-1.3114,-.45,-1.8038],[-.396,-.6991,-.396,-1.4754],[-.45,-1.8038,-.45,-2.86],[-.4226,-2.96,-.396,-2.96],[-4.721,.8953,-4.721,.8591],[-4.7168,.8,-4.1211,.8],[-2.7534,.92,-3.2859,.92],[-4.7168,.92,-4.721,.92],[-4.721,.92,-4.721,.8953],[-4.721,.8591,-4.721,.8006],[-4.721,.8,-4.7168,.8],[-4.721,.8006,-4.721,.8],[-2.749,.8285,-2.749,.8609],[-2.749,.92,-2.7534,.92],[-2.749,.9193,-2.749,.92],[-2.749,.8609,-2.749,.9193],[-2.749,.8,-2.749,.8285],[-2.7534,.8,-2.749,.8],[-3.7499,.92,-4.7168,.92],[-4.1211,.8,-3.7201,.8],[-3.2859,.92,-3.7499,.92],[-3.7201,.8,-2.7534,.8],[-13.9862,2.0066,-14.0052,2.0066],[-13.9862,2.0067,-13.9862,2.0066],[-14.0783,1.9328,-14.0782,1.8566],[-13.9101,2.0067,-13.9862,2.0067],[-13.8362,1.9305,-13.8362,2.0067],[-14.0782,1.8566,-14.0029,1.8566],[-14.0783,2.0066,-14.0052,2.0066],[-14.0783,1.9328,-14.0783,2.0066],[-13.8362,2.0067,-13.9101,2.0067],[-13.8362,1.8567,-13.8362,1.9305],[-13.9862,1.8566,-14.0029,1.8566],[-13.836,.5945,-13.8362,1.8567],[-13.986,.6368,-13.9861,1.3802],[-13.986,.6368,-13.9857,-.7754],[-13.9119,-.7754,-13.8357,-.7754],[-13.8357,-.8492,-13.8357,-.9254],[-12.7053,-.7751,-13.8357,-.7754],[-12.7391,-.9252,-11.6087,-.9249],[-11.6087,-.8511,-11.6087,-.7749],[-13.9861,1.3802,-13.9862,1.8566],[-13.8357,-.7754,-13.836,.5945],[-13.9857,-.7754,-13.9119,-.7754],[-13.8357,-.7754,-13.8357,-.8492],[-13.8357,-.9254,-12.7391,-.9252],[-12.7053,-.7751,-11.6087,-.7749],[-11.6087,-.9249,-11.6087,-.8511],[-14.1527,4.3815,-14.2288,4.3815],[-14.1527,4.3815,-14.1304,4.3815],[-14.0786,3.2869,-14.0788,4.3816],[-14.2285,3.2121,-14.2283,2.0066],[-14.1544,2.0066,-14.0783,2.0066],[-14.1304,4.3815,-14.0788,4.3816],[-14.0785,3.176,-14.0786,3.2869],[-14.2288,4.3815,-14.2285,3.2121],[-14.0785,3.176,-14.0783,2.0066],[-14.2283,2.0066,-14.1544,2.0066],[-11.5867,4.3279,-11.5867,4.2721],[-11.5867,4.3279,-11.5867,4.3442],[-11.5867,4.3821,-11.5868,4.3821],[-11.5867,4.3442,-11.5868,4.3821],[-11.2957,4.2722,-11.2957,4.2721],[-11.2196,4.4652,-11.2958,4.4651],[-11.1458,4.4446,-11.1458,4.4222],[-11.2218,4.2722,-11.1457,4.2722],[-11.2196,4.4652,-11.1969,4.4652],[-11.2958,4.4651,-11.2958,4.4321],[-11.1458,4.4652,-11.1458,4.4446],[-11.2957,4.2721,-11.2218,4.2722],[-11.1969,4.4652,-11.1458,4.4652],[-11.2958,4.4222,-11.2958,4.4321],[-9.2747,4.4656,-9.3438,4.4656],[-9.1934,2.5829,-9.1938,4.4656],[-9.3434,2.6393,-9.3435,3.202],[-9.3433,1.9397,-9.343,.7566],[-9.2676,4.4656,-9.2747,4.4656],[-9.1938,4.4656,-9.2676,4.4656],[-9.3435,3.202,-9.3438,4.4656],[-9.3434,2.6393,-9.3433,1.9397],[-9.1934,2.5829,-9.1931,.9066],[-5.9921,.7572,-6.04,.7572],[-6.04,.5699,-6.0399,.4822],[-5.89,.6695,-5.89,.7572],[-5.9378,.4822,-5.8899,.4822],[-5.89,.7572,-5.9921,.7572],[-6.04,.5699,-6.04,.7572],[-5.8899,.4822,-5.89,.6695],[-6.0399,.4822,-5.9378,.4822],[-5.992,-.4828,-6.0398,-.4828],[-5.8898,-.5293,-5.8898,-.4828],[-5.9376,-.6288,-5.8898,-.6288],[-6.0398,-.5822,-6.0398,-.6288],[-6.0398,-.4828,-6.0398,-.5822],[-5.8898,-.4828,-5.992,-.4828],[-5.8898,-.6288,-5.8898,-.5293],[-5.9376,-.6288,-6.0047,-.6288],[-11.1996,-1.042,-11.1996,-1.0898],[-11.1996,-1.042,-11.1996,-.9398],[-9.9113,-.9396,-11.1996,-.9398],[-8.449,-1.0893,-7.1606,-1.089],[-11.1996,-1.0898,-8.449,-1.0893],[-7.1607,-.939,-9.9113,-.9396],[-7.1607,-.9869,-7.1607,-.939],[-6.3045,-.9389,-6.3747,-.9389],[-6.3746,-1.041,-6.3746,-1.0889],[-6.1547,-.9867,-6.1547,-.9388],[-6.2248,-1.0888,-6.1546,-1.0888],[-7.1606,-1.089,-7.1607,-.9869],[-6.3747,-.9389,-6.3746,-1.041],[-6.3746,-1.0889,-6.2248,-1.0888],[-6.3045,-.9389,-6.1547,-.9388],[-6.1546,-1.0888,-6.1547,-.9867],[-11.1997,-.6409,-11.1997,-.5648],[-11.4011,-.5648,-11.6087,-.5648],[-11.4073,-.7148,-11.3497,-.7148],[-11.4587,-.7148,-11.4073,-.7148],[-11.1997,-.7148,-11.1997,-.6409],[-11.4011,-.5648,-11.3497,-.5648],[-14.0788,4.4734,-14.0788,4.3816],[-13.8106,4.5316,-14.0788,4.5316],[-13.909,4.3816,-13.6408,4.3817],[-13.6408,4.4398,-13.6408,4.5317],[-12.2358,4.4738,-12.2358,4.382],[-11.8383,4.5321,-12.2358,4.532],[-11.9842,4.382,-11.5868,4.3821],[-11.5868,4.4403,-11.5868,4.5321],[-14.0788,4.5316,-14.0788,4.4734],[-13.6408,4.5317,-13.8106,4.5316],[-13.909,4.3816,-14.0788,4.3816],[-13.6408,4.3817,-13.6408,4.4398],[-12.2358,4.532,-12.2358,4.4738],[-12.2358,4.382,-11.9842,4.382],[-11.5868,4.5321,-11.8383,4.5321],[-11.5868,4.4403,-11.5868,4.3821],[-11.3695,4.2721,-11.2957,4.2722],[-11.1457,4.4222,-11.1458,4.4222],[-11.1457,4.3461,-11.1457,4.4222],[-11.5867,4.4221,-11.5867,4.3944],[-11.3629,4.4221,-11.5867,4.4221],[-11.5867,4.2721,-11.3695,4.2721],[-11.1457,4.3461,-11.1457,4.2722],[-11.5867,4.3821,-11.5867,4.3944],[-11.3629,4.4221,-11.2958,4.4222],[-11.1458,4.5577,-11.1458,4.4652],[-10.9702,4.6153,-11.1458,4.6152],[-10.8608,4.5229,-10.8608,4.6153],[-11.0364,4.4653,-10.8608,4.4653],[-11.1458,4.6152,-11.1458,4.5577],[-11.0364,4.4653,-11.1458,4.4652],[-10.8608,4.6153,-10.9702,4.6153],[-10.8608,4.4653,-10.8608,4.5229],[-9.4029,4.6156,-9.4978,4.6156],[-9.4978,4.558,-9.4978,4.4656],[-9.3438,4.5232,-9.3438,4.6156],[-9.4387,4.4656,-9.3438,4.4656],[-9.4978,4.6156,-9.4978,4.558],[-9.4978,4.4656,-9.4387,4.4656],[-9.3438,4.6156,-9.4029,4.6156],[-9.3438,4.5232,-9.3438,4.4656],[-8.5785,.9067,-9.1931,.9066],[-7.7106,.7569,-9.343,.7566],[-7.7106,.7569,-6.946,.757],[-6.9461,.8592,-6.9461,.907],[-6.167,.805,-6.167,.7572],[-6.1265,.9072,-6.1671,.9072],[-6.04,.8594,-6.04,.9072],[-6.0805,.7572,-6.04,.7572],[-6.9461,.907,-8.5785,.9067],[-6.946,.757,-6.9461,.8592],[-6.1671,.9072,-6.167,.805],[-6.04,.9072,-6.1265,.9072],[-6.04,.8594,-6.04,.7572],[-6.167,.7572,-6.0805,.7572],[-6.1547,-.8399,-6.1547,-.9388],[-6.0047,-.7277,-6.0047,-.6288],[-6.0808,-.9388,-6.0047,-.9388],[-6.0786,-.6288,-6.1547,-.6288],[-6.0047,-.745,-6.0047,-.7277],[-6.0047,-.7861,-6.0047,-.745],[-6.1547,-.7815,-6.1547,-.8399],[-6.0808,-.9388,-6.1547,-.9388],[-6.1547,-.6288,-6.1547,-.7815],[-6.0786,-.6288,-6.0398,-.6288],[-6.0047,-.9388,-6.0047,-.7861],[-11.1997,-.7148,-11.1997,-.7552],[-11.2475,-.9399,-11.1996,-.9398],[-11.2736,-.5648,-11.3497,-.5648],[-11.3497,-.7495,-11.3496,-.9399],[-11.1997,-.7552,-11.1996,-.9398],[-11.2758,-.9399,-11.2475,-.9399],[-11.2736,-.5648,-11.1997,-.5648],[-11.3497,-.7495,-11.3497,-.7148],[-11.3496,-.9399,-11.2758,-.9399],[-11.6087,-.6683,-11.6087,-.7749],[-11.5349,-.7749,-11.4587,-.7749],[-11.4587,-.7749,-11.4587,-.7268],[-11.6087,-.5648,-11.6087,-.6683],[-11.5349,-.7749,-11.6087,-.7749],[-11.4587,-.7148,-11.4587,-.7268],[-7.8763,4.5558,-7.9546,4.5563],[-7.115,4.7282,-7.115,4.637],[-7.8154,2.7773,-7.8046,4.5554],[-6.9338,4.787,-7.115,4.787],[-6.9982,4.637,-6.817,4.637],[-6.817,4.6958,-6.817,4.787],[-7.8763,4.5558,-7.8046,4.5554],[-7.115,4.787,-7.115,4.7282],[-7.9546,4.5563,-7.9645,2.931],[-7.115,4.637,-6.9982,4.637],[-6.817,4.787,-6.9338,4.787],[-6.817,4.637,-6.817,4.6958],[-7.9645,2.931,-7.9752,1.1529],[-7.8713,1.1522,-7.8253,1.152],[-7.8264,1.1173,-7.8269,1.102],[-7.8264,1.1173,-7.8253,1.152],[-7.1194,1.1281,-7.8253,1.152],[-6.2322,1.0481,-5.5264,1.0243],[-7.8269,1.102,-6.2322,1.0481],[-5.5247,1.0742,-7.1194,1.1281],[-7.8154,2.7773,-7.8253,1.152],[-7.9036,1.1524,-7.8713,1.1522],[-7.9752,1.1529,-7.9036,1.1524],[-5.405,4.7282,-5.405,4.637],[-5.2931,4.787,-5.405,4.787],[-5.221,4.6958,-5.221,4.787],[-5.314,4.637,-5.221,4.637],[-5.405,4.787,-5.405,4.7282],[-5.405,4.637,-5.3329,4.637],[-5.221,4.6958,-5.221,4.637],[-5.221,4.787,-5.2931,4.787],[-5.3329,4.637,-5.314,4.637],[-5.5252,1.0589,-5.5247,1.0742],[-5.5264,1.0243,-5.5252,1.0589],[-4.7143,1.0122,-4.7149,.9968],[-4.6647,1.0452,-4.7132,1.0468],[-4.6054,.9931,-4.557,.9915],[-4.5558,1.0261,-4.5553,1.0415],[-4.7132,1.0468,-4.7143,1.0122],[-4.7149,.9968,-4.6054,.9931],[-4.6647,1.0452,-4.5553,1.0415],[-4.557,.9915,-4.5558,1.0261],[-7.1152,4.637,-7.1152,4.6445],[-7.8048,4.6338,-7.8046,4.5554],[-7.4446,4.7061,-7.8049,4.7054],[-7.4753,4.5561,-7.115,4.5568],[-7.8049,4.7054,-7.8048,4.6338],[-7.4753,4.5561,-7.8046,4.5554],[-7.1152,4.6445,-7.1153,4.7068],[-7.1153,4.7068,-7.4446,4.7061],[-5.221,4.5953,-5.221,4.57],[-5.1277,4.57,-5.071,4.57],[-5.071,4.6117,-5.071,4.637],[-5.221,4.5953,-5.221,4.6039],[-5.1643,4.637,-5.221,4.637],[-5.221,3.471,-5.221,3.434],[-5.221,3.471,-5.221,3.5015],[-5.1277,3.434,-5.071,3.434],[-5.071,4.637,-5.1643,4.637],[-5.221,4.57,-5.1277,4.57],[-5.071,4.57,-5.071,4.6117],[-5.221,4.6039,-5.221,4.637],[-5.221,3.434,-5.1277,3.434],[-5.221,3.532,-5.221,3.5015],[-7.1151,4.637,-7.1152,4.637],[-7.115,4.5985,-7.115,4.637],[-7.115,4.637,-7.1151,4.637],[-7.115,4.5985,-7.115,4.5951],[-7.115,4.5951,-7.115,4.5568],[-5.221,3.584,-5.221,3.5482],[-4.8694,3.584,-5.1277,3.584],[-4.5374,3.5056,-4.5374,3.584],[-4.8945,3.434,-4.5374,3.434],[-5.1323,3.584,-5.221,3.584],[-5.1277,3.584,-5.1323,3.584],[-4.8645,3.584,-4.8694,3.584],[-4.8638,3.584,-4.8645,3.584],[-5.221,3.532,-5.221,3.5482],[-4.8945,3.434,-5.071,3.434],[-4.5374,3.584,-4.8638,3.584],[-4.5374,3.434,-4.5374,3.5056],[-4.459,3.4334,-4.5374,3.434],[-4.3874,3.4329,-4.459,3.4334],[-4.3967,2.1829,-4.3874,3.4329],[-4.5498,1.7755,-4.5553,1.0415],[-4.4836,1.0409,-4.4053,1.0403],[-4.5374,3.434,-4.5459,2.2914],[-4.5459,2.2914,-4.5498,1.7755],[-4.3967,2.1829,-4.4053,1.0403],[-4.4836,1.0409,-4.5553,1.0415],[-1.1654,-3.1747,-1.165,-3.2153],[-.3901,-3.0585,-1.1663,-3.0653],[-1.1663,-3.0653,-1.1654,-3.1747],[.9257,-3.1969,-1.165,-3.2153],[.9257,-3.1969,1.7019,-3.1901],[-.3901,-3.0585,1.7006,-3.0401],[1.7009,-3.0807,1.7006,-3.0401],[2.3915,-3.1435,2.3919,-3.1841],[1.7019,-3.1901,1.7009,-3.0807],[2.3905,-3.0341,2.3915,-3.1435],[2.8544,-3.03,2.3905,-3.0341],[4.104,-3.0596,4.1037,-3.019],[3.6412,-3.1731,4.105,-3.169],[2.3919,-3.1841,3.6412,-3.1731],[4.1037,-3.019,2.8544,-3.03],[4.104,-3.0596,4.1042,-3.0762],[4.1911,-3.169,4.105,-3.169],[4.105,-3.2146,4.105,-3.276],[4.255,-3.2304,4.255,-3.169],[4.1689,-3.276,4.255,-3.276],[4.105,-5.18,4.0945,-5.18],[4.105,-5.0697,4.105,-5.18],[4.2,-5.18,4.218,-5.18],[4.1911,-4.787,4.105,-4.787],[4.255,-5.0127,4.255,-4.787],[4.1042,-3.0762,4.105,-3.169],[4.105,-3.2146,4.105,-3.169],[4.105,-3.276,4.1689,-3.276],[4.255,-3.169,4.1911,-3.169],[4.255,-3.276,4.255,-3.2304],[4.0945,-5.18,4.05,-5.18],[4.105,-4.9543,4.105,-5.0697],[4.218,-5.18,4.255,-5.18],[4.255,-4.787,4.1911,-4.787],[4.105,-4.787,4.105,-4.9543],[4.255,-5.18,4.255,-5.0127],[4.2,-5.2846,4.2,-5.18],[4.05,-5.4158,4.05,-5.64],[4.2,-5.4042,4.2,-5.4284],[4.2,-5.4284,4.2,-5.4614],[4.05,-5.64,4.1175,-5.64],[4.2,-5.3864,4.2,-5.2846],[4.2,-5.4614,4.2,-5.64],[4.05,-5.18,4.05,-5.4158],[4.2,-5.398,4.2,-5.3864],[4.2,-5.398,4.2,-5.4042],[4.122,-5.64,4.1175,-5.64],[-.5869,-5.23,-.65,-5.23],[-.51,-5.23,-.5869,-5.23],[-.66,-5.5169,-.66,-5.625],[-.66,-5.5091,-.66,-5.5169],[-.51,-5.4225,-.51,-5.23],[-.5831,-5.625,-.51,-5.625],[-.66,-5.4325,-.66,-5.5091],[-.66,-5.4325,-.66,-5.23],[-.65,-5.625,-.5831,-5.625],[-.51,-5.4225,-.51,-5.625],[-.6502,-7.3604,-.6504,-7.4335],[1.6756,-7.2904,-.65,-7.2835],[-.65,-7.2835,-.6502,-7.3604],[-.6504,-7.4335,1.796,-7.4408],[1.796,-7.4408,4.1216,-7.4477],[1.6756,-7.2904,2.269,-7.2922],[2.269,-7.2922,2.2691,-7.2922],[4.1218,-7.365,4.122,-7.2977],[2.2691,-7.2922,4.122,-7.2977],[4.1218,-7.3708,4.1218,-7.365],[4.1216,-7.4477,4.1218,-7.3708],[-.8,-5.6722,-.8,-5.69],[-.6911,-5.69,-.65,-5.69],[-.7589,-6.28,-.8,-6.28],[-.7589,-5.625,-.8,-5.625],[-.65,-5.6428,-.65,-5.625],[-.8,-5.625,-.8,-5.6722],[-.66,-5.625,-.7589,-5.625],[-.8,-5.69,-.6911,-5.69],[-.65,-5.69,-.65,-5.6428],[-.65,-6.28,-.7589,-6.28],[-.8,-6.4906,-.8,-6.57],[-.65,-6.3594,-.65,-6.28],[-.6911,-6.57,-.65,-6.57],[-.7589,-7.16,-.8,-7.16],[-.8,-7.2497,-.8,-7.2835],[-.65,-7.1938,-.65,-7.16],[-.6911,-7.2835,-.65,-7.2835],[-.8,-6.28,-.8,-6.4906],[-.65,-6.57,-.65,-6.3594],[-.8,-6.57,-.6911,-6.57],[-.65,-7.16,-.7589,-7.16],[-.8,-7.16,-.8,-7.2497],[-.8,-7.2835,-.6911,-7.2835],[-.65,-7.2835,-.65,-7.1938],[-1.0235,-4.275,-1.165,-4.275],[-1.165,-4.3519,-1.165,-4.425],[-.65,-4.3481,-.65,-4.275],[-.901,-4.425,-.8,-4.425],[-1.165,-4.3519,-1.165,-4.275],[-.914,-4.275,-1.0235,-4.275],[-1.165,-4.425,-.901,-4.425],[-.65,-4.425,-.65,-4.3481],[-.65,-4.275,-.914,-4.275],[4.2081,-5.64,4.2,-5.64],[4.272,-5.9679,4.272,-5.64],[4.122,-5.8831,4.122,-6.211],[4.1859,-6.211,4.272,-6.211],[4.2081,-7.174,4.122,-7.174],[4.122,-7.2267,4.122,-7.2977],[4.272,-7.245,4.272,-7.174],[4.1859,-7.2977,4.272,-7.2977],[4.272,-5.64,4.2081,-5.64],[4.122,-5.8831,4.122,-5.6814],[4.272,-6.211,4.272,-5.9679],[4.122,-6.211,4.1859,-6.211],[4.122,-5.6814,4.122,-5.64],[4.122,-7.174,4.122,-7.2267],[4.122,-7.2977,4.1859,-7.2977],[4.272,-7.174,4.2081,-7.174],[4.272,-7.2977,4.272,-7.245],[-.65,-4.425,-.65,-4.7404],[-.7231,-5.23,-.66,-5.23],[-.8,-4.7646,-.8,-5.23],[-.8,-4.7646,-.8,-4.425],[-.65,-4.7404,-.65,-5.23],[-.8,-5.23,-.7231,-5.23],[-1.2738,-3.2153,-1.315,-3.2153],[-1.165,-3.2558,-1.165,-3.2153],[-1.315,-3.3239,-1.315,-3.365],[-1.2062,-3.365,-1.165,-3.365],[-1.2738,-4.107,-1.315,-4.107],[-1.315,-3.2153,-1.315,-3.3239],[-1.2738,-3.2153,-1.165,-3.2153],[-1.165,-3.2564,-1.165,-3.2558],[-1.315,-3.365,-1.2062,-3.365],[-1.165,-3.365,-1.165,-3.2564],[-1.165,-4.107,-1.2738,-4.107],[-1.315,-4.2288,-1.315,-4.275],[-1.165,-4.1532,-1.165,-4.107],[-1.2062,-4.275,-1.165,-4.275],[-1.315,-4.107,-1.315,-4.2288],[-1.165,-4.1532,-1.165,-4.275],[-1.315,-4.275,-1.2062,-4.275],[-4.3465,4.225,-4.419,4.225],[-4.269,4.2975,-4.269,4.225],[-3.919,4.375,-4.269,4.375],[-3.895,4.225,-3.695,4.225],[-4.269,2.7045,-4.269,4.225],[-3.895,4.225,-4.269,4.225],[-4.269,4.375,-4.269,4.2975],[-4.3465,4.225,-4.269,4.225],[-3.919,4.375,-3.695,4.375],[-4.419,4.225,-4.419,2.6005],[-4.419,2.6005,-4.419,1.08],[-4.3415,1.08,-4.269,1.08],[-4.269,2.7045,-4.269,1.08],[-4.419,1.08,-4.3415,1.08],[-.757,4.38,-.757,4.3907],[-.8261,4.283,-.757,4.283],[-.8372,4.433,-.9,4.433],[-.9,4.3555,-.9,4.283],[-.8349,4.433,-.8372,4.433],[-.757,4.3907,-.757,4.433],[-.8309,4.433,-.8349,4.433],[-.9,4.283,-.8261,4.283],[-.757,4.433,-.8309,4.433],[-.9,4.3555,-.9,4.38],[-1.942,1.0478,-1.942,1.0075],[-1.942,.93,-1.834,.93],[-1.54,1.08,-1.7344,1.08],[-1.942,1.08,-1.942,1.0478],[-1.942,1.0075,-1.942,.93],[-1.54,.93,-1.54,1.0025],[-1.7344,1.08,-1.942,1.08],[-1.834,.93,-1.7476,.93],[-1.7476,.93,-1.54,.93],[-1.54,1.0025,-1.54,1.08],[-3.6225,4.38,-3.695,4.38],[-3.6175,4.225,-3.545,4.225],[-3.695,4.38,-3.695,4.377],[-3.6225,4.38,-3.6032,4.38],[-3.545,4.312,-3.545,4.38],[-3.695,4.225,-3.6175,4.225],[-3.545,4.3051,-3.545,4.312],[-3.6032,4.38,-3.545,4.38],[-3.695,4.375,-3.695,4.377],[-3.545,4.225,-3.545,4.3051],[-.7556,4.38,-.757,4.38],[-.75,4.3331,-.75,4.38],[-.75,4.38,-.7556,4.38],[-.75,4.3331,-.75,4.283],[-1.1614,2.242,-1.54,2.242],[-1.54,2.1645,-1.54,2.092],[-.757,2.1695,-.757,2.242],[-1.1356,2.092,-.757,2.092],[-1.54,2.242,-1.54,2.1645],[-1.1356,2.092,-1.39,2.092],[-1.1614,2.242,-.757,2.242],[-.757,2.092,-.757,2.1695],[-3.5325,4.53,-3.545,4.53],[-3.545,4.4653,-3.545,4.38],[-3.523,4.4447,-3.523,4.53],[-3.5355,4.38,-3.523,4.38],[-3.523,4.53,-3.5325,4.53],[-3.545,4.53,-3.545,4.4653],[-3.523,4.38,-3.523,4.4447],[-3.5355,4.38,-3.545,4.38],[-1.067,4.4653,-1.067,4.38],[-.9721,4.53,-1.067,4.53],[-.9949,4.38,-.9,4.38],[-.9,4.4447,-.9,4.53],[-1.067,4.53,-1.067,4.4653],[-1.067,4.38,-.9949,4.38],[-.9,4.53,-.9721,4.53],[-.9,4.4447,-.9,4.433],[-.6845,4.283,-.75,4.283],[-.607,3.2962,-.607,4.283],[-.757,3.2288,-.757,2.242],[-.607,4.283,-.6845,4.283],[-.757,4.283,-.757,3.2288],[-.607,3.2962,-.607,2.242],[-.6795,2.242,-.607,2.242],[-.6795,2.242,-.757,2.242],[-1.39,1.6802,-1.39,2.092],[-1.54,1.08,-1.54,1.6418],[-1.4625,1.08,-1.39,1.08],[-1.39,1.08,-1.39,1.6802],[-1.54,1.6418,-1.54,2.092],[-1.4625,1.08,-1.54,1.08],[-4.269,1.08,-4.269,1.0075],[-4.269,.93,-3.5419,.93],[-2.765,1.08,-3.1692,1.08],[-2.765,.9622,-2.765,1.0025],[-2.765,1.0025,-2.765,1.08],[-2.765,.93,-2.765,.9622],[-4.269,1.0075,-4.269,.93],[-3.4921,1.08,-4.269,1.08],[-3.4921,1.08,-3.1692,1.08],[-3.5419,.93,-2.765,.93]];function cx(i,e,t){let n=e-i.x,r=t-i.z;for(let s=0;s<Gu.length;s++){let a=Gu[s],o=a[2]-a[0],c=a[3]-a[1],l=n*c-r*o;if(Math.abs(l)<1e-8)continue;let u=a[0]-i.x,h=a[1]-i.z,f=(u*c-h*o)/l;if(f<.001||f>.999)continue;let p=(u*r-h*n)/l;if(p>=0&&p<=1)return!1}return!0}function sp(i,e){let t=new Map(i.rooms.map((M,P)=>[M.id,1<<P])),n=t.get(i.rooms[0].id),r=i.props.filter(M=>M.rooms).map(M=>{let P=new V(...M.pivot),T=P.clone().add(new V(M.leaf[0],2.07,M.leaf[1])),w=new dt().setFromPoints([P,T]);return{id:M.id,bit:t.get(M.rooms[1]),a:P,b:T,opening:w,box:w.clone().expandByScalar(.035)}}),s=i.rooms.flatMap(M=>M.windows.map(P=>{let T=P.normal,w=new V(Math.abs(T[2])*P.size[0]/2,P.size[1]/2,Math.abs(T[0])*P.size[0]/2),E=new V(...P.center);return{bit:t.get(M.id),box:new dt(E.clone().sub(w),E.clone().add(w)).expandByScalar(.28)}})),a=new kn,o=new Ye;function c(M,P){if(!(e.get(M.id)?.value>.005))return!1;if(M.box.distanceToPoint(P)<.18)return!0;if(!a.intersectsBox(M.box))return!1;let{a:T,b:w}=M;for(let E=0;E<17;E++){let D=(E+.5)/17;if(cx(P,T.x+D*(w.x-T.x),T.z+D*(w.z-T.z)))return!0}return!1}function l(M,P,T){let w=T??M.position;a.setFromProjectionMatrix(o.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let E=t.get(P)??n,D=E;if(E!==n)for(let U of r)U.bit===E&&c(U,w)&&(D|=n);if(D&n)for(let U of r)E!==U.bit&&c(U,w)&&(D|=U.bit);return D}for(let M of r)M.cone=rp(M.box),M.meshes=[];for(let M of s)M.cone=rp(M.box),M.door=r.find(P=>P.bit===M.bit);let u=i.rooms.map((M,P)=>({bit:1<<P,door:r.find(T=>T.bit===1<<P),items:[]}));function h(M,P){let{items:T}=u.find(E=>t.get(M)===E.bit),w=E=>{if(E.isMesh&&E.userData.eggDynamic&&E.geometry.boundingBox)T.push({o:E,box:new dt,dynamic:!0});else if(E.isMesh&&!E.userData.eggDynamic&&!E.userData.screenId&&!E.userData.surrounds&&!E.userData.reflectionPanel){let D=E.geometry.boundingBox.clone().applyMatrix4(E.matrixWorld).expandByScalar(.025);T.push({o:E,box:D})}};P.traverseVisible(w);for(let{p:E,group:D}of e.values())E.room===M&&(E.kind==="switch"||E.kind==="piano"||E.eye)&&D.traverseVisible(w)}let f=[],p=[],g=[],b=0;function m(M,P,T,w){let E=0;for(let D of u){if(!(M&D.bit))continue;let U=D.bit!==P&&D.door?.cone;U&&U.set(T);for(let C of D.items)C.o.visible&&(C.dynamic&&(C.revision!==i.eggs.revision||C.geo!==C.o.geometry)&&(C.revision=i.eggs.revision,C.geo=C.o.geometry,C.o.updateWorldMatrix(!0,!1),C.box.copy(C.geo.boundingBox).applyMatrix4(C.o.matrixWorld)),(!a.intersectsBox(C.box)||U&&!U.sees(C.box))&&(w[E++]=C.o))}return E}function d(M,P,T){let w=m(M,t.get(P),T,p);p.length=w;for(let E=0;E<w;E++)p[E].visible=!1}function x(){for(let M=0;M<p.length;M++)p[M].visible=!0}function v(M,P,T){let w=t.get(T),E=P.position;b=m(M,w,E,f),g.length=0;let D=0;for(let U=0;U<s.length;U++){let C=s[U];!(M&C.bit)||!a.intersectsBox(C.box)||C.bit!==w&&C.door&&!C.door.cone.sees(C.box)||(C.cone.set(E),D|=1<<U,g.push(C.cone))}return g.length&&i.exterior.select(P,g,a,D),g.length>0}function _(M){for(let P=0;P<b;P++)f[P].visible=M}function S(M){if(M&n)return!0;for(let P of r)if(M&P.bit&&a.intersectsBox(P.surround))return!0;return!1}for(let M of r)M.surround=M.box.clone().expandByScalar(.45);function R(M){let P=1/0,T;for(let w of i.rooms)for(let E of w.walk)for(let D=0;D<E.length;D++){let[U,C]=E[D],[H,G]=E[(D+1)%E.length],L=H-U,I=G-C,O=ke.clamp(((M.x-U)*L+(M.z-C)*I)/(L*L+I*I||1),0,1),k=(M.x-U-O*L)**2+(M.z-C-O*I)**2;k<P&&(P=k,T=w.id)}return T}return{bind:h,reveal:_,mirror:d,restoreMirror:x,bits:t,mask:l,exterior:v,doors:r,surrounds:S,closest:R}}function rp(i){let e=i.min,t=i.max,n=i.getCenter(new V),r=t.x-e.x>t.z-e.z,s=[e.clone(),e.clone(),t.clone(),t.clone()];s[1].y=t.y,s[3].y=e.y;for(let l of s)l[r?"z":"x"]=r?n.z:n.x;let a=s.map(()=>new ei),o=new V,c;return{set(l){c=Math.abs(r?l.z-n.z:l.x-n.x)<.25;for(let u=0;u<4;u++){let h=a[u].setFromCoplanarPoints(l,s[u],s[(u+1)%4]);h.distanceToPoint(n)<0&&h.negate()}},sees(l){if(c)return!0;let u=l.min,h=l.max;for(let f=0;f<4;f++){let p=a[f],g=p.normal;if(o.set(g.x>0?h.x:u.x,g.y>0?h.y:u.y,g.z>0?h.z:u.z),p.distanceToPoint(o)<-.04)return!1}return!0}}}var ap={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function op(i){let e,t,n,r,s=!1,a=()=>i?.musicState?.()??{},o=()=>s||!!(i?.isMuted?.()??a().muted);function c(){if(!e){r=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=r?.context??new AudioContext,t=e.createGain(),t.gain.value=o()?0:.65,t.connect(r??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let p=n.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function u(){if(!e)return;let p=o()?0:.65*(r?1:a().volume??1);p!==l&&t.gain.setTargetAtTime(l=p,e.currentTime,.009)}function h(p,g=.09,b=.12,m="sine",d=0,x=0){if(!e||o()||b<=0)return;let v=e.currentTime+x,_=e.createGain(),S;if(m==="noise"){S=e.createBufferSource(),S.buffer=n;let R=e.createBiquadFilter();R.type=p>3e3?"highpass":"bandpass",R.frequency.value=p,S.connect(R).connect(_)}else S=e.createOscillator(),S.type=m,S.frequency.setValueAtTime(p,v),d&&S.frequency.exponentialRampToValueAtTime(d,v+g*.72),S.connect(_);_.gain.setValueAtTime(1e-5,v),_.gain.linearRampToValueAtTime(b,v+.004),_.gain.exponentialRampToValueAtTime(1e-5,v+g),_.connect(t),S.start(v),S.stop(v+g+.01)}function f(p,g=.12,b=0){let m=440*2**((p-69)/12);h(m,.95,g,"sine",0,b),h(m*2.003,.34,g*.32,"triangle",0,b),h(m*4.01,.11,g*.17,"sine",0,b)}return{piano:p=>i.piano(p,.8),unlock:c,play:h,note:f,update:u,muted:o,status:a,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():s=!s,u()},dispose(){t?.disconnect(),r||e?.close()}}}var jt="#5c7a67",ii="#f3ede2",Yn="#766353",Yt="#b8563c",Bn="#c6994b",pt="#2b2520",Un="#6e4e37",Kt=(i,e,t)=>Math.min(t,Math.max(e,i));function ze(i,e,t,n,r,s,a=0){if(i.fillStyle=s,!a)return i.fillRect(e,t,n,r);i.beginPath(),i.roundRect(e,t,n,r,a),i.fill()}function at(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function Dt(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[r,s]of e)i.lineTo(r,s);i.stroke()}function nt(i,e,t,n,r=22,s=pt,a=500,o="left",c=!1,l=1200){i.font=a+" "+r+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=o,i.fillStyle=s,i.fillText(e,t,n,l)}function Qi(i,e,t,n,r=Yn,s="left",a=17){nt(i,e,t,n,a,r,600,s,!1)}function Kn(i,e,t,n,r){let s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),ze(i,e-n,t-n,n*2,n*2,s)}function tl(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),ze(i,0,0,1200,720,n)}function Za(){return new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"})}function Hu(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function zn(i,e,t,n,r,s=pt,a="left",o=1200){i.font="bold "+r+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=a,i.fillStyle=s,i.fillText(e,t,n,o)}function Vn(i,e,t,...n){let r=i.createLinearGradient(0,e,0,e+t);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),r}function $a(i,e,t,n,r){ze(i,e,t,n,r,Vn(i,t,r,"#935937","#673824","#925635","#562e1e"));for(let s=0;s<r;s+=2){let a=Math.sin(s*.31);Dt(i,Array.from({length:13},(o,c)=>[e+n*c/12,t+s+a*2*Math.sin(c*.72+s/20)]),s%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+a*.67)}}function cp(i,e,t){tl(i),ze(i,0,79,1200,1,"#bfae95"),e.forEach((n,r)=>{let s=600+(r-(e.length-1)/2)*206;r===t&&ze(i,s-80,75,160,5,Yt),nt(i,n,s,42,26,r===t?pt:Yn,r===t?700:400,"center")})}function Qa(i,e){ze(i,0,80,1200,640,"#f3ede2e5"),zn(i,e,600,365,70,pt,"center"),Qi(i,"Restart to play again",600,445,Yt,"center",24)}var ux=2*Math.PI;function hx(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var Rn=hx(65536);function es(i,e){let t=Math.floor(i),n=Math.floor(e),r=(n&255)*256,s=(n+1&255)*256,a=t&255,o=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(Rn[r+a]*(1-i)+Rn[r+o]*i)*(1-e)+(Rn[s+a]*(1-i)+Rn[s+o]*i)*e}function lp(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),r=n.createImageData(e,t),s=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function a(o,c,l,u,h,f,p){o.save(),o.translate(c,l),o.rotate(h);let g=o.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((b,m)=>g.addColorStop(m/5,b)),ze(o,0,-60,u,120,g,38);for(let b=0;b<360;b++){let m=26+Rn[b+300]*(u-60),d=Rn[b+128]*108-54,x=es(m*.014,p+d*.061+f*.15)>.58&&b%4===0,v=[[m-14,d],[m,d+4],[m+Rn[b+55]*33,d-2]];x&&Kn(o,m,d,29,"#ff480984"),Dt(o,v,x?b%3?"#ff5e0a":"#ffcb53":b%2?"#08050994":"#8e39182e",2+Rn[b]*6)}for(let b=0;b<9;b++)o.beginPath(),o.ellipse(19,1,30-b*3,56-b*6,0,0,ux),o.fillStyle=b%2?"#160907":"#2b0b07",o.fill();o.restore()}return(o,c)=>{for(let h=0,f=0;h<t;h++)for(let p=0;p<e;p++){let g=p/e,b=1-h/t,m=es(6*g,3*b-c*1.7)-.5,d=g*11+m*(b*3+.28),x=3*b-c*3,v=es(d,x)+.45*es(2*d,x*2.5),_=es(d+v,x+.6*m)+.5*es(2*d+v*2,2*x)+.24*es(5*d,x*5),S=1-Math.abs(g-.5)*1.64,M=Kt((_*.65+.26*v+S*.39-b*1.04-.135)*Math.min(1,S*2),0,.999)*8,P=M|0;M-=P;for(let T=0;T<3;T++)r.data[f++]=s[P][T]*(1-M)+s[P+1][T]*M;r.data[f++]=255}n.putImageData(r,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),ze(n,0,t*.8,e,t*.2+1,l),o.drawImage(i,0,0,1200,720),a(o,281,560,797,-.071,c,30),a(o,34,512,704,.221,c,20),a(o,591,645,610,-.286,c,10);for(let h=0;h<360;h++){let f=1200*Rn[2*h],p=652+74*Rn[2*h+1],g=Rn[h+153]*8;at(o,f,p,g,h%4?"#2b0c06":"#fe4a08"),h%6===0&&Kn(o,f,p,25+13*Math.sin(c*4+h),"#ff6609e0")}o.globalCompositeOperation="lighter",o.globalAlpha=.46,o.drawImage(i,0,365,1200,365),o.globalAlpha=1;for(let h=0;h<128;h++){let f=(c*(.17+Rn[h]*.41)+Rn[h+211])%1,p=100+Rn[h+431]*1e3+Math.sin(f*14+h)*25,g=703-710*f;o.globalAlpha=1-f,Kn(o,p,g,12,"#ff621a9a"),Dt(o,[[p,g],[p+1,g+11*Rn[h+10]]],"#ffb03e",1+3*Rn[h])}o.globalAlpha=1,o.globalCompositeOperation="source-over";let u=o.createRadialGradient(600,420,285,600,420,679);u.addColorStop(0,"transparent"),u.addColorStop(1,"#100205bd"),ze(o,0,0,1200,720,u)}}var nl=["#78edd8","#ed97aa","#e8bb77","#a2baff"];function bn(i,e,t,n,r,s){i.fillStyle=e,i.fillRect(t,n,r,s)}function er(i,e,t,n,r,s="#fffbef"){i.fillStyle=s,i.font=r,i.fillText(e,t,n)}function up(i,e,t){let n=i.createLinearGradient(0,0,0,650);n.addColorStop(0,t?"#0a1830":"#283760"),n.addColorStop(1,t?"#4c677a":"#fe9673"),bn(i,n,0,0,1200,720);for(let r=0;r<2;r++)for(let s=0;s<24;s++){let a=s*52-12*r,o=145+215*Math.sin(s*8.3+r)**2,c=706-o+r*94;s===16&&!r&&(bn(i,"#253251",a+5,c-75,40,80),bn(i,"#253251",a+17,c-121,15,52),bn(i,"#ffdea1",a+23,c-185,3,66)),bn(i,r?"#0a1120":"#253251",a,c,51,o+20);for(let l=0;l<39;l++)Math.sin(l*34+s*9+r)>.29&&bn(i,"#ffcd8590",a+7+10*(l%4),c+12+14*(l>>2),4,6)}if(t)for(let r=0;r<160;r++){let s=(r*139+e*(287+r%4*81))%760;bn(i,"#bbdeff55",r*157%1200,s-22,1.5,15+r%9)}}var hp=i=>1-Math.abs(1-i%2);function fp({sound:i,audio:e,onTvModeChange:t},n){let r=0,s=0,a=0,o;function c(){r=(r+1)%5,s=0,t?.(!!r)}function l(h,f,p){r&&(f.color.set([0,16740910,9681662,11369712,16763040][r]),f.intensity=r===1?.34+.09*Math.sin(h*13)+.045*Math.sin(h*31):.17,!(h<s||!p)&&(r===1?(s=h+.04+Math.random()*.14,e.play(380,.42,.05*p,"noise"),e.play(1800+Math.random()*1900,.03+Math.random()*.08,.12*p*Math.random(),"noise")):r===2&&!e.status().playing&&(s=h+1.62,[[45,60,64,67,71],[50,60,64,66,69],[43,59,62,66,69],[40,59,62,65,68]][a++%4].forEach((b,m)=>e.note(b,.055*p,m*.032)))))}function u(h,f){if(r){if(h.save(),h.textAlign="left",h.textBaseline="alphabetic",r===1&&n(h,f),r===2){up(h,f,!0),er(h,"MANHATTAN   /   FM  92.9",62,96,"600 25px system-ui","#9de9e5"),er(h,"Rain & Jazz",55,211,"italic 102px Georgia");let p=i.getAnalyser?.();p&&(o?.length!==p.frequencyBinCount&&(o=new Uint8Array(p.frequencyBinCount)),p.getByteFrequencyData(o));for(let g=0;g<78;g++){let b=4+(o?.[Math.floor(2**(1+g/10))]??0)*.53;bn(h,"#a4f2e9",58+g*14,666-b,8,b)}}if(r===3){bn(h,"#040509",0,0,1200,720);let p=f*.128,g=f*.17,b=12+927*hp(p),m=76+587*hp(g),d=nl[(Math.floor(p)+Math.floor(g))%4];er(h,"AHA-3D",b,m,"italic 900 54px system-ui",d),h.beginPath(),h.ellipse(b+113,m+21,104,11,0,0,Math.PI*2),h.fill(),bn(h,"#040509",b+85,m+19,55,4)}if(r===4){up(h,f,!1),bn(h,"#c03832",58,50,150,56),er(h,"NY   /   7",76,89,"bold 32px system-ui"),bn(h,"#121d38ee",0,465,1200,157),er(h,"Evening Edition",58,571,"bold 85px Georgia"),bn(h,"#ffefd8",0,621,1200,99);let p="CITY DESK     \u2022     Winter lights return to the park     /     Late set at the Blue Room     /     East River ferry at sunset     \u2022     ";h.font="600 35px system-ui";let g=h.measureText(p).width;for(let b=-(f*117%g);b<1200;b+=g)er(h,p,b,684,h.font,"#152446")}h.restore()}}return{cycle:c,update:l,draw:u,get channel(){return r},state:()=>({channel:r,peak:o?.reduce((h,f)=>Math.max(h,f),0)??0,forecast:!1})}}function dp(i,e){i.save(),bn(i,"#121821",0,0,1200,720),er(i,"HUDSON   /   STUDIO",49,77,"600 32px system-ui"),er(i,"120 BPM     4 / 4     Dmaj9",752,77,"27px monospace",nl[0]);for(let t=0;t<16;t++)bn(i,t%4?"#2b3440":"#536175",240+t*57,119,2,536);["Velvet","Glass","Reed","Sub"].forEach((t,n)=>{let r=138+n*132;er(i,t,48,r+64,"500 30px system-ui",nl[n]);for(let s=0;s<16;s+=n+1)bn(i,nl[n],243+s*57,r+14+28*((s+n)%3),Math.min(16-s,n+1)*57-8,20)}),bn(i,"#fff",240+e*114,115,4,550),i.restore()}var tr=Math.PI,Wu=10,qu=.414,fx=-.52,Xu=[[159,252],[336,252],[248,349]],pp=[[93,433,151,550],[403,433,345,550]],eo=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*tr/48),255-171*Math.sin(t*tr/48)];eo.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)eo.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;eo.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var mp=[179,249,319],gp=[142,354],bp=["ArrowDown","Space"],vp=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function yp(i){let e,t,n,r,s,a,o,c,l,u,h,f,p,g,b,m,d,x,v,_,S;function R(){e=503,t=604,n=r=u=0,c=!0,l=!1,f=[!1,!1,!1],h=1}function M(){s=0,a=1,o=!1,b=[qu,qu],m=[!1,!1],d=[0,0],p=[0,0,0],g=[0,0],x={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},v=S=0,R()}M();function P(C){if(C==="KeyR")return M();o||(c&&bp.includes(C)&&(l=!0),vp.forEach((H,G)=>{H.includes(C)&&(d[G]=.075)}))}function T(C){i.play(C,.65,.17),i.play(C*2.74,.24,.047),i.play(950,.038,.16,"noise")}function w(C,H,G,L,I,O,k=0,q=0){let de=G-C,Ee=L-H,Ie=Kt(((e-C)*de+(t-H)*Ee)/(de*de+Ee*Ee||1),0,1),me=e-C-Ie*de,$=t-H-Ie*Ee,B=Math.hypot(me,$);if(B>=Wu+I)return!1;let j=me/(B||1),fe=$/(B||1);e+=j*(Wu+I-B),t+=fe*(Wu+I-B);let ee=j*(n+k*Ie*Ee)+fe*(r-k*Ie*de);if(ee>=0)return!1;let Te=-(1+O)*ee+q;return n+=j*Te,r+=fe*Te,ee<-18}function E(C,H){let G=b.map((O,k)=>{let q=vp[k].some(de=>H.has(de))||d[k]>0;return d[k]-=C,q!==m[k]&&(i.play(q?1300:800,.046,.25,"noise"),i.play(q?242:172,.081,.15,"triangle",69),m[k]=q),b[k]=Kt(O+(q?-15:10)*C,fx,qu),(b[k]-O)/C*(k?-1:1)});if(o)return;if(c){if(!l)return;if(bp.some(O=>H.has(O))){u=Math.min(1,u+C*1.18),t=604+u*39;return}c=l=!1,v=985+u*440,r=-v,u=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let L=t;r+=850*C;let I=Math.min(1-.085*C,1550/Math.hypot(n,r));n*=I,r*=I,e+=n*C,t+=r*C;for(let O of eo)w(...O,4,.58);if(e>486&&t>604&&r>0){R();return}L<169&&t>=169&&mp.forEach((O,k)=>{Math.abs(O-e)>35||f[k]||(x.rollover++,f[k]=!0,s+=250*h,T(660+k*110),f.filter(Boolean).length>=2&&(h=f.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Xu.forEach(([O,k],q)=>{p[q]-=C,w(O,k,O,k,36,.67,0,p[q]<=0?530:0)&&p[q]<=0&&(x.bumper++,p[q]=.19,s+=100*h,T([784,988,1175][q]))}),pp.forEach((O,k)=>{g[k]-=C,w(...O,6,.64,0,g[k]<=0?390:0)&&g[k]<=0&&(x.sling++,g[k]=.15,s+=50*h,i.play(154,.13,.17,"triangle",52))}),gp.forEach((O,k)=>{let q=b[k],de=k?-1:1;w(O,609,O+de*87*Math.cos(q),609+87*Math.sin(q),10,.36,G[k])&&(x.flipper++,G[k]*de<0&&x.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),a===3?o=!0:(a++,R()))}function D(C,H){for(S+=C*360;S>=1;)E(1/360,H),S--}function U(C,H){if(!_){_=document.createElement("canvas"),_.width=1920,_.height=1152;let L=_.getContext("2d");L.scale(1.6,1.6),px(L)}C.drawImage(_,0,0,1200,720),C.save(),C.translate(330,0),C.lineCap="round",xp(C,109,String(s).padStart(6,"0").slice(-6)),xp(C,449,String(a)),mp.forEach((L,I)=>$s(C,L,168,f[I],10)),[2,3].forEach((L,I)=>{let O=211+74*I;$s(C,O,485,h>=L,22),nt(C,L+"\xD7",O,486,20,h>=L?xn:Jt,700,"center")}),Xu.forEach(([L,I],O)=>dx(C,L,I,O===2?Pi:_r,p[O])),pp.forEach(([L,I,O,k],q)=>{g[q]>0&&Kn(C,(L+O)/2,490,102,"#ffbd39"),Dt(C,[[L,I],[O,k]],g[q]>0?"#fff5af":_r,10);for(let[de,Ee]of[[L,I],[O,k]])Js(C,de,Ee)}),gp.forEach((L,I)=>{C.save(),C.translate(L,609),C.scale(I?-1:1,1),C.rotate(b[I]);for(let[O,k,q]of[[4,"#43200e70",26],[1,xn,24],[0,_r,22],[-1,Jt,15]])Dt(C,[[0,O],[87,O]],k,q);Js(C,0,0),C.restore()});let G=c?t+11:615;Dt(C,[[503,G],[503,692]],xn,7);for(let L=0;L<10;L++)Dt(C,[[493,G+(684-G)*L/10],[513,G+(684-G)*(L+.7)/10]],vn,3);ze(C,489,G,28,10,_r,4);for(let L=0;L<6;L++)$s(C,503,556-28*L,u*6>L||c&&!l&&Math.floor(H*5)%6===L,6);if(o)ze(C,45,294,406,123,Jt,10),zn(C,"Game over",248,337,50,xn,"center"),nt(C,"Restart to play again",248,385,22,_r,600,"center");else{at(C,e+3,t+5,12,"#4220057a");let L=C.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((I,O)=>L.addColorStop(O/5,I)),at(C,e,t,11,L),at(C,e-3,t-5,3,"white")}C.restore()}return{key:P,draw:U,update:D,state:()=>({x:e,y:t,vx:n,vy:r,score:s,ball:a,over:o,ready:c,charge:u,launchSpeed:v,mult:h,lights:[...f],angles:[...b],hits:{...x}})}}var Jt="#fff0cb",xn="#372219",_r="#a93626",Pi="#30594b",vn="#ca9448";function Zs(i,e,t){Dt(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function xr(i,e,t,n,r,s=4){Zs(i,Array.from({length:2*s},(a,o)=>{let c=o*tr/s,l=o%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),r)}function Js(i,e,t){at(i,e,t+1,7,xn),at(i,e,t,6,Vn(i,t-6,12,Jt,vn,"#845026")),Dt(i,[[e-3,t+2],[e+3,t-2]],xn,1.3)}function $s(i,e,t,n,r){at(i,e,t,r+3,vn),at(i,e,t,r+1,xn),at(i,e,t,r,Vn(i,t-r,2*r,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Kn(i,e,t,r*3.3,"#ffcf45cc"),at(i,e-r*.25,t-r*.48,r*.19,"#fff8d586")}function xp(i,e,t){ze(i,e-5,10,t.length*37+7,55,xn,6);for(let n=0;n<t.length;n++){let r=e+n*37;ze(i,r,14,34,47,Vn(i,14,47,"#a38960",Jt,"#fff9de","#e8d3a5","#846340"),3),nt(i,t[n],r+17,39,38,xn,700,"center",!0),ze(i,r,38,34,1,"#31160844")}}function dx(i,e,t,n,r){let s=r>0;at(i,e+2,t+6,41,"#45160d60");for(let[a,o]of[[40,xn],[38,vn],[36,Jt],[32,n],[26,xn],[24,vn],[21,s?"#fff9ae":Jt]])at(i,e,t,a,o);for(let a=0;a<12;a++)at(i,e+29*Math.sin(a*tr/6),t+29*Math.cos(a*tr/6),1.6,Jt);xr(i,e,t,18,n,8),$s(i,e,t,!0,5),s&&Kn(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function _p(i,e,t){i.save(),i.translate(e,0);for(let[r,s]of[[-8,vn],[-5,xn],[-2,Jt],[0,Pi]])ze(i,r,43+r,250-2*r,634-2*r,s,[125-r,125-r,22,22]);i.clip();let n=t?96:151;for(let r=0;r<32;r++){let s=a=>[n+760*Math.cos(a*tr/16),231+760*Math.sin(a*tr/16)];Zs(i,[[n,231],s(r),s(r+.49)],"#ffffff0c")}at(i,n,231,88,vn),at(i,n,231,84,Pi),at(i,n,231,79,"#efb851");for(let r=0;r<10;r++)ze(i,n-79,228+r*8,158,1+r*.55,Pi);for(let[r,s,a]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])xr(i,r,s,a,Jt);for(let r=0;r<3;r++)for(let s=0;s<10;s++){let a=s*34-12-r*7,o=330+r*78+Math.sin(s*23+r*4)*51;ze(i,a,o,34,600-o,["#d3854b","#98452e","#5c3427"][r]),ze(i,a+6,o-8,22,10,["#d3854b","#98452e","#5c3427"][r]);for(let c=0;c<18;c++)(c*47+s*7)%13<6&&ze(i,a+5+c%3*9,o+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let r=0;r<2;r++){let s=37+r*128,a=380-145*r,o=31+r*44;for(let c=-1;c<=1;c+=2){let l=[];for(let u=0;u<26;u++){let h=u/25,f=s+c*170*h,p=a+12+(2*h-h*h)*(132+35*r);l.push([f,p]),u%2===0&&ze(i,f,p,1.8,512-p-f*.27,Jt)}Dt(i,l,xn,6),Dt(i,l,Jt,2)}ze(i,s-o/2,a,o,599-a,"#213e37");for(let c=0;c<3;c++)ze(i,s-o/2-3,a+6*c,o+6,3,vn);for(let c=-1;c<=1;c+=2){let l=s+o*c*.21;Zs(i,[[l-o*.14,501],[l-o*.14,a+61],[l,a+31],[l+o*.14,a+61],[l+o*.14,501]],"#de8b45")}}Dt(i,[[0,510],[250,443]],xn,19),Dt(i,[[0,501],[250,434]],vn,4)}else for(let[r,s]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){ze(i,101-s/2,r,s,588-r,"#213e37"),ze(i,101-s/2,r,s*.35,588-r,"#497160");for(let a=1;a<s/7;a++)ze(i,101-s/2+a*7,r+6,1.5,Math.min(50,582-r),vn)}ze(i,0,576,250,110,Pi);for(let r=0;r<38;r++)ze(i,r*79%238,580+r*23%75,14+13*Math.cos(r),2,r%3?vn:Jt,1);i.restore()}function px(i){$a(i,0,0,1200,720),_p(i,38,!1),_p(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){ze(i,e-10,0,20,720,Vn(i,0,720,vn,Jt,vn)),ze(i,e-8,0,16,720,xn);for(let t=0;t<16;t++)$s(i,e,22+t*45,t%3!==1,5)}ze(i,0,73,540,647,xn,10),ze(i,6,78,528,635,Vn(i,78,635,"#edcf91",Jt,"#f1cf93"),8),nt(i,"SCORE",54,39,20,Jt,700,"center"),nt(i,"BALL",397,39,20,Jt,700,"center"),Js(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*tr/18),349+223*Math.sin(n*tr/18)];Zs(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Xu)at(i,e,t,57,vn),at(i,e,t,55,Jt),xr(i,e,t,52,e===248?_r:Pi,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let r=8*n;Dt(i,[[t(124+r),301],[t(83+r),378],[t(18+r),442]],[Pi,vn,_r][n],6)}for(let n=0;n<3;n++)xr(i,t(40+n*24),532+n*13,10,Pi);Zs(i,[[t(155),433],[t(169),510],[t(97),550]],Pi),xr(i,t(142),502,18,Jt),Zs(i,[[t(225),567],[t(225),690],[t(52),690]],Pi);for(let n=0;n<3;n++)xr(i,t(189-n*35),627+n*17,10,Jt);for(let n=0;n<5;n++)$s(i,t(201),404+25*n,n%2===0,6)}xr(i,248,241,28,vn,8),xr(i,248,241,15,_r),ze(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)Dt(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],Jt,4);for(let[e,t]of[[13,"#491a0a50"],[10,xn],[8,vn],[3,"#ffe3a1"]])for(let[n,r,s,a]of eo)Dt(i,[[n,r],[s,a]],t,e);for(let e of[68,428])for(let t of[279,343])Js(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Js(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Js(i,e,t)}function Mp(i,e,t,n){for(let[r,s,a]of[[56,"Score",e],[56+n/2,"Best",t]])nt(i,s,r,405,23,Yn),zn(i,a,r,464,59,pt,"left",n/2-10);for(let r of[357,521])ze(i,56,r,n,1,"#bba98b")}var Sp=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],ju=[-1,0,1,0],Yu=[0,-1,0,1];function wp(i){let e=Hu("snake"),t=26,n=20,r,s,a,o,c,l,u,h,f=!0;function p(){let x=[];for(let v=0;v<t*n;v++)r.includes(v)||x.push(v);o=x[Math.floor(Math.random()*x.length)],x.length||(u=!0)}function g(){r=Array.from({length:7},(x,v)=>t*10+12-v),a=[],s=2,l=u=!1,h=c=0,p()}g();function b(x){if(x==="KeyR")return g();if(x==="KeyB"){f=!f;return}if(u)return;let v=Sp.indexOf(x);x==="Space"&&(l=!l),!(v<0)&&(l=!0,(a.at(-1)??s)%2!==v%2&&a.length<2&&a.push(v))}function m(x){if(!l||u)return;h+=x;let v=Math.max(.065,.153-c*55e-5);for(;h>=v&&!u;){h-=v,s=a.shift()??s;let _=r[0]%t+ju[s],S=Math.floor(r[0]/t)+Yu[s],R=(S+n)%n*t+(_+t)%t;if(!f&&(_<0||_>=t||S<0||S>=n)||r.slice(0,-1).includes(R)){u=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}r.unshift(R),R===o?(c+=10,e(c),p(),i.play(790,.15)):r.pop()}}function d(x,v,_){let S=M=>451+M%t*28,R=M=>134+Math.floor(M/t)*28;x.save(),_?(nt(x,"Score   "+c,258,119,26,pt,600),nt(x,f?"Wrap edges":"Solid walls",938,119,26,jt,600,"right"),x.translate(-201,40),x.scale(1,.96)):(zn(x,"Snake",50,225,98),nt(x,"Collect the apples.",56,301,27,Yn),Mp(x,c,e(),314),nt(x,f?"Wrap edges":"Solid walls",56,615,25,pt,600),ze(x,295,595,74,40,f?jt:"#c7b9a2",20),at(x,f?349:315,615,15,"#fffaf2")),ze(x,431,113,740,574,f?"#b9b297":Un,13),ze(x,435,117,732,566,"#efe9da",10);for(let M=0;M<t*n;M++)(M%t+Math.floor(M/t))%2&&ze(x,S(M)-14,R(M)-14,28,28,"#886c4510");if(o!=null){let M=S(o),P=R(o);at(x,M,P,11+Math.sin(v*5),Yt),at(x,M-4,P-3,2.5,"#ffcf9f"),Dt(x,[[M,P-9],[M+4,P-16]],Un,2),x.fillStyle=jt,x.beginPath(),x.ellipse(M-3,P-13,6,2.7,.55,0,Math.PI*2),x.fill()}r.forEach((M,P)=>{let T=S(M),w=R(M);if(ze(x,T-13,w-13,26,26,P?"hsl(146 19% "+(34+P/r.length*23)+"%)":"#284b38",P?6:11),!P)for(let E of[-1,1])at(x,T+ju[s]*6+E*Yu[s]*6,w+Yu[s]*6+E*ju[s]*6,2.9,ii)}),x.restore(),u&&Qa(x,r.length===t*n?"Grid full":"Game over")}return{key:b,draw:d,update:m,tap(x,v){x>262&&x<400&&v>570&&b("KeyB")},state:()=>({head:r[0],dir:s,fruit:o,score:c,best:e(),wrap:f,over:u,running:l})}}function Tp(i){let e=Hu("merge"),t,n,r,s,a,o,c;function l(){let p=t.flatMap((g,b)=>g?[]:[b]);a=p[Math.floor(Math.random()*p.length)],t[a]=Math.random()<.9?2:4}function u(){t=Array(16).fill(0),n=c=0,r=!1,s=[],o=1,l(),l()}u();function h(p){if(p==="KeyR")return u();let g=Sp.indexOf(p);if(g<0||r)return;let b=Array(16).fill(0),m=[],d=0;for(let x=0;x<4;x++){let v=R=>{let M=g<2?R:3-R;return g%2?x+M*4:M+x*4},_=[0,1,2,3].map(v).filter(R=>t[R]),S=0;for(;_.length;){let R=_.shift(),M=v(S++);b[M]=t[R],m.push({from:R,to:M,v:t[R]}),t[_[0]]===t[R]&&(m.push({from:_.shift(),to:M,v:t[R]}),b[M]*=2,d+=b[M])}}m.every(x=>x.from===x.to)||(o=0,s=m,t=b,c++,n+=d,e(n),l(),i.play(d?380+Math.log2(d)*55:190,.14,.09,"triangle"),r=t.every((x,v)=>x&&x!==t[v+4]&&(v%4===3||x!==t[v+1])))}function f(p,g,b){p.save(),b?(nt(p,"Score   "+n,317,117,26,pt,600),nt(p,"Best   "+e(),883,117,26,jt,600,"right"),p.translate(-250,45),p.scale(1,.96)):(zn(p,"2048",51,211,132,Un),nt(p,"Slide matching tiles together.",56,301,27,Yn),Mp(p,n,e(),413),nt(p,t.some(v=>v>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,jt,600)),ze(p,553,108,594,584,"#a18a72",20),ze(p,553,108,594,579,"#b59e85",20);let m=v=>637+v%4*142,d=v=>184+Math.floor(v/4)*142;function x(v,_,S,R=1){let M=Math.log2(S),P=S?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",jt,"#355649",Un,"#843e25","#633125",pt][M]??pt:"#d3c1a9";ze(p,v-66*R,_-63*R,132*R,132*R,S?"#72533c99":"#a78d72",12),ze(p,v-66*R,_-66*R,132*R,132*R,P,12),S&&(ze(p,v-58*R,_-65*R,116*R,2,"#fff7",1),nt(p,S,v,_+4,(S>999?43:S>99?53:66)*R,M>3?"#fff7e7":pt,700,"center"))}for(let v=0;v<16;v++)x(m(v),d(v),0);if(o<.122){let v=1-(1-o/.122)**3;for(let _ of s)x(m(_.from)*(1-v)+m(_.to)*v,d(_.from)*(1-v)+d(_.to)*v,_.v)}else t.forEach((v,_)=>{v&&x(m(_),d(_),v,_===a?Math.min(1,.45+(o-.122)*6):1)});p.restore(),r&&Qa(p,"No moves left")}return{key:h,update(p){o+=p},draw:f,state:()=>({score:n,best:e(),cells:[...t],over:r,moves:c})}}function Ap(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});zn(i,"New York",64,209,60),nt(i,Za(),61,330,95,Un,500,"left",!0),nt(i,e,67,439,31,Yn),ze(i,67,553,421,3,Yt),ze(i,605,161,525,481,"#77503320",8),ze(i,600,154,525,481,Vn(i,154,481,"#fffcf3","#fff9e8"),8),ze(i,786,137,151,38,"#dfc59299"),zn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let r=344+t*91;ze(i,650,r+37,427,1,"#cfbea0"),at(i,667,r,6,[Yt,jt,Bn][t]),nt(i,n,696,r,27,pt)}}var mx=[Yt,"#ce7950",Bn,jt,"#39584b"],Ep=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],il="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),Ku=i=>il[i%12]+(Math.floor(i/12)-1);function Rp(i){let e=!1,t=104,n=-1,r=0,s=0,a=[0,0],o=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],u=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function h(m,d=0){m===0&&i.play(156,.37,.55*c,"sine",36,d),m===1&&(i.play(1700,.22,.42*c,"noise",0,d),i.play(196,.12,.24*c,"triangle",125,d)),m===2&&i.play(6400,.083,.21*c,"noise",0,d),m===3&&Ep[s%4].forEach(x=>i.note(x,.129*c,d))}function f(m){let[d,x]=a;m==="Space"?(e=!e,r=i.now,n=-1,s=0):m==="Minus"||m==="Equal"?t=Kt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(u[x][d]^=1,u[x][d]&&h(x)):m.startsWith("Arrow")&&(a=[(d+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(x+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],o=!0)}function p(m,d){if(d<204&&m>930)return f("Space");if(d<202&&m>=655&&m<=914)return f(m<775?"Minus":"Equal");d>=340&&d<660&&m>=202&&m<1162&&(a=[Math.floor((m-202)/60),Math.floor((d-340)/80)],f("Enter"),o=!1)}function g(m){if(c=m,!!e)for(r<i.now-.15&&(r=i.now);r<=i.now+.032;)n===15&&s++,n=(n+1)%16,u.forEach((d,x)=>{d[n]&&h(x,Math.max(0,r-i.now))}),r+=15/t}function b(m,d){ze(m,0,80,1200,640,Vn(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let v=80;v<720;v+=2)ze(m,0,v,1200,1,v%6?"#ffffff1a":"#3628150d");for(let v of[0,1170])$a(m,v,80,30,640);for(let v of[53,1147])for(let _ of[106,696])at(m,v,_,8,Yn),at(m,v,_-1,6,ii),Dt(m,[[v-4,_+2],[v+4,_-4]],Yn,2);for(let v=0;v<2;v++){let _=196+v*260;ze(m,_-120,119,240,157,pt,11),ze(m,_-112,127,224,141,Vn(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let S=(M,P)=>[_+P*Math.sin(M),283-P*Math.cos(M)];for(let M=0;M<=40;M++){let P=(M-20)*.037;Dt(m,[S(P,122),S(P,M%5?128:134)],M>30?Yt:pt,2)}nt(m,"VU",_,221,20,Yn,700,"center");let R=e?.23+.12*Math.sin(d*18+v)+.57*u[v][Math.max(0,n)]:0;Dt(m,[[_,266],S(-.74+1.46*R,126)],Yt,3),ze(m,_-22,251,44,17,pt,6)}let x=(v,_,S,R)=>{ze(m,v,129,_,69,pt,9),ze(m,v+2,131,_-4,60,R,7),ze(m,v+7,133,_-14,3,"#ffffff80",2),nt(m,S,v+_/2,163,27,R===ii?pt:ii,700,"center")};x(661,55,"\u2212",ii),x(858,55,"+",ii),nt(m,t,788,152,42,pt,700,"center",!0),Qi(m,"BPM",788,187,Yn,"center"),x(946,180,e?"Stop":"Play",e?Yt:"#425f4f"),nt(m,["Cmaj7","Am7","Fmaj7","G7"][s%4],668,251,28,pt,600),nt(m,"Bar "+(s+1),1121,251,23,pt,500,"right"),ze(m,57,295,1086,2,"#72695777"),l.forEach((v,_)=>{let S=346+_*80;at(m,65,S+34,6,e&&u[_][n]?"#ffb02c":Un),nt(m,v,81,S+35,24,pt,600),u[_].forEach((R,M)=>{let P=205+M*60;_||(M===n&&Kn(m,P+27,321,32,"#ffae23"),Qi(m,String(M+1),P+27,321,M===n?Yt:pt,"center",19)),o&&a[0]===M&&a[1]===_&&ze(m,P-3,S-3,60,74,Yt,10),ze(m,P,S,54,68,"#42382f",8),ze(m,P+2,S+1,50,65,R?"#ad5923":"#928571",6);let T=M===n;ze(m,P+2,S+1,50,59,Vn(m,S,59,...R?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),ze(m,P+13,S+11,28,6,T?"#fff5c0":R?"#9c461c":"#b6a890",3),T&&Kn(m,P+27,S+13,35,"#ffb339e0")})});for(let v=0;v<4;v++)ze(m,206+v*240,674,232,5,[Yt,Bn,jt,Un][v],2)}return{key:f,tap:p,update:g,draw:b,get animated(){return e},state:()=>({playing:e,bpm:t,step:n,bar:s,pattern:u.map(m=>m.join(""))})}}function Cp(i){let e=[],t=[],n=0;function r(f,p=1){if(Number.isFinite(f)&&(f=Kt(Math.round(f),0,127),e=e.filter(g=>g.m!==f),p>0)){let g={m:f,v:Math.min(1,p),t:n};e.push(g),t.push(g),t=t.slice(-14)}}function s(){let f=Array.from(new Set(e.map(p=>p.m%12)));for(let p of f)for(let[g,b]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(f.length===b.length&&b.every(m=>f.includes((p+m)%12)))return il[p]+g;return e.map(p=>Ku(p.m)).join("  ")}let a=[],o=0;for(let f=48;f<=83;f++){let p=il[f%12].length>1;a.push({m:f,black:p,x:54+52*o-(p?16:0),w:p?31:49,h:p?106:172}),p||o++}a.sort((f,p)=>f.black-p.black);function c(f){i.piano(f),r(f)}function l(f,p){let g=a.findLast(b=>f>=b.x&&f<b.x+b.w&&p>=495&&p<495+b.h);g&&c(g.m)}function u(f){let p=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(f);p>=0&&Ep[p].forEach(g=>c(g+12))}function h(f,p){zn(f,s()||"Piano",51,204,81,pt,"left",730),nt(f,e.map(b=>Ku(b.m)).slice(-5).join("  "),1148,208,28,jt,600,"right");for(let b=0;b<5;b++)ze(f,57,329+22*b,1085,2,"#958670");nt(f,"4",72,351,45,Bn,600),nt(f,"4",72,396,45,Bn,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(b=>({m:b}))).forEach(({m:b,t:m,v:d},x)=>{let v=163+x*71,_=Math.floor((b-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][b%12],S=Kt(440-_*11,306,462),M=m!=null&&n-m<1.3?Yt:pt;(S>=439||S<=307)&&ze(f,v-23,S-1,46,2,Yn),il[b%12].length>1&&nt(f,"\u266F",v-32,S,22,Bn),f.beginPath(),f.ellipse(v,S,14,10,-.4,0,Math.PI*2),f.fillStyle=M,f.fill(),ze(f,v+(S<370?-13:10),S,3,S<370?52:-52,M)}),ze(f,48,489,1104,185,Un,8);for(let b of a){let m=e.find(d=>d.m===b.m);ze(f,b.x,495,b.w,b.h,m?b.black?Yt:Bn:b.black?pt:"#fffaf0",6),m&&at(f,b.x+b.w/2,495+b.h-18,6*m.v,pt),b.m%12===0&&Qi(f,Ku(b.m),b.x+24,635,pt,"center")}}return{notify:r,key:u,tap:l,draw:h,get animated(){return e.length>0||n-t.at(-1)?.t<1.35},update(f){n+=f,e=e.filter(p=>n-p.t<1.35)},state:()=>({active:e.map(f=>f.m),chord:s(),notes:t.map(f=>f.m)})}}function Ju(i,e=!1){let t,n,r,s,a,o,c,l,u,h,f,p,g,b,m,d,x,v=()=>g>0?244:158;function _(){t=e?600:a,n=e?400:627,r=e?495:203,s=e?177:-391,b=!1,d=[],h=0}function S(){a=e?400:600,o=400,c=null,l=g=x=0,u=e?0:3,m=!1,p=[],f=Array.from({length:e?0:60},(D,U)=>({x:50+U%12*92,y:186+Math.floor(U/12)*43,row:Math.floor(U/12),alive:!0})),_()}S();function R(D){if(D==="KeyR")return S();if(!m){if(D==="Space"){b=!b;return}D.startsWith("Arrow")&&(c=null,a+=(["ArrowLeft","ArrowUp"].includes(D)?-1:1)*21,M())}}function M(){a=e?Kt(a,189,611):Kt(a,39+v()/2,1161-v()/2)}function P(D,U){c=e?U:D}function T(D,U){x+=D;let C=Number(U.has("ArrowRight")||U.has("ArrowDown"))-Number(U.has("ArrowLeft")||U.has("ArrowUp"));if(a+=C?C*D*724:c!=null?Kt(c-a,-1400*D,1400*D):0,g-=D,M(),!b||m){!e&&!m&&(t=a);return}let H=t,G=n;if(t+=r*D,n+=s*D,e){let L=r>0?n+s*Kt((1110-t)/r,0,.28):400;o=Kt(o+Kt(L+Math.sin(x*5)*38-o,-355*D,355*D),189,611),(n<125||n>675)&&(n=Kt(n,125,675),s=-s);let I=r<0,O=I?a:o;(I?H>=90&&t<=90:H<=1110&&t>=1110)&&Math.abs(n-O)<82&&(r=(I?1:-1)*Math.min(940,Math.abs(r)*1.055),s=(n-O)*6.8,i.play(I?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?u++:l++,i.note(t<20?43:70),_(),m=Math.max(l,u)>=5);return}if((t<48||t>1152)&&(r=-r,t=Kt(t,48,1152)),n<175&&(s=Math.abs(s),n=175),s>0&&G<=633&&n>=633&&Math.abs(t-a)<v()/2+8){let L=(t-a)/v()*2.07,I=Math.min(690,Math.hypot(r,s)+10);r=Math.sin(L)*I,s=-Math.cos(L)*I,h=0,i.play(264)}if(n>708){u--,g=0,p=[],_(),m=!u;return}for(let L of f)if(L.alive&&t>L.x-9&&t<L.x+98&&n>L.y-9&&n<L.y+45){if(L.alive=!1,G<=L.y-9||G>=L.y+45?s=-s:r=-r,l+=10*++h,i.note(60+[0,3,5,7,10,12,15,17][(h-1)%8]),!f.some(I=>I.alive)){m=!0,b=!1;return}(l===10||Math.random()<.16)&&p.push({x:L.x+44,y:L.y+38});break}p=p.filter(L=>(L.y+=182*D,L.y>=635&&L.y<665&&Math.abs(L.x-a)<v()/2+13?(g=9,i.note(81),!1):L.y<670))}function w(D,U){for(let C=D;C>0;C-=1/160)T(Math.min(C,1/160),U);b&&(d.push([t,n]),d.length>10&&d.shift())}function E(D,U){D.save();let C=e?110:164;if($a(D,31,C-7,1138,710-C),ze(D,38,C,1124,696-C,e?"#ece2cc":"#e4ceb0",9),e){for(let H=118;H<690;H+=34)ze(D,598,H,4,17,"#b39f7d");Qi(D,"YOU",300,156,jt,"center",21),Qi(D,"CPU",900,156,Yt,"center",21),nt(D,l,300,246,106,jt,600,"center",!0),nt(D,u,900,246,106,Yt,600,"center",!0);for(let[H,G,L]of[[62,a,jt],[1120,o,Yt]])ze(D,H,G-73,18,146,L,9)}else{nt(D,"Score   "+l,48,120,26,pt,600),nt(D,"Combo   \xD7"+h,600,120,24,Un,600,"center");for(let H=0;H<3;H++)at(D,1064+H*36,120,10,H<u?Yt:"#c9bca7");for(let H of f)H.alive&&(ze(D,H.x,H.y,87,35,mx[H.row],8),ze(D,H.x+6,H.y+4,75,4,"#ffffff70",3),ze(D,H.x+3,H.y+28,81,6,"#4824164d",3));for(let H of p)at(D,H.x,H.y,17,Bn),nt(D,"+",H.x,H.y,27,pt,700,"center");ze(D,a-v()/2,643,v(),18,g>0?Bn:jt,9),g>0&&ze(D,a-v()/2,665,v()*g/9,3,Bn)}d.forEach(([H,G],L)=>at(D,H,G,L*.94,"#7c402018")),at(D,t,n+3,13,"#5e3b2540"),at(D,t,n,12,pt),at(D,t-3,n-4,3,ii),D.restore(),m?Qa(D,e?l>u?"You win":"CPU wins":u?"Stage clear":"Game over"):b||Qi(D,"Tap or press Space",600,538,Un,"center",23)}return{key:R,pointer:P,draw:E,update:w,tap(D,U){P(D,U),b||R("Space")},state:()=>({running:b,over:m,x:t,y:n,pad:a,ai:o,score:l,lives:u,combo:h,wide:g>0,bricks:f.filter(D=>D.alive).length})}}var Zu=["Daylight","Golden hour","Tree lights","Lights out"];function Pp(i,e){let t=0,n=!1,r=!1;function s(c){r||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function a(c=!1){s(t/2),r=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:Zu[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function o(c,l,u){s(u),tl(c),nt(c,"Lighting",62,87,39,Un,600),zn(c,Zu[t],54,216,92,pt,"left",655),nt(c,Za(),62,334,51,jt);for(let h=0;h<3;h++){let f=104+h*87,p=91+h*38;Dt(c,[[935-p,f+134],[935,f],[935+p,f+134]],jt,14)}for(let h=0;h<15;h++){let f=935+Math.sin(h*23)*(h*8),p=125+18*h;n&&Kn(c,f,p,41,"#ffb233be"),at(c,f,p,9,n?Bn:"#587370")}["Room preset","Christmas tree"].forEach((h,f)=>{let p=56+f*553,g=f?n:t===1||t===2;ze(c,p,476,533,186,"#fffaf0",31),nt(c,h,p+38,531,41,pt,600),nt(c,f?g?"On":"Off":"Next preset  \u2192",p+38,609,34,Un),f&&(ze(c,p+367,574,124,64,g?jt:"#d8cdbc",32),at(c,p+(g?458:400),606,23,ii))})}return{cycle:a,draw:o,state:()=>({mode:t,preset:Zu[t],tree:n})}}var gx=Object.fromEntries(Object.entries(ap).map(([i,e])=>[i,{...e,id:i}])),ts={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},bx={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},vx={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},xx={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},Qs=i=>new V(...i);function _x(i,e,t){let n=e;e.traverse(h=>{h.isMesh&&(h.name===i.name||h.name===xt.sanitizeNodeName(i.name))&&(n=h)});let r=document.createElement("canvas");r.width=i.id==="tablet"?960:1536,r.height=Math.round(r.width*i.height/i.width);let s=r.getContext("2d",{alpha:!1});s.scale(r.width/1200,r.height/720);let a=new Pa(r);a.colorSpace=Ft,a.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let o=new gt(new Tn(i.width,i.height),new nn({map:a,toneMapped:!1}));o.geometry.computeBoundingBox(),o.name="NYC.display."+i.id,o.userData.screenId=i.id,o.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=Qs(i.right).normalize(),l=c.clone().cross(Qs(i.up)).normalize(),u=l.clone().cross(c);return o.matrix.makeBasis(c,u,l).setPosition(Qs(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),o.matrix.premultiply(new Ye().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),o.matrixAutoUpdate=!1,n.add(o),o.updateWorldMatrix(!0,!1),{b:i,mesh:o,c:s,map:a,roomRoot:e,age:1/0,frames:0}}function $u(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function Ip({scene:i,camera:e,gl:t,cfg:n={},sound:r,onFocusChange:s,onTvModeChange:a,onLightAction:o}){let c=new AbortController,{signal:l}=c,u=op(r),h=new Map,f=fp({sound:r,audio:u,onTvModeChange:a},lp()),p=-1/0,g=Pp(n,o),b={pinball:yp(u),snake:wp(u),merge:Tp(u),breakout:Ju(u),pong:Ju(u,!0),sequencer:Rp(u),piano:Cp(u)},m=new Yi(16740389,0,1.7,2),d=new Set,x=new Map,v=new kn,_=new Ye,S={t:0,timeOfDay:n.time??0},R=document.createElement("link");R.rel="stylesheet",R.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(R);let M=document.createElement("div");M.id="nyc-screen-focus",M.setAttribute("role","dialog"),M.setAttribute("aria-label","Screen controls");let P=new Hr,T=new V,w=new It,E=null,D=0,U,C,H=!1,G=!1,L=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,I=()=>E?ts[E][1][D]:null,O=()=>b[I()];function k(){d.clear(),x.clear(),C=null}function q(){let{mesh:Z,b:te}=h.get(E);Z.updateWorldMatrix(!0,!1),Z.getWorldPosition(T),Z.getWorldQuaternion(w),H=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(I());let he={pinball:556,snake:754,merge:648}[I()],Fe=innerHeight-(L()?innerHeight<550?116:204:119),Re=Kt(Fe/innerHeight,.34,.9),Be=Math.min(Re,.94*e.aspect*te.height/te.width*(H?1200/he:1)),xe=te.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*Be);e.position.set(0,0,xe).applyQuaternion(w).add(T),e.quaternion.copy(w),e.near=Math.max(.01,xe-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function de(){if(!E)return;ts[E][2]=D,E=null,k(),M.remove(),e.position.copy(U.position),e.quaternion.copy(U.quaternion),e.near=U.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let Z=h.get(U.id);Z.age=1/0,Z.map.generateMipmaps=!0,Z.map.minFilter=on,s?.(null)}function Ee(Z){k(),D=Z,q(),$(),h.get(E).age=1/0}function Ie(Z,te){Z=Z?.userData?.screenId??Z?.id??Z;let he=h.get(Z);return!he||G?!1:(u.unlock(),E&&de(),he.age=1/0,Z==="tv"?(f.cycle(),he.mesh.material.visible=!!f.channel,f.channel||(m.intensity=0)):Z==="tablet"?(g.cycle(te&&te.x>.5&&te.y<.36),u.play(540)):(U={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:Z},E=Z,he.map.generateMipmaps=L(),he.map.minFilter=L()?on:Rt,document.pointerLockElement&&document.exitPointerLock(),s?.(Z),document.body.append(M),Ee(Z==="desktop"||Z==="right"?1:0)),!0)}function me(Z){if(Z==="Escape")return de();let te=ts[E][0].length;if(Z==="Tab")return te>1&&Ee((D+1)%te);if(Z==="KeyM"&&I()!=="pinball"){u.toggle(),$();return}O()?.key(Z)}function $(){let Z=I();M.dataset.app=Z,M.replaceChildren();function te(y,W,K="",le="div"){let Y=document.createElement(le);return Y.className=W,Y.textContent=K,y.append(Y),Y}let he=(y,W,K,le="")=>{let Y=te(y,le,W,"button");return Y.type="button",K&&(Y.onclick=K,Y.ontouchend=ie=>{ie.preventDefault(),K()}),Y},Fe=te(M,"sf-bar sf-top");he(Fe,"\u2039   Back to Room",de,"sf-back"),["pinball","snake","merge","breakout","pong"].includes(Z)&&he(Fe,"Restart",()=>me("KeyR"));let Re=he(Fe,"",()=>{u.toggle(),$()},"sf-mute");Re.setAttribute("aria-label",u.muted()?"Unmute":"Mute"),Re.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(u.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let Be=te(M,"sf-bar sf-bottom");te(Be,"sf-hint",bx[Z]+" \xB7 Esc Exit");let xe=te(Be,"sf-pad"),Q=te(Be,"sf-pad sf-actions");function A(y,W){y.dataset.key=W,y.onpointerdown=K=>B(K,W)}if(["snake","merge","breakout","pong"].includes(Z)){let y=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];Z==="breakout"&&(y=[y[0],y[2]]),Z==="pong"&&(y=[y[1],y[3]]),y.length===2&&(xe.style.gridTemplateColumns="repeat(2,60px)");for(let[W,K]of y){let le=he(xe,K);W==="ArrowDown"&&y.length===4&&(le.style.gridColumn="2"),A(le,W)}}for(let[y,W]of vx[Z]??[])A(he(Q,W),y);!xe.children.length&&!Q.children.length&&L()&&(Be.hidden=!0)}function B(Z,te){Z.preventDefault(),Z.target.setPointerCapture(Z.pointerId),x.set(Z.pointerId,te),d.add(te),me(te)}M.onlostpointercapture=Z=>{let te=x.get(Z.pointerId);x.delete(Z.pointerId),[...x.values()].includes(te)||d.delete(te)};function j(Z){P.setFromCamera({x:Z.clientX/innerWidth*2-1,y:1-Z.clientY/innerHeight*2},e);let te=P.intersectObject(h.get(E).mesh,!1)[0]?.uv;return te?[1200*te.x,720*(1-te.y)]:null}M.onpointerdown=Z=>{if(Z.target!==M)return;let te=j(Z);if(!te)return;let[he,Fe]=te,Re=ts[E][0];if(I()==="pinball")return B(Z,he>810&&he<870&&b.pinball.state().ready?"Space":he<578?"ArrowLeft":"ArrowRight");if(Fe<=80){let Be=Math.floor((he-600+Re.length*103)/206);Be>=0&&Be<Re.length&&Ee(Be);return}M.setPointerCapture(Z.pointerId),C={id:Z.pointerId,x:Z.clientX,y:Z.clientY},O()?.tap?.(he,Fe)},M.onpointermove=Z=>{if(Z.target!==M||!O()?.pointer)return;let te=j(Z);te&&te[1]>80&&O().pointer(...te)},M.onpointerup=Z=>{if(Z.pointerId!==C?.id)return;let te=Z.clientX-C.x,he=Z.clientY-C.y;["merge","snake"].includes(I())&&Math.max(Math.abs(te),Math.abs(he))>15&&me(Math.abs(te)>Math.abs(he)?te>0?"ArrowRight":"ArrowLeft":he>0?"ArrowDown":"ArrowUp"),C=null};for(let Z of["keydown","keyup"])window.addEventListener(Z,te=>{if(!E||te.metaKey||te.ctrlKey||te.altKey)return;te.stopImmediatePropagation(),te.preventDefault();let he=xx[te.code]??te.code;Z==="keyup"?d.delete(he):te.repeat||(d.add(he),me(he))},{capture:!0,signal:l});window.addEventListener("blur",k,{signal:l}),window.addEventListener("resize",()=>{E&&(q(),$())},{signal:l});function fe(Z){Z.mesh.removeFromParent(),Z.map.dispose(),Z.mesh.geometry.dispose(),Z.mesh.material.dispose(),Z.b.id==="tv"&&m.removeFromParent()}function ee(Z,te){if(!G){for(let he of Object.values(gx))if(he.room===Z){let Fe=h.get(he.id);if(Fe?.roomRoot===te)continue;Fe&&fe(Fe);let Re=_x(he,te,t);h.set(he.id,Re),he.id==="tv"&&(m.position.copy(Qs(he.center)).addScaledVector(Qs(he.right).cross(Qs(he.up)),.31),m.position.y-=.21,te.add(m),Re.mesh.material.visible=!!f.channel)}}}function Te(Z){let{c:te,b:{id:he}}=Z;if(he==="tv")f.draw(te,S.t);else if(he==="desktop"&&!E&&S.t-p<8)dp(te,S.t-p);else if(he==="tablet")g.draw(te,S.t,S.timeOfDay);else{let[Fe,Re,Be]=ts[he],xe=he===E?D:Be,Q=Re[xe];Fe.length&&cp(te,Fe,xe),Q==="dashboard"?Ap(te,S):b[Q].draw(te,S.t,H&&E===he)}Z.map.needsUpdate=!0,Z.age=0,Z.frames++}function Oe(Z,te=S.timeOfDay){if(!G){S.t+=Z,S.timeOfDay=Kt(te,0,1),u.update(),E?q():e.updateMatrixWorld(),b.piano.update(Z),E&&!["piano","sequencer"].includes(I())&&O()?.update(Math.min(Z,.1),d);for(let[he,Fe]of h){Fe.age+=Z;let Re=Fe.mesh;Re.material.color.setScalar(1.36-.58*S.timeOfDay),Re.getWorldPosition(T);let Be=T.distanceTo(e.position),xe=$u(Re)?Kt((5-Be)/3,0,1):0;he==="desktop"&&b.sequencer.update(xe),he==="tv"&&f.update(S.t,m,xe),he===E&&Te(Fe)}}}function N(){let Z=!1;v.setFromProjectionMatrix(_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[te,he]of h){if(te===E||!he.mesh.material.visible||!$u(he.mesh)||!v.intersectsObject(he.mesh))continue;let Fe=ts[te]?.[1][ts[te][2]];if(Fe==="pinball"&&he.age!==1/0)continue;let Re=te==="tv"?15:Fe==="sequencer"?18:Fe==="dashboard"||te==="tablet"?1:6;if(!(he.age<1/Re-.001)){if(Fe==="sequencer"||Fe==="piano"){let Be=b[Fe].animated||te==="desktop"&&S.t-p<8;if(!Be&&!he.moving&&he.age!==1/0)continue;he.moving=Be}if((Fe==="dashboard"||te==="tablet")&&he.age!==1/0){if(Z)continue;Z=!0}Te(he)}}}function we(){return{focus:E,app:I(),muted:u.muted(),tv:f.state(),tablet:g.state(),screens:Object.fromEntries([...h].map(([Z,te])=>[Z,te.frames])),...Object.fromEntries(Object.entries(b).map(([Z,te])=>[Z,te.state()]))}}return{bindRoom:ee,paintVisible:N,interact:Ie,exitFocus:de,isFocused:()=>!!E,update:Oe,getState:we,startDAW(){p=S.t},pickables:()=>Array.from(h.values(),Z=>Z.mesh).filter($u),notifyPianoNote(Z,te){b.piano.notify(Z,te);let he=h.get("laptop");he&&(he.age=1/0)},dispose(){G||(de(),G=!0,c.abort(),R.remove(),f.channel&&a?.(!1),h.forEach(fe),h.clear(),u.dispose())}}}var yx=`
varying vec3 pos, n, paint;
varying vec2 st;
void main(){
  mat4 m = modelMatrix * instanceMatrix;
  pos = (m * vec4(position,1.)).xyz;
  n = normalize(mat3(m) * normal);
  paint = instanceColor;
  st = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
}`,Dp=`
uniform vec3 sun,sky,tint;
uniform float dusk,night,clockTime;
vec3 cycle(vec3 day,vec3 evening,vec3 midnight){
  return mix(mix(day,evening,dusk),midnight,night);
}
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
  vec2 f=fract(p); f=f*f*(3.-2.*f); p=floor(p);
  return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),
    mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
}
vec3 horizon(){
  return cycle(vec3(.82,1.65,2.84),vec3(5.2,2.95,1.98),vec3(.063,.049,.088));
}
`,Lp=`
  gl_FragColor=vec4(rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Mx=Dp+`
varying vec3 pos;
float cloud(vec2 p){
  float v=0., a=.55;
  for(int i=0;i<6;i++){
    v+=a*noise2(p); p=mat2(1.86,1.01,-1.01,1.86)*p; a*=.52;
  }
  return v;
}
void main(){
  vec3 d=normalize(pos-cameraPosition);
  float h=max(0.,d.y);
  float a=length(d-sun);
  vec3 zenith=cycle(vec3(.026,.156,.57),vec3(.016,.044,.189),vec3(.003,.006,.024));
  vec3 middle=cycle(vec3(.113,.449,1.29),vec3(.64,.64,1.06),vec3(.012,.024,.069));
  vec3 rgb=mix(horizon(),middle,smoothstep(.0,.36,h));
  rgb=mix(rgb,zenith,smoothstep(.21,.75,h));
  vec2 p=d.xz/(h+.038)*vec2(1.16,2.8);
  float f=cloud(p+cloud(p*.48)*1.25);
  float vapor=smoothstep(.52,.87,f)*.82*smoothstep(.02,.18,h);
  vec3 clouds=cycle(sky*1.38, mix(vec3(4.8,2.56,1.85),vec3(1.12,.81,.98),smoothstep(.24,.64,h)),vec3(.034,.035,.07));
  rgb=mix(rgb,clouds,vapor);
  vec3 solar=mix(vec3(1.,.91,.72),vec3(1.,.43,.1),dusk);
  rgb+=solar*(1.-night)*(exp(-a*5.)*1.25 + .0024/(.00024+a*a)+
    (1.-smoothstep(.011,.014,a))*28.);
  rgb*=mix(4.8,1.,dusk);
  rgb*=.91+.09*clamp(sky/mix(vec3(3.),vec3(.055,.1,.23),night),.3,2.);
`+Lp,Sx=Dp+`
varying vec3 pos,n,paint;
varying vec2 st;
uniform sampler2D baseMap, relief, occluders;
uniform float scale;
uniform vec3 lampPositions[9];
// Oblique depth atlas of architectural details, independent of the interior renderer.
float shade(vec3 p){
  float d=p.x+p.z;
  vec2 uv=vec2((p.x-p.z)/106.+.5,(p.y+.38*d+28.)/70.);
  if(any(greaterThan(abs(uv-.5),vec2(.498)))) return 1.;
  vec2 size=vec2(textureSize(occluders,0));
  vec2 f=fract(uv*size-.5);
  vec2 s=uv-f/size;
  vec4 z=vec4(texture2D(occluders,s).r, texture2D(occluders,s+vec2(1.,0.)/size).r,
              texture2D(occluders,s+vec2(0.,1.)/size).r,texture2D(occluders,s+1./size).r);
  vec4 v=smoothstep(vec4(d-300./size.x),vec4(d-180./size.x),z);
  return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);
}
void main(){
  vec3 N=normalize(n), V=normalize(cameraPosition-pos);
  vec3 albedo=paint;
  float dist=length(cameraPosition-pos);
  vec3 rgb=vec3(0.);
  float ao=1.;
  #ifdef PBR
    vec3 T=abs(N.y)>.75 ? vec3(1,0,0) : normalize(cross(vec3(0,1,0),N));
    vec3 B=cross(N,T);
    vec2 uv=vec2(dot(T,pos),dot(B,pos))/scale;
    #ifdef ROUND
      uv=st*vec2(6.,2.);
    #endif
    #ifdef BRANCH
      uv=st*vec2(.58,2.7);
    #endif
    vec3 detail=texture2D(relief,uv).xyz*2.-1.;
    N=normalize(N+1.4*(detail.x*T+detail.y*B));
    albedo*=texture2D(baseMap,uv).rgb;
    ao*=mix(.73,1.07,noise2(pos.xz*1.2+pos.y*.19));
  #endif
  #ifdef LEAF
    vec4 leaf=texture2D(baseMap,st);
    if(leaf.a<.33)discard;
    albedo*=leaf.rgb;
    N=normalize(mix(N*sign(dot(N,V)),vec3(0,1,0),.57));
    ao=.57+.43*st.y;
  #endif
  #ifdef GLASS
    // The first two per-instance values select occupancy and a room in the atlas.
    float room=floor(paint.g*16.);
    vec2 offset=vec2(mod(room,4.),floor(room*.25));
    vec2 q=st-.22*vec2(dot(V,cross(vec3(0,1,0),N)),V.y);
    if(paint.b>.5)q.x=1.-q.x;
    vec3 roomTex=texture2D(baseMap,(offset+clamp(q,.025,.975))*.25).rgb;
    vec3 ray=reflect(-V,N);
    float u=(ray.x+ray.z)/max(.25,abs(dot(N,ray)));
    float elevation=ray.y+pos.y*.019;
    float edge=fract(paint.g*47.)*1.42-.34;
    float drawn=smoothstep(edge-.016,edge+.016,st.y)*step(.5,fract(paint.b*71.1));
    float strips=.66+.21*cos(st.y*164.)*(1.-smoothstep(.013,.028,fwidth(st.y)));
    roomTex=mix(roomTex,vec3(strips)*vec3(.83,.81,.76),drawn);
    roomTex*=.42+.67*fract(paint.r*22.);
    float block=.26*noise2(vec2(floor(u*5.),3.))+.14;
    float opposite=step(.52,fract(u*12.))*step(.37,fract(elevation*9.));
    float refl=smoothstep(block-.014,block+.014,elevation);
    float fresnel=pow(1.-abs(dot(N,V)),3.);
    rgb=mix(vec3(.018,.033,.058)*tint*(1.-.52*opposite),sky*(.021+.095*fresnel),refl);
    rgb*=.26+paint.b*1.17;
    rgb*=mix(.65,1.,smoothstep(.1,.81,st.y));
    rgb+=roomTex*tint*(.031+.138*fract(paint.g*21.));
    float lights=smoothstep(paint.r+.13,paint.r+.24,clockTime*.76);
    vec3 kelvin=mix(vec3(1.,.235,.042),vec3(1.,.66,.34),paint.b);
    rgb+=lights*kelvin*(roomTex*(.67+fract(paint.b*13.)*5.2)+.025);
    vec2 rim=smoothstep(vec2(0.),vec2(.095),min(st,1.-st));
    rgb*=.54+.46*rim.x*rim.y;
  #elif defined(BULB)
    rgb=paint*(.44+smoothstep(.32,.69,clockTime)*7.);
  #else
    // Warm reflected key from the opposite block plus cool, open-sky fill.
    vec3 L=normalize(vec3(-1.,.76,-1.));
    float visibility=shade(pos);
    float high=smoothstep(-12.,7.,pos.y+.19*pos.x-.11*pos.z);
    float skylineShade=smoothstep(-3.2,1.4,pos.y+1.9*sin(pos.x*.18+pos.z*.22)+
        .14*(pos.x-pos.z)+2.9);
    visibility*=mix(.14,1.,skylineShade);
    float direct=max(0.,dot(N,L));
    #ifdef LEAF
      direct=.18+.77*abs(dot(N,L));
      visibility=mix(.17,.94,visibility);
      float leafShade=noise2(pos.xz*.97+vec2(.63,-.93)*pos.y);
      ao*=.2+1.05*smoothstep(.29,.84,leafShade);
    #endif
    vec3 key=cycle(vec3(4.35,3.65,2.84),vec3(5.25,3.46,1.83),vec3(0.));
    vec3 fill=tint*vec3(.34,.46,.69)*(.63+.44*N.y);
    fill+=cycle(vec3(.063,.043,.029),vec3(.105,.131,.225),vec3(.056,.037,.039))*(1.-N.y);
    rgb=albedo*(fill*(.68+.44*high)*(.7+.30*visibility)+key*direct*
        visibility*mix(.09,1.,high))*ao;
    float spec=pow(max(0.,dot(N,normalize(L+V))),24.);
    rgb+=.021*spec*key*visibility*direct;
    #ifdef PBR
      // Cool light reflected from the city and warmer spill below the roofline.
      rgb+=night*(vec3(.004,.005,.011)+albedo*vec3(.051,.037,.029))*(.43+.57*high);
    #endif
    #ifdef GROUND
      if(pos.y < -4.)for(int i=0;i<9;i++){
        vec2 diff=lampPositions[i].xz-pos.xz;
        rgb+=albedo*vec3(1.75,.69,.19)*exp(-dot(diff,diff)*.092)*(1.-smoothstep(-12.,-5.,pos.y))*smoothstep(.32,.75,clockTime);
      }
    #endif
  #endif
  #ifdef LEAF
    rgb+=night*vec3(.007,.009,.012)*ao*clamp(4.*albedo.g,.25,1.6);
  #endif
  float aerial=smoothstep(33.,111.,dist);
  #ifdef PBR
    // Rust and soot collect towards the street and on the lee sides.
    float grime=noise2(vec2((pos.x+pos.z)*2.1,pos.y*.127));
    rgb*=.79+grime*.35;
  #endif
  // The room is metered indoors. The sunlit street sits several stops above it.
  rgb*=mix(10.4,1.,dusk)+1.25*dusk*(1.-night);
  rgb+=vec3(.20,.24,.30)*(1.-dusk)*(.68+.65*smoothstep(4.,35.,dist));
  rgb=mix(rgb,horizon()*mix(4.8,1.,dusk),aerial*mix(.15,.16,night));
`+Lp;function wx(i){let e=new Float32Array(i*i).fill(200);function t(c,l,u){let h=l.x-c.x,f=l.y-c.y,p=u.x-c.x,g=u.y-c.y,b=h*g-f*p;if(Math.abs(b)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,u.x))),d=Math.min(i-1,Math.max(c.x,l.x,u.x)),x=Math.max(0,Math.ceil(Math.min(c.y,l.y,u.y))),v=Math.min(i-1,Math.max(c.y,l.y,u.y));for(let _=x;_<=v;_++)for(let S=m;S<=d;S++){let R=((S-c.x)*g-(_-c.y)*p)/b,M=((_-c.y)*h-(S-c.x)*f)/b;if(R>=0&&M>=0&&R+M<=1){let P=_*i+S;e[P]=Math.min(e[P],c.z+R*(l.z-c.z)+M*(u.z-c.z))}}}let n=Array.from({length:8},()=>new V),r=new V(-1,.76,-1),s=new V;function a(c){for(let l=0;l<8;l++){let u=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),h=u.x+u.z;u.set(((u.x-u.z)/106+.5)*i-.5,(u.y+.38*h+28)/70*i-.5,h)}for(let l=0;l<3;l++){let u=s.setFromMatrixColumn(c,l).dot(r)>0?1<<l:0,h=u|1<<(l+1)%3,f=u|1<<(l+2)%3;t(n[u],n[h],n[f]),t(n[h|f],n[h],n[f])}}let o=new ni(e,i,i,zs,dn);return o.needsUpdate=!0,{box:a,map:o}}function Fp({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new pn;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=(X,oe)=>X+(oe-X)*r(),a=V,o=new a(0,1,0),c=new ji().setPath(String(i).replace(/\/?$/,"/")),l=new Map,u=wx(e?1024:2048);function h(X){if(!l.has(X)){let oe=c.load(X+".webp",pe=>{if(!e||X==="plane_tree"||X==="rooms")return;let J=document.createElement("canvas");J.width=J.height=512,J.getContext("2d").drawImage(pe.image,0,0,512,512),pe.image=J});oe.wrapS=oe.wrapT=Mn,oe.anisotropy=e?2:4,/nor_gl|nrm/.test(X)||(oe.colorSpace=Ft),l.set(X,oe)}return l.get(X)}let f=Array.from({length:9},()=>new a),p={sun:{value:new a},sky:{value:new Ve},tint:{value:new Ve},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:u.map},lampPositions:{value:f}},g=[];function b(X,oe,pe={},J,be=1){let re={...p,scale:{value:be}};if(J){let Le=!!pe.PBR,z=J==="bark";re.baseMap={value:h(J+(Le?z?"_col":"_diff":""))},Le&&(re.relief={value:h(J+(z?"_nrm":"_nor_gl"))})}let ye=new _t({name:X,defines:pe,uniforms:re,vertexShader:yx,fragmentShader:Sx,side:pe.LEAF?Nt:mn}),Se=[];return g.push({name:X,geo:oe,material:ye,rows:Se}),Se}let m=()=>new di,d=b("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),x=b("Buff brick",m(),{PBR:1},"yellow_brick",2.3),v=b("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),_=b("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),S=b("Paint and steel",m()),R=b("Road paint",m(),{GROUND:1}),M=b("Sash",m()),P=b("Apartments",new Tn,{GLASS:1},"rooms"),T=b("Cedar staves",new dr(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),w=b("Slate",new Da(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),E=b("Pipework",new dr(.5,.5,1,10)),D=b("Tank bands",new La(.5,.004,4,e?18:28)),U=b("Platanus",new dr(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),C=b("Canopy",new Tn,{LEAF:1},"plane_tree"),H=b("Light sources",new Ns(.5,10,8),{BULB:1}),G=b("Lamp halos",new Tn),L=g.at(-1).material;L.uniforms.elapsed={value:0},L.onBeforeRender=()=>{L.uniforms.elapsed.value=performance.now()*.001},Object.assign(L,{transparent:!0,depthWrite:!1,blending:Wr,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let I=[.024,.023,.023],O=[.061,.067,.072],k=[1.49,1.62,1.74],q=[.72,.8,.89],de=[1.2,.58,.36],Ee=(X,oe)=>X.map(pe=>pe*oe),Ie=new a,me=new It;function $(X,oe,pe){Ie.set(X,0,oe),me.setFromAxisAngle(o,pe)}function B(X,oe,pe,J,be,re,ye,Se,Le,z=!0){let ue=new Ye().compose(new a(oe,pe,J).applyQuaternion(me).add(Ie),Le?me.clone().multiply(Le):me,new a(be,re,ye));X.push([ue,Se]),z&&(X===S||X===v||X===d||X===x||X===M)&&u.box(ue)}function j(X,oe,pe,J,be){let re=pe.clone().sub(oe),ye=oe.clone().lerp(pe,.5),Se=re.length();B(X,ye.x,ye.y,ye.z,J,Se,J,be,new It().setFromUnitVectors(o,re.normalize()))}function fe(X,oe,pe,J){for(let re of[-1,1]){for(let ye of[-1,1])B(S,X+ye*J,oe+1.32,pe+re*J,.145,2.64,.145,I),j(S,new a(X+J*ye,oe,pe+re*J),new a(X-J*ye,oe+2.56,pe+re*J),.068,O),j(S,new a(X+J*ye,oe,pe+re*J),new a(X+J*ye,oe+2.56,pe-re*J),.068,O);B(S,X,oe+2.62,pe+J*re,3.44*J,.24,.19,I)}B(E,X,oe+1.35,pe,.31,2.7,.31,O),B(S,X,oe+2.79,pe,J*3.4,.12,J*3.4,O);let be=oe+2.85+J*3.72;B(T,X,be-J*1.86,pe,3.2*J,J*3.72,3.2*J,[2.1,1.43,.95]);for(let re of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])B(D,X,oe+2.85+re*J,pe,J*3.23,J*3.23,J*3.23,I,new It().setFromAxisAngle(new a(1,0,0),Math.PI/2));B(w,X,be+.89,pe,3.66*J,1.78,3.66*J,[.28,.37,.51]),B(E,X,be+1.79,pe,.13,.31,.13,I),B(E,X+1.05*J,be-1.7,pe+1.35*J,.085,5.1,.085,O)}function ee(X,oe,pe,J,be){for(let re=1;re<J;re++){let ye=oe+re*be;B(S,X,ye,.68,pe,.13,1.34,I);for(let Le of[.18,.83,1.02])B(S,X,ye+Le,1.33,pe,.045,.045,I);let Se=Math.ceil(pe/.155);for(let Le=0;Le<=Se;Le++)B(S,X-pe/2+Le*pe/Se,ye+.53,1.33,Le%5?.023:.045,1.04,.032,I);for(let Le of[-1,1]){let z=X+Le*pe/2;for(let ge of[.18,.83,1.02])B(S,z,ye+ge,.67,.04,.045,1.36,I);for(let ge=1;ge<8;ge++)B(S,z,ye+.52,ge*.16,.027,1,.027,I);if(j(S,new a(z,ye-.89,.01),new a(z,ye,1.25),.064,I),re===1)continue;let ue=Le===1?1.02:.39;if(j(S,new a(X-.91,ye-be,ue),new a(X+.91,ye,ue),.09,I),Le===1){j(S,new a(X-.91,ye-be+.8,ue),new a(X+.91,ye+.8,ue),.045,I);for(let ge=0;ge<=13;ge++){let Ce=X-.91+ge/13*1.82,Me=ye-be+ge/13*be;(ge%3===0||ge===13)&&B(S,Ce,Me+.4,ue,.035,.82,.035,I),ge<13&&B(S,Ce,Me,.704,.18,.043,.64,I)}}}}for(let re=0;re<2;re++)B(S,X+.72*re,oe+be-.96,1.41,.05,3.9,.05,I);for(let re=0;re<13;re++)B(S,X+.36,oe+be-2.9+.31*re,1.41,.74,.034,.04,I)}function Te(X,oe,pe,J,be,re,ye,Se,Le){if(B(P,X,oe,-.232,pe,J,1,[r(),r(),r()]),!!Le){for(let z of[-1,1])B(M,X+z*(pe-.074)/2,oe,-.153,.084,J,.16,re),B(M,X,oe+z*(J-.077)/2,-.144,pe,.086,.16,re);if(B(M,X,oe+.024,-.134,pe,.076,.17,re),ye!==1&&B(M,X,oe+(ye===0?J*.25:0),-.17,.043,ye===0?J*.5:J,.09,re),ye===0&&B(M,X,oe+J*.29,-.17,pe,.033,.091,re),B(v,X,oe-J/2-.074,.05,pe+.29,.148,.4,be),B(v,X,oe+J/2+.127,.018,pe+.34,.254,.24,be),ye===1||Se===1){B(v,X,oe+J/2+.29,.046,pe+.52,.085,.36,be),B(v,X,oe+J/2+.17,.11,.25,.34,.2,Ee(be,1.12));for(let z of[-1,1])B(v,X+z*pe*.45,oe-J/2-.23,.056,.13,.22,.21,be)}if(r()<.16&&Se>0){B(S,X,oe-J/2+.192,.114,.75,.41,.68,[.5,.48,.4]),B(S,X-.06,oe-J/2+.204,.46,.53,.28,.02,O);for(let z=0;z<6;z++)B(S,X-.06,oe-J/2+.09+z*.046,.476,.54,.014,.024,q)}}}function Oe(X,oe,pe,J,be,re,ye,Se,Le,z=12){$(X,oe,pe);let ue=[3.18,3.36,3.05][ye],ge=-13.82,Ce=ge+ue*be,Me=ye===1?x:d,ce=ye===0?[1.18,.95,.85]:ye===1?[.84,.77,.65]:[.73,.69,.65],Ue=[k,[1.37,1.41,1.46],de][ye],ne=[O,[.46,.426,.341],I][ye],Ae=(J-1.16)/re,De=Math.min(Ae*.62,ye===1?1.63:1.38),Pe=ue*.63,We=Xe=>(Xe+.5-re/2)*Ae;B(Me,0,(Ce+ge)/2,-z/2-.27,J,Ce-ge,z,ce);for(let Xe=0;Xe<be;Xe++){let mt=ge+Xe*ue,ct=mt+ue*.54,yt=Xe===0||ye===1&&Xe===1,Gt=yt?v:Me,un=yt?q:ce,ai=(Pt,sn)=>B(Gt,0,(Pt+sn)/2,-.16,J,sn-Pt,.32,un);ai(mt,ct-Pe/2),ai(ct+Pe/2,mt+ue);for(let Pt=0;Pt<=re;Pt++){let sn=Pt===0?-J/2:We(Pt-1)+De/2,Zt=Pt===re?J/2:We(Pt)-De/2;B(Gt,(sn+Zt)/2,ct,-.16,Zt-sn,Pe,.32,un),Pt<re&&Te(We(Pt),ct,De,Pe,Ue,ne,ye,Xe,!e||Xe>1)}(Xe===0||Xe===be-2||ye===1&&Xe===1)&&(B(v,0,mt+ue,.02,J+.11,.2,.39,Ue),B(v,0,mt+ue-.18,.03,J+.07,.073,.3,Ue))}for(let Xe of[-1,1]){let mt=Xe*(J/2-.31);if(B(Me,mt,(Ce+ge)/2,.053,.53,Ce-ge,.145,ce),ye===1)for(let ct=0;ct<be*4;ct++)B(v,mt,ge+(ct+.5)*ue/4,.12,ct%2?.53:.81,ue/4-.03,.14,Ue)}if(ye===0){B(S,0,Ce-.43,.033,J+.26,.088,.3,O);for(let Xe=.22;Xe<J;Xe+=.253)B(S,Xe-J/2,Ce-.34,.217,.104,.149,.108,O)}let rt=ye===0?[.26,.35,.39]:Ue;for(let[Xe,mt,ct]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){B(v,0,Ce+Xe,ct/2-.14,J+ct*.67,mt,ct+.28,rt);for(let yt of[-1,1])B(v,yt*(J/2-.12+ct*.17),Ce+Xe,-z/2-.28,.24+ct*.34,mt,z,rt)}for(let Xe=.32;Xe<J;Xe+=ye===2?.39:.57)B(v,Xe-J/2,Ce-.052,.28,.19,.47,.43,rt);B(Me,0,Ce+.47,-.38,J,1,.44,ce),B(v,0,Ce+1,-.38,J+.09,.16,.57,q),B(_,0,Ce,-z/2-.25,J,.1,z,q);let ut=Se>0?-J*.23:J*.25;B(Me,ut,Ce+1.27,-4.7,4.4,2.55,4.35,ce),B(S,ut,Ce+2.61,-4.7,4.67,.16,4.57,O),B(S,ut+.4,Ce+1,-2.51,1.1,2,.12,I);for(let Xe=0;Xe<3;Xe++){let mt=(Xe-1)*(J/2-.73),ct=s(1.6,3.35),yt=-s(1.3,2.1);B(Me,mt,Ce+ct/2,yt,.94,ct,.86,ce),B(v,mt,Ce+ct,yt,1.12,.19,1.01,q);for(let Gt of[-.23,.23])B(E,mt+Gt,Ce+ct+.27,yt,.28,.42,.28,[.25,.087,.041])}let At=pe===N?Math.sign(X):-Math.sign(oe),kt=new a(At*J/2,0,-z*.5).applyQuaternion(me).add(Ie);$(kt.x,kt.z,pe+At*Math.PI/2);for(let Xe=0;Xe<3;Xe++){let mt=(Xe-1)*2.55;for(let ct=0;ct<be;ct++){let yt=ge+(ct+.53)*ue,Gt=(ct*37+Xe*7+J)*.618;B(P,mt,yt,.022,1.12,1.81,1,[Gt%1,Gt*33%1,Gt*3.7%1]),B(M,mt,yt,.043,1.2,.084,.092,ne),B(v,mt,yt-.96,.059,1.38,.136,.235,q),B(v,mt,yt+.98,.03,1.35,.17,.12,q)}}$(X,oe,pe);let rn=We(re-2);B(S,rn,ge+1.18,.055,1.94,2.36,.24,I);for(let Xe of[-1,1])B(P,rn+Xe*.372,ge+1.3,.191,.69,1.81,1,[.24,.44,.32]),B(v,rn+Xe*.99,ge+1.16,.205,.24,2.32,.38,Ue),B(S,rn+Xe*.094,ge+1.12,.236,.04,.37,.071,[.46,.228,.054]);B(S,rn,ge+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),B(S,rn,ge+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let Xe of[-1,1])B(E,rn+Xe*1.21,ge+1.22,2.42,.072,2.44,.072,O);for(let Xe=0;Xe<3;Xe++)B(v,rn,ge+.06+Xe*.125,.56-.16*Xe,2.25,.125,1.37-Xe*.32,q);Se&&fe(Se*J*.211,Ce,-4,1),Le!==null&&ee((We(Le)+We(Le+1))/2,ge+.42,Ae+De+.62,be,ue)}let N=Math.PI,we=-Math.PI/2;Oe(-8.8,24.85,N,16,6,6,0,-1,2),Oe(-24.98,26,N,16.24,9,6,1,0,null),Oe(-41.85,25.3,N,17.3,8,7,2,1,4),Oe(12.8,27.5,N,15,7,6,1,0,null),Oe(25.6,11.4,we,17,8,6,2,-1,1),Oe(27,-5.47,we,16.6,6,6,1,1,null),Oe(24.67,-22.7,we,17.7,7,7,0,0,3),Oe(26,-39.64,we,16,9,6,1,0,null);function Z(X,oe,pe,J,be,re,ye){let Se=[d,x,v,d][re],Le=[[.91,.8,.78],[.77,.8,.86],k,[.67,.59,.56]][re],z=-14,ue=J;function ge(Ce){$(X,oe,pe);let Me=Ce*3.18;B(Se,0,z+Me/2,0,ue,Me,ue,Le,null,!1),B(v,0,z+Me,0,ue+.45,.38,ue+.45,q,null,!1);for(let ce of[0,Math.PI/2,-Math.PI/2]){$(X,oe,pe+ce);let Ue=Math.floor(ue/2.57),ne=ue/Ue;for(let Ae=0;Ae<Ue;Ae++){let De=(Ae+.5)*ne-ue/2;(re===2||Ae%3===0&&re===1)&&B(v,De-ne*.45,z+Me/2,ue/2,.42,Me,.51,k,null,!1);for(let Pe=0;Pe<Ce;Pe++){let We=z+(Pe+.5)*3.18;if(!(e&&Math.abs(ce)>0&&Math.abs(X)+Math.abs(oe)>93)){if(We<-3){let rt=Math.abs(Math.sin(De*156.41+We*21.2+X+oe*24.1));B(P,De,We,ue/2+.042,1.44,1.91,1,[rt,rt*21%1,rt*9%1]);continue}B(P,De,We,ue/2+.035,re===3?1.82:1.33,1.93,1,[r(),r(),r()]),e||(B(S,De,We-.98,ue/2+.064,1.56,.117,.22,q,null,!1),B(M,De,We+.04,ue/2+.06,re===3?1.82:1.33,.073,.084,I,null,!1))}}}}z+=Me}if(ge(be),be>=9&&(ue*=.71,ge(ye?4:2)),$(X,oe,pe),B(Se,0,z+1,0,ue*.56,2,ue*.56,Le,null,!1),re===3||re===1){for(let Ce of[0,Math.PI/2,-Math.PI/2]){$(X,oe,pe+Ce),B(S,0,z-.16,ue/2+.08,ue,.116,.18,O,null,!1),B(v,0,z-.32,ue/2+.078,ue,.139,.24,q,null,!1);let Me=Math.floor(ue/2.57);for(let ce=0;ce<=Me;ce++)B(Se,ue*(ce/Me-.5),z-3.04,ue/2+.12,.38,6.7,.31,Le,null,!1)}$(X,oe,pe)}if(ye){for(let Ce=0;Ce<5;Ce++)B(v,0,z+2+Ce*1.23,0,6.3-Ce*1.18,1.47,6.3-Ce*1.18,k,null,!1);B(E,0,z+10,0,.21,7,.21,O),B(H,0,z+13.48,0,.34,.34,.34,[1,.023,.006]),B(G,0,z+13.48,0,3.5,3.5,1,k)}else re===0&&fe(-ue*.32,z,1,.76)}for(let[X,oe,pe,J,be,re]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])Z(X,oe,X>oe&&X>0?we:N,pe,J,be,re);$(0,0,0),B(_,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[X,oe,pe,J,be]of[[0,21.6,N,-20,53],[21.42,0,we,-50,20]]){$(X,oe,pe);for(let re=J;re<be;re+=2)B(v,re+1,-13.937,-2.18,1.982,.195,5,Ee(q,s(.82,1.04))),B(v,re+1,-13.91,.447,1.985,.24,.26,k),(re-J)%6===0&&B(R,re+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}$(0,0,0);for(let X=0;X<8;X++)B(R,15,-13.984,9.8+X*1.13,3.2,.024,.55,[.68,.65,.58]);let te=0;function he(X,oe){let pe=[.039,.061,.053];B(E,X,-10.96,oe,.147,5.96,.147,pe),B(E,X,-13.46,oe,.37,.96,.37,pe),B(E,X,-8.08,oe,.34,.18,.34,O),B(H,X,-7.72,oe,.48,.66,.48,[1,.53,.19]),B(E,X,-7.36,oe,.59,.11,.59,pe),B(E,X,-7.23,oe,.096,.25,.096,pe),B(G,X,-7.72,oe,6,6,1,k),f[te++].set(X,-7.72,oe)}for(let X of[-35,-19,-4,10])he(X,20.64);for(let X of[-37,-22,-8,5,17])he(20.52,X);function Fe(X,oe,pe,J,be){let re=new a(X,-13.94,oe),ye=new a(X+.31,-13.94+pe*.4,oe-.27);B(S,X,oe>23||X>23?-13.98:-13.814,oe,1.42,.055,1.4,I),j(U,re,ye,.64,k);let Se=be?[1.54,.78,.39]:[.66,.91,.61];for(let Le=0;Le<8;Le++){let z=Le*2.4,ue=J*(Le<5?.73:.41),ge=new a(X+ue*Math.cos(z),re.y+pe-(Le<5?s(2.1,4.6):s(.6,1.8)),oe+ue*Math.sin(z)),Ce=ye.clone().lerp(re,.19*(1+Math.sin(Le*9.25))),Me=Ce.clone().lerp(ge,.48);Me.x+=s(-.56,.56),j(U,Ce,Me,.25,q),j(U,Me,ge,.16,q);for(let ce=0;ce<7;ce++){let Ue=s(0,6.28),ne=s(-.9,1.28),Ae=ge.clone().add(new a(Math.cos(Ue)*Math.cos(ne),Math.sin(ne),Math.sin(Ue)*Math.cos(ne)).multiplyScalar(J*.48));j(U,Me.clone().lerp(ge,.52),Ae,.064,q);for(let De=0;De<5;De++){let Pe=s(.46,.79)*J,We=Ue+De*2.4,rt=s(-1.15,1.15),ut=new It().setFromEuler(new wn(rt,We,s(-1.6,1.6),"YXZ")),At=Ae.clone().add(new a(0,Pe*.29,0).applyQuaternion(ut)),kt=Ee(Se,s(.4,1.2)*(.36+.51*(At.y-re.y)/pe+.27*Math.sin(We)));(!e||De<3)&&B(C,At.x,At.y,At.z,Pe,Pe,1,kt,ut)}}}}for(let X of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])Fe(...X);let Re=[];for(let{name:X,geo:oe,material:pe,rows:J}of g){let be=new Hi(oe,pe,J.length);be.name=X,be.userData.exterior=!0;let re=new Map,ye=new dt;oe.computeBoundingBox();for(let[Se,Le]of J){let z=Se.elements,ue=[z[12],z[13],z[14]].map(Ce=>Math.floor(Ce/2)).join();re.has(ue)||re.set(ue,{box:new dt,rows:[],visible:!1});let ge=re.get(ue);ge.box.union(ye.copy(oe.boundingBox).applyMatrix4(Se)),ge.rows.push({m:Se,color:new Ve().fromArray(Le)})}be.frustumCulled=!1,be.setColorAt(0,new Ve),be.visible=!1,be.count=0,be.renderOrder=1,Re.push({mesh:be,cells:[...re.values()]}),t.add(be),J.length=0}let Be=new a(1/0,0,0),xe=new It,Q=new kn,A=0,y,W;function K(X,oe,pe,J){if(!(J===A&&y===X.fov&&W===X.aspect&&Be.distanceToSquared(X.position)<.0064&&Math.abs(xe.dot(X.quaternion))>.99995)){A=J,y=X.fov,W=X.aspect,Be.copy(X.position),xe.copy(X.quaternion),Q.copy(pe);for(let be of Q.planes)be.constant+=2.5;for(let be of Re){let{mesh:re,cells:ye}=be,Se=!1;for(let z of ye){let ue=!1;if(Q.intersectsBox(z.box)){for(let ge=0;ge<oe.length;ge++)if(oe[ge].sees(z.box)){ue=!0;break}}ue!==z.visible&&(Se=!0,z.visible=ue)}if(!Se)continue;let Le=0;for(let z of ye)if(z.visible)for(let ue of z.rows)re.setMatrixAt(Le,ue.m),re.setColorAt(Le++,ue.color);re.visible=Le>0,re.count=Le,Le&&(re.instanceMatrix.needsUpdate=!0,re.instanceColor.needsUpdate=!0)}}}let le=new gt(new Ns(113,48,24),new _t({uniforms:p,side:gn,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:Mx}));le.userData.exterior=!0,le.name="Atmosphere",le.renderOrder=2,t.add(le);function Y(X,oe,pe,J){let be=ke.clamp(X,0,1),re=ke.smoothstep(be,0,.5),ye=ke.smoothstep(be,.5,1);p.clockTime.value=be,p.dusk.value=re,p.night.value=ye;let Se=1.85+1.1*be,Le=ke.degToRad((32-18*re)*(1-ye)+5*ye);oe?p.sun.value.copy(oe).normalize():p.sun.value.set(Math.sin(Se)*Math.cos(Le),Math.sin(Le),-Math.cos(Se)*Math.cos(Le));let z=(ue,ge,Ce,Me,ce)=>ge?ue.value.copy(ge):ue.value.setRGB(...Ce).lerp(new Ve(...Me),re).lerp(new Ve(...ce),ye);z(p.sky,pe,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),z(p.tint,J,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function ie(){t.removeFromParent();for(let X of t.children)X.dispose?.(),X.geometry.dispose(),X.material.dispose();t.clear(),u.map.dispose(),l.forEach(X=>X.dispose()),l.clear()}return Y(0),{group:t,select:K,update:Y,dispose:ie}}function Np(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new qt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Up(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let b=0;b<a[u].length;++b)p.push(a[u][b][f]);let g=Up(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Up(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Ct(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);o.setComponent(f+h,g,b)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Qu(i,e){if(e===bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gs||e===Ya){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Gs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kp(i,e,t,n){let r=new Map,s=new Map(i.objects.map((p,g)=>[p,g])),a=(p,g,b)=>{if(!g||!g.visible||/^(microwaveDoor|pianoKeyGlow|tardisGlow|turntable|xmas|officeGlobe|printerPostcard|faucetWater|faucetRipple)/.test(p))return;let m=p.startsWith("officeDrawer")?"entry":p.startsWith("zerog_hall")||p.startsWith("hall")?"hall":p.includes("kitchen")||i.id==="nyc_kitchen_dining"?g.position.z>3?"counter":"range":i.id;g.updateWorldMatrix(!0,!0),g.traverseVisible(d=>{if(b?.some(S=>d.parent===n.node(S)||d.parent.parent===n.node(S))||!d.isMesh||!d.castShadow||d.material.transparent||!d.geometry.index)return;let x=d.material,v=x.userData.nativePBR;if(!v&&(!x.lightMap||x.map||x.sheen||x.userData.optical==="Evergreen")||v&&(x.map||x.emissiveMap))return;let _=m+"/"+(v?"native":[x.ior,x.clearcoat,x.clearcoatRoughness,x.specularIntensity,x.side,x.envMapIntensity].join("/"));r.has(_)||r.set(_,[]),r.get(_).push({o:d,base:d.matrixWorld.clone(),index:s.get(d),node:g})})};for(let p of n.manifest)p.room===i.id&&a(p.id,n.node(p.id),p.carry);for(let{p,group:g}of t.values())p.room===i.id&&p.id.startsWith("officeDrawer")&&a(p.id,g);let o=new Map;for(let p of i.objects)p.name.includes("_static_")&&p.geometry.index.count<9e4&&p.parent&&p.visible&&p.castShadow&&p.material.lightMap&&!p.material.map&&!p.material.emissiveMap&&!p.material.transparent&&!p.material.sheen&&!p.material.userData.ratedGlow&&o.set(p.material.name,p);let c=[];for(let p of r.values()){for(let{o:R}of p.slice()){let M=o.get(R.material.name);!M||M.material.userData.optical!==R.material.userData.optical||(o.delete(R.material.name),p.unshift({o:M,base:M.matrixWorld.clone(),index:s.get(M),node:e}))}if(p.length<2)continue;for(let{o:R}of p)R.userData.restBatched=!0;let g=p[0].o.material,b=g.userData.nativePBR,m=g;b&&(m=new pi({vertexColors:!0,side:Nt,envMap:g.envMap}),m.onBeforeCompile=R=>{R.vertexShader=`varying vec2 finish;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finish=uv;`),R.fragmentShader=`varying vec2 finish;
`+R.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.y;")});let d=R=>{let M=Np(p.map(({o:P,index:T,base:w})=>{let E=(R[T]??P.geometry).clone().applyMatrix4(w);if(b){let{color:D,metalness:U,roughness:C}=P.material,H=E.attributes.position.count,G=new Float32Array(H*3),L=new Float32Array(H*2);for(let I=0;I<H;I++)D.toArray(G,I*3),L[2*I]=C,L[2*I+1]=U;E.setAttribute("color",new Ct(G,3)),E.setAttribute("uv",new Ct(L,2))}for(let D of Object.keys(E.attributes))["position","normal",...b?["color","uv"]:["uv1"]].includes(D)||E.deleteAttribute(D);return E}));return M.computeBoundingBox(),M},x=d(i.low),v=new gt(x,m);v.name="Rest "+p[0].o.name,v.userData.eggDynamic=!0,v.userData.room=i.id,v.receiveShadow=v.castShadow=!0,e.add(v);let _=[...new Set(p.map(R=>R.node).filter(R=>R!==e))].map(R=>({n:R,matrix:R.matrix.clone()})),S=p.every(R=>R.index===void 0)?x:null;c.push(()=>{let R=!n.gravity.active&&!n.inspect.active&&_.every(({n:M,matrix:P})=>(M.updateMatrix(),M.visible&&P.equals(M.matrix)))&&p.every(({o:M})=>!M.material.emissiveIntensity||M.material.emissive.getHex()===0);v.visible=R,R&&(v.geometry=i.bound===i.high?S??=d(i.high):x);for(let{o:M}of p)M.visible=!R,M.userData.restHidden=R})}let l,u,h,f=[...t.values()].filter(({p})=>p.room===i.id&&p.id.startsWith("officeDrawer"));return()=>{let p=f.some(g=>g.value!==0);if(!(l===i.bound&&u===n.revision&&h===p)){l=i.bound,u=n.revision,h=p;for(let g of c)g()}}}var rl=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);a=Ji.resolveURL(l,this.path)}else a=Ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new zr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Gp){try{a[lt.KHR_BINARY_GLTF]=new yh(e)}catch(h){r&&r(h);return}s=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:a[h]=new rh;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Mh(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[h]=new Sh;break;case lt.KHR_MESH_QUANTIZATION:a[h]=new wh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Tx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ih=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ve(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],an);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yi(u),l.distance=h;break;case"spot":l=new Vr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},rh=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let r=[];e.color=new Ve(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(o,o)}return Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ft)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(o[0],o[1],o[2],an),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ft)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},bh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},vh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xh=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,r.mode,r.filter),p})})}else return null}},_h=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let g of h){let b=new Ye,m=new V,d=new It,x=new V(1,1,1),v=new Hi(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,b.compose(m,d,x));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];v.instanceColor=new fr(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);zt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Gp="glTF",to=12,Op={JSON:1313821514,BIN:5130562},yh=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,to),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-to,s=new DataView(e,to),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Op.JSON){let l=new Uint8Array(e,to+a,o);this.content=n.decode(l)}else if(c===Op.BIN){let l=to+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Ah[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ah[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=ea[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(p)},o,l,an,f)})})}},Sh=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wh=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},sl=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=r-t,h=(n-t)/u,f=h*h,p=f*h,g=e*l,b=g-l,m=-2*p+3*f,d=p-f,x=1-m,v=d-f+h;for(let _=0;_!==o;_++){let S=a[b+_+o],R=a[b+_+c]*u,M=a[g+_+o],P=a[g+_]*u;s[_]=x*S+v*R+m*M+d*P}return s}},Ax=new It,Th=class extends sl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Ax.fromArray(s).normalize().toArray(s),s}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bp={9728:Qt,9729:Rt,9984:pc,9985:Os,9986:Yr,9987:on},zp={33071:ti,33648:Ts,10497:Mn},eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ex={CUBICSPLINE:void 0,LINEAR:Ur,STEP:Fr},th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),i.DefaultMaterial}function ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cx(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Px(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ix(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nh(t.attributes):e=i.indices+":"+nh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+nh(i.targets[n]);return e}function nh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lx=new Ye,Rh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new ji(this.options.manager):this.textureLoader=new za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return ns(s,o,r),Ii(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Ji.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=eh[r.type],o=ea[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new Ct(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=eh[r.type],l=ea[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,b,m;if(p&&p!==h){let d=Math.floor(f/p),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,v=t.cache.get(x);v||(b=new l(o,d*p,r.count*p/u),v=new ur(b,p/u),t.cache.add(x,v)),m=new hr(v,c,f%p/u,g)}else o===null?b=new l(r.count*c):b=new l(o,f,r.count*c),m=new Ct(b,c,g);if(r.sparse!==void 0){let d=eh.SCALAR,x=ea[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,S=new x(a[1],v,r.sparse.count*d),R=new l(a[2],_,r.sparse.count*c);o!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,P=S.length;M<P;M++){let T=S[M];if(m.setX(T,R[M*c]),c>=2&&m.setY(T,R[M*c+1]),c>=3&&m.setZ(T,R[M*c+2]),c>=4&&m.setW(T,R[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return u.magFilter=Bp[f.magFilter]||Rt,u.minFilter=Bp[f.minFilter]||on,u.wrapS=zp[f.wrapS]||Mn,u.wrapT=zp[f.wrapT]||Mn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==Rt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new en(b);m.needsUpdate=!0,f(m)}),t.load(Ji.resolveURL(h,s.path),g,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Ii(h,a),h.userData.mimeType=a.mimeType||Dx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Us,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fs,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return pi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let h=r[lt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Ve(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],an),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Ft)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Nt);let u=s.alphaMode||th.OPAQUE;if(u===th.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===th.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==nn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new tt(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==nn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==nn){let h=s.emissiveFactor;o.emissive=new Ve().setRGB(h[0],h[1],h[2],an)}return s.emissiveTexture!==void 0&&a!==nn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(l).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Ii(h,s),t.associations.set(h,{materials:e}),s.extensions&&ns(r,h,s),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Vp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Ix(l),h=r[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Vp(new qt,l,t),r[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Rx(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let b=u[p],m=a[p],d,x=l[p];if(m.mode===ri.TRIANGLES||m.mode===ri.TRIANGLE_STRIP||m.mode===ri.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new wa(b,x):new gt(b,x),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===ri.TRIANGLE_STRIP?d.geometry=Qu(d.geometry,Ya):m.mode===ri.TRIANGLE_FAN&&(d.geometry=Qu(d.geometry,Gs));else if(m.mode===ri.LINES)d=new Aa(b,x);else if(m.mode===ri.LINE_STRIP)d=new Or(b,x);else if(m.mode===ri.LINE_LOOP)d=new Ea(b,x);else if(m.mode===ri.POINTS)d=new Ra(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Px(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Ii(d,s),m.extensions&&ns(r,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return s.extensions&&ns(r,h[0],s),h[0];let f=new pn;s.extensions&&ns(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(ke.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ye;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ta(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let p=r.channels[h],g=r.samplers[p.sampler],b=p.target,m=b.node,d=r.parameters!==void 0?r.parameters[g.input]:g.input,x=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],g=h[2],b=h[3],m=h[4],d=[];for(let v=0,_=f.length;v<_;v++){let S=f[v],R=p[v],M=g[v],P=b[v],T=m[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=n._createAnimationTracks(S,R,M,P,T);if(w)for(let E=0;E<w.length;E++)d.push(w[E])}let x=new Na(s,void 0,d);return Ii(x,r),x})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Lx)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new Ls:l.length>1?u=new pn:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Ii(u,s),s.extensions&&ns(n,u,s),s.matrix!==void 0){let h=new Ye;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new pn;n.name&&(s.name=r.createUniqueName(n.name)),Ii(s,n),n.extensions&&ns(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,p]of r.associations)(f instanceof Dn||f instanceof en)&&h.set(f,p);return u.traverse(f=>{let p=r.associations.get(f);p!=null&&h.set(f,p)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];yr[s.path]===yr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(yr[s.path]){case yr.weights:l=Ti;break;case yr.rotation:l=Ai;break;case yr.translation:case yr.scale:l=Ei;break;default:n.itemSize===1?l=Ti:l=Ei;break}let u=r.interpolation!==void 0?Ex[r.interpolation]:Ur,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+yr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ai?Th:sl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fx(i,e,t){let n=e.attributes,r=new dt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),o.normalized){let u=Eh(ea[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new V,c=new V;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let b=Eh(ea[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Sn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Vp(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ah[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return ft.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ii(i,e),Fx(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Cx(i,e.targets,t):i})}var Ch=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function o(d){for(var x=new Uint8Array(d.length),v=0;v<d.length;++v){var _=d.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var S=0,v=0;v<d.length;++v)x[S++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,S)}function c(d,x,v,_,S,R,M){var P=d.exports.sbrk,T=_+3&-4,w=P(T*S),E=P(R.length),D=new Uint8Array(d.exports.memory.buffer);D.set(R,E);var U=x(w,_,S,E,R.length);if(U==0&&M&&M(w,T,S),v.set(D.subarray(w,w+_*S)),P(w-P(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function p(d){var x={object:new Worker(d),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(d){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),S=h.length;S<d;++S)h[S]=p(_);for(var S=d;S<h.length;++S)h[S].object.postMessage({});h.length=d,URL.revokeObjectURL(_)}function b(d,x,v,_,S){for(var R=h[0],M=1;M<h.length;++M)h[M].pending<R.pending&&(R=h[M]);return new Promise(function(P,T){var w=new Uint8Array(v),E=++f;R.pending+=d,R.requests[E]={resolve:P,reject:T},R.object.postMessage({id:E,count:d,size:x,source:w,mode:_,filter:S},[w.buffer])})}function m(d){var x=d.data;if(!x.id)return self.close();self.ready.then(function(v){try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,x,v,_,S){c(s,s.exports.meshopt_decodeVertexBuffer,d,x,v,_,s.exports[l[S]])},decodeIndexBuffer:function(d,x,v,_){c(s,s.exports.meshopt_decodeIndexBuffer,d,x,v,_)},decodeIndexSequence:function(d,x,v,_){c(s,s.exports.meshopt_decodeIndexSequence,d,x,v,_)},decodeGltfBuffer:function(d,x,v,_,S,R){c(s,s.exports[u[S]],d,x,v,_,s.exports[l[R]])},decodeGltfBufferAsync:function(d,x,v,_,S){return h.length>0?b(d,x,v,u[_],l[S]):a.then(function(){var R=new Uint8Array(d*x);return c(s,s.exports[u[_]],R,d,x,v,s.exports[l[S]]),R})}}})();var Hp=()=>new Promise(requestAnimationFrame);function Ux(i){let e=[];return i.traverse(t=>{t.isMesh&&e.push(t)}),e}var Wp=i=>i.reduce((e,t)=>e+t.geometry.index.count/3,0);function qp(i,e,t,n,r){let s=i.rooms.map((I,O)=>({id:I.id,bit:1<<O,activeLod:"hidden",lod0Tris:0,lod1Tris:0})),a=new Map(s.map(I=>[I.id,I])),o=()=>!e.isTouchDevice&&e.settings.mode!=="Low"&&e.settings.tier!=="Low";Ch.useWorkers(e.isTouchDevice?1:3);let c=new rl().setMeshoptDecoder(Ch),l=new nn,u;function h(I){return u??=new Worker("./lod-worker.js?v=30",{type:"module"}),new Promise((O,k)=>{u.onerror=k,u.onmessage=({data:q})=>{if(q.error){k(Error(q.error));return}O(q.meshes.map(({name:de,index:Ee,attributes:Ie,box:me,sphere:$})=>{let B=new qt;B.setIndex(new Ct(Ee,1));for(let[j,fe]of Object.entries(Ie))B.setAttribute(j,fe.stride?new hr(new ur(fe.array,fe.stride),fe.itemSize,fe.offset,fe.normalized):new Ct(fe.array,fe.itemSize,fe.normalized));return B.boundingBox=new dt().copy(me),B.boundingSphere=new Sn().copy($),{name:de,geometry:B}}))},u.postMessage("assets/"+I.id+".glb?v=30")})}let f=s.map(I=>c.loadAsync("assets/"+I.id+"-lod1.glb")),p=o()?h(s[0]):null,g={mirror:0,shadow:0,ao:0,violations:0},b,m=!1,d=0,x=0,v=0;i.prioritize=I=>{b=I;let O=a.get(I);O&&(x|=O.bit)};function _(I,O){let k=a.get(I);k.objects=Ux(O),k.low=k.objects.map(q=>q.geometry),k.lod1Tris=Wp(k.objects)}let S=new kr;l.visible=!1;async function R(I){let O=e.gl,k=0;for(let q of I){let de=new gt(q,l);de.frustumCulled=!1,S.add(de);for(let me of Object.values(q.attributes))k+=me.array.byteLength;if(k<4e6&&q!==I.at(-1))continue;await Hp();let Ee=O.autoClear,Ie=O.shadowMap.needsUpdate;O.autoClear=!1,O.shadowMap.needsUpdate=!1;try{O.render(S,t)}finally{O.autoClear=Ee,O.shadowMap.needsUpdate=Ie,S.clear()}k=0}}async function M(I,O){let k=await O,q=k.map(de=>de.geometry);if(k.length!==I.objects.length||k.some((de,Ee)=>de.name!==I.objects[Ee].name))throw Error("Mismatched LOD primitives in "+I.id);await Promise.all([n.indexHigh(I.objects,q),R(q.filter((de,Ee)=>!I.objects[Ee].userData.restBatched))]),I.lod0Tris=Wp(k),I.high=q,v|=I.bit}function P(I){if(I.id===b)return-2;if(I.bit&d)return-1;let O=r.doors.find(k=>k.bit===I.bit);return O?O.box.distanceToPoint(t.position):0}async function T(){if(!(m||!o())){m=!0;try{for(;o();){let I=s.filter(O=>!O.high&&x&O.bit).sort((O,k)=>P(O)-P(k))[0];if(!I||(await Hp(),!o()))return;await M(I,h(I))}}finally{u?.terminate(),u=null,m=!1}}}function w(I){for(let O of s){let k=I&O.bit&&O.high?O.high:O.low;if(!(O.bound===k||!k)){O.bound=k;for(let q=0;q<k.length;q++)O.objects[q].geometry=k[q];O.updateRest?.()}}}function E(I,O){let k=r.bits.get(I)??1;for(let q of r.doors)q.opening.distanceToPoint(t.position)<=1.35&&i.openDoor(q.id)&&(k|=q.bit|1);x|=k&O,d=o()?r.bits.get(I)&O:0,w(d);for(let q of s)q.updateRest?.();for(let q of s){let de=O&q.bit?q.high&&q.bound===q.high?"lod0":"lod1":"hidden";q.activeLod!==de&&n.invalidatePick(),q.activeLod=de}!m&&o()&&x&~v&&i.streamReady&&T()}function D(I){w(0),g[I]++;for(let O of s)O.low&&O.objects.some((k,q)=>k.geometry!==O.low[q])&&g.violations++}let U=e.gl.shadowMap,C=U.render.bind(U);U.render=(I,O,k)=>{if(!U.needsUpdate||!I.length)return C(I,O,k);D("shadow"),r.reveal(!0);try{return C(I,O,k)}finally{r.reveal(!1),w(d)}};function H(){return Object.fromEntries(s.map(I=>[I.id,{lod0Loaded:!!I.high,activeLod:I.activeLod,lod0Tris:I.lod0Tris,lod1Tris:I.lod1Tris}]))}async function G(I){let O=await c.loadAsync("assets/"+i.hallEggs+"?v=30");for(let k of[...I.children])(k.name==="xmas_tree_present_1"||k.name==="hall_cabinet_hp_reeded"||k.name.startsWith("zerog_hall_"))&&I.remove(k);I.add(O.scene)}function L(I,O,k){let q=a.get(I);q.updateRest=kp(q,O,k,i.eggs)}return{low:f,bind:_,batch:L,mountHall:G,entry:async()=>{p&&await M(s[0],p),p=null},stream:T,select:E,state:H,passes:g,mirror:()=>D("mirror"),ao:()=>D("ao"),restore:()=>w(d)}}var al=["Low","Medium","High","Ultra"],Xp=[85e4,145e4,21e5,33e5],Nx=[1,.85,.72,.62];function jp(i,e,t,n,r){return/swiftshader|llvmpipe/i.test(i)||t<4||n<4?0:e?t>=6&&n>=6?1:0:/RTX|Radeon RX [67]/i.test(i)&&!/Apple|Intel|Iris|UHD/i.test(i)&&t>=8&&n>=8?2:(/Apple M[1-9]/i.test(i)||/Intel|Iris|Vega|UHD/i.test(i)||t<6||r>84e5,1)}function Yp(i,e){let t=new Float32Array(1024),n=new Uint16Array(201),r="Auto",s=i,a=0,o=0,c=0,l=0,u=0,h=0,f=0;function p(){n.fill(0),o=c=l=f=u=h=0}function g(){e(r,s,Nx[a]),p()}function b(d){r=d,s=d==="Auto"?i:al.indexOf(d),a=0,g()}function m(d){if(r!=="Auto"||d<=0)return;if(d>1200){p();return}let x=Math.min(200,d);if(f+=x,f<400)return;for(u=u?u+(x-u)*(1-Math.exp(-x/1400)):x;c&&(l+x>2e3||c===t.length);){let _=t[o];n[Math.round(_)]--,l-=_,c--,o=(o+1)%t.length}if(t[(o+c)%t.length]=x,c++,l+=x,n[Math.round(x)]++,f>=1200&&u>32&&s>0){s--,a=0,g();return}if(f<2200||l<1500)return;let v=Math.ceil(c*.95);for(h=0;h<200&&(v-=n[h])>0;)h++;if(u>20&&h>24){if(a<3)a++;else if(s>0)s--,a=0;else return;g()}else if(f>=6e3&&u<17&&h<=20){if(a>0)a--;else if(s<i)s++;else return;g()}}return{sample:m,select:b,reset:p}}var Ph=i=>new V(...i),ta=i=>({value:i});function kx(i,e,t){let n=Ph(i.center),r=Ph(i.normal).normalize(),s=Ph(i.up??[0,1,0]).cross(r).normalize(),a=r.clone().cross(s),o=new dt;for(let v of[-.5,.5])for(let _ of[-.5,.5])o.expandByPoint(n.clone().addScaledVector(s,i.width*v).addScaledVector(a,i.height*_));o.expandByScalar(.009);let c=new Wt;c.quaternion.setFromRotationMatrix(new Ye().makeBasis(s.clone().negate(),a,r.clone().negate()));let u=(e?384:768)/Math.max(i.width,i.height),h=new tn(Math.round(u*i.width),Math.round(u*i.height),{type:Xt,samples:0,generateMipmaps:!!i.television,minFilter:i.television?on:Rt}),f=ta(!1),p=new V,g=new V,b,m;function d(v){m=v===1?.0025:4e-4;let _=v===0?0:e?384:[0,384,512,768][v];if(!_)return;let S=_/Math.max(i.width,i.height);h.setSize(Math.round(S*i.width),Math.round(S*i.height)),b=void 0}function x(v,_,S,R,M,P,T,w){let E=(i.maxDistance??(e?5:9))+(f.value?.06:0);if(f.value=!1,M&&M!==i.room||P&&i.television||!R.intersectsBox(o))return;p.subVectors(S,n);let D=p.dot(r);if(D<.012||p.length()>E)return;if(b===w&&g.distanceToSquared(S)<=m)return f.value=!0,!1;c.position.copy(S).addScaledVector(r,-2*D),c.updateMatrixWorld();let U=p.dot(s),C=-p.dot(a);c.near=D+.001,c.far=D+80;let H=c.near/D;c.projectionMatrix.makePerspective((U-i.width/2)*H,(U+i.width/2)*H,(C+i.height/2)*H,(C-i.height/2)*H,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),v.setRenderTarget(h),t.mirrorLOD.mirror();let G=t.reflectRooms(c,i.room,n),L=v.shadowMap.needsUpdate;v.shadowMap.needsUpdate=!1;try{v.render(_,c)}finally{t.mirrorLOD.restore(),G(),v.shadowMap.needsUpdate=L}return g.copy(S),b=w,f.value=!0,!0}return{quality:d,capture:x,target:h,enabled:f,center:n,right:s,up:a,normal:r,spec:i}}function Ox(i){let e={},t="",n="";return i.forEach(({center:r,right:s,up:a,normal:o,spec:c,enabled:l,target:u},h)=>{let f=String(h);e["image"+f]=ta(u.texture),e["activePlane"+f]=l,e["center"+f]=ta(r),e["right"+f]=ta(s.clone().divideScalar(c.width)),e["up"+f]=ta(a.clone().divideScalar(c.height)),e["face"+f]=ta(o),t+=`uniform sampler2D image${f}; uniform bool activePlane${f};
      uniform vec3 center${f},right${f},up${f},face${f};
`,n+=`if(activePlane${f}){
      vec3 d=world-center${f};
      vec2 xy=vec2(-dot(d,right${f}),dot(d,up${f}));
      if(max(abs(xy.x),abs(xy.y))<.503 && abs(dot(d,face${f}))<.012){
        float fres=pow(1.-clamp(dot(normalize(cameraPosition-world),face${f}),0.,1.),5.);
        vec3 light=textureLod(image${f},xy+.5,${c.television?"2.5":"0."}).rgb;
        rgb=${c.television?"vec3(.006,.008,.012)+light/(1.+.38*light)*(.053+.136*fres)":"light*mix(vec3(.91,.92,.934),vec3(1.),fres)"};
      }
    }
`}),new _t({uniforms:e,side:Nt,vertexShader:`varying vec3 world; void main(){
      vec4 p=modelMatrix*vec4(position,1.); world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`varying vec3 world; void main(){
      vec3 rgb=vec3(.006,.008,.012);
      ${n}
      gl_FragColor=vec4(rgb,1.);}`})}function Bx(i,e){let t=!1;for(let n=0,r=i.length-1;n<i.length;r=n++){let[s,a]=i[n],[o,c]=i[r];a>e.z!=c>e.z&&e.x<(o-s)*(e.z-a)/(c-a)+s&&(t=!t)}return t}function Kp(i,e,t,n,r){let s=r.mirrors,a=new Map,o=new kn,c=new Ye,l=new V,u=!1,h=0;function f(b){let m=s.filter(x=>x.room===b.userData.room&&x.material===b.userData.reflectionPanel);if(!m.length||a.has(b))return;let d=m.map(x=>kx(x,t,r));for(let x of d)x.quality(h);a.set(b,{planes:d,material:Ox(d),fallback:b.material})}function p(b,m){if(!a.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),m??=r.rooms.find(v=>v.walk?.some(_=>Bx(_,l)))?.id,o.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let d=i.getRenderTarget(),x=0;for(let[v,_]of a)v.material=_.fallback;if(!h)return 0;try{for(let[v,_]of a){_.active=!1;let S=v;for(;S&&S.visible&&S!==b;)S=S.parent;if(S===b){v.visible=!1;try{for(let R of _.planes)R.capture(i,b,l,o,m,u,e,r.reflectionState)&&x++,R.enabled.value&&(_.active=!0)}finally{v.visible=!0}}}}finally{i.setRenderTarget(d);for(let[v,_]of a)_.active&&(v.material=_.material)}return x}function g(){for(let[b,m]of a){b.material=m.fallback,m.material.dispose();for(let d of m.planes)d.target.dispose()}a.clear()}return{register:f,render:p,dispose:g,setTvOn:b=>{u=!!b,r.reflectionState++},quality(b){h=b;for(let m of a.values())for(let d of m.planes)d.quality(h)}}}var ol=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zx=new Ki(-1,1,1,-1,0,1),Ih=class extends qt{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},Vx=new Ih,Mr=class{constructor(e){this._mesh=new gt(Vx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var no={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ye},cameraProjectionMatrixInverse:{value:new Ye},cameraWorldMatrix:{value:new Ye},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},io={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},cl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Jp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Gx(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new V(Math.cos(c),Math.sin(c),0).normalize();r[a*4]=(l.x*.5+.5)*255,r[a*4+1]=(l.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}let s=new ni(r,e,e);return s.wrapS=Mn,s.wrapT=Mn,s.needsUpdate=!0,s}function Gx(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}var ro={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Dh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraProjectionMatrixInverse:{value:new Ye},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      \t\tvec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    \t\tmat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Dh(i,e,t){let n=Hx(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function Hx(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new V(Math.cos(s),Math.sin(s),a))}return n}var ll={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ul=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(c+l)*u,f=c-h,p=l-h,g=e-f,b=t-p,m,d;g>b?(m=1,d=0):(m=0,d=1);let x=g-m+u,v=b-d+u,_=g-1+2*u,S=b-1+2*u,R=c&255,M=l&255,P=this.perm[R+this.perm[M]]%12,T=this.perm[R+m+this.perm[M+d]]%12,w=this.perm[R+1+this.perm[M+1]]%12,E=.5-g*g-b*b;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[P],g,b));let D=.5-x*x-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[T],x,v));let U=.5-_*_-S*S;return U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[w],_,S)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),h=Math.floor(t+l),f=Math.floor(n+l),p=1/6,g=(u+h+f)*p,b=u-g,m=h-g,d=f-g,x=e-b,v=t-m,_=n-d,S,R,M,P,T,w;x>=v?v>=_?(S=1,R=0,M=0,P=1,T=1,w=0):x>=_?(S=1,R=0,M=0,P=1,T=0,w=1):(S=0,R=0,M=1,P=1,T=0,w=1):v<_?(S=0,R=0,M=1,P=0,T=1,w=1):x<_?(S=0,R=1,M=0,P=0,T=1,w=1):(S=0,R=1,M=0,P=1,T=1,w=0);let E=x-S+p,D=v-R+p,U=_-M+p,C=x-P+2*p,H=v-T+2*p,G=_-w+2*p,L=x-1+3*p,I=v-1+3*p,O=_-1+3*p,k=u&255,q=h&255,de=f&255,Ee=this.perm[k+this.perm[q+this.perm[de]]]%12,Ie=this.perm[k+S+this.perm[q+R+this.perm[de+M]]]%12,me=this.perm[k+P+this.perm[q+T+this.perm[de+w]]]%12,$=this.perm[k+1+this.perm[q+1+this.perm[de+1]]]%12,B=.6-x*x-v*v-_*_;B<0?r=0:(B*=B,r=B*B*this._dot3(this.grad3[Ee],x,v,_));let j=.6-E*E-D*D-U*U;j<0?s=0:(j*=j,s=j*j*this._dot3(this.grad3[Ie],E,D,U));let fe=.6-C*C-H*H-G*G;fe<0?a=0:(fe*=fe,a=fe*fe*this._dot3(this.grad3[me],C,H,G));let ee=.6-L*L-I*I-O*O;return ee<0?o=0:(ee*=ee,o=ee*ee*this._dot3(this.grad3[$],L,I,O)),32*(r+s+a+o)}noise4d(e,t,n,r){let s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,h,f,p,g,b=(e+t+n+r)*c,m=Math.floor(e+b),d=Math.floor(t+b),x=Math.floor(n+b),v=Math.floor(r+b),_=(m+d+x+v)*l,S=m-_,R=d-_,M=x-_,P=v-_,T=e-S,w=t-R,E=n-M,D=r-P,U=T>w?32:0,C=T>E?16:0,H=w>E?8:0,G=T>D?4:0,L=w>D?2:0,I=E>D?1:0,O=U+C+H+G+L+I,k=a[O][0]>=3?1:0,q=a[O][1]>=3?1:0,de=a[O][2]>=3?1:0,Ee=a[O][3]>=3?1:0,Ie=a[O][0]>=2?1:0,me=a[O][1]>=2?1:0,$=a[O][2]>=2?1:0,B=a[O][3]>=2?1:0,j=a[O][0]>=1?1:0,fe=a[O][1]>=1?1:0,ee=a[O][2]>=1?1:0,Te=a[O][3]>=1?1:0,Oe=T-k+l,N=w-q+l,we=E-de+l,Z=D-Ee+l,te=T-Ie+2*l,he=w-me+2*l,Fe=E-$+2*l,Re=D-B+2*l,Be=T-j+3*l,xe=w-fe+3*l,Q=E-ee+3*l,A=D-Te+3*l,y=T-1+4*l,W=w-1+4*l,K=E-1+4*l,le=D-1+4*l,Y=m&255,ie=d&255,X=x&255,oe=v&255,pe=o[Y+o[ie+o[X+o[oe]]]]%32,J=o[Y+k+o[ie+q+o[X+de+o[oe+Ee]]]]%32,be=o[Y+Ie+o[ie+me+o[X+$+o[oe+B]]]]%32,re=o[Y+j+o[ie+fe+o[X+ee+o[oe+Te]]]]%32,ye=o[Y+1+o[ie+1+o[X+1+o[oe+1]]]]%32,Se=.6-T*T-w*w-E*E-D*D;Se<0?u=0:(Se*=Se,u=Se*Se*this._dot4(s[pe],T,w,E,D));let Le=.6-Oe*Oe-N*N-we*we-Z*Z;Le<0?h=0:(Le*=Le,h=Le*Le*this._dot4(s[J],Oe,N,we,Z));let z=.6-te*te-he*he-Fe*Fe-Re*Re;z<0?f=0:(z*=z,f=z*z*this._dot4(s[be],te,he,Fe,Re));let ue=.6-Be*Be-xe*xe-Q*Q-A*A;ue<0?p=0:(ue*=ue,p=ue*ue*this._dot4(s[re],Be,xe,Q,A));let ge=.6-y*y-W*W-K*K-le*le;return ge<0?g=0:(ge*=ge,g=ge*ge*this._dot4(s[ye],y,W,K,le)),27*(u+h+f+p+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var na=class i extends ol{constructor(e,t,n=512,r=512,s,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new tn(this.width,this.height,{type:Xt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new _t({defines:Object.assign({},no.defines),uniforms:br.clone(no.uniforms),vertexShader:no.vertexShader,fragmentShader:no.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Fa,this.normalMaterial.blending=fn,this.pdMaterial=new _t({defines:Object.assign({},ro.defines),uniforms:br.clone(ro.uniforms),vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new _t({defines:Object.assign({},io.defines),uniforms:br.clone(io.uniforms),vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new _t({uniforms:br.clone(ll.uniforms),vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ga,blendDst:qr,blendEquation:Xn,blendSrcAlpha:Va,blendDstAlpha:qr,blendEquationAlpha:Xn}),this.blendMaterial=new _t({uniforms:br.clone(cl.uniforms),vertexShader:cl.vertexShader,fragmentShader:cl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ic,blendSrc:Ga,blendDst:qr,blendEquation:Xn,blendSrcAlpha:Va,blendDstAlpha:qr,blendEquationAlpha:Xn}),this._fsQuad=new Mr(null),this._originalClearColor=new Ve,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Br,this.depthTexture.format=gr,this.depthTexture.type=mr,this.normalRenderTarget=new tn(this.width,this.height,{minFilter:Qt,magFilter:Qt,type:Xt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Dh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new ul,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;r[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new ni(r,e,e,Ln,jn);return s.wrapS=Mn,s.wrapT=Mn,s.needsUpdate=!0,s}};na.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Lh=class extends na{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function Zp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=navigator.maxTouchPoints>0||n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),s=new Qc({canvas:i,powerPreference:r?"default":"high-performance"});s.toneMapping=hc,s.shadowMap.enabled=!0,s.shadowMap.type=nc,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let a=s.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES),c=o.includes(2)?2:0,l=new tn(1,1,{samples:c,type:Xt}),u=new tn(1,1,{type:Xt,depthBuffer:!1}),h=new tn(1,1,{type:Xt,depthBuffer:!1,generateMipmaps:!0,minFilter:on}),f=new tn(1,1,{type:Xt,depthBuffer:!1});h.texture.name="UnrealBloom.bright",f.texture.name="UnrealBloom.glow";let p={value:null},g="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",b=new Mr(new _t({vertexShader:g,uniforms:{source:{value:null}},fragmentShader:`
    varying vec2 v;
    uniform sampler2D source;
    void main(){
      vec3 c=texture2D(source,v).rgb;
      gl_FragColor=vec4(c*smoothstep(1.22,1.23,luminance(c)),1.);
    }`})),m=new Mr(new _t({vertexShader:g,uniforms:{source:{value:h.texture},strength:{value:t.bloom??.012}},fragmentShader:`
    varying vec2 v;
    uniform sampler2D source;
    uniform float strength;
    vec3 tent(float level){
      vec2 t=.5*exp2(level)/vec2(textureSize(source,0));
      return .25*(textureLod(source,v+t,level).rgb+textureLod(source,v-t,level).rgb+
        textureLod(source,v+vec2(t.x,-t.y),level).rgb+textureLod(source,v+vec2(-t.x,t.y),level).rgb);
    }
    void main(){
      gl_FragColor=vec4(strength*(.68*tent(1.)+.64*tent(2.8)+.60*tent(4.3)+.56*tent(5.6)+.52*tent(6.9)),1.);
    }`})),d={value:.0039},x={value:0},v={value:!1},_={detail:v,grain:d,vignette:x,gtao:!r,exposureScale:{value:1},bloom:!0},S={value:1},R={value:l.texture},M={value:null},P=fetch("assets/agx.bin?v=29").then(N=>N.arrayBuffer()).then(N=>{let we=new Ps(new Uint16Array(N),64,64,64);we.type=Xt,we.minFilter=we.magFilter=Rt,we.needsUpdate=!0,M.value=we}),T=new Mr(new _t({uniforms:{resolutionScale:S,grain:d,vignette:x,frame:R,agx:M,bloomMap:p,useBloom:{value:!1}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;
 uniform sampler2D frame,bloomMap;
 uniform bool useBloom;
 uniform highp sampler3D agx;
 uniform float grain,vignette,resolutionScale;
 void main(){
 vec2 d=v-.5;
 vec3 sceneRGB;
 if(resolutionScale<=1.15){
   sceneRGB=texture2D(frame,v).rgb;
 }else{
 vec2 t=vec2(.46)/vec2(textureSize(frame,0)) * resolutionScale;
 sceneRGB=.25*(texture2D(frame,v-t).rgb+texture2D(frame,v+t).rgb+
                   texture2D(frame,v+vec2(t.x,-t.y)).rgb+texture2D(frame,v+vec2(-t.x,t.y)).rgb);
 }
 if(useBloom)sceneRGB+=texture2D(bloomMap,v).rgb;
 sceneRGB*=toneMappingExposure*(1.-vignette*dot(d,d));
 vec3 uvw=(log2(max(sceneRGB,vec3(.0001220703125)))+13.)/19.;
 gl_FragColor=vec4(texture(agx,(uvw*63.+.5)/64.).rgb,1.);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722))),.085);
 gl_FragColor.rgb+=.018*(1.-smoothstep(vec3(.0),vec3(.35),gl_FragColor.rgb));
 gl_FragColor.rgb+=grain*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);
 }`})),w,E,D,U,C=a.getExtension("WEBGL_debug_renderer_info"),H=a.getParameter(C?C.UNMASKED_RENDERER_WEBGL:a.RENDERER),G=jp(H,r,navigator.hardwareConcurrency||4,navigator.deviceMemory||8,innerWidth*innerHeight*devicePixelRatio**2),L=Kp(s,e,r,c,t);function I(){let N=U==="Ultra"&&E===3&&!r?1:2;return[Math.ceil(l.width/N),Math.ceil(l.height/N)]}function O(){let N=innerWidth,we=innerHeight,Z=Math.min(Xp[E],r?96e4:1/0),te=Math.min(devicePixelRatio,r?1.5:2,Math.sqrt(Z/(N*we)))*D;s.setPixelRatio(te),s.setSize(N,we,!1),l.setSize(i.width,i.height),u.setSize(l.width,l.height);let[he,Fe]=I().map(Re=>Math.ceil(Re/2));h.setSize(he,Fe),f.setSize(he,Fe),w?.setSize(...I()),e.aspect=N/we,e.updateProjectionMatrix(),_.status=(U==="Auto"?"Auto \xB7 ":"")+al[E]+" \xB7 "+i.width+"\xD7"+i.height,_.tier=al[E],_.scale=D}function k(N,we,Z){if(E!==we||U!==N||D!==Z){let te=we===0||we===1&&Z<1?0:N==="Ultra"&&we>=3&&!r&&o.includes(4)?4:c;l.samples!==te&&(l.dispose(),l.samples=te),v.value=we>=2,_.gtao=!r&&we>=3,_.bloom=we>0,E!==we&&L.quality(we)}_.mode=N,U=N,E=we,D=Z,O()}let q=Yp(G,k),de=q.select;de("Auto"),document.addEventListener("visibilitychange",q.reset);function Ee(N){document.hidden||q.sample(N)}let Ie;addEventListener("resize",()=>{if(!r)return O();clearTimeout(Ie),Ie=setTimeout(O,160)});let me=136e6/t.rooms.length,$=0,B=0;function j(N){if(!r)return;let we=N.image;for(;we.width>64&&3*Math.max(we.width/4,112)*we.width*8>4e6;){let Z=Math.floor(we.width/2),te=Math.floor(we.height/2),he=new we.data.constructor(Z*te*4);for(let Fe=0;Fe<te;Fe++)for(let Re=0;Re<Z;Re++){let Be=(Fe*we.width+Re)*8,xe=(Fe*Z+Re)*4;for(let Q=0;Q<4;Q++)he[xe+Q]=we.data[Be+Q]}Object.assign(we,{data:he,width:Z,height:te})}}function fe(N){$+=N.image.width*N.image.height*8}function ee(N,we){let Z=we.id==="nyc_living_room"||we.id==="nyc_kitchen_dining",te=r?{base:1024,day:1024,detail:1024,light:512,pbr:512}:{base:2048,day:Z&&G>=2?3072:2048,detail:1024,light:768,pbr:G>=2?1536:1280},he=new Map,Fe={base:0,day:0,detail:0,light:0,pbr:0};for(let[xe,Q]of N){let{width:A,height:y}=xe.image,W=xe.isCompressedTexture?1/0:Q==="pbr"&&G>=2&&s.extensions.has("EXT_texture_compression_bptc")?2048:te[Q],K=Math.min(1,W/Math.max(A,y));he.set(xe,K),Fe[Q]+=A*y*K**2*4*4/3}let Re=me-$/t.rooms.length,Be=Math.min(1,Math.sqrt((Re-Fe.day)/(Fe.base+Fe.light+Fe.detail+Fe.pbr)));for(let[xe,Q]of he){let{width:A,height:y}=xe.image,W=Q*(r&&N.get(xe)!=="day"?Be:1);if(W<1){let K=document.createElement("canvas");K.width=Math.max(1,Math.floor(A*W)),K.height=Math.max(1,Math.floor(y*W));let le=K.getContext("2d");le.imageSmoothingQuality="high",le.drawImage(xe.image,0,0,K.width,K.height),xe.image=K}xe.anisotropy=Math.min(G>=2?8:4,s.capabilities.getMaxAnisotropy()),B+=xe.isCompressedTexture?xe.mipmaps.reduce((K,le)=>K+le.data.byteLength,0):xe.image.width*xe.image.height*4*4/3}}function Te(N,we){let Z=s.getRenderTarget();s.setRenderTarget(l);try{return s.compileAsync(N,e,we)}finally{s.setRenderTarget(Z)}}function Oe(N,we){_.reflectionPasses=L.render(N,we),s.setRenderTarget(l),t.reveal(!1);try{s.render(N,e)}finally{t.reveal(!0)}if(_.gtao){if(!w){w=new Lh(N,e,...I()),w.output=na.OUTPUT.Default,w.blendIntensity=t.gtaoStrength??.16;let te=r?6:8;w.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:te}),w.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:te})}t.mirrorLOD?.ao?.();try{w.render(s,u,l)}finally{t.mirrorLOD?.restore?.()}}let Z=_.gtao?u:l;T.material.uniforms.useBloom.value=_.bloom,_.bloom&&(b.material.uniforms.source.value=Z.texture,s.setRenderTarget(h),b.render(s),s.setRenderTarget(f),m.render(s),p.value=f.texture),R.value=Z.texture,s.setRenderTarget(null),T.render(s)}return{gl:s,compile:Te,ready:P,registerPanel:L.register,setTvOn:L.setTvOn,disposePanels:L.dispose,settings:_,setQuality:de,render:Oe,fitProbe:j,countProbe:fe,fitRoom:ee,isTouchDevice:r,isAppleTouch:n,monitor:Ee,get samples(){return l.samples},textureBytes:()=>Math.ceil($+B)}}var ia=class extends ka{constructor(e){super(e),this.type=Xt}parse(e){let a=function(P,T){switch(P){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},h=function(P,T,w){T=T||1024;let D=P.pos,U=-1,C=0,H="",G=String.fromCharCode.apply(null,new Uint16Array(P.subarray(D,D+128)));for(;0>(U=G.indexOf(`
`))&&C<T&&D<P.byteLength;)H+=G,C+=G.length,D+=128,G+=String.fromCharCode.apply(null,new Uint16Array(P.subarray(D,D+128)));return-1<U?(w!==!1&&(P.pos+=C+U+1),H+G.slice(0,U)):!1},f=function(P){let T=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,G;for((P.pos>=P.byteLength||!(H=h(P)))&&a(1,"no header found"),(G=H.match(T))||a(3,"bad initial token"),C.valid|=1,C.programtype=G[1],C.string+=H+`
`;H=h(P),H!==!1;){if(C.string+=H+`
`,H.charAt(0)==="#"){C.comments+=H+`
`;continue}if((G=H.match(w))&&(C.gamma=parseFloat(G[1])),(G=H.match(E))&&(C.exposure=parseFloat(G[1])),(G=H.match(D))&&(C.valid|=2,C.format=G[1]),(G=H.match(U))&&(C.valid|=4,C.height=parseInt(G[1],10),C.width=parseInt(G[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||a(3,"missing format specifier"),C.valid&4||a(3,"missing image size specifier"),C},p=function(P,T,w){let E=T;if(E<8||E>32767||P[0]!==2||P[1]!==2||P[2]&128)return new Uint8Array(P);E!==(P[2]<<8|P[3])&&a(3,"wrong scanline width");let D=new Uint8Array(4*T*w);D.length||a(4,"unable to allocate buffer space");let U=0,C=0,H=4*E,G=new Uint8Array(4),L=new Uint8Array(H),I=w;for(;I>0&&C<P.byteLength;){C+4>P.byteLength&&a(1),G[0]=P[C++],G[1]=P[C++],G[2]=P[C++],G[3]=P[C++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=E)&&a(3,"bad rgbe scanline format");let O=0,k;for(;O<H&&C<P.byteLength;){k=P[C++];let de=k>128;if(de&&(k-=128),(k===0||O+k>H)&&a(3,"bad scanline data"),de){let Ee=P[C++];for(let Ie=0;Ie<k;Ie++)L[O++]=Ee}else L.set(P.subarray(C,C+k),O),O+=k,C+=k}let q=E;for(let de=0;de<q;de++){let Ee=0;D[U]=L[de+Ee],Ee+=E,D[U+1]=L[de+Ee],Ee+=E,D[U+2]=L[de+Ee],Ee+=E,D[U+3]=L[de+Ee],U+=4}I--}return D},g=function(P,T,w,E){let D=P[T+3],U=Math.pow(2,D-128)/255;w[E+0]=P[T+0]*U,w[E+1]=P[T+1]*U,w[E+2]=P[T+2]*U,w[E+3]=1},b=function(P,T,w,E){let D=P[T+3],U=Math.pow(2,D-128)/255;w[E+0]=lr.toHalfFloat(Math.min(P[T+0]*U,65504)),w[E+1]=lr.toHalfFloat(Math.min(P[T+1]*U,65504)),w[E+2]=lr.toHalfFloat(Math.min(P[T+2]*U,65504)),w[E+3]=lr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let d=f(m),x=d.width,v=d.height,_=p(m.subarray(m.pos),x,v),S,R,M;switch(this.type){case dn:M=_.length/4;let P=new Float32Array(M*4);for(let w=0;w<M;w++)g(_,w*4,P,w*4);S=P,R=dn;break;case Xt:M=_.length/4;let T=new Uint16Array(M*4);for(let w=0;w<M;w++)b(_,w*4,T,w*4);S=T,R=Xt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:v,data:S,header:d.string,gamma:d.gamma,exposure:d.exposure,type:R}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(a,o){switch(a.type){case dn:case Xt:a.colorSpace=an,a.minFilter=Rt,a.magFilter=Rt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,r)}};var Fh=.88;function Uh(i,e){let t=ke.clamp(i,0,1),n=t<.5?ke.lerp(.13,.5,t*2):t,r=ke.smoothstep(n,0,.5),s=ke.smoothstep(n,.5,1),a=(f,p,g)=>ke.lerp(ke.lerp(f,p,r),g,s),o=(f,p,g)=>new Ve(...f).lerp(new Ve(...p),r).lerp(new Ve(...g),s),c=ke.smoothstep(t,0,.5),l=c*(1-s),u=e.azimuth+n*e.sweep,h=ke.degToRad(a(32,14,5));return{direction:new V(Math.sin(u)*Math.cos(h),Math.sin(h),-Math.cos(u)*Math.cos(h)),sun:new Ve(1,.80155872,.54311744).lerp(new Ve(1,.74,.4),c).lerp(new Ve(1,.48,.25),s),strength:ke.lerp(e.intensity*1.4358848,8.4,c)*(1-s),sky:o([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:new Ve(.91952896,.88351408,.81432288).lerp(new Ve(.34,.424,.62),c).lerp(new Ve(.032,.071,.175),s),neutralFill:.89*l,reflection:a(.72,.78,.35),exposure:a(e.exposure??1,.71,.67)+.052*l,auto:ke.smoothstep(n,.2,.5)*ke.lerp(.26,Fh,s)}}var Wx=i=>new V(...i),Sr=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",Jn=i=>({value:i}),qx=`
vec3 boxRay(vec3 ray,vec3 lo,vec3 hi,vec3 center){
 vec3 p=clamp(worldAt,lo,hi);
 vec3 t=(mix(lo,hi,step(vec3(0.),ray))-p)/(ray+vec3(1.e-7));
 return normalize(p+ray*min(t.x,min(t.y,t.z))-center);
}
float aperture(vec3 c,vec3 n,vec2 halfSize){
 float facing=dot(n,solar);
 float d=dot(c-worldAt,n)/max(facing,.00001);
 vec3 hit=worldAt+solar*d-c;
 vec2 edge=abs(vec2(dot(hit,cross(n,vec3(0.,1.,0.))),hit.y))-halfSize;
 return step(.001,facing)*step(0.,d)*(1.-smoothstep(-.015,.015,max(edge.x,edge.y)));
}
`;async function $p(i,e,t,n){await e.ready;let{gl:r,fitRoom:s,countProbe:a,isTouchDevice:o}=e,c=!o&&e.settings.detail.value&&r.capabilities.maxTextures>=16,l=new Xs(r),u={};await Promise.all(t.rooms.map(async C=>{let H=await(await fetch("assets/"+C.id+".json?v=29")).json();u[C.id]={args:[H.min,H.max,H.center].map(Sr).join(","),waiters:[]}}));let h=t.rooms.length,f=!1;async function p(C){let H=await new ia().loadAsync("assets/"+C.id+".hdr");e.fitProbe(H);let G=u[C.id];if(G.map=l.fromEquirectangular(H).texture,G.local=[],G.fixtures={},c)for(let L of t.fixtures.filter(I=>I.room===C.id&&I.id!=="gallery")){let I=await new ia().loadAsync("assets/"+C.id+"-"+L.id+".hdr"),O=l.fromEquirectangular(I).texture;a(O),G.fixtures[L.id]=O,I.dispose()}if(c)for(let[L,I]of(C.localProbes??[]).entries()){let O=await new ia().loadAsync("assets/"+C.id+"-local"+L+".hdr"),k=l.fromEquirectangular(O).texture;a(k),G.local.push({map:k,spec:I}),O.dispose()}if(!f){f=!0;for(let L of t.rooms)a(G.map)}for(let L of G.waiters)L.value=G.map;G.waiters.length=0,H.dispose(),--h||l.dispose()}let g=new Gr;g.castShadow=!0,g.shadow.mapSize.setScalar(o?1024:2048);let b=11.75;g.target.position.set(-4.75,1.55,-1.275),Object.assign(g.shadow.camera,{left:-b,right:b,bottom:-b,top:b,near:.1,far:4*b}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.012,i.add(g,g.target);let m=Jn(new Ve),d=Jn(new V),x={};for(let C of t.fixtures){let H=new Yi(C.color,0);H.position.fromArray(C.position),i.add(H),x[C.id]={f:C,point:H,power:Jn(0),override:null,bulbs:[]}}let v=[],_=Jn(0),S=Jn(new Ve);async function R(C,H,G){let L=!o&&r.extensions.has("EXT_texture_compression_bptc")&&typeof OffscreenCanvas<"u"?new Worker("./atlas.js?v=29"):null;async function I(xe,Q){if(L&&Q){let A=await new Promise(y=>{L.onmessage=W=>y(W.data),L.onerror=()=>y(null),L.postMessage({url:xe})});if(A){let y=new Ca(A,A[0].width,A[0].height,Vs);return y.needsUpdate=!0,y}}return new ji().loadAsync(xe)}let O=[],k=new Map;async function q(xe){let Q=xe==="base"||xe==="day",A=await I("assets/"+C.id+"-"+xe+".webp"+(L&&Q?"?v=29":""),Q);return A.userData.label=C.id+"-"+xe,k.set(A,["base","pbr","day"].includes(xe)?xe:"light"),A.flipY=!1,A.channel=1,A}let de=p(C),Ee=new Map;for(let{f:xe}of Object.values(x))(xe.room===C.id||C.spill?.[xe.id])&&Ee.set(xe.id,q(xe.id));let[Ie,me]=await Promise.all(["base","pbr"].map(q)),$=await q("day");Ie.colorSpace=Ft;let B={solar:d,tint:m,reflection:S,neutralFill:_,highDetail:e.settings.detail,pbrMap:Jn(me),dayGI:Jn($)},j=`uniform float neutralFill; uniform bool highDetail; vec3 daylightGI, lampGI; uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,fe=(C.dayGain??1).toFixed(5),ee=C.id==="nyc_living_room"?"mix(vec3(1.),vec3(.51,.46,.41),smoothstep(-.68,-.12,worldAt.x))":C.id==="nyc_kitchen_dining"?"vec3(1.13,1.,.82)*(1.+1.9*smoothstep(-10.4,-6.5,worldAt.x))":"vec3(1.)",Te=C.id==="nyc_bedroom"?"dayBounce/=1.+max(dayBounce.g-2.,0.)*mix(.44,.04,smoothstep(.07,.38,tint.g));":"",Oe="",N="vec3(0.)",we="vec3(0.)";for(let xe of Object.values(x)){let Q=xe.f,A=C.spill?.[Q.id];if(!A&&Q.room!==C.id)continue;let y=O.length;O.push(xe),B["mapGI"+y]=Jn(await Ee.get(Q.id)),B["power"+y]=A?Jn(0):xe.power,A&&v.push(()=>B["power"+y].value=xe.power.value*(n.get(A)?.open??0)),j+=`uniform sampler2D mapGI${y}; uniform float power${y};
`,A||!c||Q.id==="gallery"?N+=`+lamp${y}`:(j+=`uniform sampler2D lampProbe${y};
`,we+=`+(power${y}>.005?power${y}*textureCubeUV(lampProbe${y},projected,roughness).rgb:vec3(0.))`),j+=`vec3 lamp${y};
`,Oe+=`lamp${y}=vec3(0.);if(power${y}>.005)lamp${y}=power${y}*decodeGI(mapGI${y});lampGI+=lamp${y};
`}await de;let Z=u[C.id];O.forEach(({f:xe},Q)=>{Z.fixtures[xe.id]&&(B["lampProbe"+Q]=Jn(Z.fixtures[xe.id]))});let te=`vec3 projected=boxRay(reflectVec,${Z.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);
                     vec3 bounce=lampGI*(.22+.28*roughness);
                     if(highDetail && roughness<.72){`;for(let[xe,Q]of t.props.filter(A=>A.rooms?.includes(C.id)).entries()){let A=u[Q.rooms.find(W=>W!==C.id)];if(!c||!A||xe+O.length+Z.local.length+Object.keys(Z.fixtures).length+7>=16)continue;let y=Wx(Q.pivot).add(new V(Q.leaf[0],0,Q.leaf[1]).multiplyScalar(.5));j+=`uniform sampler2D neighbor${xe}; uniform float opened${xe};
`,B["neighbor"+xe]=Jn(A.map??u[C.id].map),A.map||A.waiters.push(B["neighbor"+xe]),B["opened"+xe]=Jn(0),v.push(()=>B["opened"+xe].value=n.get(Q.id)?.open??0),te+=`if(opened${xe}>.005 && distance(worldAt.xz,${Sr(y.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${xe},boxRay(reflectVec,${A.args}),roughness),.5*opened${xe}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${Sr(y.toArray())}.xz))));`}for(let[xe,{map:Q,spec:A}]of u[C.id].local.entries()){let y=Sr(A.center),W=A.radius.toFixed(5);j+=`uniform sampler2D local${xe};
`,B["local"+xe]=Jn(Q);let K=A.min&&A.max?`boxRay(reflectVec,${Sr(A.min)},${Sr(A.max)},${y})`:"reflectVec";te+=`if(distance(worldAt,${y})<${W})result=mix(result,textureCubeUV(local${xe},${K},roughness),
        1.-smoothstep(.45*${W},${W},distance(worldAt,${y})));`}let he=C.windows.map(xe=>`aperture(${Sr(xe.center)},${Sr(xe.normal)},vec2(${xe.size.map(Q=>(Q/2).toFixed(6)).join(",")}))`).join("+")||"0.";j+=`vec3 decodeGI(sampler2D tex);
`;let Fe=Qe.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );","").replace("return envMapColor.rgb * envMapIntensity;",te+`bounce=(${N})*(.22+.28*roughness)+(${we});}
        return envMapIntensity*(result.rgb*reflection*${fe}*mix(.23,1.,smoothstep(.02,.85,dot(daylightGI,vec3(.3333))))+bounce);`),Re=/^(upholstery_|wool_felt|velvet_nap|cotton_bands|linen_arcs|pillow_)/;if(L&&C.id==="nyc_living_room"){let xe=new Map;H.traverse(Q=>{let A=Q.material?.map;A&&Re.test(A.name)&&xe.set(A.name,A)});for(let Q of G.json.images){let A=Q.name,y=xe.get(A);if(!y)continue;let W=await I(new URL("assets/"+Q.uri+"?v=29",location.href).href,!0);W.name=A,W.colorSpace=y.colorSpace,W.flipY=!1,W.wrapS=y.wrapS,W.wrapT=y.wrapT,xe.set(A,W)}H.traverse(Q=>{let A=Q.material?.map;A&&xe.has(A.name)&&(Q.material.map=xe.get(A.name))})}let Be=Qe.lights_fragment_begin.replace("pointLight = pointLights[ i ];","pointLight = pointLights[ i ]; if(any(greaterThan(pointLight.color,vec3(0.)))) {").replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint; }").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${fe}*min(1.,${he});directLight.visible=any(greaterThan(directLight.color,vec3(0.)));`);H.traverse(xe=>{if(!xe.isMesh||xe.userData.exterior)return;xe.castShadow=xe.receiveShadow=!0;let Q=xe.material,A=Q.userData,y=A.optical;if(xe.userData.room=C.id,A.nativePBR){let re=xe.material=Q.clone();re.envMap=u[C.id].map,re.forceSinglePass=re.transparent;for(let ye of[re.map,re.emissiveMap])ye&&k.set(ye,"detail");return}if(y==="WindowPane"){if(xe.castShadow=xe.receiveShadow=!1,xe.userData.exterior=!0,t.exterior)xe.visible=!1;else{let re=new Ve().fromArray(A.radiance);xe.material=new nn({side:Nt}),v.push(()=>xe.material.color.copy(re).multiply(m.value).multiplyScalar(Math.min(1,m.value.g*1.9)))}return}(y==="PanelTV"||y==="Mirror")&&(xe.userData.reflectionPanel=y==="PanelTV"?"tv":A.sourceName);let W=xe.userData.part||xe.parent.userData.part,K={musicDoor:.105,officeDoor:.42}[W]??1,le=y==="MuseumGlass",Y=y==="ClearGlass",ie=xe.material=new An;ie.name=Q.name,ie.userData=A,ie.ior=A.eta??1.5;let X=A.coatRough>=0;if(ie.clearcoat=X?1:0,ie.clearcoatRoughness=X?A.coatRough:0,ie.specularIntensity=X?2*A.specLevel:1,A.sheenWeight&&(ie.sheen=A.sheenWeight,ie.sheenRoughness=A.sheenRoughness,ie.sheenColor.setRGB(1,1,1)),A.gain&&Q.map){ie.map=Q.map,ie.color.fromArray(A.gain);let re={Garnet:[.59,.67,.69],Parquet:y==="SatinFloor"?[.71,.91,1.13]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]};if(C.id==="nyc_living_room"){let Se={velvet_nap:[[.7,.89,1.14],[.07,.115,.19],1.28],wool_felt:[[.68,.78,.89],[.31,.4,.5],1.42],upholstery_wool_tweed:[[.64,.74,.83],[.39,.47,.56],1.43],pillow_white_scandi:[[.96,.97,.99],[.55,.55,.55],1.43],pillow_dark_mcm:[[.92,.95,1],[.42,.42,.46],1.43],cotton_bands:[[.95,.98,1],[.56,.55,.51],1.43],linen_arcs:[[.88,.94,1],[.44,.47,.5],1.43],Stripe:[[.81,.88,.98],[.44,.49,.56],1.43]}[ie.map.name];Se&&(ie.color.multiply(new Ve(...Se[0])),ie.sheenColor.fromArray(Se[1]),ie.ior=Se[2])}let ye=re[ie.map.name];ye&&ie.color.multiply(new Ve(...ye)),A.bumpHeight&&(c||C.id==="nyc_living_room"&&(Re.test(Q.map.name)||Q.map.name==="Stripe")&&r.capabilities.maxTextures>=20)&&(ie.bumpMap=Q.map,ie.bumpScale=A.bumpHeight)}Q.emissive&&(ie.emissive.copy(Q.emissive),ie.emissiveMap=Q.emissiveMap,ie.emissiveIntensity=Q.emissiveIntensity);for(let re of Object.values(ie))re?.isTexture&&!k.has(re)&&k.set(re,re.name==="vintage_globe_atlas"?"base":"detail");A.weave&&(ie.defines.USE_UV="",ie.transparent=!0,ie.depthWrite=!1,xe.castShadow=!1),le&&(xe.userData.glass=!0,xe.castShadow=!1,ie.transparent=!0,ie.depthWrite=!1,ie.polygonOffset=!0,ie.polygonOffsetFactor=ie.polygonOffsetUnits=-1,ie.opacity=.048),Y&&(xe.userData.glass=!0,xe.castShadow=!1,ie.transparent=!0,ie.depthWrite=!1,ie.forceSinglePass=!0,ie.opacity=Math.max(.075,1-A.transmissionWeight));let oe=O.find(re=>re.f.emitters.includes(A.sourceName||ie.name));oe&&(ie.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:3.8}[ie.name]??oe.f.glow??3,oe.bulbs.push(ie),ie.emissive.getHex()||ie.emissive.set(oe.f.color),ie.name==="galleryOpal"&&ie.emissive.setRGB(1,.79,.6)),ie.side=A.sheet||A.weave||Y||le||y==="Evergreen"?Nt:mn,ie.envMap=u[C.id].map,ie.envMapIntensity=(C.reflection??1)*(y==="SatinFloor"?.36:ie.map?.name==="Parquet"?.91:1),ie.lightMap=Ie;let pe=ie.map?.name==="Tabriz",J=C.id==="nyc_living_room"&&ie.map?.name==="upholstery_oatmeal_linen",be=ie.name==="galleryOpal"||ie.map?.name==="Garnet"?ie.name:y==="Jacquard"||y==="Evergreen"?y:"";ie.customProgramCacheKey=()=>J+"/"+pe+"/"+C.id+"/"+be+"/"+X+"/"+(A.weave??"")+"/"+!!A.modulated+"/"+K+(ie.uDynamicLift?"/lift":""),ie.onBeforeCompile=re=>{if(Object.assign(re.uniforms,B),re.vertexShader=`varying vec3 worldAt;
`+re.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),A.weave){let[ye,Se]=A.weave.map(Le=>Le.toFixed(7));re.fragmentShader=re.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${ye},${Se})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}re.fragmentShader=j+re.fragmentShader.replace("#include <envmap_physical_pars_fragment>",qx+Fe).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${J?"if(vMapUv.y < -15.) discard;":""}
                ${pe?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${A.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               ${ie.name==="galleryOpal"?"diffuseColor.rgb=vec3(.78,.746,.698);":""}
               ${ie.map?.name==="Garnet"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.24);":""}
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${y==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",Qe.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.r;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",Qe.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",X?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",`daylightGI=decodeGI(dayGI);lampGI=vec3(0.);${Oe}
`+Be).replace("#include <normal_fragment_maps>",Qe.normal_fragment_maps.replace("normal = perturbNormalArb","if(highDetail || dot(vViewPosition,vViewPosition)<6.25)normal = perturbNormalArb")).replace("#include <lights_fragment_maps>",Qe.lights_fragment_maps.slice(Qe.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
               vec3 dayBounce=daylightGI;
               ${Te}
               vec3 bakedIrradiance=${K.toFixed(4)}*${fe}*${ee}*tint*dayBounce+lampGI;
               bakedIrradiance=mix(bakedIrradiance,${C.id==="nyc_bedroom"?"vec3(.85,1.,1.44)":"vec3(.98,1.,1.075)"}*dot(bakedIrradiance,vec3(.244,.68,.076)),neutralFill);
               ${y==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`),ie.uDynamicLift&&(re.uniforms.uDynamicLift=ie.uDynamicLift,re.uniforms.uInspect=ie.uInspect,re.fragmentShader=`uniform float uDynamicLift, uInspect;
`+re.fragmentShader.replace("reflectedLight.directDiffuse=beforePoint;","reflectedLight.directDiffuse=mix(beforePoint,reflectedLight.directDiffuse,uDynamicLift);").replace("dot(daylightGI,vec3(.3333))","dot(mix(daylightGI,vec3(1.),uDynamicLift),vec3(.3333))").replace("vec3 bounce=lampGI*","vec3 bounce=(1.-uDynamicLift)*lampGI*").replace("bounce=(vec3(0.)","bounce=(1.-uDynamicLift)*(vec3(0.)").replace("reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;",`
              if(uDynamicLift>0.){
                vec3 live=getIBLIrradiance(geometryNormal)*RECIPROCAL_PI*reflection*${fe};
                live+=vec3(.25,.26,.28)*sqrt(tint);
                reflectedLight.indirectSpecular+=uDynamicLift*vec3(.055,.066,.086)*sqrt(tint)*(.24+.76*max(0.,dot(geometryNormal,normalize(vec3(-.57,.74,.8)))));
                bakedIrradiance=mix(bakedIrradiance,live,uDynamicLift);
              }
              if(uInspect>0.){
                float keyLight=max(0.,dot(geometryNormal,normalize(vec3(-.57,.74,.8))));
                float rim=pow(1.-saturate(dot(geometryNormal,geometryViewDir)),3.);
                bakedIrradiance+=uInspect*(vec3(.14)+vec3(.48,.43,.37)*keyLight);
                reflectedLight.indirectSpecular+=uInspect*material.specularColor*
                  (vec3(.58,.71,.88)*rim+vec3(.38,.35,.30)*pow(keyLight,8.));
              }
              reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;`))}}),H.traverse(xe=>{xe.userData.reflectionPanel&&e.registerPanel(xe)}),s(k,C);for(let xe of k.keys())await new Promise(requestAnimationFrame),r.initTexture(xe);L?.terminate()}let M=Object.values(x),P,T=Uh(t.time,t.day).auto,w=()=>ke.clamp(T*2.5,.15,1),E={living:.88,gallery:.53,kitchen:.88,music:.71,bedroom:1.1,office:.75,xmas:1.12};function D(C){let H=x[C],G=(H.override??(C==="xmas"?w():T))>=.1;H.override=G?0:T>=.1?null:Fh}function U(C,H){if(C!==P){let L=Uh(C,t.day);P=C,T=L.auto,_.value=L.neutralFill,d.value.copy(L.direction),m.value.copy(L.tint),g.position.copy(g.target.position).addScaledVector(L.direction,2*b),g.color.copy(L.sun),g.intensity=L.strength,i.background=L.sky,S.value.copy(L.tint).multiplyScalar(L.reflection),t.exterior?.update?.(C,L.direction,L.sky,L.tint),r.toneMappingExposure=L.exposure,r.shadowMap.needsUpdate=!0}let G=ke.smoothstep(C,.5,1);for(let L of M){let I=L.f.id,O=I==="xmas"?w():Math.min(I==="gallery"?.2:.26,T),k=L.override??ke.lerp(O,E[I],G);L.power.value=ke.damp(L.power.value,k,9,H),!k&&L.power.value<.005&&(L.power.value=0),L.point.intensity=L.power.value>.005?L.power.value*L.f.intensity:0;for(let q of L.bulbs)q.emissiveIntensity=L.power.value*q.userData.ratedGlow}for(let L of v)L()}return{patch:R,update:U,toggle:D,fixtures:x}}var Nh=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],Xx=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],jx={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},xS=Nh.map(i=>i.name),so=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Qp=i=>Math.atan2(Math.sin(i),Math.cos(i));function em(i,e,t,n,r){let s=new Map;for(let g of Xx){let b;for(let[m,d,x]of g){s.has(m)||s.set(m,{id:m,x:d,z:x,edges:[]});let v=s.get(m);if(b){let _=jx[b.id+" "+m]||(b.id==="musicDoor"&&m==="music"?"musicDoor":void 0);b.edges.push({node:v,gate:_}),v.edges.push({node:b,gate:_})}b=v}}let a=[],o=0,c=0,l=0;function u(){a=[],o=c=l=0}function h(g){let b=Math.ceil(so(i,g)/.028);for(let m=1;m<=b;m++)if(!e({x:ke.lerp(i.x,g.x,m/b),z:ke.lerp(i.z,g.z,m/b)}))return!1;return!0}function f(g){u();let m=Array.from(s.values()).sort((x,v)=>so(i,x)-so(i,v)).find(h);if(!m)return!1;a.push({node:m});let d=g===void 0?[0,1,2,4,3,0]:[g];for(let x of d){let v=s.get(Nh[x].at),_=[{node:m,route:[]}],S=new Set([m]);for(let{node:R,route:M}of _){if(R===v){a.push(...M);for(let[P,T,w]of Nh[x].views)a.push({yaw:P,pitch:T,time:w});x===2&&a.push({node:s.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:v}),x===4&&a.push({node:s.get("officeTurn")},{node:s.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:s.get("officeTurn")},{node:v}),x===1&&a.push({node:s.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:v}),m=v;break}for(let P of R.edges)S.has(P.node)||(S.add(P.node),_.push({node:P.node,route:[...M,P]}))}}return!0}function p(g,b,m,d){let x=a[0],{node:v,gate:_}=x;if(!v){let w=Qp(x.yaw-b);return b+=ke.clamp(w*(1-Math.exp(-2.4*g)),-1.65*g,1.65*g),m=ke.damp(m,x.pitch,3,g),Math.abs(w)<.5&&(c+=g),c>=x.time&&(c=0,a.shift()),[b,m]}let S=so(i,v);if(S<.007)return a.shift(),[b,m];let R=v.x-i.x,M=v.z-i.z,P=Qp(Math.atan2(-R,-M)-b);if(b+=ke.clamp(P*(1-Math.exp(-4*g)),-2.15*g,2.15*g),m=ke.damp(m,-.125,3,g),_){let w=t.get(_);if(!w||w.p.rooms.some(E=>!r.has(E)))return[b,m];if(w.target||n(w.p),w.open<.965)return[b,m]}o=ke.damp(o,Math.max(0,Math.cos(P))*1.32,6,g);let T=Math.min(o*g,S);return d(R/S*T,M/S*T),T>.001&&so(i,v)>S-1e-4?l+=g:l=0,l>.5&&u(),[b,m]}return{start:f,update:p,cancel:u,get active(){return a.length>0}}}function tm(i,e){return ao(i[0],i[1],e)}function ao(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let[a,o]=t[r],[c,l]=t[s];o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function gi(i,e){for(let t of i.rooms)for(let n of t.walk)if(ao(e.x,e.z,n))return t;for(let t of i.props){if(!t.rooms||!ao(e.x,e.z,t.corridor))continue;let n=t.leaf[0]*(e.z-t.pivot[2])-t.leaf[1]*(e.x-t.pivot[0]),r;for(let o of i.rooms)o.id===t.rooms[1]&&(r=o.probe);let s=r&&t.leaf[0]*(r[2]-t.pivot[2])-t.leaf[1]*(r[0]-t.pivot[0]),a=t.rooms[n*s>0?1:0];for(let o of i.rooms)if(o.id===a)return o}for(let t of i.seats)if(Math.hypot(t.eye[0]-e.x,t.eye[2]-e.z)<.45){for(let n of i.rooms)if(n.id===t.room)return n}}function nm(i,e,t,n,r,s,a){let o=new V(...t.start),c=new Set,l=t.props.filter(j=>j.leaf),u=t.radius??.16,h=t.yaw??0,f=-.185,p=2,g=0,b=0,m=null,d=null,x=new V,v=new V,_={x:0,z:0,u:0,v:0,distance(j){let{x:fe,z:ee,u:Te,v:Oe}=this,N=ke.clamp(((j.x-fe)*Te+(j.z-ee)*Oe)/(Te*Te+Oe*Oe),0,1);return Math.hypot(j.x-fe-N*Te,j.z-ee-N*Oe)}};function S(j,fe){let[ee,,Te]=j.pivot,[Oe,N]=j.leaf,we=j.angle*fe,Z=Math.cos(we),te=Math.sin(we),he=Oe*Z+N*te,Fe=N*Z-Oe*te;return _.x=ee,_.z=Te,_.u=he,_.v=Fe,_}function R(j,fe=!1){let ee=!1;for(let Te of t.rooms){if(!ee&&a.has(Te.id)){for(let Oe of Te.walk)if(ao(j.x,j.z,Oe)){ee=!0;break}}if(Te.walkExclusions){for(let Oe of Te.walkExclusions)if(Math.hypot(j.x-Oe[0],j.z-Oe[1])<Oe[2]+u)return!1}}for(let Te of l)if(!ee&&n.has(Te.id)&&a.has(Te.rooms[0])&&a.has(Te.rooms[1])&&ao(j.x,j.z,Te.corridor)&&(ee=!0),fe){if(Math.hypot(j.x-Te.pivot[0],j.z-Te.pivot[2])<=Math.hypot(...Te.leaf)+u)return!1}else if(S(Te,n.get(Te.id)?.value??0).distance(j)<=u)return!1;return ee}function M(j,fe){return v.set(o.x+j,o.y,o.z+fe),R(v)?(o.copy(v),!0):!1}function P(j,fe){let ee=Math.ceil(Math.hypot(j,fe)/(.4*u));if(ee){j/=ee,fe/=ee;for(let Te=0;Te<ee;Te++)if(!(M(j,fe)||j&&M(j,0)||fe&&M(0,fe)))for(let Oe of l){let N=S(Oe,n.get(Oe.id)?.value??0),{u:we,v:Z}=N,te=(j*we+fe*Z)/(we*we+Z*Z);if(N.distance(o)<u*1.6&&M(we*te,Z*te))break}}}let T="walk",w,E,D,U=!0,C=e.fov;function H(){e.fov=C=ke.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}H(),addEventListener("resize",H);function G(j){D=null,C=ke.clamp(C+.035*j,29,85)}let L=em(o,R,n,j=>E(j,!0),a);function I(j,fe){(j!==T||j==="tour")&&(c.clear(),L.cancel(),T=j,D=null,T!=="free"&&H(),w=T==="tour"?{index:fe}:null,T!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function O(){D=null,T==="tour"&&I("walk")}function k(j){if(j&&O(),d||(m&&(j=null),!j&&!m))return;let fe=new V(...(j??m).exitPos);if(!R(fe,!0))throw Error("Seat exit intersects a wall or door sweep");let ee=j??m;s(j?ee.clip:ee.standClip,n.get(ee.id).group,ee),b=0,d={from:o.clone(),to:j?new V(...j.eye):fe,t:0,target:j,yaw:h,pitch:f},m=j??m}let q=1;function de(j,fe,ee=q){if(d)return;(j||fe)&&O(),h-=j*ee;let Te=T==="free"?1.45:1.25;f=ke.clamp(f-fe*ee,-Te,Te),m&&(h=ke.clamp(h,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{p=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",j=>{if(document.pointerLockElement!==i)return;if(p>0){p--;return}let{movementX:fe,movementY:ee}=j;!Number.isFinite(fe+ee)||Math.max(Math.abs(fe),Math.abs(ee))>120||de(ke.clamp(fe,-60,60)*.0018,ke.clamp(ee,-60,60)*.0018)}),addEventListener("keydown",j=>{j.ctrlKey||j.altKey||j.metaKey||j.code==="Space"&&j.target.matches?.("input,button")||j.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(j.code)&&(j.target.matches?.("input,select,[role=slider]")||(m?(j.preventDefault(),j.repeat||k(null)):j.code!=="Space"&&T!=="free"&&(j.preventDefault(),c.add(j.code))))}),addEventListener("keyup",j=>c.delete(j.code)),addEventListener("blur",()=>c.clear());function Ee(j,fe,ee,Te){let[Oe,N]=j.leaf,we=Math.hypot(Oe,N);if(j.id==="musicDoor"&&ee>fe&&fe<.01&&o.z>1.05&&o.z<1.71&&o.x>-5.65&&o.x<-4.9)return P(-Math.min(1.18*Te,Math.max(0,o.x+5.67)),ke.clamp(1.46-o.z,-Te,Te)),!1;if(Math.hypot(o.x-j.pivot[0],o.z-j.pivot[2])>we+u)return!0;let Z=Math.ceil(Math.abs(ee-fe)*we*Math.abs(j.angle)/.04);for(let te=1;te<=Z;te++)if(!(S(j,ke.lerp(fe,ee,te/Z)).distance(o)>u)){if(ee>fe&&!m&&!d){let Fe=Math.sign(j.angle)*Te*1.08/we,Re=n.get(j.id);Re.value=fe;let Be=o.x,xe=o.z;P(N*Fe,-Oe*Fe),Be===o.x&&xe===o.z&&P(Oe*Math.abs(Fe),N*Math.abs(Fe)),Re.value=ee}return!1}return!0}let Ie=(j,fe)=>Number(c.has(j)||c.has(fe));function me(j,fe){let ee=fe.x+Ie("KeyD","ArrowRight")-Ie("KeyA","ArrowLeft"),Te=fe.z+Ie("KeyS","ArrowDown")-Ie("KeyW","ArrowUp");if((ee||Te)&&O(),w&&!d&&(m?k(null):(L.start(w.index)||I("walk"),w=null)),D){let Z=D;Z.t=Math.min(1,Z.t+j/1.65);let te=ke.smoothstep(Z.t,0,1);o.lerpVectors(Z.from,Z.to,te),h=Z.yaw+Z.delta*te,f=ke.lerp(Z.pitch,Z.endPitch,te),Z.t===1&&(D=null)}else if(d){let Z=d;Z.t=Math.min(1,Z.t+j/.65);let te=ke.smoothstep(Z.t,0,1);if(o.lerpVectors(Z.from,Z.to,te),f=ke.lerp(Z.pitch,-.12,te),Z.target){let he=Z.target.yaw-Z.yaw;h=Z.yaw+Math.atan2(Math.sin(he),Math.cos(he))*te}Z.t===1&&(m=Z.target,m&&(h=m.yaw),d=null)}else if(m)(ee||Te)&&k(null);else{let Z=x.copy(o),te=j*1.28/Math.max(1,Math.hypot(ee,Te));if(L.active){let Be=L.update(j,h,f,P);h=Be[0],f=Be[1],L.active||I("walk")}else T==="walk"&&P((Math.cos(h)*ee+Math.sin(h)*Te)*te,(Math.cos(h)*Te-Math.sin(h)*ee)*te);let he=Z.distanceTo(o),Fe=j?Math.min(1,he/(1.28*j)):0;g+=Math.PI*1.85*Fe*j;let Re=gi(t,o);o.y=(Re?.floor??0)+t.eye,he&&r(o,Re,he),b=U?ke.damp(b,Fe,11,j):0}let Oe=Math.sin(g)*b;e.position.copy(o),e.position.x+=.005*Oe*Math.cos(h),e.position.z-=.005*Oe*Math.sin(h),e.position.y+=.015*b*Math.sin(2*g);let N=T==="free"&&!D&&!d?1-Math.exp(-12*j):1,we=h-e.rotation.y;e.rotation.set(ke.lerp(e.rotation.x,f,N),e.rotation.y+Math.atan2(Math.sin(we),Math.cos(we))*N,.0035*Oe,"YXZ"),e.fov!==C&&(e.fov=ke.damp(e.fov,C,12,j),Math.abs(e.fov-C)<.001&&(e.fov=C),e.updateProjectionMatrix()),e.updateMatrixWorld()}function $({position:j,yaw:fe,pitch:ee}){let Te=new V(...j),Oe=o.distanceTo(Te),N=!m&&Oe<2.6&&gi(t,o)===gi(t,Te);for(let Z=.05;N&&Z<Oe;Z+=.05)N=R(o.clone().lerp(Te,Z/Oe));let we=T;if(!N){B(j,fe,ee),e.rotation.set(ee,fe,0,"YXZ"),we==="free"&&I("free");return}O(),c.clear(),b=0,D={from:o.clone(),to:Te,yaw:h,pitch:f,endPitch:ee,delta:Math.atan2(Math.sin(fe-h),Math.cos(fe-h)),t:0}}function B(j,fe=0,ee=0){I("walk"),D=null,o.fromArray(j),h=fe,f=ee,m=d=null,b=0,c.clear()}return{keys:c,turn:de,zoom:G,viewpoint:$,setFov(j){C=j},get fov(){return C},get bob(){return U},set bob(j){U=j,j||(b=0)},get sensitivity(){return q},get standing(){return d?.target===null},set sensitivity(j){q=j},move:P,allowed:R,clearSwing:Ee,sit:k,update:me,pos:o,place:B,get mode(){return T},get touring(){return T==="tour"},setMode:I,interrupt:O,onDoor(j){E=j},get pitch(){return f},get yaw(){return h},get seat(){return m},get moving(){return!!d}}}var rm=new Uint16Array(32);for(let i=0;i<32;i++)for(let e=0;e<5;e++)rm[i]|=(i>>e&1)<<3*e;var im=()=>new Promise(requestAnimationFrame);async function kh(i,e,t=i.geometry){let n=t.attributes.position,r=t.index;t.boundingBox||t.computeBoundingBox();let s=(r?.count??n.count)/3,a={mesh:i,box:t.boundingBox,ix:r?.array,pos:n,order:null,tree:null,count:s};if(s<96)return a;let o=new V,c=t.boundingBox.getSize(new V),l=t.boundingBox.min,u=new Uint16Array(s),h=new Uint32Array(32768),f=new Uint32Array(s),p=(b,m,d)=>rm[Math.min(31,Math.max(0,(b/3-m)*32/(d||1)|0))];for(let b=0;b<s;b++){let m=b*3,d=r?r.getX(m):m,x=r?r.getX(m+1):m+1,v=r?r.getX(m+2):m+2,_=p(n.getX(d)+n.getX(x)+n.getX(v),l.x,c.x)|p(n.getY(d)+n.getY(x)+n.getY(v),l.y,c.y)<<1|p(n.getZ(d)+n.getZ(x)+n.getZ(v),l.z,c.z)<<2;u[b]=_,h[_]++,!(b&2047)&&performance.now()>e.until&&(await im(),e.until=performance.now()+4)}for(let b=0,m=0;b<h.length;b++){let d=h[b];h[b]=m,m+=d}for(let b=0;b<s;b++)f[h[u[b]]++]=3*b;a.order=f;let g=[];for(let b=0;b<s;b+=32){let m=Math.min(b+32,s),d=new dt;for(let x=b;x<m;x++)for(let v=0;v<3;v++){let _=f[x]+v;d.expandByPoint(o.fromBufferAttribute(n,r?r.getX(_):_))}g.push({box:d,start:b,end:m,children:null}),!(b&1023)&&performance.now()>e.until&&(await im(),e.until=performance.now()+4)}for(;g.length>1;){let b=[];for(let m=0;m<g.length;m+=8){let d=g.slice(m,m+8),x=new dt;for(let v of d)x.union(v.box);b.push({box:x,start:0,end:0,children:d})}g=b}return a.tree=g[0],a}function sm(i){let e=new wi,t=new Ye,n=new V,r=new V,s=new V,a=new V,o=new V,c={action:null,uv:new tt,point:new V,distance:1/0},l,u,h;function f(b,m){let{mesh:d,pos:x,ix:v,order:_,action:S}=u;for(let R=b;R<m;R++){let M=_?_[R]:3*R,P=v?v[M]:M,T=v?v[M+1]:M+1,w=v?v[M+2]:M+2;if(n.fromBufferAttribute(x,P),r.fromBufferAttribute(x,T),s.fromBufferAttribute(x,w),!e.intersectTriangle(n,r,s,d.material.side===mn,a))continue;let E=e.origin.distanceTo(a);if(!(E>=l)){if(h)return!0;if(l=c.distance=E,c.action=S,c.point.copy(a).applyMatrix4(d.matrixWorld),S.kind==="screen"){let D=d.geometry.attributes.uv;Mi.getBarycoord(a,n,r,s,o),c.uv.set(D.getX(P)*o.x+D.getX(T)*o.y+D.getX(w)*o.z,D.getY(P)*o.x+D.getY(T)*o.y+D.getY(w)*o.z)}}}return!1}function p(b){if(!e.intersectsBox(b.box))return!1;if(!b.children)return f(b.start,b.end);for(let m=0;m<b.children.length;m++)if(p(b.children[m]))return!0;return!1}function g(b){for(let m=0;m<b.length;m++){u=b[m];let d=u.mesh;if(u.high?.pos===d.geometry.attributes.position&&(u=u.high),!(!d.visible&&!d.userData.restHidden)&&(u.action&&d.updateWorldMatrix(!0,!1),e.copy(i.ray).applyMatrix4(t.copy(d.matrixWorld).invert()),!!e.intersectsBox(u.box)&&(u.tree?p(u.tree):f(0,u.count))))return!0}return!1}return(b,m)=>{if(l=i.far,c.action=null,h=!1,g(b),!!c.action){h=!0,l-=.001;for(let d=0;d<m.length;d++){let x=m[d];if(i.ray.intersectsBox(x.bounds)&&g(x.fixed))return}return c}}}function am(i,e,t,n,r,s,a,o,c,l){let u=new Hr;u.far=n.reach??3;let h=[],f=[],p=sm(u),g=new tt,b=new V,m=new V,d=new V,x=[0,1,0],v=new WeakMap,_=!1,S,R;async function M(L,I){_=!1;let O=[];I.traverse(Ie=>{Ie.isMesh&&!Ie.userData.exterior&&!Ie.userData.glass&&O.push(Ie)});for(let Ie of[...n.props,...n.seats]){if(Ie.room!==L)continue;let me=new pn;me.position.fromArray(Ie.pivot??Ie.eye),e.add(me);let $=[];if(e.traverse(j=>{j.userData.part===Ie.id&&$.push(j)}),!$.length)throw Error("Missing part "+Ie.id);for(let j of $)me.attach(j);me.userData.action=Ie;let B=Ie.defaultOpen?1:0;B&&(me.rotation.y=Ie.angle),r.set(Ie.id,{group:me,p:Ie,value:B,velocity:0,target:B,open:B})}e.updateMatrixWorld();let k=[],q=new dt,de=new dt,Ee={until:performance.now()+4};for(let Ie of O){let me=Ie;for(;me&&!me.userData.action;)me=me.parent;let $=await kh(Ie,Ee);if(v.set(Ie,$),me){let B=$.action=me.userData.action;if(h.push($),!B.pickResult){let j=B.rooms?B.id.replace("Door"," door"):B.label?.toLowerCase();Object.defineProperty(B,"pickResult",{value:{...B,openLabel:"Open "+j,closeLabel:"Close "+j}})}}else k.push($),q.union(de.copy($.box).applyMatrix4(Ie.matrixWorld));performance.now()>Ee.until&&(await new Promise(requestAnimationFrame),Ee.until=performance.now()+4)}f.push({fixed:k,bounds:q}),_=!1}async function P(L,I){let O={until:performance.now()+3};for(let k=0;k<L.length;k++){let q=v.get(L[k]);if(!q)continue;let de=await kh(L[k],O,I[k]);de.action=q.action,q.high=de}}function T(){_=!1,E=-1/0}function w(L=innerWidth/2,I=innerHeight/2){if(u.setFromCamera(g.set(L/innerWidth*2-1,1-I/innerHeight*2),t),_&&b.equals(u.ray.origin)&&m.equals(u.ray.direction))return S;_=!0,b.copy(u.ray.origin),m.copy(u.ray.direction);let O=p(h,f);if(!O)return S=void 0;let k=O.action,q=k.pickResult;if(q.kind==="egg"&&(q.label=n.eggs.prompt(q.id)),q.kind==="screen"&&(q.uv=O.uv),q.kind==="piano"&&(q.hit=O.point),q.rooms||q.kind==="cabinet"||q.kind==="drawer"){let de=q.rooms&&(!c.has(q.rooms[0])||!c.has(q.rooms[1]));q.label=de?"Opening soon\u2026":r.get(q.id).target?q.closeLabel:q.openLabel}return S=q}let E=-1/0,D;function U(L,I){let O=performance.now();return O-E>=50&&(E=O,D=w(L,I)),D}function C(L,I=!1,O=!1){if(!L)return;if(I||a.interrupt(),_=!1,L.kind==="egg")return n.eggs.activate(L.id,O);if(L.kind==="screen")return l.interact(L.id,L.uv);if(L.kind==="piano"){let[q,de]=L.keyRange,Ee=60;if(L.hit&&L.hit.y<.79&&L.hit.y>.62){let Ie=ke.clamp((L.hit.z-q)/(de-q)*52,0,51.99),me=Math.floor(Ie);if(Ee=21+12*Math.floor(me/7)+[0,2,3,5,7,8,10][me%7],L.hit.y>.694){let $=Math.round(Ie),B=[0,2,3,5,7,8,10][($+6)%7];$>0&&$<52&&![2,7].includes(B)&&(Ee=22+12*Math.floor(($-1)/7)+B)}}R?R(Ee):o.piano(Ee,.8);return}let k=r.get(L.id);if(L.eye)return a.sit(L);if(!L.rooms?.some(q=>!c.has(q))){if(L.kind==="player")return o.onMusicControl("toggle");L.fixture?s.toggle(L.fixture):k.target=1-k.target,o.onInteract(!k.target&&L.closeClip?L.closeClip:L.clip,k.group,L)}}function H(L){let I=!1,O=!1;for(let k of r.values()){let{p:q,group:de}=k;if(q.eye||q.kind==="player"&&!q.speed)continue;q.kind==="player"&&(k.target=Number(o.musicState().playing));let Ee=k.value;if(q.fixture&&(k.target=s.fixtures[q.fixture].power.value),q.kind==="motor"||q.kind==="player")k.velocity=ke.damp(k.velocity,k.target*q.speed,k.target?3:1.5,L),Math.abs(k.velocity)<.001&&!k.target&&(k.velocity=0),k.value+=k.velocity*L,q.kind==="motor"&&o.motor(q,de,Math.abs(k.velocity/q.speed));else{let Ie=q.frequency??9,me=Math.exp(-Ie*L),$=k.value-k.target,B=k.velocity+Ie*$;k.value=ke.clamp(k.target+($+B*L)*me,0,1),k.velocity=(k.velocity-Ie*B*L)*me,Math.abs(k.value-k.target)+Math.abs(k.velocity)<1e-4&&(k.value=k.target,k.velocity=0),q.rooms&&!a.clearSwing(q,Ee,k.value,L)&&(k.value=Ee,k.velocity=0,k.target||(k.target=1)),k.open=Math.sin(Math.min(Math.PI/2,Math.abs(k.value*(q.angle??Math.PI/2))))}Math.abs(Ee-k.value)<1e-7||(I=!0,(q.rooms||q.kind==="drawer"||q.kind==="cabinet")&&(O=!0),q.rooms&&o.onDoorAngle(q.id,q.angle*k.value),q.displacement?de.position.fromArray(q.pivot).addScaledVector(d.fromArray(q.displacement),k.value):de.setRotationFromAxisAngle(d.fromArray(q.axis??x),k.value*(q.angle??1)),!k.velocity&&Ee!==k.target&&o.onInteract(q.stopClip,de,q))}return I&&(_=!1),O}a.onDoor(C),i.addEventListener("wheel",L=>{a.mode==="free"&&(L.preventDefault(),a.zoom(L.deltaY))},{passive:!1});let G;return i.addEventListener("pointerdown",L=>{if(!(L.pointerType!=="mouse"||L.button!==0)){if(a.interrupt(),document.pointerLockElement===i){let I=w();if(I?.kind!=="egg")return C(I);G={locked:I,time:L.timeStamp};return}G={time:L.timeStamp,x:L.clientX,y:L.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(L.pointerId)}}),i.addEventListener("pointermove",L=>{if(!G||G.locked)return;let I=L.clientX-G.x,O=L.clientY-G.y;!G.moved&&Math.hypot(I,O)<5||(G.moved=!0,a.turn(I-G.dx,O-G.dy,.0028*a.fov/60),G.dx=I,G.dy=O)}),i.addEventListener("pointerup",L=>{if(!G||L.pointerType!=="mouse"||L.button!==0)return;let I=L.timeStamp-G.time>=460;if(G.locked){let q=G.locked;return G=null,C(q,!1,I)}let O=!G.moved&&Math.hypot(L.clientX-G.x,L.clientY-G.y)<5;if(G=null,!O)return;let k=w(L.clientX,L.clientY);k?C(k,!1,I):a.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{G=null}),i.addEventListener("pointercancel",()=>{G=null}),document.addEventListener("pointerlockchange",()=>{G=null}),{register:M,indexHigh:P,invalidateMotion(){_=!1},invalidatePick:T,activate:C,pick:w,hover:U,update:H,onPiano(L){R=L}}}function Yx(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let r=n.shift(),s=t.get(r);for(let{p:a,open:o}of i.values()){if(!a.rooms?.includes(r))continue;let c=a.rooms.find(f=>f!==r),l=s.hops+1,u=l===1?o:.2*(s.through+o)+.6*s.through*o,h=l===1?.3+.38*o:(.18+.24*u)*.6**(l-2);h>(t.get(c)?.gain??0)&&(t.set(c,{gain:h,through:u,hops:l}),n.push(c))}}return t}function om(i,e,t){let{clips:n,ir:r,stride:s,player:a,playlist:o}=i.audio,c=i.props.find(ne=>ne.kind==="piano"),l=i.props.find(ne=>ne.id==="vinyl"),u={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},h=.8,f=.72,p=1,g=i.audio.ambience?.accents,b=[],m=[],d,x,v,_=0,S=new Map,R=new Map,M=new Set,P=new Map,T=[],w=[],E=new V(...i.start),D,U,C,H,G,L,I,O,k,q,de,Ee=gi(i,E).irSends,Ie=0,me=!1,$=0,B=i.time,j=i.audio.musicVolume,fe=0,ee=!1,Te=0,Oe=0,N,we;function Z(){for(;Ie<(t?2:4)&&T.length;){let{url:ne,request:Ae,buf:De,resolve:Pe,reject:We}=T.shift();if(S.get(ne)!==Ae){Pe();continue}Ie++,new Promise((rt,ut)=>U.decodeAudioData(De.slice(0),rt,ut)).then(Pe,We).finally(()=>{Ie--,Z()})}}function te(ne,Ae=!0){if(!S.has(ne)){let De=fetch(ne).then(Pe=>{if(!Pe.ok)throw Error(Pe.statusText);return Pe.arrayBuffer()}).then(Pe=>new Promise((We,rt)=>{let ut={url:ne,request:De,buf:Pe,resolve:We,reject:rt};Ae?T.unshift(ut):T.push(ut),Z()})).catch(Pe=>{S.get(ne)===De&&(w.push(ne+": "+Pe),S.delete(ne))});S.set(ne,De)}return S.get(ne)}function he(){!document.hidden&&["suspended","interrupted"].includes(U.state)&&U.resume().catch(()=>{})}function Fe(ne){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!O&&["touchstart","touchend","click"].includes(ne.type))try{O=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),O.setAttribute("playsinline",""),O.play()?.catch(()=>{O=null})}catch{}if(U?.state!=="running")try{let Ae=window.AudioContext||window.webkitAudioContext;U??=new Ae({latencyHint:"interactive"}),U.resume().catch(()=>{});let De=U.createBufferSource();if(De.buffer=U.createBuffer(1,1,U.sampleRate),De.connect(U.destination),De.start(),C)return;U.addEventListener("statechange",he),document.addEventListener("visibilitychange",he),C=U.createGain(),C.gain.value=me?0:f,d=U.createGain(),d.gain.value=p,d.connect(C),H=U.createAnalyser(),C.connect(H).connect(U.destination),G=U.createConvolver(),G.connect(C),L=U.createBiquadFilter(),L.type="lowpass",L.frequency.value=4500,L.connect(G),I=U.createDelay(.1),I.delayTime.value=.018;let Pe=U.createBiquadFilter();Pe.type="highshelf",Pe.frequency.value=3800,Pe.gain.value=-3,D=U.createConvolver(),I.connect(Pe).connect(D).connect(C),te(r).then(We=>{We&&(G.buffer=We)});for(let[We,rt]of Object.entries(n))rt.forEach((ut,At)=>te(ut,At<2&&["wood","tile","rug"].includes(We)));y()}catch(Ae){w.push(String(Ae))}}for(let ne of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(ne,Fe,{capture:!0,passive:!0});let Re=new V,Be=new V,xe=new V;function Q(ne,Ae=!1){let{group:De,anchor:Pe,pan:We,lp:rt,hp:ut,level:At,foot:kt,key:rn,send:Xe}=ne,mt=De?De.localToWorld(Re.copy(Pe)):Pe,ct=kt?q:ne.room??gi(i,mt)?.id;k??=Yx(e,q);let{gain:yt,through:Gt,hops:un}=k.get(ct)??{gain:.12,through:0,hops:2},ai=E.distanceTo(mt),Pt=ke.clamp((ai-1)/4.5,0,1),sn=U.currentTime;We.positionX.value=mt.x,We.positionY.value=mt.y,We.positionZ.value=mt.z;let Zt=un===0?18e3-6e3*Pt:un===1?900+3300*Gt:520+1080*Gt,cs=un===0?32+38*Pt:un===1?65+10*Pt+10*(1-Gt):105+10*Pt+15*(1-Gt),F=yt*ne.volume;if(ne.piano&&(Zt=Math.min(Zt,ne.cutoff),un||(cs=20)),ne.platter&&(Zt=Math.min(Zt,670)),ne.window&&(Zt=un?420+240*Gt:1050-300*Pt,ne.trim.gain.setTargetAtTime(rn==="exterior_day"?1-B:B,sn,.15)),ne.detail&&(F*=1-ke.smoothstep(ai,.6,2.5)),ne.music){un?un===1&&(Zt=1050+7150*Gt):(Zt=18e3,cs=22);let se=.105+.055*Pt+.06*(1-yt);Xe.gain.setTargetAtTime(se,sn,.08)}Ae&&!ne.window&&!ne.music&&!ne.detail&&(kt||(rt.frequency.value=Zt),ut.frequency.value=cs,At.gain.value=F),kt||rt.frequency.setTargetAtTime(Zt,sn,.08),ut.frequency.setTargetAtTime(cs,sn,.08),At.gain.setTargetAtTime(F,sn,ne.window?.15:ne.detail?.045:.08)}async function A(ne,Ae,De,Pe={}){if(!C)return;let{loop:We=!1,foot:rt=!1,volume:ut=.5}=Pe,At=Pe.music?[o[fe].url]:Pe.piano?[Pe.sample.url]:n[ne];if(!At?.length)return;let kt=Math.floor(Math.random()*At.length);R.get(ne)===kt&&(kt=(kt+1)%At.length),R.set(ne,kt);let rn=Pe.buffer??await te(At[kt]);if(!rn||Pe.id!=null&&Pe.id!==Te)return;let Xe=U.createBufferSource(),mt=U.createBiquadFilter(),ct=U.createBiquadFilter(),yt=U.createPanner(),Gt=U.createGain(),un=U.createGain();Xe.buffer=rn,Xe.loop=We,Pe.piano&&(Xe.playbackRate.value=Pe.rate),Pe.platter&&(Xe.playbackRate.value=.18,Xe.playbackRate.setTargetAtTime(.47,U.currentTime,.18)),rt&&(Xe.playbackRate.value=.96+.08*Math.random()),mt.type="lowpass",mt.frequency.value=Pe.window?1050:rt?ne==="rug"?170:ne==="tile"?470:220:18e3,mt.Q.value=rt?.6:.707,ct.type="highpass",ct.frequency.value=32,yt.panningModel="HRTF",yt.distanceModel="inverse",yt.refDistance=Pe.detail?.35:1.1,yt.rolloffFactor=Pe.music?.62:1.3;let ai=!Pe.window&&!Pe.detail&&!Pe.music&&!Pe.piano;un.gain.value=ai?Ee[rt?0:1]:Pe.detail?.04:Pe.piano?.17:.105,Gt.gain.value=We||Pe.music?0:ut;let Pt=U.createGain();if(Pt.gain.value=Pe.window?0:Pe.music?j/h:1,Pe.piano){let Zt=U.createBiquadFilter();Zt.type="peaking",Zt.frequency.value=235,Zt.Q.value=.76,Zt.gain.value=1.65,Xe.connect(Zt).connect(Pt)}else Xe.connect(Pt);Pt.connect(ct).connect(mt).connect(Gt).connect(yt),yt.connect(Pe.window?d:C),Pe.window||yt.connect(un).connect(ai?L:Pe.music?I:G);let sn={...Pe,contact:ai,trim:Pt,source:Xe,pan:yt,lp:mt,hp:ct,level:Gt,group:Ae,anchor:De,foot:rt,volume:ut,key:ne,send:un,started:U.currentTime};return Q(sn,!0),M.add(sn),Xe.onended=()=>{M.delete(sn),yt.disconnect(),un.disconnect(),N===sn&&(N=null,Y("next"))},Xe.start(0,(Pe.offset??0)%rn.duration),sn}async function y(){if(g)for(let We of n[g.clip])te(We).then(rt=>{rt&&m.push(rt)});let ne=0;for(let We of i.rooms)for(let rt of We.windows){let ut=new V(...rt.center),At={loop:!0,window:!0,volume:.105,room:We.id,offset:ne++*3.71};A("exterior_day",null,ut,At).then(kt=>{kt&&g&&b.push(kt.hp)}),A("exterior_night",null,ut,At)}let Ae=await te(n.room_tone[0]);if(!Ae)return;let De=U.createGain(),Pe=U.createBufferSource();De.gain.value=0,Pe.buffer=Ae,Pe.loop=!0,Pe.connect(De).connect(d),Pe.start(),De.gain.setTargetAtTime(.032,U.currentTime,.15)}function W(){return 1-ke.smoothstep(B,g.fadeStart,g.fadeEnd)}function K(){if(!b.length||!m.length||!W())return;let ne=U.currentTime;if(v??=ne+9+Math.random()*9,ne<v||x)return;v=null;let Ae=U.createBufferSource();Ae.buffer=m[_++%m.length],x=U.createGain(),x.gain.value=W(),Ae.connect(x).connect(b[Math.floor(Math.random()*b.length)]),Ae.onended=()=>{x.disconnect(),x=null},Ae.start()}function le(ne){ne&&(M.delete(ne),ne.platter&&ne.source.playbackRate.setTargetAtTime(.1,U.currentTime,.22),ne.level.gain.setTargetAtTime(0,U.currentTime,ne.platter?.135:.025),ne.source.stop(U.currentTime+(ne.platter?.81:.15)))}async function Y(ne){if(!C||!o.length)return;let Ae=++Te;if(ne==="toggle"?(ee=!ee,N&&(Oe=U.currentTime-N.started+N.offset)):(S.delete(o[fe].url),fe=Number.isInteger(ne)?ne:(fe+(ne==="next"?1:-1)+o.length)%o.length,ee=!0,Oe=0),le(N),le(we),N=we=null,!ee)return;D.buffer||te(i.audio.musicIR).then(ut=>{ut&&!D.buffer&&(D.buffer=ut)});let De=new V(...a.position),Pe=await A("music",null,De,{id:Ae,music:!0,offset:Oe,volume:.68,room:a.room});if(Te!==Ae||(N=Pe,ee=!!Pe,!ee))return;let We=l?new V(...l.pivot):De,rt=await A(a.motor,null,We,{id:Ae,detail:!0,platter:!0,loop:!0,volume:.022,room:a.room});Te===Ae&&(we=rt)}function ie(ne){j=ke.clamp(ne,0,1),N?.trim.gain.setTargetAtTime(j/h,U.currentTime,.04)}function X(ne){p=ke.clamp(ne,0,1),d?.gain.setTargetAtTime(p,U.currentTime,.04)}function oe(ne){f=ke.clamp(ne,0,1),me||C?.gain.setTargetAtTime(f,U.currentTime,.025)}function pe(){return me=!me,C?.gain.setTargetAtTime(me?0:f,U.currentTime,.025),me}function J(ne,Ae,De){if($+=De,$<s||!Ae)return;$%=s;let We=Ae.zones?.find(rt=>tm([ne.x,ne.z],rt.polygon))?.surface??Ae.surface;A(We,null,new V(ne.x,(Ae.floor??0)+.04,ne.z),{foot:!0,volume:We==="rug"?.112:.158})}function be(ne,Ae,De){if(!ne)return;let Pe=De.eye?[0,-.61,0]:De.kind==="cabinet"?[.21,.21,0]:[0,0,0];return A(ne,Ae,new V(...De.anchor??Pe),{room:De.room,volume:u[ne]})}let re=!1;function ye(){if(!(re||!C||U.state!=="running")){re=!0;for(let{midi:ne,url:Ae}of i.audio.piano)(ne===48||ne>=57&&ne<=84)&&te(Ae,!1)}}function Se(ne,Ae=!1){if(!ne||!M.has(ne))return;let De=U.currentTime,Pe=ne.trim.gain,We=Ae?De:Math.max(De,ne.started+.085);if(Pe.cancelScheduledValues(De),Pe.setValueAtTime(Pe.value,De),Ae)M.delete(ne),Pe.linearRampToValueAtTime(0,De+.04),ne.source.stop(De+.041);else{let rt=ne.midi>=89?.48:ke.lerp(.24,.09,(ne.midi-21)/87);Pe.setTargetAtTime(0,We,rt),ne.source.stop(We+rt*8)}}async function Le(ne,Ae=.8,De=!1){if(!C||!c||!Number.isFinite(ne)||!(Ae>0))return;ne=ke.clamp(Math.round(ne),21,108),Ae=Math.min(1,Ae);let Pe=i.audio.piano[Math.round((ne-21)/3)];i.eggs?.highlight(ne);let We=te(Pe.url);ye();let rt=await We;if(!rt)return;let ut=[...M].filter(rn=>rn.piano);ut.length>=16&&Se(ut[0],!0);let At=new V(...c.pivot);At.z=ke.lerp(...c.keyRange,(ne-21)/87);let kt=await A("piano",null,At,{piano:!0,buffer:rt,room:c.room,sample:Pe,midi:ne,rate:2**((ne-Pe.midi)/12),cutoff:ke.lerp(1800,14e3,Ae**1.5),volume:.89*Ae**1.3});return De||setTimeout(()=>Se(kt),1150),kt}function z(ne,Ae,De){if(!ne.loop||!C)return;!P.has(ne.id)&&De>.01&&(P.set(ne.id,null),A(ne.loop,Ae,new V(...ne.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:ne.room}).then(We=>P.set(ne.id,We)));let Pe=P.get(ne.id);Pe&&(Pe.source.playbackRate.setTargetAtTime(.4+.6*De,U.currentTime,.07),Pe.volume=De*.45,De===0&&(le(Pe),P.delete(ne.id)))}function ue(ne,Ae){k=null}function ge(ne){if(B=ne,g&&!W()&&(v=null),x){let Ae=x.gain;Ae.cancelScheduledValues(U.currentTime),Ae.setValueAtTime(Ae.value,U.currentTime),Ae.linearRampToValueAtTime(W(),U.currentTime+.04)}}function Ce(ne){E.copy(ne.position);let Ae=gi(i,E),De=Ae?.id??q;if(Ae&&De!==q){Ee=Ae.irSends;for(let We of M)We.contact&&We.send.gain.setTargetAtTime(Ee[We.foot?0:1],U.currentTime,.08)}if((De!==q||e.size!==de)&&(q=De,de=e.size,k=null),!C)return;!re&&q===c?.room&&ye(),g&&K(),ne.getWorldDirection(Be),xe.copy(ne.up).applyQuaternion(ne.quaternion);let Pe=U.listener;Pe.positionX.value=E.x,Pe.positionY.value=E.y,Pe.positionZ.value=E.z,Pe.forwardX.value=Be.x,Pe.forwardY.value=Be.y,Pe.forwardZ.value=Be.z,Pe.upX.value=xe.x,Pe.upY.value=xe.y,Pe.upZ.value=xe.z;for(let We of M)Q(We)}let Me;function ce(){return(!Me||fe!==Me.track||ee!==Me.playing||f!==Me.volume||j!==Me.musicVolume||p!==Me.ambienceVolume||me!==Me.muted)&&(Me={track:fe,playing:ee,volume:f,musicVolume:j,ambienceVolume:p,muted:me}),Me}function Ue(){let ne=new Float32Array(H?.fftSize??1);return H?.getFloatTimeDomainData(ne),{...ce(),musicGain:N?.trim.gain.value??0,irLoaded:!!G?.buffer,errors:w,context:U?.state??"inactive",masterGain:C?.gain.value??(me?0:f),rms:Math.sqrt(ne.reduce((Ae,De)=>Ae+De*De,0)/ne.length),voices:[...M].map(Ae=>({low:Ae.lp.frequency.value,high:Ae.hp.frequency.value,position:["X","Y","Z"].map(De=>Ae.pan["position"+De].value),gain:Ae.level.gain.value*(Ae.window?Ae.trim.gain.value:1),send:Ae.window?0:Ae.send.gain.value,foot:Ae.foot,key:Ae.key,...Ae.piano&&{midi:Ae.midi,sample:Ae.sample.url,rate:Ae.source.playbackRate.value}}))}}return{masterNode:()=>C,getAnalyser:()=>H,onMute:pe,onInteract:be,motor:z,onStep:J,onTimeChange:ge,onDoorAngle:ue,setVolume:oe,setAmbienceVolume:X,onMusicVolume:ie,onMusicControl:Y,musicState:ce,update:Ce,state:Ue,play:A,piano:Le,dampNote:Se}}function cm(i,e,t,n){let r=i("keysPad"),s=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],a="AWSEDFTGYHUJK",o=[],c=60,l=d=>s[d%12]+(Math.floor(d/12)-1),u=new Map;function h(d){u.get(d)?.then(e.dampNote),u.delete(d)}function f(){for(let d of u.keys())h(d)}addEventListener("blur",f),addEventListener("keyup",d=>h(d.code));function p(){f(),r.hidden=!0,document.body.classList.remove("piano")}function g(d){c=Math.max(24,Math.min(96,d)),i("note").value=l(c),o.forEach((x,v)=>x.setAttribute("aria-label",l(c+v)))}function b(d,x){r.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),r.hidden=!1,g(12*Math.floor(d/12))),i("note").value=l(d);let v=e.piano(d,.8,x!=null);x!=null&&u.set(x,v),n.notifyPianoNote(d,.8);let _=o[d-c];_&&(_.classList.add("pressed"),clearTimeout(_.timer),_.timer=setTimeout(()=>_.classList.remove("pressed"),170))}let m=0;for(let[d,x]of[...a].entries()){let v=document.createElement("button");v.innerHTML="<span>"+x+"</span>",s[d%12].includes("\u266F")?(v.className="sharp",v.style.left=100*m/8+"%"):m++,v.onpointerdown=_=>{_.preventDefault(),v.setPointerCapture(_.pointerId),b(c+d,_.pointerId)},v.onlostpointercapture=_=>h(_.pointerId),v.onclick=_=>{!_.detail&&!_.pointerType&&b(c+d)},i("octave").append(v),o.push(v)}return i("up").onclick=()=>g(c+12),i("down").onclick=()=>g(c-12),i("closePiano").onclick=p,addEventListener("keydown",d=>{if(document.querySelector("dialog[open]")||r.hidden||d.altKey||d.ctrlKey||d.metaKey)return;if(d.code==="Escape")return d.preventDefault(),p();if(!d.code.startsWith("Key"))return;let x=a.indexOf(d.code.slice(3));x<0||(d.preventDefault(),d.repeat||b(c+x,d.code))},!0),{play:b,hide:p}}var qe=i=>document.getElementById(i),ra=(i,e)=>qe(i).setAttribute("aria-pressed",e);function oo(i,e){let t=qe(i);t.hidden!==e&&(t.hidden=e)}function Oh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,qe(i).append(n),n}var lm;function sa(i){let e=qe("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(lm),lm=setTimeout(()=>e.hidden=!0,1500)}function Kx(i,e){let t=Array.from(document.querySelectorAll("#time button"),d=>d.title);t.forEach((d,x)=>Oh("moods",d,()=>c(x)));let n=qe("scrub"),r=document.querySelectorAll("#moods button,#time button"),s=document.createElement("input");Object.assign(s,{type:"range",min:0,max:1,step:.001,value:i});let a,o;function c(d){e(),o={from:+s.value,to:d/2,elapsed:0}}function l(d){let x=(o?.to??+s.value)*2,v=((d>0?Math.floor(x):Math.ceil(x))+d+3)%3;c(v),sa(t[v])}function u(d){o=null,e(),s.value=d}function h(d){if(o){o.elapsed+=d;let x=Math.min(1,o.elapsed/.65);s.value=o.from+(o.to-o.from)*x*x*(3-2*x),x===1&&(o=null)}m()}let f=qe("time"),p=Array.from(f.querySelectorAll("button")),g=null;p.forEach((d,x)=>{d.onclick=v=>{v.detail||c(x)}});let b=d=>{let x=qe("rail").getBoundingClientRect();u(Math.max(0,Math.min(1,(d.clientX-x.left)/x.width)))};f.onpointerdown=d=>{if(g||d.button!==0)return;let x=p.indexOf(d.target.closest("button"));g={id:d.pointerId,x:d.clientX,stop:x},f.setPointerCapture(d.pointerId),x<0&&b(d)},f.onpointermove=d=>{g?.id===d.pointerId&&(g.stop>=0&&Math.abs(d.clientX-g.x)<5||(g.stop=-1,b(d)))},f.onpointerup=d=>{g?.id===d.pointerId&&(g.stop>=0?c(g.stop):b(d),g=null)},f.onpointercancel=f.onlostpointercapture=d=>{g?.id===d.pointerId&&(g=null)},n.onkeydown=d=>{let x={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[d.key];x&&(d.preventDefault(),d.stopPropagation(),u(Math.max(0,Math.min(1,+s.value+x))))};function m(){a!==s.value&&(a=s.value,n.setAttribute("aria-valuenow",a),qe("thumb").style.setProperty("--position",a*100+"%"),r.forEach((d,x)=>d.setAttribute("aria-pressed",Math.abs(+a-x%3/2)<.01)))}return m(),{slider:s,update:h,step:l,set:u}}function um(i,e,t,n){let r=e.isTouchDevice;document.body.classList.toggle("touch",r),qe("touch").hidden=!r,qe("keys").hidden=r;let s=qe("settings"),a={},o=Kx(i.time,()=>{for(let me of Object.values(a))me.override=null}),c=qe("playlist"),l=qe("musicTrack"),u=t.musicState(),h=[0,0],f,p,g,b;function m(me){c.inert=!me,qe("playlistToggle").setAttribute("aria-expanded",me),me&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}qe("playlistToggle").onclick=()=>m(c.inert),document.addEventListener("pointerdown",me=>{!c.inert&&!me.target.closest("#nowPlaying")&&m(!1)},!0),i.audio.playlist.forEach(({title:me},$)=>{l.add(new Option(me)),Oh("playlist",me,()=>{t.onMusicControl($),m(!1),qe("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let me of document.querySelectorAll("[data-music]"))me.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(me.dataset.music)+1]);qe("playlistToggle").title=r?"":"J / K \xB7 Prev / Next \xB7 N Next",qe("quickMute").onclick=()=>t.onMute(),qe("flash").onclick=qe("light").onclick=()=>{n.visible=!n.visible,ra("flash",n.visible),ra("light",n.visible),sa(n.visible?"Flashlight on":"Flashlight off")},ra("flash",!1),ra("light",!1);function d(me,$,B,j,fe,ee=1,Te=.01,Oe=0){let N=document.createElement("label");N.className="row",N.htmlFor=$,N.textContent=B;let we=document.createElement("input");if(we.id=$,qe(me).append(N),typeof j=="boolean")we.type="checkbox",we.checked=j,we.onchange=()=>fe(we.checked),N.append(we);else{let Z=document.createElement("output");Z.id=$+"Out",N.append(Z),Object.assign(we,{type:"range",min:Oe,max:ee,step:Te,value:j});let te=()=>{Z.value=$==="grain"?Number(we.value).toFixed(3):Math.round(100*we.value)+"%"};we.oninput=()=>{te(),fe(+we.value)},te(),qe(me).append(we)}}let x=e.settings;d("adjust","exposure","Exposure",x.exposureScale.value,me=>x.exposureScale.value=me,2,.01,.45),d("adjust","vignette","Vignette",x.vignette.value,me=>x.vignette.value=me),d("adjust","grain","Film Grain",x.grain.value,me=>x.grain.value=me,.05,.001),d("adjust","gtao","Contact AO",x.gtao,me=>x.gtao=me),d("adjust","bloom","Bloom",x.bloom,me=>x.bloom=me),d("adjust","treeLights","Christmas Tree",!1,me=>a.xmas.override=Number(me)),d("input","invertGravity","Gravity Inversion (G)",!1,()=>{}),d("input","bob","Head Bob",!0,me=>f.bob=me),d("input","sensitivity",r?"Look Sensitivity":"Mouse Sensitivity",1,me=>f.sensitivity=me,1.65,.05,.35),d("input","volume","Sound Volume",u.volume,t.setVolume),d("input","musicVolume","Music Volume",u.musicVolume,me=>{qe("pillVolume").value=me,t.onMusicVolume(me)}),d("input","ambienceVolume","Ambience",u.ambienceVolume,t.setAmbienceVolume),d("input","mute","Mute",u.muted,t.onMute),qe("pillVolume").value=u.musicVolume,qe("pillVolume").oninput=me=>{qe("musicVolume").value=me.target.value,qe("musicVolume").oninput()},qe("quality").onchange=me=>{e.setQuality(me.target.value),qe("gtao").checked=x.gtao,qe("bloom").checked=x.bloom};let v=qe("room");function _(){s.close(),qe("touch").before(qe("quick")),qe("menu").setAttribute("aria-expanded",!1),v.focus()}function S(){if(s.open)return _();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),m(!1),b=null,s.prepend(qe("quick")),s.showModal(),qe("sheet").scrollTop=0,qe("menu").setAttribute("aria-expanded",!0)}qe("menu").onclick=S,s.oncancel=me=>{me.preventDefault(),_()},s.onclick=me=>{me.target===s&&_()};let R=["walk","free","tour"],{living:M,gallery:P,kitchen:T,bedroom:w,office:E}=i.qa.views,D={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},U=[M,P,T,D,w,E],C=-1;function H(){return b&&!document.pointerLockElement?g.pick(...b):g.pick()}function G(me,$,B,j){a=B.fixtures,g=$,f=me,p=cm(qe,t,f,j),g.onPiano(p.play);function fe(ee){p.hide(),C=-1,f.setMode(ee),_(),ee==="walk"&&!r&&v.requestPointerLock?.()?.catch(()=>{}),sa({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[ee])}for(let ee of R)qe(ee).onclick=()=>fe(ee);qe("resume").onclick=()=>fe("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((ee,Te)=>{let Oe=Oh("views",ee,()=>{p.hide(),f.setMode("free"),i.prioritize?.(i.rooms[Math.max(0,Te-1)].id),f.viewpoint(U[Te]),C=Te,_()});Oe.disabled=!0}),qe("stand").onclick=()=>f.sit(null),qe("interact").onclick=()=>g.activate(g.pick()),v.addEventListener("pointermove",ee=>{b=!r&&!ee.buttons&&!document.pointerLockElement?h:null,h[0]=ee.clientX,h[1]=ee.clientY,ee.buttons&&(C=-1)}),v.addEventListener("pointerleave",()=>{b=null}),document.addEventListener("pointerlockchange",()=>{b=null}),addEventListener("keydown",ee=>{if(!(ee.defaultPrevented||ee.repeat||ee.altKey||ee.metaKey||ee.ctrlKey)){if(ee.code==="Escape"){ee.preventDefault(),c.inert?s.open?_():document.pointerLockElement?document.exitPointerLock():f.touring?f.interrupt():S():(m(!1),qe("playlistToggle").focus());return}ee.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(ee.code)&&qe("flash").click(),!s.open&&(ee.key==="?"&&S(),ee.code==="KeyH"&&document.body.classList.toggle("nohud"),ee.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(ee.code)&&t.onMusicControl("next"),(ee.code==="KeyQ"||ee.code==="KeyE")&&o.step(ee.code==="KeyE"?1:-1),ee.code==="KeyT"&&fe(f.touring?"free":"tour"),/^Digit[1-6]$/.test(ee.code)&&!document.pointerLockElement&&qe("views").children[Number(ee.key)-1]?.click(),ee.code==="KeyF"&&(f.seat?f.sit(null):g.activate(H(),!1,!0)))}})}let L={},I,O,k,q,de;function Ee(me){let{track:$,playing:B,muted:j}=me;$!==L.track&&(qe("piece").textContent=i.audio.playlist[$].title,L.track!==void 0&&sa(qe("piece").textContent),l.selectedIndex=$,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[$].setAttribute("aria-current","true")),B!==L.playing&&(qe("playMusic").textContent=B?"\u275A\u275A":"\u25B6",qe("playMusic").setAttribute("aria-label",B?"Pause music":"Play music")),j!==L.muted&&(L.muted!==void 0&&sa(j?"Muted":"Unmuted"),qe("mute").checked=j,ra("quickMute",j),qe("quickMute").title=j?"Unmute":"Mute",qe("quickMute").setAttribute("aria-label",qe("quickMute").title)),L=me;let fe=x.status;if(q!==fe&&(qe("qualityStatus").textContent=q=fe,qe("gtao").checked=x.gtao,qe("bloom").checked=x.bloom),!f)return;!qe("keysPad").hidden&&gi(i,f.pos)?.id!==i.rooms[2].id&&p.hide();let ee=i.getLightState().tree;qe("treeLights").checked!==ee&&(qe("treeLights").checked=ee);let{mode:Te,seat:Oe,moving:N}=f,we=!!document.pointerLockElement,Z=i.eggs?.inspect.active||!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(oo("touch",!r||Z),oo("keys",r||Z||f.touring),Te!==I&&(I=Te,R.forEach(Fe=>ra(Fe,Te===Fe)),qe("joystick").hidden=Te!=="walk"),C!==de&&(de=C,Array.from(qe("views").children).forEach((Fe,Re)=>Fe.setAttribute("aria-pressed",Re===C))),Z){Ie(null),oo("reticle",!0);return}let te=!N&&!f.touring&&(r||we||b)?b&&!we?g.hover(b[0],b[1]):g.hover():null;Ie(Oe&&te?.kind!=="screen"?null:te),oo("reticle",!we&&!(r&&Te==="walk")),oo("stand",!Oe||N);let he=Oe?N?f.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(Te==="free"?"Drag to look":we?"ESC Cursor":"Click room to look"):Te==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":we?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";he!==O&&(qe("keys").textContent=O=he)}function Ie(me){let $=b&&me?"pointer":"";qe("room").style.cursor!==$&&(qe("room").style.cursor=$);let B=me?.eye?"Sit on "+me.label.split(" \xB7 ").at(-1):me?.label??"",j=qe(r?"interact":"action");if(B!==k&&(k=B,j.hidden=!B,j.textContent=r?B.replace(" \xB7 F Inspect"," \xB7 Hold to inspect"):(B.includes("F Inspect")?"Click \xB7 ":"Click / F \xB7 ")+B),!B||r)return;let fe=b?.[0]??innerWidth/2,ee=b?.[1]??innerHeight/2,Te=j.offsetWidth/2+4;j.style.left=Math.max(Te,Math.min(innerWidth-Te,fe))+"px",j.style.top=ee+(ee>innerHeight-55?-42:18)+"px"}return{notice:sa,connect:G,sync:Ee,update:o.update,setTime:o.set,slider:o.slider,clearFocus(){b=null,p.hide(),Ie(null),m(!1)}}}function hm(i,e,t,n){let r=document.getElementById("joystick"),s=document.getElementById("nub"),a={x:0,z:0,reset:l};if(n){for(let f of["gesturestart","gesturechange","gestureend"])document.addEventListener(f,p=>p.preventDefault(),{passive:!1});for(let f of document.querySelectorAll("button:not(#playlist button,#octave button)"))f.onpointerup=p=>{p.pointerType==="touch"&&!p.isPrimary&&document.elementFromPoint(p.clientX,p.clientY)?.closest("button")===f&&f.click()}}let o=null,c=null;function l(){o=null,c=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform="")}function u(f,p,g,b){!r||!s||(r.classList.add("active"),r.style.transform=`translate3d(${f-r.offsetWidth/2}px,${p-r.offsetHeight/2}px,0)`,s.style.transform=`translate3d(${g}px,${b}px,0)`)}i.addEventListener("pointerdown",f=>{if(f.pointerType!=="touch")return;let p=i.getBoundingClientRect(),g=Math.min(p.width,p.height),b=f.clientX-p.left<p.width*.5;if(b&&e.mode!=="free"&&!o){let m=Math.max(40,Math.min(78,g*.14));o={id:f.pointerId,x:f.clientX,y:f.clientY,startX:f.clientX,startY:f.clientY,time:f.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(f.pointerId),r.style.setProperty("--diameter",2*m+"px"),u(o.x,o.y,0,0),f.preventDefault();return}(!b||e.mode==="free")&&!c&&(c={id:f.pointerId,x:f.clientX,y:f.clientY,time:f.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,g)},i.setPointerCapture(f.pointerId),f.preventDefault())}),i.addEventListener("pointermove",f=>{if(o&&f.pointerId===o.id){let p=f.clientX-o.x,g=f.clientY-o.y,b=Math.hypot(p,g);o.distanceMoved+=Math.hypot(f.clientX-o.startX,f.clientY-o.startY),o.startX=f.clientX,o.startY=f.clientY;let m=Math.min(1,Math.max(0,(b/o.radius-.085)/.915)),d=p/(b||1),x=g/(b||1);a.x=m*d,a.z=m*x,b>o.radius&&(o.x=f.clientX-d*o.radius,o.y=f.clientY-x*o.radius);let v=Math.min(b,o.radius);u(o.x,o.y,d*v,x*v);return}if(c&&f.pointerId===c.id){let p=f.clientX-c.x,g=f.clientY-c.y;c.x=f.clientX,c.y=f.clientY,c.distanceMoved+=Math.hypot(p,g),Math.abs(p)<=160&&Math.abs(g)<=160&&(p||g)&&e.turn(p*c.scale,g*c.scale)}});function h(f){if(o&&f.pointerId===o.id){let p=f.type==="pointerup"&&o.distanceMoved<12&&f.timeStamp-o.time>=460,g=f.type==="pointerup"&&o.distanceMoved<12&&f.timeStamp-o.time<300;if(o=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform=""),t&&(g||p)){let b=t.pick(f.clientX,f.clientY);(g||b?.kind==="egg")&&t.activate(b,!1,p)}return}if(c&&f.pointerId===c.id){let p=f.type==="pointerup"&&c.distanceMoved<12&&f.timeStamp-c.time>=460,g=f.type==="pointerup"&&c.distanceMoved<12&&f.timeStamp-c.time<300;if(c=null,t&&(g||p)){let b=t.pick(f.clientX,f.clientY);(g||b?.kind==="egg")&&t.activate(b,!1,p)}}}return i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),i.addEventListener("lostpointercapture",f=>{(o?.id===f.pointerId||c?.id===f.pointerId)&&h(f)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),a}var ss=i=>document.getElementById(i);function os(i){ss("progress").textContent="Loading NYC Apartment... "+i+"%",ss("bar").style.width=i+"%"}os(5);var it=await(await fetch("./showcase_manifest.json?v=30")).json(),bi=document.querySelector("canvas"),_i=new kr,Tt=new Wt(68,1,.1,115),Vt=Zp(bi,Tt,it);bi.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});bi.addEventListener("webglcontextrestored",()=>location.reload());var as=new Vr(16774109,14,14,.46,.65);as.visible=!1;as.target.position.z=-1;Tt.add(as,as.target);_i.add(Tt);_i.matrixAutoUpdate=!1;tp(it,"assets/audio/");var yi=new Map,si=om(it,yi,Vt.isTouchDevice);it.audio.ambienceVolume!=null&&si.setAmbienceVolume(it.audio.ambienceVolume);var wr=um(it,Vt,si,as);wr.sync(si.musicState());os(15);it.exterior=Fp({isTouch:Vt.isTouchDevice});_i.add(it.exterior.group);var Li=await $p(_i,Vt,it,yi),uo=wr.slider,Vh=Li.fixtures.xmas,Bh={},Jx=Object.values(Li.fixtures);function Zx(i){return i.override===0}it.getLightState=()=>(Bh.tree=(Vh.override??Vh.power.value)>=.1,Bh.mode=+uo.value<.25?0:+uo.value<.75?1:Jx.every(Zx)?3:2,Bh);var is,co;function xm(){return{position:Tt.position.clone(),rotation:Tt.quaternion.clone(),near:Tt.near}}var xi=Ip({scene:_i,camera:Tt,gl:Vt.gl,cfg:it,sound:si,onTvModeChange:Vt.setTvOn,onFocusChange(i){is={start:i?xm():co,near:i?null:Tt.near,elapsed:0},Di.keys.clear(),ml.reset(),wr.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||bi.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){Vh.override=t?1:0;return}wr.setTime(e),!n&&e===1&&Object.values(Li.fixtures).forEach(r=>r.override=0)}});addEventListener("pagehide",i=>{i.persisted||(xi.dispose(),Vt.disposePanels(),it.exterior.dispose())});var Gh,nr=new Set,_m=new Map,Di=nm(bi,Tt,it,yi,si.onStep,si.onInteract,nr),Tr=am(bi,_i,Tt,it,yi,Li,Di,si,nr,xi);wr.connect(Di,Tr,Li,xi);var ml=hm(bi,Di,Tr,Vt.isTouchDevice),fl=it.eggs=ip({camera:Tt,audio:si,lights:Li,screens:xi,player:Di,input:ml,toast:wr.notice,manifest:it.eggProps,piano:it.props.find(i=>i.kind==="piano"),keyPositions:it.eggKeys,invalidate:Tr.invalidateMotion,setFov:Di.setFov,shadows:i=>{i?lo=!0:Vt.gl.shadowMap.needsUpdate=!0}});fl.controls(ss("invertGravity"),()=>xi.isFocused()||document.querySelector("dialog[open]")||document.body.classList.contains("piano"));Kc.setURLModifier(i=>i.startsWith("assets/nyc_")&&!i.includes("?")?i+"?v=30":i);var Cn=sp(it,yi);it.openDoor=i=>yi.get(i)?.value>.005;var vi=qp(it,Vt,Tt,Tr,Cn);async function ym(i){let{scene:e,parser:t}=await vi.low[it.rooms.indexOf(i)];return vi.low[it.rooms.indexOf(i)]=null,vi.bind(i.id,e),i.id==="nyc_living_room"&&it.hallEggs&&await vi.mountHall(e),i===gl&&os(50),await Li.patch(i,e,t),e.traverse(n=>{n.updateMatrix(),n.matrixAutoUpdate=!1}),fl.bind(i.id,e),await Vt.compile(e,_i),e}async function Mm(i){let e=await(bl.get(i)??ym(i));_m.set(i.id,e),_i.add(e),xi.bindRoom(i.id,e),await Tr.register(i.id,e),vi.batch(i.id,e,yi),Cn.bind(i.id,e),i===gl&&(e.traverse(n=>{n.userData.surrounds&&(Gh=n)}),_i.attach(Gh)),nr.add(i.id);let t=it.rooms.indexOf(i);ss("views").children[t?t+1:0].disabled=!1,t||(ss("views").children[1].disabled=!1),Vt.gl.shadowMap.needsUpdate=!0}var[gl,...fm]=it.rooms;os(25);var bl=new Map;if(!Vt.isTouchDevice)for(let i of it.rooms)bl.set(i,ym(i));await Mm(gl);bl.delete(gl);var $x=vi.entry();os(90);var lo=!1,zh=0,dm;function ho(i){wr.update(i);let e=+uo.value;dm!==e&&(si.onTimeChange(e),dm=e),Li.update(e,i);let t=Tr.update(i);if(zh+=i,lo||=t,lo&&zh>=.1&&(Vt.gl.shadowMap.needsUpdate=!0,zh=0,lo=!1),!fl.inspect.active&&!xi.isFocused()&&!document.querySelector("dialog[open]")&&Di.update(i,ml),fl.update(i),xi.update(i,e),is?.start){let n=is.start;is.elapsed+=i;let r=ke.smoothstep(is.elapsed,0,.32);Tt.position.lerp(n.position,1-r),Tt.quaternion.slerp(n.rotation,1-r),Tt.near=ke.lerp(n.near,is.near??Tt.near,r),Tt.updateProjectionMatrix(),Tt.updateMatrixWorld(),r===1&&(is=null)}xi.isFocused()&&(co??=xm(),co.position.copy(Tt.position),co.rotation.copy(Tt.quaternion),co.near=Tt.near),si.update(Tt),wr.sync(si.musicState())}var dl=location.search==="?qa",Qx=Array.from({length:1<<it.rooms.length},(i,e)=>new Set(it.rooms.filter(t=>e&Cn.bits.get(t.id)).map(t=>t.id))),Hh=Object.values(Li.fixtures),pm=new Float64Array(Hh.length),mm=new Float64Array(Cn.doors.length),Wh=0,gm,bm,vm,qh,Xh;it.reflectionState=0;function e_(){let i=+uo.value,e=gm!==as.visible||bm!==i||vm!==nr.size;gm=as.visible,bm=i,vm=nr.size;for(let t=0;t<Hh.length;t++){let n=Math.round(Hh[t].power.value*1e4);pm[t]!==n&&(e=!0,pm[t]=n)}for(let t=0;t<Cn.doors.length;t++){let n=Math.round(yi.get(Cn.doors[t].id).value*1e4);mm[t]!==n&&(e=!0,mm[t]=n)}e&&it.reflectionState++}function pl(i,e,t=!0){Gh.visible=t;for(let n=0;n<it.rooms.length;n++){let r=_m.get(it.rooms[n].id);r&&(r.visible=!!(i&1<<n))}for(let n of yi.values()){let r=n.p;n.group.visible=!!(i&Cn.bits.get(r.room))||!!(r.rooms&&(t||i&Cn.bits.get(r.rooms[1])))}it.exterior.group.visible=e}function t_(){Cn.restoreMirror(),pl(Wh,qh,Xh)}it.reveal=Cn.reveal;it.mirrorLOD=vi;it.reflectRooms=(i,e,t)=>{let n=Cn.mask(i,e,t);return pl(n,!1),Cn.mirror(n,e,t),t_};function rs(){let i=Di.seat?.room??gi(it,Tt.position)?.id??Cn.closest(Tt.position);Tt.updateMatrixWorld();let e=Cn.mask(Tt,i);vi.select(i,e),it.visibleRooms=Qx[e],qh=Cn.exterior(e,Tt,i),Xh=Cn.surrounds(e),pl(e,qh,Xh),xi.paintVisible(),Wh!==e&&!lo&&(Vt.gl.shadowMap.needsUpdate=!0),Wh=e,e_();let t=Vt.gl.toneMappingExposure;Vt.gl.toneMappingExposure=t*Vt.settings.exposureScale.value;try{Vt.render(_i,i)}finally{Vt.gl.toneMappingExposure=t,pl(-1,!0)}}var hl=performance.now();function Sm(i){!dl&&nr.size===it.rooms.length&&Vt.monitor(i-hl),ho(Math.min(.08,(i-hl)/1e3)),hl=i,!dl&&!document.hidden&&nr.size===it.rooms.length&&rs(),requestAnimationFrame(Sm)}Sm(hl);dl&&(rs(),window.entryCheck={cfg:it,player:Di,resident:nr,parts:yi,actions:Tr,update:ho,draw:rs});for(let[i,e]of fm.entries())await Mm(e),bl.delete(e),os(90+Math.round(10*(i+1)/fm.length));await $x;ho(0);rs();os(100);ss("loader").remove();ss("nowPlaying").hidden=!1;it.streamReady=!0;window.demo={lodState:vi.state,lodPasses:vi.passes};vi.stream();dl&&(ho(0),rs(),window.demo={...window.demo,cfg:it,scene:_i,camera:Tt,screens:xi,view:Vt,resident:nr,player:Di,parts:yi,lights:Li,actions:Tr,sound:si,slider:uo,update:ho,draw:rs,input:ml,luminance(){rs();let i=Vt.gl.getContext(),e=new Uint8Array(bi.width*bi.height*4);i.readPixels(0,0,bi.width,bi.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
