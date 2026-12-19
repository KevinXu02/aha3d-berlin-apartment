var Mf=0,Yl=1,Sf=2;var Kl=1,Ka=2,_i=3,pn=0,gn=1,on=2,fn=0,Ar=1,No=2,Jl=3,Zl=4,Ja=5,Wn=100,wf=101,Tf=102,Af=103,Ef=104,zr=200,Rf=201,Cf=202,Pf=203,Ia=204,Da=205,Fo=206,If=207,Oo=208,Df=209,Lf=210,Uf=211,Nf=212,Ff=213,Of=214,Za=0,$a=1,Qa=2,Er=3,ec=4,tc=5,nc=6,ic=7,$l=0,kf=1,Bf=2,Wi=0,zf=1,Vf=2,Hf=3,Gf=4,Wf=5,rc=6,qf=7,Fl="attached",Xf="detached",Ql=300,Vr=301,Hr=302,sc=303,oc=304,ko=306,yn=1e3,$n=1001,_s=1002,Zt=1003,ac=1004;var Gr=1005;var Tt=1006,Ls=1007;var an=1008;var Xn=1009,eu=1010,tu=1011,Us=1012,cc=1013,lr=1014,dn=1015,Gt=1016,lc=1017,uc=1018,ur=1020,nu=35902,iu=35899,ru=1021,su=1022,In=1023,ys=1026,hr=1027,Ns=1028,hc=1029,ou=1030,fc=1031;var dc=1033,Bo=33776,zo=33777,Vo=33778,Ho=33779,pc=35840,mc=35841,gc=35842,bc=35843,xc=36196,vc=37492,_c=37496,yc=37808,Mc=37809,Sc=37810,wc=37811,Tc=37812,Ac=37813,Ec=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Dc=37819,Lc=37820,Uc=37821,Fs=36492,Nc=36494,Fc=36495,Oc=36283,kc=36284,Bc=36285,zc=36286;var Rr=2300,Cr=2301,Pa=2302,Ol=2400,kl=2401,Bl=2402,jf=2500;var au=0,Go=1,Os=2,Yf=3200,Kf=3201;var Vc=0,Jf=1,qi="",It="srgb",sn="srgb-linear",ho="linear",_t="srgb";var Tr=7680;var zl=519,Zf=512,$f=513,Qf=514,cu=515,ed=516,td=517,nd=518,id=519,La=35044;var lu="300 es",ai=2e3,fo=2001;var Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,lo=Math.PI/180,Pr=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function Zp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function $p(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function Qp(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function em(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rm(i,e){return i+Math.random()*(e-i)}function sm(i){return i*(.5-Math.random())}function om(i){i!==void 0&&(Oh=i);let e=Oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function am(i){return i*lo}function cm(i){return i*Pr}function lm(i){return(i&i-1)===0&&i!==0}function um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),f=s((e-n)/2),u=o((e-n)/2),p=s((n-e)/2),b=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*b,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*b,a*l);break;case"ZYZ":i.set(c*b,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge={DEG2RAD:lo,RAD2DEG:Pr,generateUUID:ci,clamp:at,euclideanModulo:uu,mapLinear:Zp,inverseLerp:$p,lerp:uo,damp:Qp,pingpong:em,smoothstep:tm,smootherstep:nm,randInt:im,randFloat:rm,randFloatSpread:sm,seededRandom:om,degToRad:am,radToDeg:cm,isPowerOfTwo:lm,ceilPowerOfTwo:um,floorPowerOfTwo:hm,setQuaternionFromProperEuler:fm,normalize:xt,denormalize:oi},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3],u=s[o+0],p=s[o+1],b=s[o+2],g=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=b,e[t+3]=g;return}if(f!==g||c!==u||l!==p||h!==b){let m=1-a,d=c*u+l*p+h*b+f*g,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let S=Math.sqrt(x),A=Math.atan2(S,d*v);m=Math.sin(m*A)/S,a=Math.sin(a*A)/S}let _=a*v;if(c=c*m+u*_,l=l*m+p*_,h=h*m+b*_,f=f*m+g*_,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[o],u=s[o+1],p=s[o+2],b=s[o+3];return e[t]=a*b+h*f+c*p-l*u,e[t+1]=c*b+h*u+l*f-a*p,e[t+2]=l*b+h*p+a*u-c*f,e[t+3]=h*b-a*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),f=a(s/2),u=c(n/2),p=c(r/2),b=c(s/2);switch(o){case"XYZ":this._x=u*h*f+l*p*b,this._y=l*p*f-u*h*b,this._z=l*h*b+u*p*f,this._w=l*h*f-u*p*b;break;case"YXZ":this._x=u*h*f+l*p*b,this._y=l*p*f-u*h*b,this._z=l*h*b-u*p*f,this._w=l*h*f+u*p*b;break;case"ZXY":this._x=u*h*f-l*p*b,this._y=l*p*f+u*h*b,this._z=l*h*b+u*p*f,this._w=l*h*f-u*p*b;break;case"ZYX":this._x=u*h*f-l*p*b,this._y=l*p*f+u*h*b,this._z=l*h*b-u*p*f,this._w=l*h*f+u*p*b;break;case"YZX":this._x=u*h*f+l*p*b,this._y=l*p*f+u*h*b,this._z=l*h*b-u*p*f,this._w=l*h*f-u*p*b;break;case"XZY":this._x=u*h*f-l*p*b,this._y=l*p*f-u*h*b,this._z=l*h*b+u*p*f,this._w=l*h*f+u*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new z,kh=new $t,st=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],b=n[8],g=r[0],m=r[3],d=r[6],v=r[1],x=r[4],_=r[7],S=r[2],A=r[5],w=r[8];return s[0]=o*g+a*v+c*S,s[3]=o*m+a*x+c*A,s[6]=o*d+a*_+c*w,s[1]=l*g+h*v+f*S,s[4]=l*m+h*x+f*A,s[7]=l*d+h*_+f*w,s[2]=u*g+p*v+b*S,s[5]=u*m+p*x+b*A,s[8]=u*d+p*_+b*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*s,p=l*s-o*c,b=t*f+n*u+r*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/b;return e[0]=f*g,e[1]=(r*l-h*n)*g,e[2]=(a*n-r*o)*g,e[3]=u*g,e[4]=(h*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new st;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=Ms("canvas");return i.style.display="block",i}var Bh={};function Ss(i){i in Bh||(Bh[i]=!0,console.warn(i))}function sd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var zh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=vs(r.r),r.g=vs(r.g),r.b=vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qi?ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:ho,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var dt=dm();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=Ms("canvas")),ss.width=e.width,ss.height=e.height;let r=ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,ws=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hl(r[o].image)):s.push(hl(r[o]))}else s=hl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,fl=new z,Qt=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,r=$n,s=Tt,o=an,a=In,c=Xn,l=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ci(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Ql;Qt.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],b=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(b+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(p+1)/2,S=(d+1)/2,A=(h+u)/4,w=(f+g)/4,E=(b+m)/4;return x>_&&x>S?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=A/n,s=w/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=E/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=w/s,r=E/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-b)*(m-b)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-b)/v,this.y=(f-g)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Qt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ts=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(s,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),aa.subVectors(this.max,to),os.subVectors(e.a,to),as.subVectors(e.b,to),cs.subVectors(e.c,to),Zi.subVectors(as,os),$i.subVectors(cs,as),yr.subVectors(os,cs);let t=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-yr.z,yr.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,yr.z,0,-yr.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-yr.y,yr.x,0];return!dl(t,os,as,cs,aa)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,os,as,cs,aa))?!1:(ca.crossVectors(Zi,$i),t=[ca.x,ca.y,ca.z],dl(t,os,as,cs,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new z,new z,new z,new z,new z,new z,new z,new z],ii=new z,oa=new yt,os=new z,as=new z,cs=new z,Zi=new z,$i=new z,yr=new z,to=new z,aa=new z,ca=new z,Mr=new z;function dl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Mr.fromArray(i,s);let a=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),c=e.dot(Mr),l=t.dot(Mr),h=n.dot(Mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gm=new yt,no=new z,pl=new z,Mn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(pl)),this.expandByPoint(no.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new z,ml=new z,la=new z,Qi=new z,gl=new z,ua=new z,bl=new z,gi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ml.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(ml);let s=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=Qi.dot(this.direction),c=-Qi.dot(la),l=Qi.lengthSq(),h=Math.abs(1-o*o),f,u,p,b;if(h>0)if(f=o*c-a,u=o*a-c,b=s*h,f>=0)if(u>=-b)if(u<=b){let g=1/h;f*=g,u*=g,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-b?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=b?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ml).addScaledVector(la,u),p}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,s){gl.subVectors(t,e),ua.subVectors(n,e),bl.crossVectors(gl,ua);let o=this.direction.dot(bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(ua.crossVectors(Qi,ua));if(c<0)return null;let l=a*this.direction.dot(gl.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(bl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(e,t,n,r,s,o,a,c,l,h,f,u,p,b,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,f,u,p,b,g,m)}set(e,t,n,r,s,o,a,c,l,h,f,u,p,b,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=b,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,p=o*f,b=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+b*l,t[5]=u-g*l,t[9]=-a*c,t[2]=g-u*l,t[6]=b+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,b=l*h,g=l*f;t[0]=u+g*a,t[4]=b*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-b,t[6]=g+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,b=l*h,g=l*f;t[0]=u-g*a,t[4]=-o*f,t[8]=b+p*a,t[1]=p+b*a,t[5]=o*h,t[9]=g-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*f,b=a*h,g=a*f;t[0]=c*h,t[4]=b*l-p,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=p*l-b,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,b=a*c,g=a*l;t[0]=c*h,t[4]=g-u*f,t[8]=b*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+b,t[10]=u-g*f}else if(e.order==="XZY"){let u=o*c,p=o*l,b=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=o*h,t[9]=p*f-b,t[2]=b*f-p,t[6]=a*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,xm)}lookAt(e,t,n){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),er.crossVectors(n,Hn),er.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),er.crossVectors(n,Hn)),er.normalize(),ha.crossVectors(Hn,er),r[0]=er.x,r[4]=ha.x,r[8]=Hn.x,r[1]=er.y,r[5]=ha.y,r[9]=Hn.y,r[2]=er.z,r[6]=ha.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],b=n[2],g=n[6],m=n[10],d=n[14],v=n[3],x=n[7],_=n[11],S=n[15],A=r[0],w=r[4],E=r[8],M=r[12],y=r[1],C=r[5],D=r[9],P=r[13],L=r[2],H=r[6],N=r[10],I=r[14],O=r[3],V=r[7],W=r[11],J=r[15];return s[0]=o*A+a*y+c*L+l*O,s[4]=o*w+a*C+c*H+l*V,s[8]=o*E+a*D+c*N+l*W,s[12]=o*M+a*P+c*I+l*J,s[1]=h*A+f*y+u*L+p*O,s[5]=h*w+f*C+u*H+p*V,s[9]=h*E+f*D+u*N+p*W,s[13]=h*M+f*P+u*I+p*J,s[2]=b*A+g*y+m*L+d*O,s[6]=b*w+g*C+m*H+d*V,s[10]=b*E+g*D+m*N+d*W,s[14]=b*M+g*P+m*I+d*J,s[3]=v*A+x*y+_*L+S*O,s[7]=v*w+x*C+_*H+S*V,s[11]=v*E+x*D+_*N+S*W,s[15]=v*M+x*P+_*I+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],b=e[3],g=e[7],m=e[11],d=e[15];return b*(+s*c*f-r*l*f-s*a*u+n*l*u+r*a*p-n*c*p)+g*(+t*c*p-t*l*u+s*o*u-r*o*p+r*l*h-s*c*h)+m*(+t*l*f-t*a*p-s*o*f+n*o*p+s*a*h-n*l*h)+d*(-r*a*h-t*c*f+t*a*u+r*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],b=e[12],g=e[13],m=e[14],d=e[15],v=f*m*l-g*u*l+g*c*p-a*m*p-f*c*d+a*u*d,x=b*u*l-h*m*l-b*c*p+o*m*p+h*c*d-o*u*d,_=h*g*l-b*f*l+b*a*p-o*g*p-h*a*d+o*f*d,S=b*f*c-h*g*c-b*a*u+o*g*u+h*a*m-o*f*m,A=t*v+n*x+r*_+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=v*w,e[1]=(g*u*s-f*m*s-g*r*p+n*m*p+f*r*d-n*u*d)*w,e[2]=(a*m*s-g*c*s+g*r*l-n*m*l-a*r*d+n*c*d)*w,e[3]=(f*c*s-a*u*s-f*r*l+n*u*l+a*r*p-n*c*p)*w,e[4]=x*w,e[5]=(h*m*s-b*u*s+b*r*p-t*m*p-h*r*d+t*u*d)*w,e[6]=(b*c*s-o*m*s-b*r*l+t*m*l+o*r*d-t*c*d)*w,e[7]=(o*u*s-h*c*s+h*r*l-t*u*l-o*r*p+t*c*p)*w,e[8]=_*w,e[9]=(b*f*s-h*g*s-b*n*p+t*g*p+h*n*d-t*f*d)*w,e[10]=(o*g*s-b*a*s+b*n*l-t*g*l-o*n*d+t*a*d)*w,e[11]=(h*a*s-o*f*s-h*n*l+t*f*l+o*n*p-t*a*p)*w,e[12]=S*w,e[13]=(h*g*r-b*f*r+b*n*u-t*g*u-h*n*m+t*f*m)*w,e[14]=(b*a*r-o*g*r-b*n*c+t*g*c+o*n*m-t*a*m)*w,e[15]=(o*f*r-h*a*r+h*n*c-t*f*c-o*n*u+t*a*u)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,u=s*l,p=s*h,b=s*f,g=o*h,m=o*f,d=a*f,v=c*l,x=c*h,_=c*f,S=n.x,A=n.y,w=n.z;return r[0]=(1-(g+d))*S,r[1]=(p+_)*S,r[2]=(b-x)*S,r[3]=0,r[4]=(p-_)*A,r[5]=(1-(u+d))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(b+x)*w,r[9]=(m-v)*w,r[10]=(1-(u+g))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ls.set(r[0],r[1],r[2]).length(),o=ls.set(r[4],r[5],r[6]).length(),a=ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ri.copy(this);let l=1/s,h=1/o,f=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,t.setFromRotationMatrix(ri),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ai,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),b,g;if(c)b=s/(o-s),g=o*s/(o-s);else if(a===ai)b=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===fo)b=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ai,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),b,g;if(c)b=1/(o-s),g=o/(o-s);else if(a===ai)b=-2/(o-s),g=-(o+s)/(o-s);else if(a===fo)b=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new z,ri=new Ke,bm=new z(0,0,0),xm=new z(1,1,1),er=new z,ha=new z,Hn=new z,Hh=new Ke,Gh=new $t,qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,Wh=new z,us=new $t,Pi=new Ke,fa=new z,io=new z,_m=new z,ym=new $t,qh=new z(1,0,0),Xh=new z(0,1,0),jh=new z(0,0,1),Yh={type:"added"},Mm={type:"removed"},hs={type:"childadded",child:null},xl={type:"childremoved",child:null},kt=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new qn,n=new $t,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new st}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(io,fa,this.up):Pi.lookAt(fa,io,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),us.setFromRotationMatrix(Pi),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mm),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),b=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};kt.DEFAULT_UP=new z(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new z,Ii=new z,vl=new z,Di=new z,fs=new z,ds=new z,Kh=new z,_l=new z,yl=new z,Ml=new z,Sl=new gt,wl=new gt,Tl=new gt,pi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),si.subVectors(e,t),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){si.subVectors(r,t),Ii.subVectors(n,t),vl.subVectors(e,t);let o=si.dot(si),a=si.dot(Ii),c=si.dot(vl),l=Ii.dot(Ii),h=Ii.dot(vl),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,b=(o*h-a*c)*u;return s.set(1-p-b,b,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sl,s.x),o.addScaledVector(wl,s.y),o.addScaledVector(Tl,s.z),o}static isFrontFacing(e,t,n,r){return si.subVectors(n,t),Ii.subVectors(e,t),si.cross(Ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;fs.subVectors(r,n),ds.subVectors(s,n),_l.subVectors(e,n);let c=fs.dot(_l),l=ds.dot(_l);if(c<=0&&l<=0)return t.copy(n);yl.subVectors(e,r);let h=fs.dot(yl),f=ds.dot(yl);if(h>=0&&f<=h)return t.copy(r);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(fs,o);Ml.subVectors(e,s);let p=fs.dot(Ml),b=ds.dot(Ml);if(b>=0&&p<=b)return t.copy(s);let g=p*l-c*b;if(g<=0&&l>=0&&b<=0)return a=l/(l-b),t.copy(n).addScaledVector(ds,a);let m=h*b-p*f;if(m<=0&&f-h>=0&&p-b>=0)return Kh.subVectors(s,r),a=(f-h)/(f-h+(p-b)),t.copy(r).addScaledVector(Kh,a);let d=1/(m+g+u);return o=g*d,a=u*d,t.copy(n).addScaledVector(fs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},da={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=uu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Al(o,s,e+1/3),this.g=Al(o,s,e),this.b=Al(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=It){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return dt.workingToColorSpace(_n.copy(this),e),Math.round(at(_n.r*255,0,255))*65536+Math.round(at(_n.g*255,0,255))*256+Math.round(at(_n.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=It){dt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(da);let n=uo(tr.h,da.h,t),r=uo(tr.s,da.s,t),s=uo(tr.l,da.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new He;He.NAMES=od;var Sm=0,Pn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ar,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Da,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ui=wm();function wm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Tm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Ui.floatView[0]=i;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Am(i){let e=i>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(i&1023)]+Ui.exponentTable[e],Ui.floatView[0]}var ir=class{static toHalfFloat(e){return Tm(e)}static fromHalfFloat(e){return Am(e)}},Jt=new z,pa=new tt,Em=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==La&&(e.usage=this.usage),e}};var mo=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rm=0,Jn=new Ke,El=new kt,ps=new z,Gn=new yt,ro=new yt,hn=new z,tn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?go:mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Gn.min,ro.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,ro.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(ro.min),Gn.expandByPoint(ro.max))}Gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(e,l),hn.add(ps)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;let l=new z,h=new z,f=new z,u=new tt,p=new tt,b=new tt,g=new z,m=new z;function d(E,M,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),u.fromBufferAttribute(s,E),p.fromBufferAttribute(s,M),b.fromBufferAttribute(s,y),h.sub(l),f.sub(l),p.sub(u),b.sub(u);let C=1/(p.x*b.y-b.x*p.y);isFinite(C)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(C),a[E].add(g),a[M].add(g),a[y].add(g),c[E].add(m),c[M].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,M=v.length;E<M;++E){let y=v[E],C=y.start,D=y.count;for(let P=C,L=C+D;P<L;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new z,_=new z,S=new z,A=new z;function w(E){S.fromBufferAttribute(r,E),A.copy(S);let M=a[E];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(A,M);let C=_.dot(c[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,M=v.length;E<M;++E){let y=v[E],C=y.start,D=y.count;for(let P=C,L=C+D;P<L;P+=3)w(e.getX(P+0)),w(e.getX(P+1)),w(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let b=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,b=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let d=0;d<h;d++)u[b++]=l[p++]}return new Ot(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Ke,Sr=new gi,ma=new Mn,Zh=new z,ga=new z,ba=new z,xa=new z,Rl=new z,va=new z,$h=new z,_a=new z,Lt=class extends kt{constructor(e=new tn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){va.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(Rl.fromBufferAttribute(f,e),o?va.addScaledVector(Rl,h):va.addScaledVector(Rl.sub(t),h))}t.add(va)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(ma.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(ma,Zh)===null||Sr.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,g=u.length;b<g;b++){let m=u[b],d=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=x;_<S;_+=3){let A=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);r=ya(this,d,e,n,l,h,f,A,w,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let b=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=b,d=g;m<d;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);r=ya(this,o,e,n,l,h,f,v,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let b=0,g=u.length;b<g;b++){let m=u[b],d=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=x;_<S;_+=3){let A=_,w=_+1,E=_+2;r=ya(this,d,e,n,l,h,f,A,w,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let b=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=b,d=g;m<d;m+=3){let v=m,x=m+1,_=m+2;r=ya(this,o,e,n,l,h,f,v,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Cm(i,e,t,n,r,s,o,a){let c;if(e.side===gn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===pn,a),c===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_a);return l<t.near||l>t.far?null:{distance:l,point:_a.clone(),object:i}}function ya(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,ga),i.getVertexPosition(c,ba),i.getVertexPosition(l,xa);let h=Cm(i,e,t,n,ga,ba,xa,$h);if(h){let f=new z;pi.getBarycoord($h,ga,ba,xa,f),r&&(h.uv=pi.getInterpolatedAttribute(r,a,c,l,f,new tt)),s&&(h.uv1=pi.getInterpolatedAttribute(s,a,c,l,f,new tt)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};pi.getNormal(ga,ba,xa,u.normal),h.face=u,h.barycoord=f}return h}var rr=class i extends tn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;b("z","y","x",-1,-1,n,t,e,o,s,0),b("z","y","x",1,-1,n,t,-e,o,s,1),b("x","z","y",1,1,e,n,t,r,o,2),b("x","z","y",1,-1,e,n,-t,r,o,3),b("x","y","z",1,-1,e,t,n,r,s,4),b("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function b(g,m,d,v,x,_,S,A,w,E,M){let y=_/w,C=S/E,D=_/2,P=S/2,L=A/2,H=w+1,N=E+1,I=0,O=0,V=new z;for(let W=0;W<N;W++){let J=W*C-P;for(let we=0;we<H;we++){let Ne=we*y-D;V[g]=Ne*v,V[m]=J*x,V[d]=L,l.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[d]=A>0?1:-1,h.push(V.x,V.y,V.z),f.push(we/w),f.push(1-W/E),I+=1}}for(let W=0;W<E;W++)for(let J=0;J<w;J++){let we=u+J+H*W,Ne=u+J+H*(W+1),De=u+(J+1)+H*(W+1),le=u+(J+1)+H*W;c.push(we,Ne,le),c.push(Ne,De,le),O+=6}a.addGroup(p,O,M),p+=O,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let r in n)e[r]=n[r]}return e}function Pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var fr={clone:Wr,merge:wn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bo=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new z,Qh=new tt,ef=new tt,Ht=class extends bo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ef),t.subVectors(ef,Qh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,gs=1,Fa=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(ms,gs,e,t);r.layers=this.layers,this.add(r);let s=new Ht(ms,gs,e,t);s.layers=this.layers,this.add(s);let o=new Ht(ms,gs,e,t);o.layers=this.layers,this.add(o);let a=new Ht(ms,gs,e,t);a.layers=this.layers,this.add(a);let c=new Ht(ms,gs,e,t);c.layers=this.layers,this.add(c);let l=new Ht(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},xo=class extends Qt{constructor(e=[],t=Vr,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rr(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:fn});s.uniforms.tEquirect.value=t;let o=new Lt(r,s),a=t.minFilter;return t.minFilter===an&&(t.minFilter=Tt),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Cn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,b=.005;l.inputState.pinching&&u>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ir=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=La,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new z,or=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var tf=new z,nf=new gt,rf=new gt,Um=new z,sf=new Ke,Ma=new z,Cl=new Mn,of=new Ke,Pl=new gi,vo=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fl,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(r),e.ray.intersectsSphere(Cl)!==!1&&(of.copy(r).invert(),Pl.copy(e.ray).applyMatrix4(of),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nf.fromBufferAttribute(r.attributes.skinIndex,e),rf.fromBufferAttribute(r.attributes.skinWeight,e),tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=rf.getComponent(s);if(o!==0){let a=nf.getComponent(s);sf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Um.copy(tf).applyMatrix4(sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends Qt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Zt,h=Zt,f,u){super(null,o,a,c,l,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new Ke,Nm=new Ke,_o=class i{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Nm;af.multiplyMatrices(a,t[s]),af.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qn(t,e,e,In,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Rs),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ar=class extends Ot{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Ke,cf=new Ke,Sa=[],lf=new yt,Fm=new Ke,so=new Lt,oo=new Mn,Dr=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),lf.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),oo.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),cf.multiplyMatrices(n,bs),so.matrixWorld=cf,so.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=s,c.object=this,t.push(c)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(r*this.count),r,this.count,Ns,dn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Il=new z,Om=new z,km=new st,Zn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Il.subVectors(n,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),r=this.coplanarPoint(Il).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Mn,Bm=new tt(.5,.5),wa=new z,Nn=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],p=s[7],b=s[8],g=s[9],m=s[10],d=s[11],v=s[12],x=s[13],_=s[14],S=s[15];if(r[0].setComponents(l-o,p-h,d-b,S-v).normalize(),r[1].setComponents(l+o,p+h,d+b,S+v).normalize(),r[2].setComponents(l+a,p+f,d+g,S+x).normalize(),r[3].setComponents(l-a,p-f,d-g,S-x).normalize(),n)r[4].setComponents(c,u,m,_).normalize(),r[5].setComponents(l-c,p-u,d-m,S-_).normalize();else if(r[4].setComponents(l-c,p-u,d-m,S-_).normalize(),t===ai)r[5].setComponents(l+c,p+u,d+m,S+_).normalize();else if(t===fo)r[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=Bm.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wa.x=r.normal.x>0?e.max.x:e.min.x,wa.y=r.normal.y>0?e.max.y:e.min.y,wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new z,Ba=new z,uf=new Ke,ao=new gi,Ta=new Mn,Dl=new z,hf=new z,Lr=class extends kt{constructor(e=new tn,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ka.fromBufferAttribute(t,r-1),Ba.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ka.distanceTo(Ba);e.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Ta.radius+=s,e.ray.intersectsSphere(Ta)===!1)return;uf.copy(r).invert(),ao.copy(e.ray).applyMatrix4(uf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),b=Math.min(h.count,o.start+o.count);for(let g=p,m=b-1;g<m;g+=l){let d=h.getX(g),v=h.getX(g+1),x=Aa(this,e,ao,c,d,v,g);x&&t.push(x)}if(this.isLineLoop){let g=h.getX(b-1),m=h.getX(p),d=Aa(this,e,ao,c,g,m,b-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),b=Math.min(u.count,o.start+o.count);for(let g=p,m=b-1;g<m;g+=l){let d=Aa(this,e,ao,c,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=Aa(this,e,ao,c,b-1,p,b-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Aa(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,r),Ba.fromBufferAttribute(a,s),t.distanceSqToSegment(ka,Ba,Dl,hf)>n)return;Dl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dl);if(!(l<e.near||l>e.far))return{distance:l,point:hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ff=new z,df=new z,yo=class extends Lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ff.fromBufferAttribute(t,r),df.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ff.distanceTo(df);e.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends Lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ps=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new Ke,Vl=new gi,Ea=new Mn,Ra=new z,So=class extends kt{constructor(e=new tn,t=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;pf.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(pf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let b=u,g=p;b<g;b++){let m=l.getX(b);Ra.fromBufferAttribute(f,m),mf(Ra,m,c,r,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let b=u,g=p;b<g;b++)Ra.fromBufferAttribute(f,b),mf(Ra,b,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mf(i,e,t,n,r,s,o){let a=Vl.distanceSqToPoint(i);if(a<t){let c=new z;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends Qt{constructor(e,t,n,r,s,o,a,c,l,h,f,u){super(null,o,a,c,l,h,r,s,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var To=class extends Qt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends Qt{constructor(e,t,n=lr,r,s,o,a=Zt,c=Zt,l,h=ys,f=1){if(h!==ys&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ao=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var cr=class i extends tn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],p=[],b=0,g=[],m=n/2,d=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(p,2));function v(){let _=new z,S=new z,A=0,w=(t-e)/n;for(let E=0;E<=s;E++){let M=[],y=E/s,C=y*(t-e)+e;for(let D=0;D<=r;D++){let P=D/r,L=P*c+a,H=Math.sin(L),N=Math.cos(L);S.x=C*H,S.y=-y*n+m,S.z=C*N,f.push(S.x,S.y,S.z),_.set(H,w,N).normalize(),u.push(_.x,_.y,_.z),p.push(P,1-y),M.push(b++)}g.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let y=g[M][E],C=g[M+1][E],D=g[M+1][E+1],P=g[M][E+1];(e>0||M!==0)&&(h.push(y,C,P),A+=3),(t>0||M!==s-1)&&(h.push(C,D,P),A+=3)}l.addGroup(d,A,0),d+=A}function x(_){let S=b,A=new tt,w=new z,E=0,M=_===!0?e:t,y=_===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),b++;let C=b;for(let D=0;D<=r;D++){let L=D/r*c+a,H=Math.cos(L),N=Math.sin(L);w.x=M*N,w.y=m*y,w.z=M*H,f.push(w.x,w.y,w.z),u.push(0,y,0),A.x=H*.5+.5,A.y=N*.5*y+.5,p.push(A.x,A.y),b++}for(let D=0;D<r;D++){let P=S+D,L=C+D;_===!0?h.push(L,L+1,P):h.push(L+1,L,P),E+=3}l.addGroup(d,E,_===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Eo=class i extends cr{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var li=class i extends tn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,f=e/a,u=t/c,p=[],b=[],g=[],m=[];for(let d=0;d<h;d++){let v=d*u-o;for(let x=0;x<l;x++){let _=x*f-s;b.push(_,-v,0),g.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let x=v+l*d,_=v+l*(d+1),S=v+1+l*(d+1),A=v+1+l*d;p.push(x,_,A),p.push(_,S,A)}this.setIndex(p),this.setAttribute("position",new Dt(b,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends tn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new z,u=new z,p=[],b=[],g=[],m=[];for(let d=0;d<=n;d++){let v=[],x=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let A=S/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+x*a),b.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(A+_,1-x),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let x=h[d][v+1],_=h[d][v],S=h[d+1][v],A=h[d+1][v+1];(d!==0||o>0)&&p.push(x,_,A),(d!==n-1||c<Math.PI)&&p.push(_,S,A)}this.setIndex(p),this.setAttribute("position",new Dt(b,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ro=class i extends tn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new z,f=new z,u=new z;for(let p=0;p<=n;p++)for(let b=0;b<=r;b++){let g=b/r*s,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(b/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let b=1;b<=r;b++){let g=(r+1)*p+b-1,m=(r+1)*(p-1)+b-1,d=(r+1)*(p-1)+b,v=(r+1)*p+b;o.push(g,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nr=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Nr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Co=class extends Pn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var za=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vm(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function gf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function ad(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:s=e,a=2*t-n;break;case Bl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:o=e,c=2*n-t;break;case Bl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,b=(n-t)/(r-t),g=b*b,m=g*b,d=-u*m+2*u*g-u*b,v=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*b+1,x=(-1-p)*m+(1.5+p)*g+.5*b,_=p*m-p*g;for(let S=0;S!==a;++S)s[S]=d*o[h+S]+v*o[l+S]+x*o[c+S]+_*o[f+S];return s}},Ga=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*f+o[c+u]*h;return s}},Wa=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&zm(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pa,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*n,u=f-n,p=f+n;for(let b=0;b!==n;++b){let g=t[f+b];if(g!==t[u+b]||g!==t[p+b]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Cr;var ki=class extends Fn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Rr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};Po.prototype.ValueTypeName="color";var bi=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};bi.prototype.ValueTypeName="number";var qa=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)$t.slerpFlat(s,0,o,l-a,o,l,c);return s}},xi=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Rr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};vi.prototype.ValueTypeName="vector";var Io=class{constructor(e="",t=-1,n=[],r=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Gm(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=Vm(c);c=gf(c,1,h),l=gf(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let f=h[1],u=r[f];u||(r[f]=u=[]),u.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,p,b,g){if(p.length!==0){let m=[],d=[];ad(p,m,d,b),m.length!==0&&g.push(new f(u,m,d))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},b;for(b=0;b<u.length;b++)if(u[b].morphTargets)for(let g=0;g<u[b].morphTargets.length;g++)p[u[b].morphTargets[g]]=-1;for(let g in p){let m=[],d=[];for(let v=0;v!==u[b].morphTargets.length;++v){let x=u[b];m.push(x.time),d.push(x.morphTarget===g?1:0)}r.push(new bi(".morphTargetInfluence["+g+"]",m,d))}c=p.length*o}else{let p=".bones["+t[f].name+"]";n(vi,p+".position",u,"pos",r),n(xi,p+".quaternion",u,"rot",r),n(vi,p+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return Po;case"quaternion":return xi;case"bool":case"boolean":return ki;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hm(i.type);if(i.times===void 0){let t=[],n=[];ad(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],b=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hc=new Xa,ui=class{constructor(e){this.manager=e!==void 0?e:Hc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Hl=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=mi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:r});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,b=p!==0,g=0,m=new ReadableStream({start(d){v();function v(){f.read().then(({done:x,value:_})=>{if(x)d.close();else{g+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:b,loaded:g,total:p});for(let A=0,w=h.length;A<w;A++){let E=h[A];E.onProgress&&E.onProgress(S)}d.enqueue(_),v()}},x=>{d.error(x)})}}});return new Response(m)}else throw new Hl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(b=>p.decode(b))}}}).then(l=>{mi.add(`file:${e}`,l);let h=Li[e];delete Li[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xs=new WeakMap,ja=class extends ui{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=xs.get(o);f===void 0&&(f=[],xs.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=Ms("img");function c(){h(),t&&t(this);let f=xs.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}xs.delete(this),s.manager.itemEnd(e)}function l(f){h(),r&&r(f),mi.remove(`image:${e}`);let u=xs.get(this)||[];for(let p=0;p<u.length;p++){let b=u[p];b.onError&&b.onError(f)}xs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Do=class extends ui{constructor(e){super(e)}load(e,t,n,r){let s=this,o=new Qn,a=new Fr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:$n,o.wrapT=l.wrapT!==void 0?l.wrapT:$n,o.magFilter=l.magFilter!==void 0?l.magFilter:Tt,o.minFilter=l.minFilter!==void 0?l.minFilter:Tt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=an),l.mipmapCount===1&&(o.minFilter=Tt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,r),o}},zi=class extends ui{constructor(e){super(e)}load(e,t,n,r){let s=new Qt,o=new ja(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ds=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ll=new Ke,bf=new z,xf=new z,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gl=class extends Lo{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Pr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Or=class extends Ds{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vf=new Ke,co=new z,Ul=new z,Wl=class extends Lo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),co.setFromMatrixPosition(e.matrixWorld),n.position.copy(co),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),r.makeTranslation(-co.x,-co.y,-co.z),vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,n.coordinateSystem,n.reversedDepth)}},Vi=class extends Ds{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hi=class extends bo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=class extends Lo{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nl=new WeakMap,Uo=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Nl.has(o)===!0)r&&r(Nl.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Nl.set(c,l),mi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ya=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var du="\\[\\]\\.:\\/",Wm=new RegExp("["+du+"]","g"),pu="[^"+du+"]",qm="[^"+du.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",pu),jm=/(WCOD+)?/.source.replace("WCOD",qm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Jm=new RegExp("^"+Xm+jm+Ym+Km+"$"),Zm=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(e){let t=Jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Zm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Xl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var _f=new Ke,Br=class{constructor(e,t,n=0,r=1/0){this.ray=new gi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,n=[]){return jl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)jl(e[r],this,n,t);return n.sort(yf),n}};function yf(i,e){return i.distance-e.distance}function jl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)jl(s[o],e,t,!0)}}function mu(i,e,t,n){let r=$m(n);switch(t){case ru:return i*e;case Ns:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case ou:return i*e*2/r.components*r.byteLength;case fc:return i*e*2/r.components*r.byteLength;case su:return i*e*3/r.components*r.byteLength;case In:return i*e*4/r.components*r.byteLength;case dc:return i*e*4/r.components*r.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:case bc:return Math.max(i,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(e,8)/2;case xc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fs:case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $m(i){switch(i){case Xn:case eu:return{byteLength:1,components:1};case Us:case tu:case Gt:return{byteLength:2,components:1};case lc:case uc:return{byteLength:2,components:4};case lr:case cc:case dn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Id(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function e0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<f.length;p++){let b=f[u],g=f[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,b=f.length;p<b;p++){let g=f[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
\t
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,y1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,E1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:r0,alphatest_fragment:s0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:h0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:v0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:S0,common:w0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:E0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:I0,colorspace_pars_fragment:D0,envmap_fragment:L0,envmap_common_pars_fragment:U0,envmap_pars_fragment:N0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:j0,envmap_vertex:O0,fog_vertex:k0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:V0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:G0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:q0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:K0,lights_phong_fragment:J0,lights_phong_pars_fragment:Z0,lights_physical_fragment:$0,lights_physical_pars_fragment:Q0,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:cg,map_particle_fragment:lg,map_particle_pars_fragment:ug,metalnessmap_fragment:hg,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:bg,normal_fragment_begin:xg,normal_fragment_maps:vg,normal_pars_fragment:_g,normal_pars_vertex:yg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Eg,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Dg,dithering_pars_fragment:Lg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:kg,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:Vg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:qg,tonemapping_fragment:Xg,tonemapping_pars_fragment:jg,transmission_fragment:Yg,transmission_pars_fragment:Kg,uv_pars_fragment:Jg,uv_pars_vertex:Zg,uv_vertex:$g,worldpos_vertex:Qg,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:r1,cube_frag:s1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:b1,meshmatcap_vert:x1,meshmatcap_frag:v1,meshnormal_vert:_1,meshnormal_frag:y1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:w1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:E1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:I1,sprite_vert:D1,sprite_frag:L1},Be={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},yi={basic:{uniforms:wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:wn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:wn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:wn([Be.points,Be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:wn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:wn([Be.common,Be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:wn([Be.sprite,Be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:wn([Be.common,Be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:wn([Be.lights,Be.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};yi.physical={uniforms:wn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Gc={r:0,b:0,g:0},qr=new qn,U1=new Ke;function N1(i,e,t,n,r,s,o){let a=new He(0),c=s===!0?0:1,l,h,f=null,u=0,p=null;function b(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function g(x){let _=!1,S=b(x);S===null?d(a,c):S&&S.isColor&&(d(S,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let S=b(_);S&&(S.isCubeTexture||S.mapping===ko)?(h===void 0&&(h=new Lt(new rr(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Wr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),qr.copy(_.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(qr)),h.material.toneMapped=dt.getTransfer(S.colorSpace)!==_t,(f!==S||u!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Lt(new li(2,2),new Ct({name:"BackgroundMaterial",uniforms:Wr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(Gc,fu(i)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:g,addToRenderList:m,dispose:v}}function F1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(y,C,D,P,L){let H=!1,N=f(P,D,C);s!==N&&(s=N,l(s.object)),H=p(y,P,D,L),H&&b(y,P,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(y,C,D,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,C,D){let P=D.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let H=L[C.id];H===void 0&&(H={},L[C.id]=H);let N=H[P];return N===void 0&&(N=u(c()),H[P]=N),N}function u(y){let C=[],D=[],P=[];for(let L=0;L<t;L++)C[L]=0,D[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:P,object:y,attributes:{},index:null}}function p(y,C,D,P){let L=s.attributes,H=C.attributes,N=0,I=D.getAttributes();for(let O in I)if(I[O].location>=0){let W=L[O],J=H[O];if(J===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),W===void 0||W.attribute!==J||J&&W.data!==J.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function b(y,C,D,P){let L={},H=C.attributes,N=0,I=D.getAttributes();for(let O in I)if(I[O].location>=0){let W=H[O];W===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));let J={};J.attribute=W,W&&W.data&&(J.data=W.data),L[O]=J,N++}s.attributes=L,s.attributesNum=N,s.index=P}function g(){let y=s.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){let D=s.newAttributes,P=s.enabledAttributes,L=s.attributeDivisors;D[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),L[y]!==C&&(i.vertexAttribDivisor(y,C),L[y]=C)}function v(){let y=s.newAttributes,C=s.enabledAttributes;for(let D=0,P=C.length;D<P;D++)C[D]!==y[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function x(y,C,D,P,L,H,N){N===!0?i.vertexAttribIPointer(y,C,D,L,H):i.vertexAttribPointer(y,C,D,P,L,H)}function _(y,C,D,P){g();let L=P.attributes,H=D.getAttributes(),N=C.defaultAttributeValues;for(let I in H){let O=H[I];if(O.location>=0){let V=L[I];if(V===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),V!==void 0){let W=V.normalized,J=V.itemSize,we=e.get(V);if(we===void 0)continue;let Ne=we.buffer,De=we.type,le=we.bytesPerElement,Z=De===i.INT||De===i.UNSIGNED_INT||V.gpuType===cc;if(V.isInterleavedBufferAttribute){let k=V.data,G=k.stride,me=V.offset;if(k.isInstancedInterleavedBuffer){for(let Q=0;Q<O.locationSize;Q++)d(O.location+Q,k.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let Q=0;Q<O.locationSize;Q++)x(O.location+Q,J/O.locationSize,De,W,G*le,(me+J/O.locationSize*Q)*le,Z)}else{if(V.isInstancedBufferAttribute){for(let k=0;k<O.locationSize;k++)d(O.location+k,V.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let k=0;k<O.locationSize;k++)m(O.location+k);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let k=0;k<O.locationSize;k++)x(O.location+k,J/O.locationSize,De,W,J*le,J/O.locationSize*k*le,Z)}}else if(N!==void 0){let W=N[I];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(O.location,W);break;case 3:i.vertexAttrib3fv(O.location,W);break;case 4:i.vertexAttrib4fv(O.location,W);break;default:i.vertexAttrib1fv(O.location,W)}}}}v()}function S(){E();for(let y in n){let C=n[y];for(let D in C){let P=C[D];for(let L in P)h(P[L].object),delete P[L];delete C[D]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let D in C){let P=C[D];for(let L in P)h(P[L].object),delete P[L];delete C[D]}delete n[y.id]}function w(y){for(let C in n){let D=n[C];if(D[y.id]===void 0)continue;let P=D[y.id];for(let L in P)h(P[L].object),delete P[L];delete D[y.id]}}function E(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function O1(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let b=0;b<f;b++)p+=h[b];t.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<l.length;b++)o(l[b],h[b],u[b]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let b=0;for(let g=0;g<f;g++)b+=h[g]*u[g];t.update(b,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==In&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Xn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==dn&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=b>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:S,maxSamples:A}}function B1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Zn,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let b=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||b===null||b.length===0||s&&!m)s?h(null):l();else{let v=s?0:n,x=v*4,_=d.clippingState||null;c.value=_,_=h(b,u,x,p);for(let S=0;S!==x;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,b){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,b!==!0||m===null){let d=p+g*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==g;++x,_+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function z1(i){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=Vr:a===oc&&(o.mapping=Hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===oc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Bs=4,cd=[.125,.215,.35,.446,.526,.582],Yr=20,gu=new Hi,ld=new He,bu=null,xu=0,vu=0,_u=!1,jr=(1+Math.sqrt(5))/2,ks=1/jr,ud=[new z(-jr,ks,0),new z(jr,ks,0),new z(-ks,0,jr),new z(ks,0,jr),new z(0,jr,-ks),new z(0,jr,ks),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],V1=new z,Vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=V1}=s;bu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,xu,vu),this._renderer.xr.enabled=_u,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Gt,format:In,colorSpace:sn,depthBuffer:!1},r=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(s)),this._blurMaterial=G1(s,e,t)}return r}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,n,r,s){let c=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(ld),f.toneMapping=Wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let g=new mn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new Lt(new rr,g),d=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,d=!0):(g.color.copy(ld),d=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));let S=this._cubeSize;Wc(r,_*S,x>2?S:0,S,S),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Vr||e.mapping===Hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Wc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ud[(r-s-1)%ud.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Lt(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,b=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Yr-1),g=s/b,m=isFinite(s)?1+Math.floor(h*g):Yr;m>Yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yr}`);let d=[],v=0;for(let w=0;w<Yr;++w){let E=w/g,M=Math.exp(-E*E/2);d.push(M),w===0?v+=M:w<m&&(v+=2*M)}for(let w=0;w<d.length;w++)d[w]=d[w]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=b,u.mipInt.value=x-n;let _=this._sizeLods[r],S=3*_*(r>x-Bs?r-x+Bs:0),A=4*(this._cubeSize-_);Wc(t,S,A,3*_,2*_),c.setRenderTarget(t),c.render(f,gu)}};function H1(i){let e=[],t=[],n=[],r=i,s=i-Bs+1+cd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Bs?c=cd[o-i+Bs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,b=6,g=3,m=2,d=1,v=new Float32Array(g*b*p),x=new Float32Array(m*b*p),_=new Float32Array(d*b*p);for(let A=0;A<p;A++){let w=A%3*2/3-1,E=A>2?0:-1,M=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];v.set(M,g*b*A),x.set(u,m*b*A);let y=[A,A,A,A,A,A];_.set(y,d*b*A)}let S=new tn;S.setAttribute("position",new Ot(v,g)),S.setAttribute("uv",new Ot(x,m)),S.setAttribute("faceIndex",new Ot(_,d)),e.push(S),r>Bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hd(i,e,t){let n=new en(i,e,t);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function G1(i,e,t){let n=new Float32Array(Yr),r=new z(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function fd(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function dd(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Pu(){return`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sc||c===oc,h=c===Vr||c===Hr;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Vs(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Vs(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function X1(i,e,t,n){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let b in u.attributes)e.remove(u.attributes[b]);u.removeEventListener("dispose",o),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,b=f.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let x=0,_=v.length;x<_;x+=3){let S=v[x+0],A=v[x+1],w=v[x+2];u.push(S,A,A,w,w,S)}}else if(b!==void 0){let v=b.array;g=b.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let S=x+0,A=x+1,w=x+2;u.push(S,A,A,w,w,S)}}else return;let m=new(hu(u)?go:mo)(u,1);m.version=g;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function h(f){let u=s.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function j1(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*o),t.update(p,n,1)}function l(u,p,b){b!==0&&(i.drawElementsInstanced(n,p,s,u*o,b),t.update(p,n,b))}function h(u,p,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,b);let m=0;for(let d=0;d<b;d++)m+=p[d];t.update(m,n,1)}function f(u,p,b,g){if(b===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,g,0,b);let d=0;for(let v=0;v<b;v++)d+=p[v]*g[v];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Y1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function K1(i,e,t){let n=new WeakMap,r=new gt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;p===!0&&(x=1),b===!0&&(x=2),g===!0&&(x=3);let _=a.attributes.position.count*x,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*S*4*f),w=new po(A,_,S,f);w.type=dn,w.needsUpdate=!0;let E=x*4;for(let y=0;y<f;y++){let C=m[y],D=d[y],P=v[y],L=_*S*4*y;for(let H=0;H<C.count;H++){let N=H*E;p===!0&&(r.fromBufferAttribute(C,H),A[L+N+0]=r.x,A[L+N+1]=r.y,A[L+N+2]=r.z,A[L+N+3]=0),b===!0&&(r.fromBufferAttribute(D,H),A[L+N+4]=r.x,A[L+N+5]=r.y,A[L+N+6]=r.z,A[L+N+7]=0),g===!0&&(r.fromBufferAttribute(P,H),A[L+N+8]=r.x,A[L+N+9]=r.y,A[L+N+10]=r.z,A[L+N+11]=P.itemSize===4?r.w:1)}}u={count:f,texture:w,size:new tt(_,S)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let b=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function J1(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Dd=new Qt,pd=new Ur(1,1),Ld=new po,Ud=new Ts,Nd=new xo,md=[],gd=[],bd=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=md[r];if(s===void 0&&(s=new Float32Array(r),md[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jc(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),ln(t,n)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),ln(t,n)}}function ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),ln(t,n)}}function rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function cb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function fb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(pd.compareFunction=cu,s=pd):s=Dd,t.setTexture2D(e||s,r)}function db(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ud,r)}function pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nd,r)}function mb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ld,r)}function gb(i){switch(i){case 5126:return Z1;case 35664:return $1;case 35665:return Q1;case 35666:return eb;case 35674:return tb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return rb;case 35667:case 35671:return sb;case 35668:case 35672:return ob;case 35669:case 35673:return ab;case 5125:return cb;case 36294:return lb;case 36295:return ub;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}function bb(i,e){i.uniform1fv(this.addr,e)}function xb(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function vb(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function _b(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function yb(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mb(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sb(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wb(i,e){i.uniform1iv(this.addr,e)}function Tb(i,e){i.uniform2iv(this.addr,e)}function Ab(i,e){i.uniform3iv(this.addr,e)}function Eb(i,e){i.uniform4iv(this.addr,e)}function Rb(i,e){i.uniform1uiv(this.addr,e)}function Cb(i,e){i.uniform2uiv(this.addr,e)}function Pb(i,e){i.uniform3uiv(this.addr,e)}function Ib(i,e){i.uniform4uiv(this.addr,e)}function Db(i,e,t){let n=this.cache,r=e.length,s=jc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Dd,s[o])}function Lb(i,e,t){let n=this.cache,r=e.length,s=jc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ud,s[o])}function Ub(i,e,t){let n=this.cache,r=e.length,s=jc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Nd,s[o])}function Nb(i,e,t){let n=this.cache,r=e.length,s=jc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ld,s[o])}function Fb(i){switch(i){case 5126:return bb;case 35664:return xb;case 35665:return vb;case 35666:return _b;case 35674:return yb;case 35675:return Mb;case 35676:return Sb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Eb;case 5125:return Rb;case 36294:return Cb;case 36295:return Pb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gb(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fb(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function Ob(i,e,t){let n=i.name,r=n.length;for(yu.lastIndex=0;;){let s=yu.exec(n),o=yu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){_d(t,l===void 0?new Mu(a,i,e):new Su(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new wu(a),_d(t,f)),t=f}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ob(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kb=37297,Bb=0;function zb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Md=new st;function Vb(i){dt._getMatrix(Md,dt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ho:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zb(i.getShaderSource(e),a)}else return s}function Hb(i,e){let t=Vb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gb(i,e){let t;switch(e){case zf:t="Linear";break;case Vf:t="Reinhard";break;case Hf:t="Cineon";break;case Gf:t="ACESFilmic";break;case rc:t="AgX";break;case qf:t="Neutral";break;case Wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new z;function Wb(){dt.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Xb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Yb,Jb)}var Kb=new Map;function Jb(i,e){let t=Qe[e];if(t===void 0){let n=Kb.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(Zb,$b)}function $b(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vr:case Hr:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hr&&(e="ENVMAP_MODE_REFRACTION"),e}function nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Bf:e="ENVMAP_BLENDING_ADD";break}return e}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Qb(t),l=ex(t),h=tx(t),f=nx(t),u=ix(t),p=qb(t),b=Xb(s),g=r.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Wo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Wo).join(`
`),d.length>0&&(d+=`
`)):(m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),d=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Gb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Hb("linearToOutputTexel",t.outputColorSpace),Wb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Tu(o),o=wd(o,t),o=Td(o,t),a=Tu(a),a=wd(a,t),a=Td(a,t),o=Ad(o),a=Ad(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=v+m+o,_=v+d+a,S=yd(r,r.VERTEX_SHADER,x),A=yd(r,r.FRAGMENT_SHADER,_);r.attachShader(g,S),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",P=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(A)||"",H=D.trim(),N=P.trim(),I=L.trim(),O=!0,V=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,S,A);else{let W=Sd(r,S,"vertex"),J=Sd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+W+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||I==="")&&(V=!1);V&&(C.diagnostics={runnable:O,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:I,prefix:d}})}r.deleteShader(S),r.deleteShader(A),E=new zs(r,g),M=jb(r,g)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(g,kb)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var sx=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,r,s,o){let a=new As,c=new Au,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,C,D,P){let L=D.fog,H=P.geometry,N=M.isMeshStandardMaterial?D.environment:null,I=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),O=I&&I.mapping===ko?I.image.height:null,V=b[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let W=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=W!==void 0?W.length:0,we=0;H.morphAttributes.position!==void 0&&(we=1),H.morphAttributes.normal!==void 0&&(we=2),H.morphAttributes.color!==void 0&&(we=3);let Ne,De,le,Z;if(V){let Ce=yi[V];Ne=Ce.vertexShader,De=Ce.fragmentShader}else Ne=M.vertexShader,De=M.fragmentShader,c.update(M),le=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);let k=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),me=P.isInstancedMesh===!0,Q=P.isBatchedMesh===!0,Se=!!M.map,Oe=!!M.matcap,F=!!I,X=!!M.aoMap,Y=!!M.lightMap,ie=!!M.bumpMap,_e=!!M.normalMap,Fe=!!M.displacementMap,Re=!!M.emissiveMap,ae=!!M.metalnessMap,Pe=!!M.roughnessMap,Me=M.anisotropy>0,R=M.clearcoat>0,T=M.dispersion>0,$=M.iridescence>0,ce=M.sheen>0,xe=M.transmission>0,K=Me&&!!M.anisotropyMap,ze=R&&!!M.clearcoatMap,q=R&&!!M.clearcoatNormalMap,re=R&&!!M.clearcoatRoughnessMap,he=$&&!!M.iridescenceMap,j=$&&!!M.iridescenceThicknessMap,oe=ce&&!!M.sheenColorMap,ue=ce&&!!M.sheenRoughnessMap,ge=!!M.specularMap,ye=!!M.specularColorMap,Ie=!!M.specularIntensityMap,B=xe&&!!M.transmissionMap,se=xe&&!!M.thicknessMap,pe=!!M.gradientMap,Ae=!!M.alphaMap,ve=M.alphaTest>0,be=!!M.alphaHash,ke=!!M.extensions,te=Wi;M.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(te=i.toneMapping);let Te={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:De,defines:M.defines,customVertexShaderID:le,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Q,batchingColor:Q&&P._colorsTexture!==null,instancing:me,instancingColor:me&&P.instanceColor!==null,instancingMorph:me&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:sn,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:Oe,envMap:F,envMapMode:F&&I.mapping,envMapCubeUVHeight:O,aoMap:X,lightMap:Y,bumpMap:ie,normalMap:_e,displacementMap:u&&Fe,emissiveMap:Re,normalMapObjectSpace:_e&&M.normalMapType===Jf,normalMapTangentSpace:_e&&M.normalMapType===Vc,metalnessMap:ae,roughnessMap:Pe,anisotropy:Me,anisotropyMap:K,clearcoat:R,clearcoatMap:ze,clearcoatNormalMap:q,clearcoatRoughnessMap:re,dispersion:T,iridescence:$,iridescenceMap:he,iridescenceThicknessMap:j,sheen:ce,sheenColorMap:oe,sheenRoughnessMap:ue,specularMap:ge,specularColorMap:ye,specularIntensityMap:Ie,transmission:xe,transmissionMap:B,thicknessMap:se,gradientMap:pe,opaque:M.transparent===!1&&M.blending===Ar&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ve,alphaHash:be,combine:M.combine,mapUv:Se&&g(M.map.channel),aoMapUv:X&&g(M.aoMap.channel),lightMapUv:Y&&g(M.lightMap.channel),bumpMapUv:ie&&g(M.bumpMap.channel),normalMapUv:_e&&g(M.normalMap.channel),displacementMapUv:Fe&&g(M.displacementMap.channel),emissiveMapUv:Re&&g(M.emissiveMap.channel),metalnessMapUv:ae&&g(M.metalnessMap.channel),roughnessMapUv:Pe&&g(M.roughnessMap.channel),anisotropyMapUv:K&&g(M.anisotropyMap.channel),clearcoatMapUv:ze&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:q&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:j&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(M.sheenRoughnessMap.channel),specularMapUv:ge&&g(M.specularMap.channel),specularColorMapUv:ye&&g(M.specularColorMap.channel),specularIntensityMapUv:Ie&&g(M.specularIntensityMap.channel),transmissionMapUv:B&&g(M.transmissionMap.channel),thicknessMapUv:se&&g(M.thicknessMap.channel),alphaMapUv:Ae&&g(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_e||Me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(Se||Ae),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:G,skinning:P.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:we,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:Re&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=b[M.type],C;if(y){let D=yi[y];C=fr.clone(D.uniforms)}else C=M.uniforms;return C}function S(M,y){let C;for(let D=0,P=h.length;D<P;D++){let L=h[D];if(L.cacheKey===y){C=L,++C.usedTimes;break}}return C===void 0&&(C=new rx(i,y,M,s),h.push(C)),C}function A(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:E}}function ax(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,u,p,b,g,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:b,renderOrder:f.renderOrder,z:g,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=b,d.renderOrder=f.renderOrder,d.z=g,d.group=m),e++,d}function a(f,u,p,b,g,m){let d=o(f,u,p,b,g,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(f,u,p,b,g,m){let d=o(f,u,p,b,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||cx),n.length>1&&n.sort(u||Rd),r.length>1&&r.sort(u||Rd)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function lx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Cd,i.set(n,[o])):r>=s.length?(o=new Cd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fx=0;function dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new ux,t=hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let r=new z,s=new Ke,o=new Ke;function a(l){let h=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,b=0,g=0,m=0,d=0,v=0,x=0,_=0,S=0,A=0,w=0;l.sort(dx);for(let M=0,y=l.length;M<y;M++){let C=l[M],D=C.color,P=C.intensity,L=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*P,f+=D.g*P,u+=D.b*P;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],P);w++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,O=t.get(C);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize=I.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=C.shadow.matrix,v++}n.directional[p]=N,p++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(P),N.distance=L,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[g]=N;let I=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,I.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[g]=I.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize=I.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=H,_++}g++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(D).multiplyScalar(P),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let I=C.shadow,O=t.get(C);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize=I.mapSize,O.shadowCameraNear=I.camera.near,O.shadowCameraFar=I.camera.far,n.pointShadow[b]=O,n.pointShadowMap[b]=H,n.pointShadowMatrix[b]=C.shadow.matrix,x++}n.point[b]=N,b++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(P),N.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[d]=N,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==p||E.pointLength!==b||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==v||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==S||E.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=b,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,E.directionalLength=p,E.pointLength=b,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=v,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=S,E.numLightProbes=w,n.version=fx++)}function c(l,h){let f=0,u=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let x=l[d];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),b++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Pd(i){let e=new px(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function mx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Pd(i),e.set(r,[a])):s>=o.length?(a=new Pd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;function xx(i,e,t){let n=new Nn,r=new tt,s=new tt,o=new gt,a=new za({depthPacking:Kf}),c=new Va,l={},h=t.maxTextureSize,f={[pn]:gn,[gn]:pn,[on]:on},u=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:gx,fragmentShader:bx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let b=new tn;b.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Lt(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let d=this.type;this.render=function(A,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(fn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=d!==_i&&this.type===_i,L=d===_i&&this.type!==_i;for(let H=0,N=A.length;H<N;H++){let I=A[H],O=I.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let V=O.getFrameExtents();if(r.multiply(V),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/V.x),r.x=s.x*V.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/V.y),r.y=s.y*V.y,O.mapSize.y=s.y)),O.map===null||P===!0||L===!0){let J=this.type!==_i?{minFilter:Zt,magFilter:Zt}:{};O.map!==null&&O.map.dispose(),O.map=new en(r.x,r.y,J),O.map.texture.name=I.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let W=O.getViewportCount();for(let J=0;J<W;J++){let we=O.getViewport(J);o.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),D.viewport(o),O.updateMatrices(I,J),n=O.getFrustum(),_(w,E,O.camera,I,this.type)}O.isPointLightShadow!==!0&&this.type===_i&&v(O,E),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,C)};function v(A,w){let E=e.update(g);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new en(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,E,u,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,E,p,g,null)}function x(A,w,E,M){let y=null,C=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let D=y.uuid,P=w.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let H=L[P];H===void 0&&(H=y.clone(),L[P]=H,w.addEventListener("dispose",S)),y=H}if(y.visible=w.visible,y.wireframe=w.wireframe,M===_i?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=E}return y}function _(A,w,E,M,y){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===_i)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let P=e.update(A),L=A.material;if(Array.isArray(L)){let H=P.groups;for(let N=0,I=H.length;N<I;N++){let O=H[N],V=L[O.materialIndex];if(V&&V.visible){let W=x(A,V,M,y);A.onBeforeShadow(i,A,w,E,P,W,O),i.renderBufferDirect(E,null,P,W,A,O),A.onAfterShadow(i,A,w,E,P,W,O)}}}else if(L.visible){let H=x(A,L,M,y);A.onBeforeShadow(i,A,w,E,P,H,null),i.renderBufferDirect(E,null,P,H,A,null),A.onAfterShadow(i,A,w,E,P,H,null)}}let D=A.children;for(let P=0,L=D.length;P<L;P++)_(D[P],w,E,M,y)}function S(A){A.target.removeEventListener("dispose",S);for(let E in l){let M=l[E],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var vx={[Za]:$a,[Qa]:nc,[ec]:ic,[Er]:tc,[$a]:Za,[nc]:Qa,[ic]:ec,[tc]:Er};function _x(i,e){function t(){let B=!1,se=new gt,pe=null,Ae=new gt(0,0,0,0);return{setMask:function(ve){pe!==ve&&!B&&(i.colorMask(ve,ve,ve,ve),pe=ve)},setLocked:function(ve){B=ve},setClear:function(ve,be,ke,te,Te){Te===!0&&(ve*=te,be*=te,ke*=te),se.set(ve,be,ke,te),Ae.equals(se)===!1&&(i.clearColor(ve,be,ke,te),Ae.copy(se))},reset:function(){B=!1,pe=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,se=!1,pe=null,Ae=null,ve=null;return{setReversed:function(be){if(se!==be){let ke=e.get("EXT_clip_control");be?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),se=be;let te=ve;ve=null,this.setClear(te)}},getReversed:function(){return se},setTest:function(be){be?k(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(be){pe!==be&&!B&&(i.depthMask(be),pe=be)},setFunc:function(be){if(se&&(be=vx[be]),Ae!==be){switch(be){case Za:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=be}},setLocked:function(be){B=be},setClear:function(be){ve!==be&&(se&&(be=1-be),i.clearDepth(be),ve=be)},reset:function(){B=!1,pe=null,Ae=null,ve=null,se=!1}}}function r(){let B=!1,se=null,pe=null,Ae=null,ve=null,be=null,ke=null,te=null,Te=null;return{setTest:function(Ce){B||(Ce?k(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Ce){se!==Ce&&!B&&(i.stencilMask(Ce),se=Ce)},setFunc:function(Ce,Ee,We){(pe!==Ce||Ae!==Ee||ve!==We)&&(i.stencilFunc(Ce,Ee,We),pe=Ce,Ae=Ee,ve=We)},setOp:function(Ce,Ee,We){(be!==Ce||ke!==Ee||te!==We)&&(i.stencilOp(Ce,Ee,We),be=Ce,ke=Ee,te=We)},setLocked:function(Ce){B=Ce},setClear:function(Ce){Te!==Ce&&(i.clearStencil(Ce),Te=Ce)},reset:function(){B=!1,se=null,pe=null,Ae=null,ve=null,be=null,ke=null,te=null,Te=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],b=null,g=!1,m=null,d=null,v=null,x=null,_=null,S=null,A=null,w=new He(0,0,0),E=0,M=!1,y=null,C=null,D=null,P=null,L=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,I=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=I>=1):O.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=I>=2);let V=null,W={},J=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Ne=new gt().fromArray(J),De=new gt().fromArray(we);function le(B,se,pe,Ae){let ve=new Uint8Array(4),be=i.createTexture();i.bindTexture(B,be),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<pe;ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(se+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return be}let Z={};Z[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(Er),ie(!1),_e(Yl),k(i.CULL_FACE),X(fn);function k(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function G(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function me(B,se){return f[B]!==se?(i.bindFramebuffer(B,se),f[B]=se,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Q(B,se){let pe=p,Ae=!1;if(B){pe=u.get(se),pe===void 0&&(pe=[],u.set(se,pe));let ve=B.textures;if(pe.length!==ve.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,ke=ve.length;be<ke;be++)pe[be]=i.COLOR_ATTACHMENT0+be;pe.length=ve.length,Ae=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(pe)}function Se(B){return b!==B?(i.useProgram(B),b=B,!0):!1}let Oe={[Wn]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Oe[Af]=i.MIN,Oe[Ef]=i.MAX;let F={[zr]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Oo]:i.DST_COLOR,[Fo]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function X(B,se,pe,Ae,ve,be,ke,te,Te,Ce){if(B===fn){g===!0&&(G(i.BLEND),g=!1);return}if(g===!1&&(k(i.BLEND),g=!0),B!==Ja){if(B!==m||Ce!==M){if((d!==Wn||_!==Wn)&&(i.blendEquation(i.FUNC_ADD),d=Wn,_=Wn),Ce)switch(B){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,x=null,S=null,A=null,w.set(0,0,0),E=0,m=B,M=Ce}return}ve=ve||se,be=be||pe,ke=ke||Ae,(se!==d||ve!==_)&&(i.blendEquationSeparate(Oe[se],Oe[ve]),d=se,_=ve),(pe!==v||Ae!==x||be!==S||ke!==A)&&(i.blendFuncSeparate(F[pe],F[Ae],F[be],F[ke]),v=pe,x=Ae,S=be,A=ke),(te.equals(w)===!1||Te!==E)&&(i.blendColor(te.r,te.g,te.b,Te),w.copy(te),E=Te),m=B,M=!1}function Y(B,se){B.side===on?G(i.CULL_FACE):k(i.CULL_FACE);let pe=B.side===gn;se&&(pe=!pe),ie(pe),B.blending===Ar&&B.transparent===!1?X(fn):X(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function _e(B){B!==Mf?(k(i.CULL_FACE),B!==C&&(B===Yl?i.cullFace(i.BACK):B===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),C=B}function Fe(B){B!==D&&(N&&i.lineWidth(B),D=B)}function Re(B,se,pe){B?(k(i.POLYGON_OFFSET_FILL),(P!==se||L!==pe)&&(i.polygonOffset(se,pe),P=se,L=pe)):G(i.POLYGON_OFFSET_FILL)}function ae(B){B?k(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function Pe(B){B===void 0&&(B=i.TEXTURE0+H-1),V!==B&&(i.activeTexture(B),V=B)}function Me(B,se,pe){pe===void 0&&(V===null?pe=i.TEXTURE0+H-1:pe=V);let Ae=W[pe];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[pe]=Ae),(Ae.type!==B||Ae.texture!==se)&&(V!==pe&&(i.activeTexture(pe),V=pe),i.bindTexture(B,se||Z[B]),Ae.type=B,Ae.texture=se)}function R(){let B=W[V];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(B){Ne.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Ne.copy(B))}function ue(B){De.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),De.copy(B))}function ge(B,se){let pe=l.get(se);pe===void 0&&(pe=new WeakMap,l.set(se,pe));let Ae=pe.get(B);Ae===void 0&&(Ae=i.getUniformBlockIndex(se,B.name),pe.set(B,Ae))}function ye(B,se){let Ae=l.get(se).get(B);c.get(se)!==Ae&&(i.uniformBlockBinding(se,Ae,B.__bindingPointIndex),c.set(se,Ae))}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,W={},f={},u=new WeakMap,p=[],b=null,g=!1,m=null,d=null,v=null,x=null,_=null,S=null,A=null,w=new He(0,0,0),E=0,M=!1,y=null,C=null,D=null,P=null,L=null,Ne.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:G,bindFramebuffer:me,drawBuffers:Q,useProgram:Se,setBlending:X,setMaterial:Y,setFlipSided:ie,setCullFace:_e,setLineWidth:Fe,setPolygonOffset:Re,setScissorTest:ae,activeTexture:Pe,bindTexture:Me,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:he,texImage3D:j,updateUBOMapping:ge,uniformBlockBinding:ye,texStorage2D:q,texStorage3D:re,texSubImage2D:ce,texSubImage3D:xe,compressedTexSubImage2D:K,compressedTexSubImage3D:ze,scissor:oe,viewport:ue,reset:Ie}}function yx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(R,T){return p?new OffscreenCanvas(R,T):Ms("canvas")}function g(R,T,$){let ce=1,xe=Me(R);if((xe.width>$||xe.height>$)&&(ce=$/Math.max(xe.width,xe.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(ce*xe.width),ze=Math.floor(ce*xe.height);f===void 0&&(f=b(K,ze));let q=T?b(K,ze):f;return q.width=K,q.height=ze,q.getContext("2d").drawImage(R,0,0,K,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+K+"x"+ze+")."),q}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,T,$,ce,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=T;if(T===i.RED&&($===i.FLOAT&&(K=i.R32F),$===i.HALF_FLOAT&&(K=i.R16F),$===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.R8UI),$===i.UNSIGNED_SHORT&&(K=i.R16UI),$===i.UNSIGNED_INT&&(K=i.R32UI),$===i.BYTE&&(K=i.R8I),$===i.SHORT&&(K=i.R16I),$===i.INT&&(K=i.R32I)),T===i.RG&&($===i.FLOAT&&(K=i.RG32F),$===i.HALF_FLOAT&&(K=i.RG16F),$===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RG8UI),$===i.UNSIGNED_SHORT&&(K=i.RG16UI),$===i.UNSIGNED_INT&&(K=i.RG32UI),$===i.BYTE&&(K=i.RG8I),$===i.SHORT&&(K=i.RG16I),$===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGB8UI),$===i.UNSIGNED_SHORT&&(K=i.RGB16UI),$===i.UNSIGNED_INT&&(K=i.RGB32UI),$===i.BYTE&&(K=i.RGB8I),$===i.SHORT&&(K=i.RGB16I),$===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),$===i.UNSIGNED_INT&&(K=i.RGBA32UI),$===i.BYTE&&(K=i.RGBA8I),$===i.SHORT&&(K=i.RGBA16I),$===i.INT&&(K=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let ze=xe?ho:dt.getTransfer(ce);$===i.FLOAT&&(K=i.RGBA32F),$===i.HALF_FLOAT&&(K=i.RGBA16F),$===i.UNSIGNED_BYTE&&(K=ze===_t?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(R,T){let $;return R?T===null||T===lr||T===ur?$=i.DEPTH24_STENCIL8:T===dn?$=i.DEPTH32F_STENCIL8:T===Us&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===lr||T===ur?$=i.DEPTH_COMPONENT24:T===dn?$=i.DEPTH_COMPONENT32F:T===Us&&($=i.DEPTH_COMPONENT16),$}function S(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==Tt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function A(R){let T=R.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&h.delete(T)}function w(R){let T=R.target;T.removeEventListener("dispose",w),y(T)}function E(R){let T=n.get(R);if(T.__webglInit===void 0)return;let $=R.source,ce=u.get($);if(ce){let xe=ce[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&M(R),Object.keys(ce).length===0&&u.delete($)}n.remove(R)}function M(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let $=R.source,ce=u.get($);delete ce[T.__cacheKey],o.memory.textures--}function y(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let xe=0;xe<T.__webglFramebuffer[ce].length;xe++)i.deleteFramebuffer(T.__webglFramebuffer[ce][xe]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=R.textures;for(let ce=0,xe=$.length;ce<xe;ce++){let K=n.get($[ce]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove($[ce])}n.remove(R)}let C=0;function D(){C=0}function P(){let R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function L(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function H(R,T){let $=n.get(R);if(R.isVideoTexture&&ae(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let ce=R.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z($,R,T);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function N(R,T){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Z($,R,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function I(R,T){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Z($,R,T);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function O(R,T){let $=n.get(R);if(R.version>0&&$.__version!==R.version){k($,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let V={[yn]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[_s]:i.MIRRORED_REPEAT},W={[Zt]:i.NEAREST,[ac]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Ls]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},J={[Zf]:i.NEVER,[id]:i.ALWAYS,[$f]:i.LESS,[cu]:i.LEQUAL,[Qf]:i.EQUAL,[nd]:i.GEQUAL,[ed]:i.GREATER,[td]:i.NOTEQUAL};function we(R,T){if(T.type===dn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tt||T.magFilter===Ls||T.magFilter===Gr||T.magFilter===an||T.minFilter===Tt||T.minFilter===Ls||T.minFilter===Gr||T.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,V[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,V[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,V[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,W[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,W[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zt||T.minFilter!==Gr&&T.minFilter!==an||T.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(R,T){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",A));let ce=T.source,xe=u.get(ce);xe===void 0&&(xe={},u.set(ce,xe));let K=L(T);if(K!==R.__cacheKey){xe[K]===void 0&&(xe[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),xe[K].usedTimes++;let ze=xe[R.__cacheKey];ze!==void 0&&(xe[R.__cacheKey].usedTimes--,ze.usedTimes===0&&M(T)),R.__cacheKey=K,R.__webglTexture=xe[K].texture}return $}function De(R,T,$){return Math.floor(Math.floor(R/$)/T)}function le(R,T,$,ce){let K=R.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,ce,T.data);else{K.sort((j,oe)=>j.start-oe.start);let ze=0;for(let j=1;j<K.length;j++){let oe=K[ze],ue=K[j],ge=oe.start+oe.count,ye=De(ue.start,T.width,4),Ie=De(oe.start,T.width,4);ue.start<=ge+1&&ye===Ie&&De(ue.start+ue.count-1,T.width,4)===ye?oe.count=Math.max(oe.count,ue.start+ue.count-oe.start):(++ze,K[ze]=ue)}K.length=ze+1;let q=i.getParameter(i.UNPACK_ROW_LENGTH),re=i.getParameter(i.UNPACK_SKIP_PIXELS),he=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let j=0,oe=K.length;j<oe;j++){let ue=K[j],ge=Math.floor(ue.start/4),ye=Math.ceil(ue.count/4),Ie=ge%T.width,B=Math.floor(ge/T.width),se=ye,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ie,B,se,pe,$,ce,T.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Z(R,T,$){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);let xe=Ne(R,T),K=T.source;t.bindTexture(ce,R.__webglTexture,i.TEXTURE0+$);let ze=n.get(K);if(K.version!==ze.__version||xe===!0){t.activeTexture(i.TEXTURE0+$);let q=dt.getPrimaries(dt.workingColorSpace),re=T.colorSpace===qi?null:dt.getPrimaries(T.colorSpace),he=T.colorSpace===qi||q===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let j=g(T.image,!1,r.maxTextureSize);j=Pe(T,j);let oe=s.convert(T.format,T.colorSpace),ue=s.convert(T.type),ge=x(T.internalFormat,oe,ue,T.colorSpace,T.isVideoTexture);we(ce,T);let ye,Ie=T.mipmaps,B=T.isVideoTexture!==!0,se=ze.__version===void 0||xe===!0,pe=K.dataReady,Ae=S(T,j);if(T.isDepthTexture)ge=_(T.format===hr,T.type),se&&(B?t.texStorage2D(i.TEXTURE_2D,1,ge,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ge,j.width,j.height,0,oe,ue,null));else if(T.isDataTexture)if(Ie.length>0){B&&se&&t.texStorage2D(i.TEXTURE_2D,Ae,ge,Ie[0].width,Ie[0].height);for(let ve=0,be=Ie.length;ve<be;ve++)ye=Ie[ve],B?pe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ye.width,ye.height,oe,ue,ye.data):t.texImage2D(i.TEXTURE_2D,ve,ge,ye.width,ye.height,0,oe,ue,ye.data);T.generateMipmaps=!1}else B?(se&&t.texStorage2D(i.TEXTURE_2D,Ae,ge,j.width,j.height),pe&&le(T,j,oe,ue)):t.texImage2D(i.TEXTURE_2D,0,ge,j.width,j.height,0,oe,ue,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,ge,Ie[0].width,Ie[0].height,j.depth);for(let ve=0,be=Ie.length;ve<be;ve++)if(ye=Ie[ve],T.format!==In)if(oe!==null)if(B){if(pe)if(T.layerUpdates.size>0){let ke=mu(ye.width,ye.height,T.format,T.type);for(let te of T.layerUpdates){let Te=ye.data.subarray(te*ke/ye.data.BYTES_PER_ELEMENT,(te+1)*ke/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,te,ye.width,ye.height,1,oe,Te)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ye.width,ye.height,j.depth,oe,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,ge,ye.width,ye.height,j.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ye.width,ye.height,j.depth,oe,ue,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,ge,ye.width,ye.height,j.depth,0,oe,ue,ye.data)}else{B&&se&&t.texStorage2D(i.TEXTURE_2D,Ae,ge,Ie[0].width,Ie[0].height);for(let ve=0,be=Ie.length;ve<be;ve++)ye=Ie[ve],T.format!==In?oe!==null?B?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ye.width,ye.height,oe,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,ge,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ye.width,ye.height,oe,ue,ye.data):t.texImage2D(i.TEXTURE_2D,ve,ge,ye.width,ye.height,0,oe,ue,ye.data)}else if(T.isDataArrayTexture)if(B){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,ge,j.width,j.height,j.depth),pe)if(T.layerUpdates.size>0){let ve=mu(j.width,j.height,T.format,T.type);for(let be of T.layerUpdates){let ke=j.data.subarray(be*ve/j.data.BYTES_PER_ELEMENT,(be+1)*ve/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,j.width,j.height,1,oe,ue,ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,ue,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,j.width,j.height,j.depth,0,oe,ue,j.data);else if(T.isData3DTexture)B?(se&&t.texStorage3D(i.TEXTURE_3D,Ae,ge,j.width,j.height,j.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,ue,j.data)):t.texImage3D(i.TEXTURE_3D,0,ge,j.width,j.height,j.depth,0,oe,ue,j.data);else if(T.isFramebufferTexture){if(se)if(B)t.texStorage2D(i.TEXTURE_2D,Ae,ge,j.width,j.height);else{let ve=j.width,be=j.height;for(let ke=0;ke<Ae;ke++)t.texImage2D(i.TEXTURE_2D,ke,ge,ve,be,0,oe,ue,null),ve>>=1,be>>=1}}else if(Ie.length>0){if(B&&se){let ve=Me(Ie[0]);t.texStorage2D(i.TEXTURE_2D,Ae,ge,ve.width,ve.height)}for(let ve=0,be=Ie.length;ve<be;ve++)ye=Ie[ve],B?pe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,oe,ue,ye):t.texImage2D(i.TEXTURE_2D,ve,ge,oe,ue,ye);T.generateMipmaps=!1}else if(B){if(se){let ve=Me(j);t.texStorage2D(i.TEXTURE_2D,Ae,ge,ve.width,ve.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ue,j)}else t.texImage2D(i.TEXTURE_2D,0,ge,oe,ue,j);m(T)&&d(ce),ze.__version=K.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function k(R,T,$){if(T.image.length!==6)return;let ce=Ne(R,T),xe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let K=n.get(xe);if(xe.version!==K.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);let ze=dt.getPrimaries(dt.workingColorSpace),q=T.colorSpace===qi?null:dt.getPrimaries(T.colorSpace),re=T.colorSpace===qi||ze===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,j=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let be=0;be<6;be++)!he&&!j?oe[be]=g(T.image[be],!0,r.maxCubemapSize):oe[be]=j?T.image[be].image:T.image[be],oe[be]=Pe(T,oe[be]);let ue=oe[0],ge=s.convert(T.format,T.colorSpace),ye=s.convert(T.type),Ie=x(T.internalFormat,ge,ye,T.colorSpace),B=T.isVideoTexture!==!0,se=K.__version===void 0||ce===!0,pe=xe.dataReady,Ae=S(T,ue);we(i.TEXTURE_CUBE_MAP,T);let ve;if(he){B&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ie,ue.width,ue.height);for(let be=0;be<6;be++){ve=oe[be].mipmaps;for(let ke=0;ke<ve.length;ke++){let te=ve[ke];T.format!==In?ge!==null?B?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke,0,0,te.width,te.height,ge,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke,Ie,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke,0,0,te.width,te.height,ge,ye,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke,Ie,te.width,te.height,0,ge,ye,te.data)}}}else{if(ve=T.mipmaps,B&&se){ve.length>0&&Ae++;let be=Me(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ie,be.width,be.height)}for(let be=0;be<6;be++)if(j){B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,oe[be].width,oe[be].height,ge,ye,oe[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ie,oe[be].width,oe[be].height,0,ge,ye,oe[be].data);for(let ke=0;ke<ve.length;ke++){let Te=ve[ke].image[be].image;B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke+1,0,0,Te.width,Te.height,ge,ye,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke+1,Ie,Te.width,Te.height,0,ge,ye,Te.data)}}else{B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ge,ye,oe[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ie,ge,ye,oe[be]);for(let ke=0;ke<ve.length;ke++){let te=ve[ke];B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke+1,0,0,ge,ye,te.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke+1,Ie,ge,ye,te.image[be])}}}m(T)&&d(i.TEXTURE_CUBE_MAP),K.__version=xe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function G(R,T,$,ce,xe,K){let ze=s.convert($.format,$.colorSpace),q=s.convert($.type),re=x($.internalFormat,ze,q,$.colorSpace),he=n.get(T),j=n.get($);if(j.__renderTarget=T,!he.__hasExternalTextures){let oe=Math.max(1,T.width>>K),ue=Math.max(1,T.height>>K);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,K,re,oe,ue,T.depth,0,ze,q,null):t.texImage2D(xe,K,re,oe,ue,0,ze,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Re(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,xe,j.__webglTexture,0,Fe(T)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,xe,j.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(R,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ce=T.depthTexture,xe=ce&&ce.isDepthTexture?ce.type:null,K=_(T.stencilBuffer,xe),ze=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=Fe(T);Re(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,K,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,R)}else{let ce=T.textures;for(let xe=0;xe<ce.length;xe++){let K=ce[xe],ze=s.convert(K.format,K.colorSpace),q=s.convert(K.type),re=x(K.internalFormat,ze,q,K.colorSpace),he=Fe(T);$&&Re(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,re,T.width,T.height):Re(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let xe=ce.__webglTexture,K=Fe(T);if(T.depthTexture.format===ys)Re(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(T.depthTexture.format===hr)Re(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Se(R){let T=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",xe)};ce.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=ce}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ce=R.texture.mipmaps;ce&&ce.length>0?Q(T.__webglFramebuffer[0],R):Q(T.__webglFramebuffer,R)}else if($){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),me(T.__webglDepthbuffer[ce],R,!1);else{let xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,K)}}else{let ce=R.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),me(T.__webglDepthbuffer,R,!1);else{let xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,T,$){let ce=n.get(R);T!==void 0&&G(ce.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Se(R)}function F(R){let T=R.texture,$=n.get(R),ce=n.get(T);R.addEventListener("dispose",w);let xe=R.textures,K=R.isWebGLCubeRenderTarget===!0,ze=xe.length>1;if(ze||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,o.memory.textures++),K){$.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[q]=[];for(let re=0;re<T.mipmaps.length;re++)$.__webglFramebuffer[q][re]=i.createFramebuffer()}else $.__webglFramebuffer[q]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)$.__webglFramebuffer[q]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ze)for(let q=0,re=xe.length;q<re;q++){let he=n.get(xe[q]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Re(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let q=0;q<xe.length;q++){let re=xe[q];$.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[q]);let he=s.convert(re.format,re.colorSpace),j=s.convert(re.type),oe=x(re.internalFormat,he,j,re.colorSpace,R.isXRRenderTarget===!0),ue=Fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,oe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,$.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),me($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),we(i.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps&&T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)G($.__webglFramebuffer[q][re],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,re);else G($.__webglFramebuffer[q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(T)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let q=0,re=xe.length;q<re;q++){let he=xe[q],j=n.get(he),oe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),we(oe,he),G($.__webglFramebuffer,R,he,i.COLOR_ATTACHMENT0+q,oe,0),m(he)&&d(oe)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ce.__webglTexture),we(q,T),T.mipmaps&&T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)G($.__webglFramebuffer[re],R,T,i.COLOR_ATTACHMENT0,q,re);else G($.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,q,0);m(T)&&d(q),t.unbindTexture()}R.depthBuffer&&Se(R)}function X(R){let T=R.textures;for(let $=0,ce=T.length;$<ce;$++){let xe=T[$];if(m(xe)){let K=v(R),ze=n.get(xe).__webglTexture;t.bindTexture(K,ze),d(K),t.unbindTexture()}}}let Y=[],ie=[];function _e(R){if(R.samples>0){if(Re(R)===!1){let T=R.textures,$=R.width,ce=R.height,xe=i.COLOR_BUFFER_BIT,K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(R),q=T.length>1;if(q)for(let he=0;he<T.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let re=R.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let he=0;he<T.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[he]);let j=n.get(T[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,$,ce,0,0,$,ce,xe,i.NEAREST),c===!0&&(Y.length=0,ie.length=0,Y.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Y.push(K),ie.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let he=0;he<T.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ze.__webglColorRenderbuffer[he]);let j=n.get(T[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,j,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Fe(R){return Math.min(r.maxSamples,R.samples)}function Re(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Pe(R,T){let $=R.colorSpace,ce=R.format,xe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==sn&&$!==qi&&(dt.getTransfer($)===_t?(ce!==In||xe!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=I,this.setTextureCube=O,this.rebindTextures=Oe,this.setupRenderTarget=F,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=G,this.useMultisampledRTT=Re}function Mx(i,e){function t(n,r=qi){let s,o=dt.getTransfer(r);if(n===Xn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===tu)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Gt)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===su)return i.RGB;if(n===In)return i.RGBA;if(n===ys)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Ns)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Vo||n===Ho)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===bc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===vc||n===_c)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xc||n===vc)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_c)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Uc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fs||n===Nc||n===Fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fs)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===kc||n===Bc||n===zc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Sx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Fi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,b=null,g=typeof XRWebGLBinding<"u",m=new Ru,d={},v=t.getContextAttributes(),x=null,_=null,S=[],A=[],w=new tt,E=null,M=new Ht;M.viewport=new gt;let y=new Ht;y.viewport=new gt;let C=[M,y],D=new Ya,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let k=S[Z];return k===void 0&&(k=new Es,S[Z]=k),k.getTargetRaySpace()},this.getControllerGrip=function(Z){let k=S[Z];return k===void 0&&(k=new Es,S[Z]=k),k.getGripSpace()},this.getHand=function(Z){let k=S[Z];return k===void 0&&(k=new Es,S[Z]=k),k.getHandSpace()};function H(Z){let k=A.indexOf(Z.inputSource);if(k===-1)return;let G=S[k];G!==void 0&&(G.update(Z.inputSource,Z.frame,l||o),G.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",I);for(let Z=0;Z<S.length;Z++){let k=A[Z];k!==null&&(A[Z]=null,S[Z].disconnect(k))}P=null,L=null,m.reset();for(let Z in d)delete d[Z];e.setRenderTarget(x),p=null,u=null,f=null,r=null,_=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",N),r.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,me=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?hr:ys,me=v.stencil?ur:lr);let Se={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Se),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new en(u.textureWidth,u.textureHeight,{format:In,type:Xn,depthTexture:new Ur(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,G),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new en(p.framebufferWidth,p.framebufferHeight,{format:In,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(Z){for(let k=0;k<Z.removed.length;k++){let G=Z.removed[k],me=A.indexOf(G);me>=0&&(A[me]=null,S[me].disconnect(G))}for(let k=0;k<Z.added.length;k++){let G=Z.added[k],me=A.indexOf(G);if(me===-1){for(let Se=0;Se<S.length;Se++)if(Se>=A.length){A.push(G),me=Se;break}else if(A[Se]===null){A[Se]=G,me=Se;break}if(me===-1)break}let Q=S[me];Q&&Q.connect(G)}}let O=new z,V=new z;function W(Z,k,G){O.setFromMatrixPosition(k.matrixWorld),V.setFromMatrixPosition(G.matrixWorld);let me=O.distanceTo(V),Q=k.projectionMatrix.elements,Se=G.projectionMatrix.elements,Oe=Q[14]/(Q[10]-1),F=Q[14]/(Q[10]+1),X=(Q[9]+1)/Q[5],Y=(Q[9]-1)/Q[5],ie=(Q[8]-1)/Q[0],_e=(Se[8]+1)/Se[0],Fe=Oe*ie,Re=Oe*_e,ae=me/(-ie+_e),Pe=ae*-ie;if(k.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Pe),Z.translateZ(ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Q[10]===-1)Z.projectionMatrix.copy(k.projectionMatrix),Z.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Me=Oe+ae,R=F+ae,T=Fe-Pe,$=Re+(me-Pe),ce=X*F/R*Me,xe=Y*F/R*Me;Z.projectionMatrix.makePerspective(T,$,ce,xe,Me,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function J(Z,k){k===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(k.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let k=Z.near,G=Z.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(G=m.depthFar)),D.near=y.near=M.near=k,D.far=y.far=M.far=G,(P!==D.near||L!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,L=D.far),D.layers.mask=Z.layers.mask|6,M.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let me=Z.parent,Q=D.cameras;J(D,me);for(let Se=0;Se<Q.length;Se++)J(Q[Se],me);Q.length===2?W(D,M,y):D.projectionMatrix.copy(M.projectionMatrix),we(Z,D,me)};function we(Z,k,G){G===null?Z.matrix.copy(k.matrixWorld):(Z.matrix.copy(G.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(k.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(k.projectionMatrix),Z.projectionMatrixInverse.copy(k.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return d[Z]};let Ne=null;function De(Z,k){if(h=k.getViewerPose(l||o),b=k,h!==null){let G=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let me=!1;G.length!==D.cameras.length&&(D.cameras.length=0,me=!0);for(let F=0;F<G.length;F++){let X=G[F],Y=null;if(p!==null)Y=p.getViewport(X);else{let _e=f.getViewSubImage(u,X);Y=_e.viewport,F===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let ie=C[F];ie===void 0&&(ie=new Ht,ie.layers.enable(F),ie.viewport=new gt,C[F]=ie),ie.matrix.fromArray(X.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(X.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Y.x,Y.y,Y.width,Y.height),F===0&&(D.matrix.copy(ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),me===!0&&D.cameras.push(ie)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let F=f.getDepthInformation(G[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(Q&&Q.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let F=0;F<G.length;F++){let X=G[F].camera;if(X){let Y=d[X];Y||(Y=new Ao,d[X]=Y);let ie=f.getCameraImage(X);Y.sourceTexture=ie}}}}for(let G=0;G<S.length;G++){let me=A[G],Q=S[G];me!==null&&Q!==void 0&&Q.update(me,k,l||o)}Ne&&Ne(Z,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),b=null}let le=new Id;le.setAnimationLoop(De),this.setAnimationLoop=function(Z){Ne=Z},this.dispose=function(){}}},Xr=new qn,Tx=new Ke;function Ax(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,fu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),b(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,v,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===gn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===gn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,Xr.copy(_),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(Xr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ex(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=r[v.id];_===void 0&&(b(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));let S=x.program;n.updateUBOMapping(v,S);let A=e.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function h(v){let x=f();v.__bindingPointIndex=x;let _=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let x=r[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,w=_.length;A<w;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,y=E.length;M<y;M++){let C=E[M];if(p(C,A,M,S)===!0){let D=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],L=0;for(let H=0;H<P.length;H++){let N=P[H],I=g(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+L,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,L),L+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,_,S){let A=v.value,w=x+"_"+_;if(S[w]===void 0)return typeof A=="number"||typeof A=="boolean"?S[w]=A:S[w]=A.clone(),!0;{let E=S[w];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return S[w]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function b(v){let x=v.uniforms,_=0,S=16;for(let w=0,E=x.length;w<E;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,C=M.length;y<C;y++){let D=M[y],P=Array.isArray(D.value)?D.value:[D.value];for(let L=0,H=P.length;L<H;L++){let N=P[L],I=g(N),O=_%S,V=O%I.boundary,W=O+V;_+=V,W!==0&&S-W<I.storage&&(_+=S-W),D.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=I.storage}}}let A=_%S;return A>0&&(_+=S-A),v.__size=_,v.__cache={},this}function g(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Xc=class{constructor(e={}){let{canvas:t=rd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=It;let A=0,w=0,E=null,M=-1,y=null,C=new gt,D=new gt,P=null,L=new He(0),H=0,N=t.width,I=t.height,O=1,V=null,W=null,J=new gt(0,0,N,I),we=new gt(0,0,N,I),Ne=!1,De=new Nn,le=!1,Z=!1,k=new Ke,G=new z,me=new gt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Oe(){return E===null?O:1}let F=n;function X(U,ee){return t.getContext(U,ee)}try{let U={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){let ee="webgl2";if(F=X(ee,U),F===null)throw X(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Y,ie,_e,Fe,Re,ae,Pe,Me,R,T,$,ce,xe,K,ze,q,re,he,j,oe,ue,ge,ye,Ie;function B(){Y=new q1(F),Y.init(),ge=new Mx(F,Y),ie=new k1(F,Y,e,ge),_e=new _x(F,Y),ie.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),Fe=new Y1(F),Re=new ax,ae=new yx(F,Y,_e,Re,ie,ge,Fe),Pe=new z1(_),Me=new W1(_),R=new e0(F),ye=new F1(F,R),T=new X1(F,R,Fe,ye),$=new J1(F,T,R,Fe),j=new K1(F,ie,ae),q=new B1(Re),ce=new ox(_,Pe,Me,Y,ie,ye,q),xe=new Ax(_,Re),K=new lx,ze=new mx(Y),he=new N1(_,Pe,Me,_e,$,p,c),re=new xx(_,$,ie),Ie=new Ex(F,Fe,ie,_e),oe=new O1(F,Y,Fe),ue=new j1(F,Y,Fe),Fe.programs=ce.programs,_.capabilities=ie,_.extensions=Y,_.properties=Re,_.renderLists=K,_.shadowMap=re,_.state=_e,_.info=Fe}B();let se=new Cu(_,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let U=Y.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Y.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(U){U!==void 0&&(O=U,this.setSize(N,I,!1))},this.getSize=function(U){return U.set(N,I)},this.setSize=function(U,ee,fe=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=U,I=ee,t.width=Math.floor(U*O),t.height=Math.floor(ee*O),fe===!0&&(t.style.width=U+"px",t.style.height=ee+"px"),this.setViewport(0,0,U,ee)},this.getDrawingBufferSize=function(U){return U.set(N*O,I*O).floor()},this.setDrawingBufferSize=function(U,ee,fe){N=U,I=ee,O=fe,t.width=Math.floor(U*fe),t.height=Math.floor(ee*fe),this.setViewport(0,0,U,ee)},this.getCurrentViewport=function(U){return U.copy(C)},this.getViewport=function(U){return U.copy(J)},this.setViewport=function(U,ee,fe,de){U.isVector4?J.set(U.x,U.y,U.z,U.w):J.set(U,ee,fe,de),_e.viewport(C.copy(J).multiplyScalar(O).round())},this.getScissor=function(U){return U.copy(we)},this.setScissor=function(U,ee,fe,de){U.isVector4?we.set(U.x,U.y,U.z,U.w):we.set(U,ee,fe,de),_e.scissor(D.copy(we).multiplyScalar(O).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(U){_e.setScissorTest(Ne=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){W=U},this.getClearColor=function(U){return U.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(U=!0,ee=!0,fe=!0){let de=0;if(U){let ne=!1;if(E!==null){let Le=E.texture.format;ne=Le===dc||Le===fc||Le===hc}if(ne){let Le=E.texture.type,Ve=Le===Xn||Le===lr||Le===Us||Le===ur||Le===lc||Le===uc,Ye=he.getClearColor(),je=he.getClearAlpha(),$e=Ye.r,et=Ye.g,Je=Ye.b;Ve?(b[0]=$e,b[1]=et,b[2]=Je,b[3]=je,F.clearBufferuiv(F.COLOR,0,b)):(g[0]=$e,g[1]=et,g[2]=Je,g[3]=je,F.clearBufferiv(F.COLOR,0,g))}else de|=F.COLOR_BUFFER_BIT}ee&&(de|=F.DEPTH_BUFFER_BIT),fe&&(de|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),he.dispose(),K.dispose(),ze.dispose(),Re.dispose(),Pe.dispose(),Me.dispose(),$.dispose(),ye.dispose(),Ie.dispose(),ce.dispose(),se.dispose(),se.removeEventListener("sessionstart",We),se.removeEventListener("sessionend",rt),ht.stop()};function pe(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let U=Fe.autoReset,ee=re.enabled,fe=re.autoUpdate,de=re.needsUpdate,ne=re.type;B(),Fe.autoReset=U,re.enabled=ee,re.autoUpdate=fe,re.needsUpdate=de,re.type=ne}function ve(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function be(U){let ee=U.target;ee.removeEventListener("dispose",be),ke(ee)}function ke(U){te(U),Re.remove(U)}function te(U){let ee=Re.get(U).programs;ee!==void 0&&(ee.forEach(function(fe){ce.releaseProgram(fe)}),U.isShaderMaterial&&ce.releaseShaderCache(U))}this.renderBufferDirect=function(U,ee,fe,de,ne,Le){ee===null&&(ee=Q);let Ve=ne.isMesh&&ne.matrixWorld.determinant()<0,Ye=un(U,ee,fe,de,ne);_e.setMaterial(de,Ve);let je=fe.index,$e=1;if(de.wireframe===!0){if(je=T.getWireframeAttribute(fe),je===void 0)return;$e=2}let et=fe.drawRange,Je=fe.attributes.position,ft=et.start*$e,Mt=(et.start+et.count)*$e;Le!==null&&(ft=Math.max(ft,Le.start*$e),Mt=Math.min(Mt,(Le.start+Le.count)*$e)),je!==null?(ft=Math.max(ft,0),Mt=Math.min(Mt,je.count)):Je!=null&&(ft=Math.max(ft,0),Mt=Math.min(Mt,Je.count));let Vt=Mt-ft;if(Vt<0||Vt===1/0)return;ye.setup(ne,de,Ye,fe,je);let Pt,wt=oe;if(je!==null&&(Pt=R.get(je),wt=ue,wt.setIndex(Pt)),ne.isMesh)de.wireframe===!0?(_e.setLineWidth(de.wireframeLinewidth*Oe()),wt.setMode(F.LINES)):wt.setMode(F.TRIANGLES);else if(ne.isLine){let Ze=de.linewidth;Ze===void 0&&(Ze=1),_e.setLineWidth(Ze*Oe()),ne.isLineSegments?wt.setMode(F.LINES):ne.isLineLoop?wt.setMode(F.LINE_LOOP):wt.setMode(F.LINE_STRIP)}else ne.isPoints?wt.setMode(F.POINTS):ne.isSprite&&wt.setMode(F.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))wt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ze=ne._multiDrawStarts,Nt=ne._multiDrawCounts,mt=ne._multiDrawCount,zn=je?R.get(je).bytesPerElement:1,rs=Re.get(de).currentProgram.getUniforms();for(let Vn=0;Vn<mt;Vn++)rs.setValue(F,"_gl_DrawID",Vn),wt.render(Ze[Vn]/zn,Nt[Vn])}else if(ne.isInstancedMesh)wt.renderInstances(ft,Vt,ne.count);else if(fe.isInstancedBufferGeometry){let Ze=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Nt=Math.min(fe.instanceCount,Ze);wt.renderInstances(ft,Vt,Nt)}else wt.render(ft,Vt)};function Te(U,ee,fe){U.transparent===!0&&U.side===on&&U.forceSinglePass===!1?(U.side=gn,U.needsUpdate=!0,lt(U,ee,fe),U.side=pn,U.needsUpdate=!0,lt(U,ee,fe),U.side=on):lt(U,ee,fe)}this.compile=function(U,ee,fe=null){fe===null&&(fe=U),d=ze.get(fe),d.init(ee),x.push(d),fe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(d.pushLight(ne),ne.castShadow&&d.pushShadow(ne))}),U!==fe&&U.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(d.pushLight(ne),ne.castShadow&&d.pushShadow(ne))}),d.setupLights();let de=new Set;return U.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){let Ye=Le[Ve];Te(Ye,fe,ne),de.add(Ye)}else Te(Le,fe,ne),de.add(Le)}),d=x.pop(),de},this.compileAsync=function(U,ee,fe=null){let de=this.compile(U,ee,fe);return new Promise(ne=>{function Le(){if(de.forEach(function(Ve){Re.get(Ve).currentProgram.isReady()&&de.delete(Ve)}),de.size===0){ne(U);return}setTimeout(Le,10)}Y.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ce=null;function Ee(U){Ce&&Ce(U)}function We(){ht.stop()}function rt(){ht.start()}let ht=new Id;ht.setAnimationLoop(Ee),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(U){Ce=U,se.setAnimationLoop(U),U===null?ht.stop():ht.start()},se.addEventListener("sessionstart",We),se.addEventListener("sessionend",rt),this.render=function(U,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(ee),ee=se.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,ee,E),d=ze.get(U,x.length),d.init(ee),x.push(d),k.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),De.setFromProjectionMatrix(k,ai,ee.reversedDepth),Z=this.localClippingEnabled,le=q.init(this.clippingPlanes,Z),m=K.get(U,v.length),m.init(),v.push(m),se.enabled===!0&&se.isPresenting===!0){let Le=_.xr.getDepthSensingMesh();Le!==null&&St(Le,ee,-1/0,_.sortObjects)}St(U,ee,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(V,W),Se=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Se&&he.addToRenderList(m,U),this.info.render.frame++,le===!0&&q.beginShadows();let fe=d.state.shadowsArray;re.render(fe,U,ee),le===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,ne=m.transmissive;if(d.setupLights(),ee.isArrayCamera){let Le=ee.cameras;if(ne.length>0)for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++){let je=Le[Ve];nn(de,ne,U,je)}Se&&he.render(U);for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++){let je=Le[Ve];Ut(m,U,je,je.viewport)}}else ne.length>0&&nn(de,ne,U,ee),Se&&he.render(U),Ut(m,U,ee);E!==null&&w===0&&(ae.updateMultisampleRenderTarget(E),ae.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(_,U,ee),ye.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(d=x[x.length-1],le===!0&&q.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function St(U,ee,fe,de){if(U.visible===!1)return;if(U.layers.test(ee.layers)){if(U.isGroup)fe=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ee);else if(U.isLight)d.pushLight(U),U.castShadow&&d.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||De.intersectsSprite(U)){de&&me.setFromMatrixPosition(U.matrixWorld).applyMatrix4(k);let Ve=$.update(U),Ye=U.material;Ye.visible&&m.push(U,Ve,Ye,fe,me.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||De.intersectsObject(U))){let Ve=$.update(U),Ye=U.material;if(de&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),me.copy(U.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),me.copy(Ve.boundingSphere.center)),me.applyMatrix4(U.matrixWorld).applyMatrix4(k)),Array.isArray(Ye)){let je=Ve.groups;for(let $e=0,et=je.length;$e<et;$e++){let Je=je[$e],ft=Ye[Je.materialIndex];ft&&ft.visible&&m.push(U,Ve,ft,fe,me.z,Je)}}else Ye.visible&&m.push(U,Ve,Ye,fe,me.z,null)}}let Le=U.children;for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++)St(Le[Ve],ee,fe,de)}function Ut(U,ee,fe,de){let ne=U.opaque,Le=U.transmissive,Ve=U.transparent;d.setupLightsView(fe),le===!0&&q.setGlobalState(_.clippingPlanes,fe),de&&_e.viewport(C.copy(de)),ne.length>0&&Xe(ne,ee,fe),Le.length>0&&Xe(Le,ee,fe),Ve.length>0&&Xe(Ve,ee,fe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function nn(U,ee,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[de.id]===void 0&&(d.state.transmissionRenderTarget[de.id]=new en(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Gt:Xn,minFilter:an,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Le=d.state.transmissionRenderTarget[de.id],Ve=de.viewport||C;Le.setSize(Ve.z*_.transmissionResolutionScale,Ve.w*_.transmissionResolutionScale);let Ye=_.getRenderTarget(),je=_.getActiveCubeFace(),$e=_.getActiveMipmapLevel();_.setRenderTarget(Le),_.getClearColor(L),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Se&&he.render(fe);let et=_.toneMapping;_.toneMapping=Wi;let Je=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),d.setupLightsView(de),le===!0&&q.setGlobalState(_.clippingPlanes,de),Xe(U,fe,de),ae.updateMultisampleRenderTarget(Le),ae.updateRenderTargetMipmap(Le),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Mt=0,Vt=ee.length;Mt<Vt;Mt++){let Pt=ee[Mt],wt=Pt.object,Ze=Pt.geometry,Nt=Pt.material,mt=Pt.group;if(Nt.side===on&&wt.layers.test(de.layers)){let zn=Nt.side;Nt.side=gn,Nt.needsUpdate=!0,pt(wt,fe,de,Ze,Nt,mt),Nt.side=zn,Nt.needsUpdate=!0,ft=!0}}ft===!0&&(ae.updateMultisampleRenderTarget(Le),ae.updateRenderTargetMipmap(Le))}_.setRenderTarget(Ye,je,$e),_.setClearColor(L,H),Je!==void 0&&(de.viewport=Je),_.toneMapping=et}function Xe(U,ee,fe){let de=ee.isScene===!0?ee.overrideMaterial:null;for(let ne=0,Le=U.length;ne<Le;ne++){let Ve=U[ne],Ye=Ve.object,je=Ve.geometry,$e=Ve.group,et=Ve.material;et.allowOverride===!0&&de!==null&&(et=de),Ye.layers.test(fe.layers)&&pt(Ye,ee,fe,je,et,$e)}}function pt(U,ee,fe,de,ne,Le){U.onBeforeRender(_,ee,fe,de,ne,Le),U.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ne.onBeforeRender(_,ee,fe,de,U,Le),ne.transparent===!0&&ne.side===on&&ne.forceSinglePass===!1?(ne.side=gn,ne.needsUpdate=!0,_.renderBufferDirect(fe,ee,de,ne,U,Le),ne.side=pn,ne.needsUpdate=!0,_.renderBufferDirect(fe,ee,de,ne,U,Le),ne.side=on):_.renderBufferDirect(fe,ee,de,ne,U,Le),U.onAfterRender(_,ee,fe,de,ne,Le)}function lt(U,ee,fe){ee.isScene!==!0&&(ee=Q);let de=Re.get(U),ne=d.state.lights,Le=d.state.shadowsArray,Ve=ne.state.version,Ye=ce.getParameters(U,ne.state,Le,ee,fe),je=ce.getProgramCacheKey(Ye),$e=de.programs;de.environment=U.isMeshStandardMaterial?ee.environment:null,de.fog=ee.fog,de.envMap=(U.isMeshStandardMaterial?Me:Pe).get(U.envMap||de.environment),de.envMapRotation=de.environment!==null&&U.envMap===null?ee.environmentRotation:U.envMapRotation,$e===void 0&&(U.addEventListener("dispose",be),$e=new Map,de.programs=$e);let et=$e.get(je);if(et!==void 0){if(de.currentProgram===et&&de.lightsStateVersion===Ve)return zt(U,Ye),et}else Ye.uniforms=ce.getUniforms(U),U.onBeforeCompile(Ye,_),et=ce.acquireProgram(Ye,je),$e.set(je,et),de.uniforms=Ye.uniforms;let Je=de.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Je.clippingPlanes=q.uniform),zt(U,Ye),de.needsLights=Rt(U),de.lightsStateVersion=Ve,de.needsLights&&(Je.ambientLightColor.value=ne.state.ambient,Je.lightProbe.value=ne.state.probe,Je.directionalLights.value=ne.state.directional,Je.directionalLightShadows.value=ne.state.directionalShadow,Je.spotLights.value=ne.state.spot,Je.spotLightShadows.value=ne.state.spotShadow,Je.rectAreaLights.value=ne.state.rectArea,Je.ltc_1.value=ne.state.rectAreaLTC1,Je.ltc_2.value=ne.state.rectAreaLTC2,Je.pointLights.value=ne.state.point,Je.pointLightShadows.value=ne.state.pointShadow,Je.hemisphereLights.value=ne.state.hemi,Je.directionalShadowMap.value=ne.state.directionalShadowMap,Je.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Je.spotShadowMap.value=ne.state.spotShadowMap,Je.spotLightMatrix.value=ne.state.spotLightMatrix,Je.spotLightMap.value=ne.state.spotLightMap,Je.pointShadowMap.value=ne.state.pointShadowMap,Je.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=et,de.uniformsList=null,et}function bt(U){if(U.uniformsList===null){let ee=U.currentProgram.getUniforms();U.uniformsList=zs.seqWithValue(ee.seq,U.uniforms)}return U.uniformsList}function zt(U,ee){let fe=Re.get(U);fe.outputColorSpace=ee.outputColorSpace,fe.batching=ee.batching,fe.batchingColor=ee.batchingColor,fe.instancing=ee.instancing,fe.instancingColor=ee.instancingColor,fe.instancingMorph=ee.instancingMorph,fe.skinning=ee.skinning,fe.morphTargets=ee.morphTargets,fe.morphNormals=ee.morphNormals,fe.morphColors=ee.morphColors,fe.morphTargetsCount=ee.morphTargetsCount,fe.numClippingPlanes=ee.numClippingPlanes,fe.numIntersection=ee.numClipIntersection,fe.vertexAlphas=ee.vertexAlphas,fe.vertexTangents=ee.vertexTangents,fe.toneMapping=ee.toneMapping}function un(U,ee,fe,de,ne){ee.isScene!==!0&&(ee=Q),ae.resetTextureUnits();let Le=ee.fog,Ve=de.isMeshStandardMaterial?ee.environment:null,Ye=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:sn,je=(de.isMeshStandardMaterial?Me:Pe).get(de.envMap||Ve),$e=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,et=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Je=!!fe.morphAttributes.position,ft=!!fe.morphAttributes.normal,Mt=!!fe.morphAttributes.color,Vt=Wi;de.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Vt=_.toneMapping);let Pt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,wt=Pt!==void 0?Pt.length:0,Ze=Re.get(de),Nt=d.state.lights;if(le===!0&&(Z===!0||U!==y)){let En=U===y&&de.id===M;q.setState(de,U,En)}let mt=!1;de.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Nt.state.version||Ze.outputColorSpace!==Ye||ne.isBatchedMesh&&Ze.batching===!1||!ne.isBatchedMesh&&Ze.batching===!0||ne.isBatchedMesh&&Ze.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ze.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ze.instancing===!1||!ne.isInstancedMesh&&Ze.instancing===!0||ne.isSkinnedMesh&&Ze.skinning===!1||!ne.isSkinnedMesh&&Ze.skinning===!0||ne.isInstancedMesh&&Ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ze.instancingMorph===!1&&ne.morphTexture!==null||Ze.envMap!==je||de.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==q.numPlanes||Ze.numIntersection!==q.numIntersection)||Ze.vertexAlphas!==$e||Ze.vertexTangents!==et||Ze.morphTargets!==Je||Ze.morphNormals!==ft||Ze.morphColors!==Mt||Ze.toneMapping!==Vt||Ze.morphTargetsCount!==wt)&&(mt=!0):(mt=!0,Ze.__version=de.version);let zn=Ze.currentProgram;mt===!0&&(zn=lt(de,ee,ne));let rs=!1,Vn=!1,eo=!1,Ft=zn.getUniforms(),Yn=Ze.uniforms;if(_e.useProgram(zn.program)&&(rs=!0,Vn=!0,eo=!0),de.id!==M&&(M=de.id,Vn=!0),rs||y!==U){_e.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ft.setValue(F,"projectionMatrix",U.projectionMatrix),Ft.setValue(F,"viewMatrix",U.matrixWorldInverse);let Un=Ft.map.cameraPosition;Un!==void 0&&Un.setValue(F,G.setFromMatrixPosition(U.matrixWorld)),ie.logarithmicDepthBuffer&&Ft.setValue(F,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Ft.setValue(F,"isOrthographic",U.isOrthographicCamera===!0),y!==U&&(y=U,Vn=!0,eo=!0)}if(ne.isSkinnedMesh){Ft.setOptional(F,ne,"bindMatrix"),Ft.setOptional(F,ne,"bindMatrixInverse");let En=ne.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ft.setValue(F,"boneTexture",En.boneTexture,ae))}ne.isBatchedMesh&&(Ft.setOptional(F,ne,"batchingTexture"),Ft.setValue(F,"batchingTexture",ne._matricesTexture,ae),Ft.setOptional(F,ne,"batchingIdTexture"),Ft.setValue(F,"batchingIdTexture",ne._indirectTexture,ae),Ft.setOptional(F,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Ft.setValue(F,"batchingColorTexture",ne._colorsTexture,ae));let Kn=fe.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&j.update(ne,fe,zn),(Vn||Ze.receiveShadow!==ne.receiveShadow)&&(Ze.receiveShadow=ne.receiveShadow,Ft.setValue(F,"receiveShadow",ne.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Yn.envMap.value=je,Yn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&ee.environment!==null&&(Yn.envMapIntensity.value=ee.environmentIntensity),Vn&&(Ft.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&ni(Yn,eo),Le&&de.fog===!0&&xe.refreshFogUniforms(Yn,Le),xe.refreshMaterialUniforms(Yn,de,O,I,d.state.transmissionRenderTarget[U.id]),zs.upload(F,bt(Ze),Yn,ae)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(zs.upload(F,bt(Ze),Yn,ae),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Ft.setValue(F,"center",ne.center),Ft.setValue(F,"modelViewMatrix",ne.modelViewMatrix),Ft.setValue(F,"normalMatrix",ne.normalMatrix),Ft.setValue(F,"modelMatrix",ne.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let En=de.uniformsGroups;for(let Un=0,cl=En.length;Un<cl;Un++){let _r=En[Un];Ie.update(_r,zn),Ie.bind(_r,zn)}}return zn}function ni(U,ee){U.ambientLightColor.needsUpdate=ee,U.lightProbe.needsUpdate=ee,U.directionalLights.needsUpdate=ee,U.directionalLightShadows.needsUpdate=ee,U.pointLights.needsUpdate=ee,U.pointLightShadows.needsUpdate=ee,U.spotLights.needsUpdate=ee,U.spotLightShadows.needsUpdate=ee,U.rectAreaLights.needsUpdate=ee,U.hemisphereLights.needsUpdate=ee}function Rt(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,ee,fe){let de=Re.get(U);de.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Re.get(U.texture).__webglTexture=ee,Re.get(U.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ee){let fe=Re.get(U);fe.__webglFramebuffer=ee,fe.__useDefaultFramebuffer=ee===void 0};let rn=F.createFramebuffer();this.setRenderTarget=function(U,ee=0,fe=0){E=U,A=ee,w=fe;let de=!0,ne=null,Le=!1,Ve=!1;if(U){let je=Re.get(U);if(je.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(F.FRAMEBUFFER,null),de=!1;else if(je.__webglFramebuffer===void 0)ae.setupRenderTarget(U);else if(je.__hasExternalTextures)ae.rebindTextures(U,Re.get(U.texture).__webglTexture,Re.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Je=U.depthTexture;if(je.__boundDepthTexture!==Je){if(Je!==null&&Re.has(Je)&&(U.width!==Je.image.width||U.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(U)}}let $e=U.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ve=!0);let et=Re.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(et[ee])?ne=et[ee][fe]:ne=et[ee],Le=!0):U.samples>0&&ae.useMultisampledRTT(U)===!1?ne=Re.get(U).__webglMultisampledFramebuffer:Array.isArray(et)?ne=et[fe]:ne=et,C.copy(U.viewport),D.copy(U.scissor),P=U.scissorTest}else C.copy(J).multiplyScalar(O).floor(),D.copy(we).multiplyScalar(O).floor(),P=Ne;if(fe!==0&&(ne=rn),_e.bindFramebuffer(F.FRAMEBUFFER,ne)&&de&&_e.drawBuffers(U,ne),_e.viewport(C),_e.scissor(D),_e.setScissorTest(P),Le){let je=Re.get(U.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+ee,je.__webglTexture,fe)}else if(Ve){let je=ee;for(let $e=0;$e<U.textures.length;$e++){let et=Re.get(U.textures[$e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+$e,et.__webglTexture,fe,je)}}else if(U!==null&&fe!==0){let je=Re.get(U.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,je.__webglTexture,fe)}M=-1},this.readRenderTargetPixels=function(U,ee,fe,de,ne,Le,Ve,Ye=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Re.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){_e.bindFramebuffer(F.FRAMEBUFFER,je);try{let $e=U.textures[Ye],et=$e.format,Je=$e.type;if(!ie.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=U.width-de&&fe>=0&&fe<=U.height-ne&&(U.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ye),F.readPixels(ee,fe,de,ne,ge.convert(et),ge.convert(Je),Le))}finally{let $e=E!==null?Re.get(E).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(U,ee,fe,de,ne,Le,Ve,Ye=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Re.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je)if(ee>=0&&ee<=U.width-de&&fe>=0&&fe<=U.height-ne){_e.bindFramebuffer(F.FRAMEBUFFER,je);let $e=U.textures[Ye],et=$e.format,Je=$e.type;if(!ie.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.bufferData(F.PIXEL_PACK_BUFFER,Le.byteLength,F.STREAM_READ),U.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ye),F.readPixels(ee,fe,de,ne,ge.convert(et),ge.convert(Je),0);let Mt=E!==null?Re.get(E).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Mt);let Vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await sd(F,Vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Le),F.deleteBuffer(ft),F.deleteSync(Vt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ee=null,fe=0){let de=Math.pow(2,-fe),ne=Math.floor(U.image.width*de),Le=Math.floor(U.image.height*de),Ve=ee!==null?ee.x:0,Ye=ee!==null?ee.y:0;ae.setTexture2D(U,0),F.copyTexSubImage2D(F.TEXTURE_2D,fe,0,0,Ve,Ye,ne,Le),_e.unbindTexture()};let Kt=F.createFramebuffer(),is=F.createFramebuffer();this.copyTextureToTexture=function(U,ee,fe=null,de=null,ne=0,Le=null){Le===null&&(ne!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ne,ne=0):Le=0);let Ve,Ye,je,$e,et,Je,ft,Mt,Vt,Pt=U.isCompressedTexture?U.mipmaps[Le]:U.image;if(fe!==null)Ve=fe.max.x-fe.min.x,Ye=fe.max.y-fe.min.y,je=fe.isBox3?fe.max.z-fe.min.z:1,$e=fe.min.x,et=fe.min.y,Je=fe.isBox3?fe.min.z:0;else{let Kn=Math.pow(2,-ne);Ve=Math.floor(Pt.width*Kn),Ye=Math.floor(Pt.height*Kn),U.isDataArrayTexture?je=Pt.depth:U.isData3DTexture?je=Math.floor(Pt.depth*Kn):je=1,$e=0,et=0,Je=0}de!==null?(ft=de.x,Mt=de.y,Vt=de.z):(ft=0,Mt=0,Vt=0);let wt=ge.convert(ee.format),Ze=ge.convert(ee.type),Nt;ee.isData3DTexture?(ae.setTexture3D(ee,0),Nt=F.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ae.setTexture2DArray(ee,0),Nt=F.TEXTURE_2D_ARRAY):(ae.setTexture2D(ee,0),Nt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ee.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ee.unpackAlignment);let mt=F.getParameter(F.UNPACK_ROW_LENGTH),zn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),rs=F.getParameter(F.UNPACK_SKIP_PIXELS),Vn=F.getParameter(F.UNPACK_SKIP_ROWS),eo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Pt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),F.pixelStorei(F.UNPACK_SKIP_ROWS,et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);let Ft=U.isDataArrayTexture||U.isData3DTexture,Yn=ee.isDataArrayTexture||ee.isData3DTexture;if(U.isDepthTexture){let Kn=Re.get(U),En=Re.get(ee),Un=Re.get(Kn.__renderTarget),cl=Re.get(En.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let _r=0;_r<je;_r++)Ft&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,ne,Je+_r),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(ee).__webglTexture,Le,Vt+_r)),F.blitFramebuffer($e,et,Ve,Ye,ft,Mt,Ve,Ye,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ne!==0||U.isRenderTargetTexture||Re.has(U)){let Kn=Re.get(U),En=Re.get(ee);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Kt),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,is);for(let Un=0;Un<je;Un++)Ft?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kn.__webglTexture,ne,Je+Un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kn.__webglTexture,ne),Yn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,Le,Vt+Un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,Le),ne!==0?F.blitFramebuffer($e,et,Ve,Ye,ft,Mt,Ve,Ye,F.COLOR_BUFFER_BIT,F.NEAREST):Yn?F.copyTexSubImage3D(Nt,Le,ft,Mt,Vt+Un,$e,et,Ve,Ye):F.copyTexSubImage2D(Nt,Le,ft,Mt,$e,et,Ve,Ye);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yn?U.isDataTexture||U.isData3DTexture?F.texSubImage3D(Nt,Le,ft,Mt,Vt,Ve,Ye,je,wt,Ze,Pt.data):ee.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,Le,ft,Mt,Vt,Ve,Ye,je,wt,Pt.data):F.texSubImage3D(Nt,Le,ft,Mt,Vt,Ve,Ye,je,wt,Ze,Pt):U.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Le,ft,Mt,Ve,Ye,wt,Ze,Pt.data):U.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Le,ft,Mt,Pt.width,Pt.height,wt,Pt.data):F.texSubImage2D(F.TEXTURE_2D,Le,ft,Mt,Ve,Ye,wt,Ze,Pt);F.pixelStorei(F.UNPACK_ROW_LENGTH,mt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,rs),F.pixelStorei(F.UNPACK_SKIP_ROWS,Vn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,eo),Le===0&&ee.generateMipmaps&&F.generateMipmap(Nt),_e.unbindTexture()},this.initRenderTarget=function(U){Re.get(U).__webglFramebuffer===void 0&&ae.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ae.setTextureCube(U,0):U.isData3DTexture?ae.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ae.setTexture2DArray(U,0):ae.setTexture2D(U,0),_e.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,_e.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Iu=[[-.1095,3.9696,-.091,3.9694],[-.3603,3.9719,-.404,3.9723],[-.2536,4.0147,-.254,3.971],[-.2628,2.9658,-.254,3.971],[-.0896,4.1194,-.0956,4.1195],[.0597,4.0372,.0604,4.118],[-.3603,3.9719,-.254,3.971],[-.1095,3.9696,-.254,3.971],[-.0956,4.1195,-.2526,4.121],[-.404,3.9723,-.4254,1.5285],[-.4254,1.5285,-.4311,.88],[-.2843,.522,-.2628,2.9658],[-.328,.5223,-.2843,.522],[-.328,.5223,-.408,.523],[4.6673,2.9103,4.578,2.911],[4.7261,2.6753,4.728,2.9098],[4.5767,2.7514,4.5748,2.517],[4.6355,2.5165,4.7248,2.5158],[4.6446,.1424,4.5554,.1431],[-.2532,4.0517,-.2536,4.0147],[-.2526,4.121,-.2532,4.0517],[.0597,4.0372,.059,3.968],[4.728,2.9098,4.6673,2.9103],[4.578,2.911,4.5767,2.7514],[4.7248,2.5158,4.7261,2.6753],[4.5748,2.517,4.6355,2.5165],[4.7054,.1419,4.6446,.1424],[-.2945,-.6419,-.2943,-.618],[-.3387,-.6996,-.295,-.7],[-.2943,-.618,-.3864,-.6172],[-.2945,-.6419,-.295,-.7],[4.5536,-.074,4.551,-.393],[4.7028,-.1771,4.7054,.1419],[4.6117,-.3935,4.701,-.3942],[-.3387,-.6996,-.396,-.6991],[-.396,-.6171,-.3864,-.6172],[4.5554,.1431,4.5536,-.074],[4.7028,-.1771,4.701,-.3942],[4.6117,-.3935,4.551,-.393],[-2.66,-2.86,-2.7108,-2.86],[-2.76,-2.96,-2.76,-3.6417],[-2.66,-4.3,-2.66,-3.6183],[-2.76,-4.4,-2.7092,-4.4],[-2.7108,-2.86,-2.76,-2.86],[-2.66,-3.6183,-2.66,-2.86],[-2.76,-3.6417,-2.76,-4.4],[-2.7092,-4.4,-2.66,-4.4],[-1.309,-3.381,-1.309,-3.2673],[-1.386,-3.381,-1.3587,-3.381],[-1.309,-3.2207,-1.309,-3.2661],[-1.41,-2.86,-1.41,-3.1244],[-1.309,-2.86,-1.3603,-2.86],[-1.309,-3.2661,-1.309,-3.2673],[-1.41,-3.381,-1.4094,-3.381],[-1.4094,-3.381,-1.386,-3.381],[-1.3587,-3.381,-1.309,-3.381],[-1.41,-3.1244,-1.41,-3.381],[-1.309,-3.1166,-1.309,-3.2207],[-1.3603,-2.86,-1.41,-2.86],[-1.309,-2.96,-1.309,-3.1166],[-.0896,4.1219,-.0896,4.1194],[-.0082,4.1866,-.089,4.1874],[-.0217,3.9687,.059,3.968],[.0607,4.1491,.0604,4.118],[-.0082,4.1866,.0111,4.1865],[-.089,4.1874,-.0896,4.1219],[.061,4.186,.0607,4.1491],[.0111,4.1865,.061,4.186],[-.091,3.9694,-.0217,3.9687],[4.6039,4.1424,4.535,4.143],[4.6791,3.4789,4.685,4.1417],[4.5299,3.5747,4.524,2.912],[4.5299,3.5747,4.5313,3.7333],[4.5932,2.9114,4.674,2.9107],[4.6157,4.1423,4.6039,4.1424],[4.685,4.1417,4.6157,4.1423],[4.5313,3.7333,4.535,4.143],[4.674,2.9107,4.6791,3.4789],[4.5932,2.9114,4.578,2.9115],[4.4637,-.5423,4.4872,-.5425],[4.4421,-.3921,4.315,-.391],[4.5504,-.462,4.551,-.393],[4.4421,-.3921,4.4726,-.3923],[4.4872,-.5425,4.5497,-.543],[4.5503,-.4737,4.5504,-.462],[4.4726,-.3923,4.551,-.393],[4.5497,-.543,4.5503,-.4737],[-.2102,-1.0092,-.2105,-1.09],[2.2234,-.9481,-.21,-.94],[1.8761,-1.0969,4.3095,-1.105],[4.3097,-1.0358,4.31,-.955],[-.2102,-1.0092,-.21,-.94],[-.2105,-1.09,1.8761,-1.0969],[2.2234,-.9481,4.31,-.955],[4.3095,-1.105,4.3097,-1.0358],[-2.66,-4.4,-1.9748,-4.4],[-1.41,-4.3,-1.9952,-4.3],[-1.31,-4.3492,-1.31,-4.3487],[-1.31,-4.4,-1.31,-4.3492],[-1.9952,-4.3,-2.66,-4.3],[-1.9748,-4.4,-1.31,-4.4],[-1.31,-4.3,-1.31,-4.3487],[-.295,-.7002,-.295,-.7003],[-.2696,-.7003,-.295,-.7],[-.295,-.7002,-.295,-.7],[-.2482,-.7005,-.2696,-.7003],[-.208,-.701,-.2482,-.7005],[-5.5132,.92,-5.6253,.92],[-5.509,.8247,-5.509,.8609],[-5.88,.908,-5.88,.9],[-5.86,.8,-5.6917,.8],[-5.509,.92,-5.5132,.92],[-5.509,.9194,-5.509,.92],[-5.509,.8609,-5.509,.9194],[-5.5132,.8,-5.509,.8],[-5.509,.8,-5.509,.8247],[-5.6253,.92,-5.6973,.92],[-5.6917,.8,-5.5132,.8],[-5.88,.92,-5.88,.908],[-5.6973,.92,-5.88,.92],[-1.961,.8915,-1.961,.8591],[-1.9566,.8,-1.5486,.8],[-1.9566,.92,-1.961,.92],[-1.961,.92,-1.961,.8915],[-1.961,.8591,-1.961,.8007],[-1.961,.8,-1.9566,.8],[-1.961,.8007,-1.961,.8],[-.45,.92,-1.2169,.92],[-1.2169,.92,-1.9566,.92],[-1.5486,.8,-1.1941,.8],[-1.1941,.8,-.45,.8],[-.45,.8895,-.45,.92],[-.45,.88,-.45,.8895],[-5.86,-2.9473,-5.86,-2.96],[-5.86,-2.96,-4.2358,-2.96],[-2.76,-2.86,-4.2842,-2.86],[-4.2842,-2.86,-5.86,-2.86],[-5.86,-2.94,-5.86,-2.9473],[-2.76,-2.96,-4.2358,-2.96],[-1.309,-2.96,-.9227,-2.96],[-.45,-2.86,-.9373,-2.86],[-.9227,-2.96,-.45,-2.96],[-1.309,-2.86,-.9373,-2.86],[-1.333,-4.097,-1.3603,-4.097],[-1.41,-4.0992,-1.41,-4.154],[-1.309,-4.3,-1.309,-4.197],[-1.3095,-4.3,-1.309,-4.3],[-1.41,-4.097,-1.41,-4.0992],[-1.3603,-4.097,-1.41,-4.097],[-1.3093,-4.097,-1.333,-4.097],[-1.309,-4.097,-1.3093,-4.097],[-1.309,-4.0992,-1.309,-4.097],[-1.41,-4.2,-1.41,-4.154],[-1.309,-4.197,-1.309,-4.0992],[-1.41,-4.3,-1.41,-4.2],[-1.3095,-4.3,-1.31,-4.3],[.0619,4.275,.061,4.186],[.6246,4.3306,.0624,4.336],[.4458,4.1823,1.008,4.1769],[1.0085,4.2378,1.0094,4.3269],[3.2797,4.2441,3.2789,4.1551],[4.026,4.2979,3.2803,4.3051],[3.7893,4.1502,4.535,4.143],[4.5356,4.2039,4.5364,4.293],[.0624,4.336,.0619,4.275],[.4458,4.1823,.061,4.186],[1.0094,4.3269,.6246,4.3306],[1.008,4.1769,1.0085,4.2378],[3.2803,4.3051,3.2797,4.2441],[3.2789,4.1551,3.7893,4.1502],[4.5364,4.293,4.026,4.2979],[4.5356,4.2039,4.535,4.143],[4.5531,2.9115,4.578,2.911],[4.578,2.911,4.578,2.9114],[4.5531,2.9115,4.5489,2.9115],[4.5489,2.9115,4.524,2.912],[4.578,2.9115,4.578,2.9114],[4.4627,-.6554,4.4637,-.5423],[4.3127,-.6514,4.31,-.955],[4.3792,-.9556,4.46,-.9563],[4.4623,-.696,4.4627,-.6554],[4.46,-.9563,4.4623,-.696],[4.315,-.391,4.3127,-.6514],[4.3792,-.9556,4.31,-.955],[-.295,-.7003,-.3079,-.7002],[-.3589,-.8101,-.36,-.9387],[-.2091,-.8297,-.208,-.701],[-.2907,-.9393,-.21,-.94],[-.3079,-.7002,-.358,-.6997],[-.358,-.6997,-.3589,-.8101],[-.36,-.9387,-.2907,-.9393],[-.2091,-.8297,-.21,-.94],[-5.9489,.465,-5.9142,.465],[-5.88,.9,-5.9158,.9],[-5.86,.465,-5.86,.6203],[-5.97,.9,-5.97,.6792],[-5.97,.465,-5.9697,.465],[-5.9697,.465,-5.9489,.465],[-5.97,.4677,-5.97,.465],[-5.9142,.465,-5.86,.465],[-5.86,.6203,-5.86,.6225],[-5.97,.6792,-5.97,.4677],[-5.9158,.9,-5.97,.9],[-5.86,.6225,-5.86,.6858],[-5.86,.6858,-5.86,.8],[-5.8811,-.465,-5.9158,-.465],[-5.97,-.4691,-5.97,-1.2499],[-5.97,-.465,-5.97,-.4691],[-5.9158,-.465,-5.97,-.465],[-5.8605,-.465,-5.8811,-.465],[-5.86,-.465,-5.8605,-.465],[-5.86,-.4691,-5.86,-.465],[-5.86,-2.86,-5.86,-1.6837],[-5.97,-2.94,-5.9142,-2.94],[-5.9142,-2.94,-5.9002,-2.94],[-5.86,-1.6837,-5.86,-.4691],[-5.97,-1.2499,-5.97,-1.7213],[-5.97,-1.7213,-5.97,-2.94],[-5.9002,-2.94,-5.86,-2.94],[-.45,.8,-.45,.6937],[-.4409,.513,-.4287,.513],[-.408,.513,-.408,.5165],[-.4311,.88,-.4396,.88],[-.45,.6937,-.45,.513],[-.408,.5165,-.408,.523],[-.45,.513,-.4409,.513],[-.4287,.513,-.4267,.513],[-.4267,.513,-.4257,.513],[-.4257,.513,-.408,.513],[-.4396,.88,-.4417,.88],[-.4417,.88,-.45,.88],[-.4077,-.612,-.4234,-.612],[-.45,-.612,-.45,-1.3114],[-.396,-.6166,-.396,-.612],[-.4459,-.612,-.45,-.612],[-.4234,-.612,-.4459,-.612],[-.396,-.612,-.4077,-.612],[-.396,-2.96,-.396,-1.7682],[-.396,-1.4754,-.396,-1.7682],[-.45,-2.96,-.4226,-2.96],[-.396,-.6171,-.396,-.6166],[-.45,-1.3114,-.45,-1.8038],[-.396,-.6991,-.396,-1.4754],[-.45,-1.8038,-.45,-2.86],[-.4226,-2.96,-.396,-2.96],[-4.721,.8953,-4.721,.8591],[-4.7168,.8,-4.1211,.8],[-2.7534,.92,-3.2859,.92],[-4.7168,.92,-4.721,.92],[-4.721,.92,-4.721,.8953],[-4.721,.8591,-4.721,.8006],[-4.721,.8,-4.7168,.8],[-4.721,.8006,-4.721,.8],[-2.749,.8285,-2.749,.8609],[-2.749,.92,-2.7534,.92],[-2.749,.9193,-2.749,.92],[-2.749,.8609,-2.749,.9193],[-2.749,.8,-2.749,.8285],[-2.7534,.8,-2.749,.8],[-3.7499,.92,-4.7168,.92],[-4.1211,.8,-3.7201,.8],[-3.2859,.92,-3.7499,.92],[-3.7201,.8,-2.7534,.8],[-13.9862,2.0066,-14.0052,2.0066],[-13.9862,2.0067,-13.9862,2.0066],[-14.0783,1.9328,-14.0782,1.8566],[-13.9101,2.0067,-13.9862,2.0067],[-13.8362,1.9305,-13.8362,2.0067],[-14.0782,1.8566,-14.0029,1.8566],[-14.0783,2.0066,-14.0052,2.0066],[-14.0783,1.9328,-14.0783,2.0066],[-13.8362,2.0067,-13.9101,2.0067],[-13.8362,1.8567,-13.8362,1.9305],[-13.9862,1.8566,-14.0029,1.8566],[-13.836,.5945,-13.8362,1.8567],[-13.986,.6368,-13.9861,1.3802],[-13.986,.6368,-13.9857,-.7754],[-13.9119,-.7754,-13.8357,-.7754],[-13.8357,-.8492,-13.8357,-.9254],[-12.7053,-.7751,-13.8357,-.7754],[-12.7391,-.9252,-11.6087,-.9249],[-11.6087,-.8511,-11.6087,-.7749],[-13.9861,1.3802,-13.9862,1.8566],[-13.8357,-.7754,-13.836,.5945],[-13.9857,-.7754,-13.9119,-.7754],[-13.8357,-.7754,-13.8357,-.8492],[-13.8357,-.9254,-12.7391,-.9252],[-12.7053,-.7751,-11.6087,-.7749],[-11.6087,-.9249,-11.6087,-.8511],[-14.1527,4.3815,-14.2288,4.3815],[-14.1527,4.3815,-14.1304,4.3815],[-14.0786,3.2869,-14.0788,4.3816],[-14.2285,3.2121,-14.2283,2.0066],[-14.1544,2.0066,-14.0783,2.0066],[-14.1304,4.3815,-14.0788,4.3816],[-14.0785,3.176,-14.0786,3.2869],[-14.2288,4.3815,-14.2285,3.2121],[-14.0785,3.176,-14.0783,2.0066],[-14.2283,2.0066,-14.1544,2.0066],[-11.5867,4.3279,-11.5867,4.2721],[-11.5867,4.3279,-11.5867,4.3442],[-11.5867,4.3821,-11.5868,4.3821],[-11.5867,4.3442,-11.5868,4.3821],[-11.2957,4.2722,-11.2957,4.2721],[-11.2196,4.4652,-11.2958,4.4651],[-11.1458,4.4446,-11.1458,4.4222],[-11.2218,4.2722,-11.1457,4.2722],[-11.2196,4.4652,-11.1969,4.4652],[-11.2958,4.4651,-11.2958,4.4321],[-11.1458,4.4652,-11.1458,4.4446],[-11.2957,4.2721,-11.2218,4.2722],[-11.1969,4.4652,-11.1458,4.4652],[-11.2958,4.4222,-11.2958,4.4321],[-9.2747,4.4656,-9.3438,4.4656],[-9.1934,2.5829,-9.1938,4.4656],[-9.3434,2.6393,-9.3435,3.202],[-9.3433,1.9397,-9.343,.7566],[-9.2676,4.4656,-9.2747,4.4656],[-9.1938,4.4656,-9.2676,4.4656],[-9.3435,3.202,-9.3438,4.4656],[-9.3434,2.6393,-9.3433,1.9397],[-9.1934,2.5829,-9.1931,.9066],[-5.9921,.7572,-6.04,.7572],[-6.04,.5699,-6.0399,.4822],[-5.89,.6695,-5.89,.7572],[-5.9378,.4822,-5.8899,.4822],[-5.89,.7572,-5.9921,.7572],[-6.04,.5699,-6.04,.7572],[-5.8899,.4822,-5.89,.6695],[-6.0399,.4822,-5.9378,.4822],[-5.992,-.4828,-6.0398,-.4828],[-5.8898,-.5293,-5.8898,-.4828],[-5.9376,-.6288,-5.8898,-.6288],[-6.0398,-.5822,-6.0398,-.6288],[-6.0398,-.4828,-6.0398,-.5822],[-5.8898,-.4828,-5.992,-.4828],[-5.8898,-.6288,-5.8898,-.5293],[-5.9376,-.6288,-6.0047,-.6288],[-11.1996,-1.042,-11.1996,-1.0898],[-11.1996,-1.042,-11.1996,-.9398],[-9.9113,-.9396,-11.1996,-.9398],[-8.449,-1.0893,-7.1606,-1.089],[-11.1996,-1.0898,-8.449,-1.0893],[-7.1607,-.939,-9.9113,-.9396],[-7.1607,-.9869,-7.1607,-.939],[-6.3045,-.9389,-6.3747,-.9389],[-6.3746,-1.041,-6.3746,-1.0889],[-6.1547,-.9867,-6.1547,-.9388],[-6.2248,-1.0888,-6.1546,-1.0888],[-7.1606,-1.089,-7.1607,-.9869],[-6.3747,-.9389,-6.3746,-1.041],[-6.3746,-1.0889,-6.2248,-1.0888],[-6.3045,-.9389,-6.1547,-.9388],[-6.1546,-1.0888,-6.1547,-.9867],[-11.1997,-.6409,-11.1997,-.5648],[-11.4011,-.5648,-11.6087,-.5648],[-11.4073,-.7148,-11.3497,-.7148],[-11.4587,-.7148,-11.4073,-.7148],[-11.1997,-.7148,-11.1997,-.6409],[-11.4011,-.5648,-11.3497,-.5648],[-14.0788,4.4734,-14.0788,4.3816],[-13.8106,4.5316,-14.0788,4.5316],[-13.909,4.3816,-13.6408,4.3817],[-13.6408,4.4398,-13.6408,4.5317],[-12.2358,4.4738,-12.2358,4.382],[-11.8383,4.5321,-12.2358,4.532],[-11.9842,4.382,-11.5868,4.3821],[-11.5868,4.4403,-11.5868,4.5321],[-14.0788,4.5316,-14.0788,4.4734],[-13.6408,4.5317,-13.8106,4.5316],[-13.909,4.3816,-14.0788,4.3816],[-13.6408,4.3817,-13.6408,4.4398],[-12.2358,4.532,-12.2358,4.4738],[-12.2358,4.382,-11.9842,4.382],[-11.5868,4.5321,-11.8383,4.5321],[-11.5868,4.4403,-11.5868,4.3821],[-11.3695,4.2721,-11.2957,4.2722],[-11.1457,4.4222,-11.1458,4.4222],[-11.1457,4.3461,-11.1457,4.4222],[-11.5867,4.4221,-11.5867,4.3944],[-11.3629,4.4221,-11.5867,4.4221],[-11.5867,4.2721,-11.3695,4.2721],[-11.1457,4.3461,-11.1457,4.2722],[-11.5867,4.3821,-11.5867,4.3944],[-11.3629,4.4221,-11.2958,4.4222],[-11.1458,4.5577,-11.1458,4.4652],[-10.9702,4.6153,-11.1458,4.6152],[-10.8608,4.5229,-10.8608,4.6153],[-11.0364,4.4653,-10.8608,4.4653],[-11.1458,4.6152,-11.1458,4.5577],[-11.0364,4.4653,-11.1458,4.4652],[-10.8608,4.6153,-10.9702,4.6153],[-10.8608,4.4653,-10.8608,4.5229],[-9.4029,4.6156,-9.4978,4.6156],[-9.4978,4.558,-9.4978,4.4656],[-9.3438,4.5232,-9.3438,4.6156],[-9.4387,4.4656,-9.3438,4.4656],[-9.4978,4.6156,-9.4978,4.558],[-9.4978,4.4656,-9.4387,4.4656],[-9.3438,4.6156,-9.4029,4.6156],[-9.3438,4.5232,-9.3438,4.4656],[-8.5785,.9067,-9.1931,.9066],[-7.7106,.7569,-9.343,.7566],[-7.7106,.7569,-6.946,.757],[-6.9461,.8592,-6.9461,.907],[-6.167,.805,-6.167,.7572],[-6.1265,.9072,-6.1671,.9072],[-6.04,.8594,-6.04,.9072],[-6.0805,.7572,-6.04,.7572],[-6.9461,.907,-8.5785,.9067],[-6.946,.757,-6.9461,.8592],[-6.1671,.9072,-6.167,.805],[-6.04,.9072,-6.1265,.9072],[-6.04,.8594,-6.04,.7572],[-6.167,.7572,-6.0805,.7572],[-6.1547,-.8399,-6.1547,-.9388],[-6.0047,-.7277,-6.0047,-.6288],[-6.0808,-.9388,-6.0047,-.9388],[-6.0786,-.6288,-6.1547,-.6288],[-6.0047,-.745,-6.0047,-.7277],[-6.0047,-.7861,-6.0047,-.745],[-6.1547,-.7815,-6.1547,-.8399],[-6.0808,-.9388,-6.1547,-.9388],[-6.1547,-.6288,-6.1547,-.7815],[-6.0786,-.6288,-6.0398,-.6288],[-6.0047,-.9388,-6.0047,-.7861],[-11.1997,-.7148,-11.1997,-.7552],[-11.2475,-.9399,-11.1996,-.9398],[-11.2736,-.5648,-11.3497,-.5648],[-11.3497,-.7495,-11.3496,-.9399],[-11.1997,-.7552,-11.1996,-.9398],[-11.2758,-.9399,-11.2475,-.9399],[-11.2736,-.5648,-11.1997,-.5648],[-11.3497,-.7495,-11.3497,-.7148],[-11.3496,-.9399,-11.2758,-.9399],[-11.6087,-.6683,-11.6087,-.7749],[-11.5349,-.7749,-11.4587,-.7749],[-11.4587,-.7749,-11.4587,-.7268],[-11.6087,-.5648,-11.6087,-.6683],[-11.5349,-.7749,-11.6087,-.7749],[-11.4587,-.7148,-11.4587,-.7268],[-7.8763,4.5558,-7.9546,4.5563],[-7.115,4.7282,-7.115,4.637],[-7.8154,2.7773,-7.8046,4.5554],[-6.9338,4.787,-7.115,4.787],[-6.9982,4.637,-6.817,4.637],[-6.817,4.6958,-6.817,4.787],[-7.8763,4.5558,-7.8046,4.5554],[-7.115,4.787,-7.115,4.7282],[-7.9546,4.5563,-7.9645,2.931],[-7.115,4.637,-6.9982,4.637],[-6.817,4.787,-6.9338,4.787],[-6.817,4.637,-6.817,4.6958],[-7.9645,2.931,-7.9752,1.1529],[-7.8713,1.1522,-7.8253,1.152],[-7.8264,1.1173,-7.8269,1.102],[-7.8264,1.1173,-7.8253,1.152],[-7.1194,1.1281,-7.8253,1.152],[-6.2322,1.0481,-5.5264,1.0243],[-7.8269,1.102,-6.2322,1.0481],[-5.5247,1.0742,-7.1194,1.1281],[-7.8154,2.7773,-7.8253,1.152],[-7.9036,1.1524,-7.8713,1.1522],[-7.9752,1.1529,-7.9036,1.1524],[-5.405,4.7282,-5.405,4.637],[-5.2931,4.787,-5.405,4.787],[-5.221,4.6958,-5.221,4.787],[-5.314,4.637,-5.221,4.637],[-5.405,4.787,-5.405,4.7282],[-5.405,4.637,-5.3329,4.637],[-5.221,4.6958,-5.221,4.637],[-5.221,4.787,-5.2931,4.787],[-5.3329,4.637,-5.314,4.637],[-5.5252,1.0589,-5.5247,1.0742],[-5.5264,1.0243,-5.5252,1.0589],[-4.7143,1.0122,-4.7149,.9968],[-4.6647,1.0452,-4.7132,1.0468],[-4.6054,.9931,-4.557,.9915],[-4.5558,1.0261,-4.5553,1.0415],[-4.7132,1.0468,-4.7143,1.0122],[-4.7149,.9968,-4.6054,.9931],[-4.6647,1.0452,-4.5553,1.0415],[-4.557,.9915,-4.5558,1.0261],[-7.1152,4.637,-7.1152,4.6445],[-7.8048,4.6338,-7.8046,4.5554],[-7.4446,4.7061,-7.8049,4.7054],[-7.4753,4.5561,-7.115,4.5568],[-7.8049,4.7054,-7.8048,4.6338],[-7.4753,4.5561,-7.8046,4.5554],[-7.1152,4.6445,-7.1153,4.7068],[-7.1153,4.7068,-7.4446,4.7061],[-5.221,4.5953,-5.221,4.57],[-5.1277,4.57,-5.071,4.57],[-5.071,4.6117,-5.071,4.637],[-5.221,4.5953,-5.221,4.6039],[-5.1643,4.637,-5.221,4.637],[-5.221,3.471,-5.221,3.434],[-5.221,3.471,-5.221,3.5015],[-5.1277,3.434,-5.071,3.434],[-5.071,4.637,-5.1643,4.637],[-5.221,4.57,-5.1277,4.57],[-5.071,4.57,-5.071,4.6117],[-5.221,4.6039,-5.221,4.637],[-5.221,3.434,-5.1277,3.434],[-5.221,3.532,-5.221,3.5015],[-7.1151,4.637,-7.1152,4.637],[-7.115,4.5985,-7.115,4.637],[-7.115,4.637,-7.1151,4.637],[-7.115,4.5985,-7.115,4.5951],[-7.115,4.5951,-7.115,4.5568],[-5.221,3.584,-5.221,3.5482],[-4.8694,3.584,-5.1277,3.584],[-4.5374,3.5056,-4.5374,3.584],[-4.8945,3.434,-4.5374,3.434],[-5.1323,3.584,-5.221,3.584],[-5.1277,3.584,-5.1323,3.584],[-4.8645,3.584,-4.8694,3.584],[-4.8638,3.584,-4.8645,3.584],[-5.221,3.532,-5.221,3.5482],[-4.8945,3.434,-5.071,3.434],[-4.5374,3.584,-4.8638,3.584],[-4.5374,3.434,-4.5374,3.5056],[-4.459,3.4334,-4.5374,3.434],[-4.3874,3.4329,-4.459,3.4334],[-4.3967,2.1829,-4.3874,3.4329],[-4.5498,1.7755,-4.5553,1.0415],[-4.4836,1.0409,-4.4053,1.0403],[-4.5374,3.434,-4.5459,2.2914],[-4.5459,2.2914,-4.5498,1.7755],[-4.3967,2.1829,-4.4053,1.0403],[-4.4836,1.0409,-4.5553,1.0415],[-1.1654,-3.1747,-1.165,-3.2153],[-.3901,-3.0585,-1.1663,-3.0653],[-1.1663,-3.0653,-1.1654,-3.1747],[.9257,-3.1969,-1.165,-3.2153],[.9257,-3.1969,1.7019,-3.1901],[-.3901,-3.0585,1.7006,-3.0401],[1.7009,-3.0807,1.7006,-3.0401],[2.3915,-3.1435,2.3919,-3.1841],[1.7019,-3.1901,1.7009,-3.0807],[2.3905,-3.0341,2.3915,-3.1435],[2.8544,-3.03,2.3905,-3.0341],[4.104,-3.0596,4.1037,-3.019],[3.6412,-3.1731,4.105,-3.169],[2.3919,-3.1841,3.6412,-3.1731],[4.1037,-3.019,2.8544,-3.03],[4.104,-3.0596,4.1042,-3.0762],[4.1911,-3.169,4.105,-3.169],[4.105,-3.2146,4.105,-3.276],[4.255,-3.2304,4.255,-3.169],[4.1689,-3.276,4.255,-3.276],[4.105,-5.18,4.0945,-5.18],[4.105,-5.0697,4.105,-5.18],[4.2,-5.18,4.218,-5.18],[4.1911,-4.787,4.105,-4.787],[4.255,-5.0127,4.255,-4.787],[4.1042,-3.0762,4.105,-3.169],[4.105,-3.2146,4.105,-3.169],[4.105,-3.276,4.1689,-3.276],[4.255,-3.169,4.1911,-3.169],[4.255,-3.276,4.255,-3.2304],[4.0945,-5.18,4.05,-5.18],[4.105,-4.9543,4.105,-5.0697],[4.218,-5.18,4.255,-5.18],[4.255,-4.787,4.1911,-4.787],[4.105,-4.787,4.105,-4.9543],[4.255,-5.18,4.255,-5.0127],[4.2,-5.2846,4.2,-5.18],[4.05,-5.4158,4.05,-5.64],[4.2,-5.4042,4.2,-5.4284],[4.2,-5.4284,4.2,-5.4614],[4.05,-5.64,4.1175,-5.64],[4.2,-5.3864,4.2,-5.2846],[4.2,-5.4614,4.2,-5.64],[4.05,-5.18,4.05,-5.4158],[4.2,-5.398,4.2,-5.3864],[4.2,-5.398,4.2,-5.4042],[4.122,-5.64,4.1175,-5.64],[-.5869,-5.23,-.65,-5.23],[-.51,-5.23,-.5869,-5.23],[-.66,-5.5169,-.66,-5.625],[-.66,-5.5091,-.66,-5.5169],[-.51,-5.4225,-.51,-5.23],[-.5831,-5.625,-.51,-5.625],[-.66,-5.4325,-.66,-5.5091],[-.66,-5.4325,-.66,-5.23],[-.65,-5.625,-.5831,-5.625],[-.51,-5.4225,-.51,-5.625],[-.6502,-7.3604,-.6504,-7.4335],[1.6756,-7.2904,-.65,-7.2835],[-.65,-7.2835,-.6502,-7.3604],[-.6504,-7.4335,1.796,-7.4408],[1.796,-7.4408,4.1216,-7.4477],[1.6756,-7.2904,2.269,-7.2922],[2.269,-7.2922,2.2691,-7.2922],[4.1218,-7.365,4.122,-7.2977],[2.2691,-7.2922,4.122,-7.2977],[4.1218,-7.3708,4.1218,-7.365],[4.1216,-7.4477,4.1218,-7.3708],[-.8,-5.6722,-.8,-5.69],[-.6911,-5.69,-.65,-5.69],[-.7589,-6.28,-.8,-6.28],[-.7589,-5.625,-.8,-5.625],[-.65,-5.6428,-.65,-5.625],[-.8,-5.625,-.8,-5.6722],[-.66,-5.625,-.7589,-5.625],[-.8,-5.69,-.6911,-5.69],[-.65,-5.69,-.65,-5.6428],[-.65,-6.28,-.7589,-6.28],[-.8,-6.4906,-.8,-6.57],[-.65,-6.3594,-.65,-6.28],[-.6911,-6.57,-.65,-6.57],[-.7589,-7.16,-.8,-7.16],[-.8,-7.2497,-.8,-7.2835],[-.65,-7.1938,-.65,-7.16],[-.6911,-7.2835,-.65,-7.2835],[-.8,-6.28,-.8,-6.4906],[-.65,-6.57,-.65,-6.3594],[-.8,-6.57,-.6911,-6.57],[-.65,-7.16,-.7589,-7.16],[-.8,-7.16,-.8,-7.2497],[-.8,-7.2835,-.6911,-7.2835],[-.65,-7.2835,-.65,-7.1938],[-1.0235,-4.275,-1.165,-4.275],[-1.165,-4.3519,-1.165,-4.425],[-.65,-4.3481,-.65,-4.275],[-.901,-4.425,-.8,-4.425],[-1.165,-4.3519,-1.165,-4.275],[-.914,-4.275,-1.0235,-4.275],[-1.165,-4.425,-.901,-4.425],[-.65,-4.425,-.65,-4.3481],[-.65,-4.275,-.914,-4.275],[4.2081,-5.64,4.2,-5.64],[4.272,-5.9679,4.272,-5.64],[4.122,-5.8831,4.122,-6.211],[4.1859,-6.211,4.272,-6.211],[4.2081,-7.174,4.122,-7.174],[4.122,-7.2267,4.122,-7.2977],[4.272,-7.245,4.272,-7.174],[4.1859,-7.2977,4.272,-7.2977],[4.272,-5.64,4.2081,-5.64],[4.122,-5.8831,4.122,-5.6814],[4.272,-6.211,4.272,-5.9679],[4.122,-6.211,4.1859,-6.211],[4.122,-5.6814,4.122,-5.64],[4.122,-7.174,4.122,-7.2267],[4.122,-7.2977,4.1859,-7.2977],[4.272,-7.174,4.2081,-7.174],[4.272,-7.2977,4.272,-7.245],[-.65,-4.425,-.65,-4.7404],[-.7231,-5.23,-.66,-5.23],[-.8,-4.7646,-.8,-5.23],[-.8,-4.7646,-.8,-4.425],[-.65,-4.7404,-.65,-5.23],[-.8,-5.23,-.7231,-5.23],[-1.2738,-3.2153,-1.315,-3.2153],[-1.165,-3.2558,-1.165,-3.2153],[-1.315,-3.3239,-1.315,-3.365],[-1.2062,-3.365,-1.165,-3.365],[-1.2738,-4.107,-1.315,-4.107],[-1.315,-3.2153,-1.315,-3.3239],[-1.2738,-3.2153,-1.165,-3.2153],[-1.165,-3.2564,-1.165,-3.2558],[-1.315,-3.365,-1.2062,-3.365],[-1.165,-3.365,-1.165,-3.2564],[-1.165,-4.107,-1.2738,-4.107],[-1.315,-4.2288,-1.315,-4.275],[-1.165,-4.1532,-1.165,-4.107],[-1.2062,-4.275,-1.165,-4.275],[-1.315,-4.107,-1.315,-4.2288],[-1.165,-4.1532,-1.165,-4.275],[-1.315,-4.275,-1.2062,-4.275],[-4.3465,4.225,-4.419,4.225],[-4.269,4.2975,-4.269,4.225],[-3.919,4.375,-4.269,4.375],[-3.895,4.225,-3.695,4.225],[-4.269,2.7045,-4.269,4.225],[-3.895,4.225,-4.269,4.225],[-4.269,4.375,-4.269,4.2975],[-4.3465,4.225,-4.269,4.225],[-3.919,4.375,-3.695,4.375],[-4.419,4.225,-4.419,2.6005],[-4.419,2.6005,-4.419,1.08],[-4.3415,1.08,-4.269,1.08],[-4.269,2.7045,-4.269,1.08],[-4.419,1.08,-4.3415,1.08],[-.757,4.38,-.757,4.3907],[-.8261,4.283,-.757,4.283],[-.8372,4.433,-.9,4.433],[-.9,4.3555,-.9,4.283],[-.8349,4.433,-.8372,4.433],[-.757,4.3907,-.757,4.433],[-.8309,4.433,-.8349,4.433],[-.9,4.283,-.8261,4.283],[-.757,4.433,-.8309,4.433],[-.9,4.3555,-.9,4.38],[-1.942,1.0478,-1.942,1.0075],[-1.942,.93,-1.834,.93],[-1.54,1.08,-1.7344,1.08],[-1.942,1.08,-1.942,1.0478],[-1.942,1.0075,-1.942,.93],[-1.54,.93,-1.54,1.0025],[-1.7344,1.08,-1.942,1.08],[-1.834,.93,-1.7476,.93],[-1.7476,.93,-1.54,.93],[-1.54,1.0025,-1.54,1.08],[-3.6225,4.38,-3.695,4.38],[-3.6175,4.225,-3.545,4.225],[-3.695,4.38,-3.695,4.377],[-3.6225,4.38,-3.6032,4.38],[-3.545,4.312,-3.545,4.38],[-3.695,4.225,-3.6175,4.225],[-3.545,4.3051,-3.545,4.312],[-3.6032,4.38,-3.545,4.38],[-3.695,4.375,-3.695,4.377],[-3.545,4.225,-3.545,4.3051],[-.7556,4.38,-.757,4.38],[-.75,4.3331,-.75,4.38],[-.75,4.38,-.7556,4.38],[-.75,4.3331,-.75,4.283],[-1.1614,2.242,-1.54,2.242],[-1.54,2.1645,-1.54,2.092],[-.757,2.1695,-.757,2.242],[-1.1356,2.092,-.757,2.092],[-1.54,2.242,-1.54,2.1645],[-1.1356,2.092,-1.39,2.092],[-1.1614,2.242,-.757,2.242],[-.757,2.092,-.757,2.1695],[-3.5325,4.53,-3.545,4.53],[-3.545,4.4653,-3.545,4.38],[-3.523,4.4447,-3.523,4.53],[-3.5355,4.38,-3.523,4.38],[-3.523,4.53,-3.5325,4.53],[-3.545,4.53,-3.545,4.4653],[-3.523,4.38,-3.523,4.4447],[-3.5355,4.38,-3.545,4.38],[-1.067,4.4653,-1.067,4.38],[-.9721,4.53,-1.067,4.53],[-.9949,4.38,-.9,4.38],[-.9,4.4447,-.9,4.53],[-1.067,4.53,-1.067,4.4653],[-1.067,4.38,-.9949,4.38],[-.9,4.53,-.9721,4.53],[-.9,4.4447,-.9,4.433],[-.6845,4.283,-.75,4.283],[-.607,3.2962,-.607,4.283],[-.757,3.2288,-.757,2.242],[-.607,4.283,-.6845,4.283],[-.757,4.283,-.757,3.2288],[-.607,3.2962,-.607,2.242],[-.6795,2.242,-.607,2.242],[-.6795,2.242,-.757,2.242],[-1.39,1.6802,-1.39,2.092],[-1.54,1.08,-1.54,1.6418],[-1.4625,1.08,-1.39,1.08],[-1.39,1.08,-1.39,1.6802],[-1.54,1.6418,-1.54,2.092],[-1.4625,1.08,-1.54,1.08],[-4.269,1.08,-4.269,1.0075],[-4.269,.93,-3.5419,.93],[-2.765,1.08,-3.1692,1.08],[-2.765,.9622,-2.765,1.0025],[-2.765,1.0025,-2.765,1.08],[-2.765,.93,-2.765,.9622],[-4.269,1.0075,-4.269,.93],[-3.4921,1.08,-4.269,1.08],[-3.4921,1.08,-3.1692,1.08],[-3.5419,.93,-2.765,.93]];function Cx(i,e,t){let n=e-i.x,r=t-i.z;for(let s=0;s<Iu.length;s++){let o=Iu[s],a=o[2]-o[0],c=o[3]-o[1],l=n*c-r*a;if(Math.abs(l)<1e-8)continue;let h=o[0]-i.x,f=o[1]-i.z,u=(h*c-f*a)/l;if(u<.001||u>.999)continue;let p=(h*r-f*n)/l;if(p>=0&&p<=1)return!1}return!0}function Od(i,e){let t=new Map(i.rooms.map((w,E)=>[w.id,1<<E])),n=t.get(i.rooms[0].id),r=i.props.filter(w=>w.rooms).map(w=>{let E=new z(...w.pivot),M=E.clone().add(new z(w.leaf[0],2.07,w.leaf[1])),y=new yt().setFromPoints([E,M]);return{id:w.id,bit:t.get(w.rooms[1]),a:E,b:M,opening:y,box:y.clone().expandByScalar(.035)}}),s=i.rooms.flatMap(w=>w.windows.map(E=>{let M=E.normal,y=new z(Math.abs(M[2])*E.size[0]/2,E.size[1]/2,Math.abs(M[0])*E.size[0]/2),C=new z(...E.center);return{bit:t.get(w.id),box:new yt(C.clone().sub(y),C.clone().add(y)).expandByScalar(.28)}})),o=new Nn,a=new Ke;function c(w,E){if(!(e.get(w.id)?.value>.005))return!1;if(w.box.distanceToPoint(E)<.18)return!0;if(!o.intersectsBox(w.box))return!1;let{a:M,b:y}=w;for(let C=0;C<17;C++){let D=(C+.5)/17;if(Cx(E,M.x+D*(y.x-M.x),M.z+D*(y.z-M.z)))return!0}return!1}function l(w,E,M){let y=M??w.position;o.setFromProjectionMatrix(a.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));let C=t.get(E)??n,D=C;if(C!==n)for(let P of r)P.bit===C&&c(P,y)&&(D|=n);if(D&n)for(let P of r)C!==P.bit&&c(P,y)&&(D|=P.bit);return D}for(let w of r)w.cone=Fd(w.box),w.meshes=[];for(let w of s)w.cone=Fd(w.box),w.door=r.find(E=>E.bit===w.bit);let h=i.rooms.map((w,E)=>({bit:1<<E,door:r.find(M=>M.bit===1<<E),items:[]}));function f(w,E){let{items:M}=h.find(C=>t.get(w)===C.bit),y=C=>{if(C.isMesh&&!C.userData.screenId&&!C.userData.surrounds&&!C.userData.reflectionPanel){let D=C.geometry.boundingBox.clone().applyMatrix4(C.matrixWorld).expandByScalar(.025);M.push({o:C,box:D})}};E.traverseVisible(y);for(let{p:C,group:D}of e.values())C.room===w&&(C.kind==="switch"||C.kind==="piano"||C.eye)&&D.traverseVisible(y)}let u=[],p=[],b=[],g=0;function m(w,E,M,y){let C=0;for(let D of h){if(!(w&D.bit))continue;let P=D.bit!==E&&D.door?.cone;P&&P.set(M);for(let L of D.items)(!o.intersectsBox(L.box)||P&&!P.sees(L.box))&&(y[C++]=L.o)}return C}function d(w,E,M){let y=m(w,t.get(E),M,p);p.length=y;for(let C=0;C<y;C++)p[C].visible=!1}function v(){for(let w=0;w<p.length;w++)p[w].visible=!0}function x(w,E,M){let y=t.get(M),C=E.position;g=m(w,y,C,u),b.length=0;let D=0;for(let P=0;P<s.length;P++){let L=s[P];!(w&L.bit)||!o.intersectsBox(L.box)||L.bit!==y&&L.door&&!L.door.cone.sees(L.box)||(L.cone.set(C),D|=1<<P,b.push(L.cone))}return b.length&&i.exterior.select(E,b,o,D),b.length>0}function _(w){for(let E=0;E<g;E++)u[E].visible=w}function S(w){if(w&n)return!0;for(let E of r)if(w&E.bit&&o.intersectsBox(E.surround))return!0;return!1}for(let w of r)w.surround=w.box.clone().expandByScalar(.45);function A(w){let E=1/0,M;for(let y of i.rooms)for(let C of y.walk)for(let D=0;D<C.length;D++){let[P,L]=C[D],[H,N]=C[(D+1)%C.length],I=H-P,O=N-L,V=Ge.clamp(((w.x-P)*I+(w.z-L)*O)/(I*I+O*O||1),0,1),W=(w.x-P-V*I)**2+(w.z-L-V*O)**2;W<E&&(E=W,M=y.id)}return M}return{bind:f,reveal:_,mirror:d,restoreMirror:v,bits:t,mask:l,exterior:x,doors:r,surrounds:S,closest:A}}function Fd(i){let e=i.min,t=i.max,n=i.getCenter(new z),r=t.x-e.x>t.z-e.z,s=[e.clone(),e.clone(),t.clone(),t.clone()];s[1].y=t.y,s[3].y=e.y;for(let l of s)l[r?"z":"x"]=r?n.z:n.x;let o=s.map(()=>new Zn),a=new z,c;return{set(l){c=Math.abs(r?l.z-n.z:l.x-n.x)<.25;for(let h=0;h<4;h++){let f=o[h].setFromCoplanarPoints(l,s[h],s[(h+1)%4]);f.distanceToPoint(n)<0&&f.negate()}},sees(l){if(c)return!0;let h=l.min,f=l.max;for(let u=0;u<4;u++){let p=o[u],b=p.normal;if(a.set(b.x>0?f.x:h.x,b.y>0?f.y:h.y,b.z>0?f.z:h.z),p.distanceToPoint(a)<-.04)return!1}return!0}}}var kd={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function Bd(i){let e,t,n,r,s=!1,o=()=>i?.musicState?.()??{},a=()=>s||!!(i?.isMuted?.()??o().muted);function c(){if(!e){r=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=r?.context??new AudioContext,t=e.createGain(),t.gain.value=a()?0:.65,t.connect(r??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let p=n.getChannelData(0);for(let b=0;b<p.length;b++)p[b]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function h(){if(!e)return;let p=a()?0:.65*(r?1:o().volume??1);p!==l&&t.gain.setTargetAtTime(l=p,e.currentTime,.009)}function f(p,b=.09,g=.12,m="sine",d=0,v=0){if(!e||a()||g<=0)return;let x=e.currentTime+v,_=e.createGain(),S;if(m==="noise"){S=e.createBufferSource(),S.buffer=n;let A=e.createBiquadFilter();A.type=p>3e3?"highpass":"bandpass",A.frequency.value=p,S.connect(A).connect(_)}else S=e.createOscillator(),S.type=m,S.frequency.setValueAtTime(p,x),d&&S.frequency.exponentialRampToValueAtTime(d,x+b*.72),S.connect(_);_.gain.setValueAtTime(1e-5,x),_.gain.linearRampToValueAtTime(g,x+.004),_.gain.exponentialRampToValueAtTime(1e-5,x+b),_.connect(t),S.start(x),S.stop(x+b+.01)}function u(p,b=.12,g=0){let m=440*2**((p-69)/12);f(m,.95,b,"sine",0,g),f(m*2.003,.34,b*.32,"triangle",0,g),f(m*4.01,.11,b*.17,"sine",0,g)}return{piano:p=>i.piano(p,.8),unlock:c,play:f,note:u,update:h,muted:a,status:o,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():s=!s,h()},dispose(){t?.disconnect(),r||e?.close()}}}var Wt="#5c7a67",On="#f3ede2",jn="#766353",Bt="#b8563c",kn="#c6994b",ot="#2b2520",Dn="#6e4e37",jt=(i,e,t)=>Math.min(t,Math.max(e,i));function Ue(i,e,t,n,r,s,o=0){if(i.fillStyle=s,!o)return i.fillRect(e,t,n,r);i.beginPath(),i.roundRect(e,t,n,r,o),i.fill()}function it(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function At(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[r,s]of e)i.lineTo(r,s);i.stroke()}function nt(i,e,t,n,r=22,s=ot,o=500,a="left",c=!1,l=1200){i.font=o+" "+r+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=a,i.fillStyle=s,i.fillText(e,t,n,l)}function Si(i,e,t,n,r=jn,s="left",o=17){nt(i,e,t,n,o,r,600,s,!1)}function Bn(i,e,t,n,r){let s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),Ue(i,e-n,t-n,n*2,n*2,s)}function qo(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),Ue(i,0,0,1200,720,n)}function Gs(){return new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"})}function Du(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function Tn(i,e,t,n,r,s=ot,o="left",a=1200){i.font="bold "+r+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=o,i.fillStyle=s,i.fillText(e,t,n,a)}function Ln(i,e,t,...n){let r=i.createLinearGradient(0,e,0,e+t);return n.forEach((s,o)=>r.addColorStop(o/(n.length-1),s)),r}function Xo(i,e,t,n,r){Ue(i,e,t,n,r,Ln(i,t,r,"#935937","#673824","#925635","#562e1e"));for(let s=0;s<r;s+=2){let o=Math.sin(s*.31);At(i,Array.from({length:13},(a,c)=>[e+n*c/12,t+s+o*2*Math.sin(c*.72+s/20)]),s%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+o*.67)}}function zd(i,e,t){qo(i),Ue(i,0,79,1200,1,"#bfae95"),e.forEach((n,r)=>{let s=600+(r-(e.length-1)/2)*206;r===t&&Ue(i,s-80,75,160,5,Bt),nt(i,n,s,42,26,r===t?ot:jn,r===t?700:400,"center")})}function jo(i,e){Ue(i,0,80,1200,640,"#f3ede2e5"),Tn(i,e,600,365,70,ot,"center"),Si(i,"Restart to play again",600,445,Bt,"center",24)}var Vd=2*Math.PI;function Ix(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var qt=Ix(65536);function dr(i,e){let t=Math.floor(i),n=Math.floor(e),r=(n&255)*256,s=(n+1&255)*256,o=t&255,a=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(qt[r+o]*(1-i)+qt[r+a]*i)*(1-e)+(qt[s+o]*(1-i)+qt[s+a]*i)*e}function Dx(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),r=n.createImageData(e,t),s=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function o(a,c,l,h,f,u,p){a.save(),a.translate(c,l),a.rotate(f);let b=a.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((g,m)=>b.addColorStop(m/5,g)),Ue(a,0,-60,h,120,b,38);for(let g=0;g<360;g++){let m=26+qt[g+300]*(h-60),d=qt[g+128]*108-54,v=dr(m*.014,p+d*.061+u*.15)>.58&&g%4===0,x=[[m-14,d],[m,d+4],[m+qt[g+55]*33,d-2]];v&&Bn(a,m,d,29,"#ff480984"),At(a,x,v?g%3?"#ff5e0a":"#ffcb53":g%2?"#08050994":"#8e39182e",2+qt[g]*6)}for(let g=0;g<9;g++)a.beginPath(),a.ellipse(19,1,30-g*3,56-g*6,0,0,Vd),a.fillStyle=g%2?"#160907":"#2b0b07",a.fill();a.restore()}return(a,c)=>{for(let f=0,u=0;f<t;f++)for(let p=0;p<e;p++){let b=p/e,g=1-f/t,m=dr(6*b,3*g-c*1.7)-.5,d=b*11+m*(g*3+.28),v=3*g-c*3,x=dr(d,v)+.45*dr(2*d,v*2.5),_=dr(d+x,v+.6*m)+.5*dr(2*d+x*2,2*v)+.24*dr(5*d,v*5),S=1-Math.abs(b-.5)*1.64,w=jt((_*.65+.26*x+S*.39-g*1.04-.135)*Math.min(1,S*2),0,.999)*8,E=w|0;w-=E;for(let M=0;M<3;M++)r.data[u++]=s[E][M]*(1-w)+s[E+1][M]*w;r.data[u++]=255}n.putImageData(r,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),Ue(n,0,t*.8,e,t*.2+1,l),a.drawImage(i,0,0,1200,720),o(a,281,560,797,-.071,c,30),o(a,34,512,704,.221,c,20),o(a,591,645,610,-.286,c,10);for(let f=0;f<360;f++){let u=1200*qt[2*f],p=652+74*qt[2*f+1],b=qt[f+153]*8;it(a,u,p,b,f%4?"#2b0c06":"#fe4a08"),f%6===0&&Bn(a,u,p,25+13*Math.sin(c*4+f),"#ff6609e0")}a.globalCompositeOperation="lighter",a.globalAlpha=.46,a.drawImage(i,0,365,1200,365),a.globalAlpha=1;for(let f=0;f<128;f++){let u=(c*(.17+qt[f]*.41)+qt[f+211])%1,p=100+qt[f+431]*1e3+Math.sin(u*14+f)*25,b=703-710*u;a.globalAlpha=1-u,Bn(a,p,b,12,"#ff621a9a"),At(a,[[p,b],[p+1,b+11*qt[f+10]]],"#ffb03e",1+3*qt[f])}a.globalAlpha=1,a.globalCompositeOperation="source-over";let h=a.createRadialGradient(600,420,285,600,420,679);h.addColorStop(0,"transparent"),h.addColorStop(1,"#100205bd"),Ue(a,0,0,1200,720,h)}}function Lx(i,e,t,n,r){qo(i,"#fff1d0","#d8b483"),i.save(),i.translate(886,318),it(i,0,0,215,"#201917");for(let a=84;a<211;a+=4)i.beginPath(),i.arc(0,0,a,0,Vd),i.strokeStyle="#836d5d84",i.lineWidth=1,i.stroke();let s=i.createConicGradient(.3,0,0);[0,.5,1].forEach(a=>{s.addColorStop(a,"#f6c9a057"),a<1&&(s.addColorStop(a+.08,"transparent"),s.addColorStop(a+.44,"transparent"))}),it(i,0,0,212,s),it(i,0,0,79,Bt),i.rotate(e*1.1),it(i,0,0,15,ot),Si(i,"33 \u2153",0,44,ot,"center"),i.restore(),Tn(i,"Jazz",54,207,126),nt(i,r?"Now playing":"Paused",62,327,28,Bt,600),nt(i,n||"",56,392,45,ot,500,"left",!1,548);let o=[];for(let a=0;a<560;a++){let c=t?t[Math.floor(a*t.length/560)]-128:0;o.push([56+a*1.94,610+c*.65])}At(i,o,Wt,3)}function Ux(i,e){Ue(i,0,0,1200,720,Ln(i,0,720,"#57382c","#cc895c","#f3cb94","#a46540")),Bn(i,960,222,155,"#ffe0b4aa"),it(i,960,222,77,"#fff3d7");for(let t=0;t<3;t++)for(let n=0;n<35;n++){let r=n*52-22*t,s=510+t*72-170*qt[n+t*51];n===15&&t===0&&(s=247,Ue(i,r+9,s-32,32,38,"#7a5445"),Ue(i,r+22,s-92,5,75,"#7a5445")),Ue(i,r,s,51,720-s,["#7a5445","#4d4239","#2f302b"][t]);for(let o=0;o<29;o++)qt[n*41+o+t]>.74&&Ue(i,r+7+o%4*10,s+13+17*Math.floor(o/4),4,7,"#ffdc96b3")}for(let t=0;t<235;t++)it(i,1200*qt[t]+18*Math.sin(t+e),(qt[t+570]*720+e*(27+qt[t+70]*75))%720,1+qt[t+625]*2.8,"#ffffffad");Tn(i,Gs(),60,152,117,On),nt(i,new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"}),66,252,40,On)}function Hd({cfg:i,sound:e,audio:t,onTvModeChange:n}){let r=Dx(),s=0,o,a,c,l=0;function h(){s=(s+1)%4,n?.(!!s)}function f(p,b,g){b.color.set([0,16740910,16748423,16763783][s]),b.intensity=s===1?.34+.14*dr(1,p*11):s?.18:0,s===1&&p>l&&g>0&&(l=p+.03+Math.random()*.12,t.play(380,.44,.06*g,"noise"),t.play(1300+Math.random()*2400,.02+Math.random()*.09,.14*g*Math.random(),"noise"))}function u(p,b){if(s===1&&r(p,b),s===2){let g=e?.getAnalyser?.();g!==o&&(o=g,a=g?new Uint8Array(g.frequencyBinCount):null,c=g?.getByteTimeDomainData?new Uint8Array(g.fftSize):null),c&&g.getByteTimeDomainData(c),g&&g.getByteFrequencyData(a);let m=t.status();Lx(p,b,c,m.title??i.audio?.playlist?.[m.track]?.title,m.playing??!!g)}s===3&&Ux(p,b)}return{cycle:h,draw:u,update:f,get channel(){return s},state:()=>({channel:s,peak:a?.reduce((p,b)=>Math.max(p,b),0)??0,forecast:!1})}}var Xi=Math.PI,Lu=10,Uu=.414,Nx=-.52,Nu=[[159,252],[336,252],[248,349]],Gd=[[93,433,151,550],[403,433,345,550]],Yo=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*Xi/48),255-171*Math.sin(t*Xi/48)];Yo.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)Yo.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;Yo.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var Wd=[179,249,319],qd=[142,354],Xd=["ArrowDown","Space"],jd=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function Jd(i){let e,t,n,r,s,o,a,c,l,h,f,u,p,b,g,m,d,v,x,_,S;function A(){e=503,t=604,n=r=h=0,c=!0,l=!1,u=[!1,!1,!1],f=1}function w(){s=0,o=1,a=!1,g=[Uu,Uu],m=[!1,!1],d=[0,0],p=[0,0,0],b=[0,0],v={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},x=S=0,A()}w();function E(L){if(L==="KeyR")return w();a||(c&&Xd.includes(L)&&(l=!0),jd.forEach((H,N)=>{H.includes(L)&&(d[N]=.075)}))}function M(L){i.play(L,.65,.17),i.play(L*2.74,.24,.047),i.play(950,.038,.16,"noise")}function y(L,H,N,I,O,V,W=0,J=0){let we=N-L,Ne=I-H,De=jt(((e-L)*we+(t-H)*Ne)/(we*we+Ne*Ne||1),0,1),le=e-L-De*we,Z=t-H-De*Ne,k=Math.hypot(le,Z);if(k>=Lu+O)return!1;let G=le/(k||1),me=Z/(k||1);e+=G*(Lu+O-k),t+=me*(Lu+O-k);let Q=G*(n+W*De*Ne)+me*(r-W*De*we);if(Q>=0)return!1;let Se=-(1+V)*Q+J;return n+=G*Se,r+=me*Se,Q<-18}function C(L,H){let N=g.map((V,W)=>{let J=jd[W].some(we=>H.has(we))||d[W]>0;return d[W]-=L,J!==m[W]&&(i.play(J?1300:800,.046,.25,"noise"),i.play(J?242:172,.081,.15,"triangle",69),m[W]=J),g[W]=jt(V+(J?-15:10)*L,Nx,Uu),(g[W]-V)/L*(W?-1:1)});if(a)return;if(c){if(!l)return;if(Xd.some(V=>H.has(V))){h=Math.min(1,h+L*1.18),t=604+h*39;return}c=l=!1,x=985+h*440,r=-x,h=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let I=t;r+=850*L;let O=Math.min(1-.085*L,1550/Math.hypot(n,r));n*=O,r*=O,e+=n*L,t+=r*L;for(let V of Yo)y(...V,4,.58);if(e>486&&t>604&&r>0){A();return}I<169&&t>=169&&Wd.forEach((V,W)=>{Math.abs(V-e)>35||u[W]||(v.rollover++,u[W]=!0,s+=250*f,M(660+W*110),u.filter(Boolean).length>=2&&(f=u.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Nu.forEach(([V,W],J)=>{p[J]-=L,y(V,W,V,W,36,.67,0,p[J]<=0?530:0)&&p[J]<=0&&(v.bumper++,p[J]=.19,s+=100*f,M([784,988,1175][J]))}),Gd.forEach((V,W)=>{b[W]-=L,y(...V,6,.64,0,b[W]<=0?390:0)&&b[W]<=0&&(v.sling++,b[W]=.15,s+=50*f,i.play(154,.13,.17,"triangle",52))}),qd.forEach((V,W)=>{let J=g[W],we=W?-1:1;y(V,609,V+we*87*Math.cos(J),609+87*Math.sin(J),10,.36,N[W])&&(v.flipper++,N[W]*we<0&&v.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),o===3?a=!0:(o++,A()))}function D(L,H){for(S+=L*360;S>=1;)C(1/360,H),S--}function P(L,H){if(!_){_=document.createElement("canvas"),_.width=1920,_.height=1152;let I=_.getContext("2d");I.scale(1.6,1.6),Ox(I)}L.drawImage(_,0,0,1200,720),L.save(),L.translate(330,0),L.lineCap="round",Yd(L,109,String(s).padStart(6,"0").slice(-6)),Yd(L,449,String(o)),Wd.forEach((I,O)=>Xs(L,I,168,u[O],10)),[2,3].forEach((I,O)=>{let V=211+74*O;Xs(L,V,485,f>=I,22),nt(L,I+"\xD7",V,486,20,f>=I?xn:Yt,700,"center")}),Nu.forEach(([I,O],V)=>Fx(L,I,O,V===2?wi:mr,p[V])),Gd.forEach(([I,O,V,W],J)=>{b[J]>0&&Bn(L,(I+V)/2,490,102,"#ffbd39"),At(L,[[I,O],[V,W]],b[J]>0?"#fff5af":mr,10);for(let[we,Ne]of[[I,O],[V,W]])Ws(L,we,Ne)}),qd.forEach((I,O)=>{L.save(),L.translate(I,609),L.scale(O?-1:1,1),L.rotate(g[O]);for(let[V,W,J]of[[4,"#43200e70",26],[1,xn,24],[0,mr,22],[-1,Yt,15]])At(L,[[0,V],[87,V]],W,J);Ws(L,0,0),L.restore()});let N=c?t+11:615;At(L,[[503,N],[503,692]],xn,7);for(let I=0;I<10;I++)At(L,[[493,N+(684-N)*I/10],[513,N+(684-N)*(I+.7)/10]],bn,3);Ue(L,489,N,28,10,mr,4);for(let I=0;I<6;I++)Xs(L,503,556-28*I,h*6>I||c&&!l&&Math.floor(H*5)%6===I,6);if(a)Ue(L,45,294,406,123,Yt,10),Tn(L,"Game over",248,337,50,xn,"center"),nt(L,"Restart to play again",248,385,22,mr,600,"center");else{it(L,e+3,t+5,12,"#4220057a");let I=L.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((O,V)=>I.addColorStop(V/5,O)),it(L,e,t,11,I),it(L,e-3,t-5,3,"white")}L.restore()}return{key:E,draw:P,update:D,state:()=>({x:e,y:t,vx:n,vy:r,score:s,ball:o,over:a,ready:c,charge:h,launchSpeed:x,mult:f,lights:[...u],angles:[...g],hits:{...v}})}}var Yt="#fff0cb",xn="#372219",mr="#a93626",wi="#30594b",bn="#ca9448";function qs(i,e,t){At(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function pr(i,e,t,n,r,s=4){qs(i,Array.from({length:2*s},(o,a)=>{let c=a*Xi/s,l=a%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),r)}function Ws(i,e,t){it(i,e,t+1,7,xn),it(i,e,t,6,Ln(i,t-6,12,Yt,bn,"#845026")),At(i,[[e-3,t+2],[e+3,t-2]],xn,1.3)}function Xs(i,e,t,n,r){it(i,e,t,r+3,bn),it(i,e,t,r+1,xn),it(i,e,t,r,Ln(i,t-r,2*r,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Bn(i,e,t,r*3.3,"#ffcf45cc"),it(i,e-r*.25,t-r*.48,r*.19,"#fff8d586")}function Yd(i,e,t){Ue(i,e-5,10,t.length*37+7,55,xn,6);for(let n=0;n<t.length;n++){let r=e+n*37;Ue(i,r,14,34,47,Ln(i,14,47,"#a38960",Yt,"#fff9de","#e8d3a5","#846340"),3),nt(i,t[n],r+17,39,38,xn,700,"center",!0),Ue(i,r,38,34,1,"#31160844")}}function Fx(i,e,t,n,r){let s=r>0;it(i,e+2,t+6,41,"#45160d60");for(let[o,a]of[[40,xn],[38,bn],[36,Yt],[32,n],[26,xn],[24,bn],[21,s?"#fff9ae":Yt]])it(i,e,t,o,a);for(let o=0;o<12;o++)it(i,e+29*Math.sin(o*Xi/6),t+29*Math.cos(o*Xi/6),1.6,Yt);pr(i,e,t,18,n,8),Xs(i,e,t,!0,5),s&&Bn(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function Kd(i,e,t){i.save(),i.translate(e,0);for(let[r,s]of[[-8,bn],[-5,xn],[-2,Yt],[0,wi]])Ue(i,r,43+r,250-2*r,634-2*r,s,[125-r,125-r,22,22]);i.clip();let n=t?96:151;for(let r=0;r<32;r++){let s=o=>[n+760*Math.cos(o*Xi/16),231+760*Math.sin(o*Xi/16)];qs(i,[[n,231],s(r),s(r+.49)],"#ffffff0c")}it(i,n,231,88,bn),it(i,n,231,84,wi),it(i,n,231,79,"#efb851");for(let r=0;r<10;r++)Ue(i,n-79,228+r*8,158,1+r*.55,wi);for(let[r,s,o]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])pr(i,r,s,o,Yt);for(let r=0;r<3;r++)for(let s=0;s<10;s++){let o=s*34-12-r*7,a=330+r*78+Math.sin(s*23+r*4)*51;Ue(i,o,a,34,600-a,["#d3854b","#98452e","#5c3427"][r]),Ue(i,o+6,a-8,22,10,["#d3854b","#98452e","#5c3427"][r]);for(let c=0;c<18;c++)(c*47+s*7)%13<6&&Ue(i,o+5+c%3*9,a+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let r=0;r<2;r++){let s=37+r*128,o=380-145*r,a=31+r*44;for(let c=-1;c<=1;c+=2){let l=[];for(let h=0;h<26;h++){let f=h/25,u=s+c*170*f,p=o+12+(2*f-f*f)*(132+35*r);l.push([u,p]),h%2===0&&Ue(i,u,p,1.8,512-p-u*.27,Yt)}At(i,l,xn,6),At(i,l,Yt,2)}Ue(i,s-a/2,o,a,599-o,"#213e37");for(let c=0;c<3;c++)Ue(i,s-a/2-3,o+6*c,a+6,3,bn);for(let c=-1;c<=1;c+=2){let l=s+a*c*.21;qs(i,[[l-a*.14,501],[l-a*.14,o+61],[l,o+31],[l+a*.14,o+61],[l+a*.14,501]],"#de8b45")}}At(i,[[0,510],[250,443]],xn,19),At(i,[[0,501],[250,434]],bn,4)}else for(let[r,s]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){Ue(i,101-s/2,r,s,588-r,"#213e37"),Ue(i,101-s/2,r,s*.35,588-r,"#497160");for(let o=1;o<s/7;o++)Ue(i,101-s/2+o*7,r+6,1.5,Math.min(50,582-r),bn)}Ue(i,0,576,250,110,wi);for(let r=0;r<38;r++)Ue(i,r*79%238,580+r*23%75,14+13*Math.cos(r),2,r%3?bn:Yt,1);i.restore()}function Ox(i){Xo(i,0,0,1200,720),Kd(i,38,!1),Kd(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){Ue(i,e-10,0,20,720,Ln(i,0,720,bn,Yt,bn)),Ue(i,e-8,0,16,720,xn);for(let t=0;t<16;t++)Xs(i,e,22+t*45,t%3!==1,5)}Ue(i,0,73,540,647,xn,10),Ue(i,6,78,528,635,Ln(i,78,635,"#edcf91",Yt,"#f1cf93"),8),nt(i,"SCORE",54,39,20,Yt,700,"center"),nt(i,"BALL",397,39,20,Yt,700,"center"),Ws(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*Xi/18),349+223*Math.sin(n*Xi/18)];qs(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Nu)it(i,e,t,57,bn),it(i,e,t,55,Yt),pr(i,e,t,52,e===248?mr:wi,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let r=8*n;At(i,[[t(124+r),301],[t(83+r),378],[t(18+r),442]],[wi,bn,mr][n],6)}for(let n=0;n<3;n++)pr(i,t(40+n*24),532+n*13,10,wi);qs(i,[[t(155),433],[t(169),510],[t(97),550]],wi),pr(i,t(142),502,18,Yt),qs(i,[[t(225),567],[t(225),690],[t(52),690]],wi);for(let n=0;n<3;n++)pr(i,t(189-n*35),627+n*17,10,Yt);for(let n=0;n<5;n++)Xs(i,t(201),404+25*n,n%2===0,6)}pr(i,248,241,28,bn,8),pr(i,248,241,15,mr),Ue(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)At(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],Yt,4);for(let[e,t]of[[13,"#491a0a50"],[10,xn],[8,bn],[3,"#ffe3a1"]])for(let[n,r,s,o]of Yo)At(i,[[n,r],[s,o]],t,e);for(let e of[68,428])for(let t of[279,343])Ws(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Ws(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Ws(i,e,t)}function Zd(i,e,t,n){for(let[r,s,o]of[[56,"Score",e],[56+n/2,"Best",t]])nt(i,s,r,405,23,jn),Tn(i,o,r,464,59,ot,"left",n/2-10);for(let r of[357,521])Ue(i,56,r,n,1,"#bba98b")}var $d=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],Fu=[-1,0,1,0],Ou=[0,-1,0,1];function Qd(i){let e=Du("snake"),t=26,n=20,r,s,o,a,c,l,h,f,u=!0;function p(){let v=[];for(let x=0;x<t*n;x++)r.includes(x)||v.push(x);a=v[Math.floor(Math.random()*v.length)],v.length||(h=!0)}function b(){r=Array.from({length:7},(v,x)=>t*10+12-x),o=[],s=2,l=h=!1,f=c=0,p()}b();function g(v){if(v==="KeyR")return b();if(v==="KeyB"){u=!u;return}if(h)return;let x=$d.indexOf(v);v==="Space"&&(l=!l),!(x<0)&&(l=!0,(o.at(-1)??s)%2!==x%2&&o.length<2&&o.push(x))}function m(v){if(!l||h)return;f+=v;let x=Math.max(.065,.153-c*55e-5);for(;f>=x&&!h;){f-=x,s=o.shift()??s;let _=r[0]%t+Fu[s],S=Math.floor(r[0]/t)+Ou[s],A=(S+n)%n*t+(_+t)%t;if(!u&&(_<0||_>=t||S<0||S>=n)||r.slice(0,-1).includes(A)){h=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}r.unshift(A),A===a?(c+=10,e(c),p(),i.play(790,.15)):r.pop()}}function d(v,x,_){let S=w=>451+w%t*28,A=w=>134+Math.floor(w/t)*28;v.save(),_?(nt(v,"Score   "+c,258,119,26,ot,600),nt(v,u?"Wrap edges":"Solid walls",938,119,26,Wt,600,"right"),v.translate(-201,40),v.scale(1,.96)):(Tn(v,"Snake",50,225,98),nt(v,"Collect the apples.",56,301,27,jn),Zd(v,c,e(),314),nt(v,u?"Wrap edges":"Solid walls",56,615,25,ot,600),Ue(v,295,595,74,40,u?Wt:"#c7b9a2",20),it(v,u?349:315,615,15,"#fffaf2")),Ue(v,431,113,740,574,u?"#b9b297":Dn,13),Ue(v,435,117,732,566,"#efe9da",10);for(let w=0;w<t*n;w++)(w%t+Math.floor(w/t))%2&&Ue(v,S(w)-14,A(w)-14,28,28,"#886c4510");if(a!=null){let w=S(a),E=A(a);it(v,w,E,11+Math.sin(x*5),Bt),it(v,w-4,E-3,2.5,"#ffcf9f"),At(v,[[w,E-9],[w+4,E-16]],Dn,2),v.fillStyle=Wt,v.beginPath(),v.ellipse(w-3,E-13,6,2.7,.55,0,Math.PI*2),v.fill()}r.forEach((w,E)=>{let M=S(w),y=A(w);if(Ue(v,M-13,y-13,26,26,E?"hsl(146 19% "+(34+E/r.length*23)+"%)":"#284b38",E?6:11),!E)for(let C of[-1,1])it(v,M+Fu[s]*6+C*Ou[s]*6,y+Ou[s]*6+C*Fu[s]*6,2.9,On)}),v.restore(),h&&jo(v,r.length===t*n?"Grid full":"Game over")}return{key:g,draw:d,update:m,tap(v,x){v>262&&v<400&&x>570&&g("KeyB")},state:()=>({head:r[0],dir:s,fruit:a,score:c,best:e(),wrap:u,over:h,running:l})}}function ep(i){let e=Du("merge"),t,n,r,s,o,a,c;function l(){let p=t.flatMap((b,g)=>b?[]:[g]);o=p[Math.floor(Math.random()*p.length)],t[o]=Math.random()<.9?2:4}function h(){t=Array(16).fill(0),n=c=0,r=!1,s=[],a=1,l(),l()}h();function f(p){if(p==="KeyR")return h();let b=$d.indexOf(p);if(b<0||r)return;let g=Array(16).fill(0),m=[],d=0;for(let v=0;v<4;v++){let x=A=>{let w=b<2?A:3-A;return b%2?v+w*4:w+v*4},_=[0,1,2,3].map(x).filter(A=>t[A]),S=0;for(;_.length;){let A=_.shift(),w=x(S++);g[w]=t[A],m.push({from:A,to:w,v:t[A]}),t[_[0]]===t[A]&&(m.push({from:_.shift(),to:w,v:t[A]}),g[w]*=2,d+=g[w])}}m.every(v=>v.from===v.to)||(a=0,s=m,t=g,c++,n+=d,e(n),l(),i.play(d?380+Math.log2(d)*55:190,.14,.09,"triangle"),r=t.every((v,x)=>v&&v!==t[x+4]&&(x%4===3||v!==t[x+1])))}function u(p,b,g){p.save(),g?(nt(p,"Score   "+n,317,117,26,ot,600),nt(p,"Best   "+e(),883,117,26,Wt,600,"right"),p.translate(-250,45),p.scale(1,.96)):(Tn(p,"2048",51,211,132,Dn),nt(p,"Slide matching tiles together.",56,301,27,jn),Zd(p,n,e(),413),nt(p,t.some(x=>x>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,Wt,600)),Ue(p,553,108,594,584,"#a18a72",20),Ue(p,553,108,594,579,"#b59e85",20);let m=x=>637+x%4*142,d=x=>184+Math.floor(x/4)*142;function v(x,_,S,A=1){let w=Math.log2(S),E=S?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",Wt,"#355649",Dn,"#843e25","#633125",ot][w]??ot:"#d3c1a9";Ue(p,x-66*A,_-63*A,132*A,132*A,S?"#72533c99":"#a78d72",12),Ue(p,x-66*A,_-66*A,132*A,132*A,E,12),S&&(Ue(p,x-58*A,_-65*A,116*A,2,"#fff7",1),nt(p,S,x,_+4,(S>999?43:S>99?53:66)*A,w>3?"#fff7e7":ot,700,"center"))}for(let x=0;x<16;x++)v(m(x),d(x),0);if(a<.122){let x=1-(1-a/.122)**3;for(let _ of s)v(m(_.from)*(1-x)+m(_.to)*x,d(_.from)*(1-x)+d(_.to)*x,_.v)}else t.forEach((x,_)=>{x&&v(m(_),d(_),x,_===o?Math.min(1,.45+(a-.122)*6):1)});p.restore(),r&&jo(p,"No moves left")}return{key:f,update(p){a+=p},draw:u,state:()=>({score:n,best:e(),cells:[...t],over:r,moves:c})}}function tp(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});Tn(i,"New York",64,209,60),nt(i,Gs(),61,330,95,Dn,500,"left",!0),nt(i,e,67,439,31,jn),Ue(i,67,553,421,3,Bt),Ue(i,605,161,525,481,"#77503320",8),Ue(i,600,154,525,481,Ln(i,154,481,"#fffcf3","#fff9e8"),8),Ue(i,786,137,151,38,"#dfc59299"),Tn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let r=344+t*91;Ue(i,650,r+37,427,1,"#cfbea0"),it(i,667,r,6,[Bt,Wt,kn][t]),nt(i,n,696,r,27,ot)}}var kx=[Bt,"#ce7950",kn,Wt,"#39584b"],np=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],Yc="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),ku=i=>Yc[i%12]+(Math.floor(i/12)-1);function ip(i){let e=!1,t=104,n=-1,r=0,s=0,o=[0,0],a=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],h=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function f(m,d=0){m===0&&i.play(156,.37,.55*c,"sine",36,d),m===1&&(i.play(1700,.22,.42*c,"noise",0,d),i.play(196,.12,.24*c,"triangle",125,d)),m===2&&i.play(6400,.083,.21*c,"noise",0,d),m===3&&np[s%4].forEach(v=>i.note(v,.129*c,d))}function u(m){let[d,v]=o;m==="Space"?(e=!e,r=i.now,n=-1,s=0):m==="Minus"||m==="Equal"?t=jt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(h[v][d]^=1,h[v][d]&&f(v)):m.startsWith("Arrow")&&(o=[(d+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(v+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],a=!0)}function p(m,d){if(d<204&&m>930)return u("Space");if(d<202&&m>=655&&m<=914)return u(m<775?"Minus":"Equal");d>=340&&d<660&&m>=202&&m<1162&&(o=[Math.floor((m-202)/60),Math.floor((d-340)/80)],u("Enter"),a=!1)}function b(m){if(c=m,!!e)for(r<i.now-.15&&(r=i.now);r<=i.now+.032;)n===15&&s++,n=(n+1)%16,h.forEach((d,v)=>{d[n]&&f(v,Math.max(0,r-i.now))}),r+=15/t}function g(m,d){Ue(m,0,80,1200,640,Ln(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let x=80;x<720;x+=2)Ue(m,0,x,1200,1,x%6?"#ffffff1a":"#3628150d");for(let x of[0,1170])Xo(m,x,80,30,640);for(let x of[53,1147])for(let _ of[106,696])it(m,x,_,8,jn),it(m,x,_-1,6,On),At(m,[[x-4,_+2],[x+4,_-4]],jn,2);for(let x=0;x<2;x++){let _=196+x*260;Ue(m,_-120,119,240,157,ot,11),Ue(m,_-112,127,224,141,Ln(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let S=(w,E)=>[_+E*Math.sin(w),283-E*Math.cos(w)];for(let w=0;w<=40;w++){let E=(w-20)*.037;At(m,[S(E,122),S(E,w%5?128:134)],w>30?Bt:ot,2)}nt(m,"VU",_,221,20,jn,700,"center");let A=e?.23+.12*Math.sin(d*18+x)+.57*h[x][Math.max(0,n)]:0;At(m,[[_,266],S(-.74+1.46*A,126)],Bt,3),Ue(m,_-22,251,44,17,ot,6)}let v=(x,_,S,A)=>{Ue(m,x,129,_,69,ot,9),Ue(m,x+2,131,_-4,60,A,7),Ue(m,x+7,133,_-14,3,"#ffffff80",2),nt(m,S,x+_/2,163,27,A===On?ot:On,700,"center")};v(661,55,"\u2212",On),v(858,55,"+",On),nt(m,t,788,152,42,ot,700,"center",!0),Si(m,"BPM",788,187,jn,"center"),v(946,180,e?"Stop":"Play",e?Bt:"#425f4f"),nt(m,["Cmaj7","Am7","Fmaj7","G7"][s%4],668,251,28,ot,600),nt(m,"Bar "+(s+1),1121,251,23,ot,500,"right"),Ue(m,57,295,1086,2,"#72695777"),l.forEach((x,_)=>{let S=346+_*80;it(m,65,S+34,6,e&&h[_][n]?"#ffb02c":Dn),nt(m,x,81,S+35,24,ot,600),h[_].forEach((A,w)=>{let E=205+w*60;_||(w===n&&Bn(m,E+27,321,32,"#ffae23"),Si(m,String(w+1),E+27,321,w===n?Bt:ot,"center",19)),a&&o[0]===w&&o[1]===_&&Ue(m,E-3,S-3,60,74,Bt,10),Ue(m,E,S,54,68,"#42382f",8),Ue(m,E+2,S+1,50,65,A?"#ad5923":"#928571",6);let M=w===n;Ue(m,E+2,S+1,50,59,Ln(m,S,59,...A?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),Ue(m,E+13,S+11,28,6,M?"#fff5c0":A?"#9c461c":"#b6a890",3),M&&Bn(m,E+27,S+13,35,"#ffb339e0")})});for(let x=0;x<4;x++)Ue(m,206+x*240,674,232,5,[Bt,kn,Wt,Dn][x],2)}return{key:u,tap:p,update:b,draw:g,get animated(){return e},state:()=>({playing:e,bpm:t,step:n,bar:s,pattern:h.map(m=>m.join(""))})}}function rp(i){let e=[],t=[],n=0;function r(u,p=1){if(Number.isFinite(u)&&(u=jt(Math.round(u),0,127),e=e.filter(b=>b.m!==u),p>0)){let b={m:u,v:Math.min(1,p),t:n};e.push(b),t.push(b),t=t.slice(-14)}}function s(){let u=Array.from(new Set(e.map(p=>p.m%12)));for(let p of u)for(let[b,g]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(u.length===g.length&&g.every(m=>u.includes((p+m)%12)))return Yc[p]+b;return e.map(p=>ku(p.m)).join("  ")}let o=[],a=0;for(let u=48;u<=83;u++){let p=Yc[u%12].length>1;o.push({m:u,black:p,x:54+52*a-(p?16:0),w:p?31:49,h:p?106:172}),p||a++}o.sort((u,p)=>u.black-p.black);function c(u){i.piano(u),r(u)}function l(u,p){let b=o.findLast(g=>u>=g.x&&u<g.x+g.w&&p>=495&&p<495+g.h);b&&c(b.m)}function h(u){let p=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(u);p>=0&&np[p].forEach(b=>c(b+12))}function f(u,p){Tn(u,s()||"Piano",51,204,81,ot,"left",730),nt(u,e.map(g=>ku(g.m)).slice(-5).join("  "),1148,208,28,Wt,600,"right");for(let g=0;g<5;g++)Ue(u,57,329+22*g,1085,2,"#958670");nt(u,"4",72,351,45,kn,600),nt(u,"4",72,396,45,kn,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(g=>({m:g}))).forEach(({m:g,t:m,v:d},v)=>{let x=163+v*71,_=Math.floor((g-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][g%12],S=jt(440-_*11,306,462),w=m!=null&&n-m<1.3?Bt:ot;(S>=439||S<=307)&&Ue(u,x-23,S-1,46,2,jn),Yc[g%12].length>1&&nt(u,"\u266F",x-32,S,22,kn),u.beginPath(),u.ellipse(x,S,14,10,-.4,0,Math.PI*2),u.fillStyle=w,u.fill(),Ue(u,x+(S<370?-13:10),S,3,S<370?52:-52,w)}),Ue(u,48,489,1104,185,Dn,8);for(let g of o){let m=e.find(d=>d.m===g.m);Ue(u,g.x,495,g.w,g.h,m?g.black?Bt:kn:g.black?ot:"#fffaf0",6),m&&it(u,g.x+g.w/2,495+g.h-18,6*m.v,ot),g.m%12===0&&Si(u,ku(g.m),g.x+24,635,ot,"center")}}return{notify:r,key:h,tap:l,draw:f,get animated(){return e.length>0||n-t.at(-1)?.t<1.35},update(u){n+=u,e=e.filter(p=>n-p.t<1.35)},state:()=>({active:e.map(u=>u.m),chord:s(),notes:t.map(u=>u.m)})}}function Bu(i,e=!1){let t,n,r,s,o,a,c,l,h,f,u,p,b,g,m,d,v,x=()=>b>0?244:158;function _(){t=e?600:o,n=e?400:627,r=e?495:203,s=e?177:-391,g=!1,d=[],f=0}function S(){o=e?400:600,a=400,c=null,l=b=v=0,h=e?0:3,m=!1,p=[],u=Array.from({length:e?0:60},(D,P)=>({x:50+P%12*92,y:186+Math.floor(P/12)*43,row:Math.floor(P/12),alive:!0})),_()}S();function A(D){if(D==="KeyR")return S();if(!m){if(D==="Space"){g=!g;return}D.startsWith("Arrow")&&(c=null,o+=(["ArrowLeft","ArrowUp"].includes(D)?-1:1)*21,w())}}function w(){o=e?jt(o,189,611):jt(o,39+x()/2,1161-x()/2)}function E(D,P){c=e?P:D}function M(D,P){v+=D;let L=Number(P.has("ArrowRight")||P.has("ArrowDown"))-Number(P.has("ArrowLeft")||P.has("ArrowUp"));if(o+=L?L*D*724:c!=null?jt(c-o,-1400*D,1400*D):0,b-=D,w(),!g||m){!e&&!m&&(t=o);return}let H=t,N=n;if(t+=r*D,n+=s*D,e){let I=r>0?n+s*jt((1110-t)/r,0,.28):400;a=jt(a+jt(I+Math.sin(v*5)*38-a,-355*D,355*D),189,611),(n<125||n>675)&&(n=jt(n,125,675),s=-s);let O=r<0,V=O?o:a;(O?H>=90&&t<=90:H<=1110&&t>=1110)&&Math.abs(n-V)<82&&(r=(O?1:-1)*Math.min(940,Math.abs(r)*1.055),s=(n-V)*6.8,i.play(O?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?h++:l++,i.note(t<20?43:70),_(),m=Math.max(l,h)>=5);return}if((t<48||t>1152)&&(r=-r,t=jt(t,48,1152)),n<175&&(s=Math.abs(s),n=175),s>0&&N<=633&&n>=633&&Math.abs(t-o)<x()/2+8){let I=(t-o)/x()*2.07,O=Math.min(690,Math.hypot(r,s)+10);r=Math.sin(I)*O,s=-Math.cos(I)*O,f=0,i.play(264)}if(n>708){h--,b=0,p=[],_(),m=!h;return}for(let I of u)if(I.alive&&t>I.x-9&&t<I.x+98&&n>I.y-9&&n<I.y+45){if(I.alive=!1,N<=I.y-9||N>=I.y+45?s=-s:r=-r,l+=10*++f,i.note(60+[0,3,5,7,10,12,15,17][(f-1)%8]),!u.some(O=>O.alive)){m=!0,g=!1;return}(l===10||Math.random()<.16)&&p.push({x:I.x+44,y:I.y+38});break}p=p.filter(I=>(I.y+=182*D,I.y>=635&&I.y<665&&Math.abs(I.x-o)<x()/2+13?(b=9,i.note(81),!1):I.y<670))}function y(D,P){for(let L=D;L>0;L-=1/160)M(Math.min(L,1/160),P);g&&(d.push([t,n]),d.length>10&&d.shift())}function C(D,P){D.save();let L=e?110:164;if(Xo(D,31,L-7,1138,710-L),Ue(D,38,L,1124,696-L,e?"#ece2cc":"#e4ceb0",9),e){for(let H=118;H<690;H+=34)Ue(D,598,H,4,17,"#b39f7d");Si(D,"YOU",300,156,Wt,"center",21),Si(D,"CPU",900,156,Bt,"center",21),nt(D,l,300,246,106,Wt,600,"center",!0),nt(D,h,900,246,106,Bt,600,"center",!0);for(let[H,N,I]of[[62,o,Wt],[1120,a,Bt]])Ue(D,H,N-73,18,146,I,9)}else{nt(D,"Score   "+l,48,120,26,ot,600),nt(D,"Combo   \xD7"+f,600,120,24,Dn,600,"center");for(let H=0;H<3;H++)it(D,1064+H*36,120,10,H<h?Bt:"#c9bca7");for(let H of u)H.alive&&(Ue(D,H.x,H.y,87,35,kx[H.row],8),Ue(D,H.x+6,H.y+4,75,4,"#ffffff70",3),Ue(D,H.x+3,H.y+28,81,6,"#4824164d",3));for(let H of p)it(D,H.x,H.y,17,kn),nt(D,"+",H.x,H.y,27,ot,700,"center");Ue(D,o-x()/2,643,x(),18,b>0?kn:Wt,9),b>0&&Ue(D,o-x()/2,665,x()*b/9,3,kn)}d.forEach(([H,N],I)=>it(D,H,N,I*.94,"#7c402018")),it(D,t,n+3,13,"#5e3b2540"),it(D,t,n,12,ot),it(D,t-3,n-4,3,On),D.restore(),m?jo(D,e?l>h?"You win":"CPU wins":h?"Stage clear":"Game over"):g||Si(D,"Tap or press Space",600,538,Dn,"center",23)}return{key:A,pointer:E,draw:C,update:y,tap(D,P){E(D,P),g||A("Space")},state:()=>({running:g,over:m,x:t,y:n,pad:o,ai:a,score:l,lives:h,combo:f,wide:b>0,bricks:u.filter(D=>D.alive).length})}}var zu=["Daylight","Golden hour","Tree lights","Lights out"];function sp(i,e){let t=0,n=!1,r=!1;function s(c){r||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function o(c=!1){s(t/2),r=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:zu[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function a(c,l,h){s(h),qo(c),nt(c,"Lighting",62,87,39,Dn,600),Tn(c,zu[t],54,216,92,ot,"left",655),nt(c,Gs(),62,334,51,Wt);for(let f=0;f<3;f++){let u=104+f*87,p=91+f*38;At(c,[[935-p,u+134],[935,u],[935+p,u+134]],Wt,14)}for(let f=0;f<15;f++){let u=935+Math.sin(f*23)*(f*8),p=125+18*f;n&&Bn(c,u,p,41,"#ffb233be"),it(c,u,p,9,n?kn:"#587370")}["Room preset","Christmas tree"].forEach((f,u)=>{let p=56+u*553,b=u?n:t===1||t===2;Ue(c,p,476,533,186,"#fffaf0",31),nt(c,f,p+38,531,41,ot,600),nt(c,u?b?"On":"Off":"Next preset  \u2192",p+38,609,34,Dn),u&&(Ue(c,p+367,574,124,64,b?Wt:"#d8cdbc",32),it(c,p+(b?458:400),606,23,On))})}return{cycle:o,draw:a,state:()=>({mode:t,preset:zu[t],tree:n})}}var op=Object.fromEntries(Object.entries(kd).map(([i,e])=>[i,{...e,id:i}])),Kr={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},Bx={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},zx={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},Vx={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},js=i=>new z(...i);function Hx(i,e,t){let n=e;e.traverse(f=>{f.isMesh&&(f.name===i.name||f.name===vt.sanitizeNodeName(i.name))&&(n=f)});let r=document.createElement("canvas");r.width=i.id==="tablet"?960:1536,r.height=Math.round(r.width*i.height/i.width);let s=r.getContext("2d",{alpha:!1});s.scale(r.width/1200,r.height/720);let o=new To(r);o.colorSpace=It,o.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let a=new Lt(new li(i.width,i.height),new mn({map:o,toneMapped:!1}));a.geometry.computeBoundingBox(),a.name="NYC.display."+i.id,a.userData.screenId=i.id,a.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=js(i.right).normalize(),l=c.clone().cross(js(i.up)).normalize(),h=l.clone().cross(c);return a.matrix.makeBasis(c,h,l).setPosition(js(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),a.matrix.premultiply(new Ke().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),a.matrixAutoUpdate=!1,n.add(a),a.updateWorldMatrix(!0,!1),{b:i,mesh:a,c:s,map:o,roomRoot:e,age:1/0,frames:0}}function Vu(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function ap({scene:i,camera:e,gl:t,cfg:n={},sound:r,onFocusChange:s,onTvModeChange:o,onLightAction:a}){let c=new AbortController,{signal:l}=c,h=Bd(r),f=new Map,u=Hd({cfg:n,sound:r,audio:h,bounds:op,onTvModeChange:o,signal:l}),p=sp(n,a),b={pinball:Jd(h),snake:Qd(h),merge:ep(h),breakout:Bu(h),pong:Bu(h,!0),sequencer:ip(h),piano:rp(h)},g=new Vi(16740389,0,1.7,2),m=new Set,d=new Map,v=new Nn,x=new Ke,_={t:0,timeOfDay:n.time??0},S=document.createElement("link");S.rel="stylesheet",S.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(S);let A=document.createElement("div");A.id="nyc-screen-focus",A.setAttribute("role","dialog"),A.setAttribute("aria-label","Screen controls");let w=new Br,E=new z,M=new $t,y=null,C=0,D,P,L=!1,H=!1,N=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,I=()=>y?Kr[y][1][C]:null,O=()=>b[I()];function V(){m.clear(),d.clear(),P=null}function W(){let{mesh:X,b:Y}=f.get(y);X.updateWorldMatrix(!0,!1),X.getWorldPosition(E),X.getWorldQuaternion(M),L=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(I());let ie={pinball:556,snake:754,merge:648}[I()],_e=innerHeight-(N()?innerHeight<550?116:204:119),Fe=jt(_e/innerHeight,.34,.9),Re=Math.min(Fe,.94*e.aspect*Y.height/Y.width*(L?1200/ie:1)),ae=Y.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*Re);e.position.set(0,0,ae).applyQuaternion(M).add(E),e.quaternion.copy(M),e.near=Math.max(.01,ae-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function J(){if(!y)return;Kr[y][2]=C,y=null,V(),A.remove(),e.position.copy(D.position),e.quaternion.copy(D.quaternion),e.near=D.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let X=f.get(D.id);X.age=1/0,X.map.generateMipmaps=!0,X.map.minFilter=an,s?.(null)}function we(X){V(),C=X,W(),le(),f.get(y).age=1/0}function Ne(X,Y){X=X?.userData?.screenId??X?.id??X;let ie=f.get(X);return!ie||H?!1:(h.unlock(),y&&J(),ie.age=1/0,X==="tv"?(u.cycle(),ie.mesh.material.visible=!!u.channel,u.channel||(g.intensity=0)):X==="tablet"?(p.cycle(Y&&Y.x>.5&&Y.y<.36),h.play(540)):(D={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:X},y=X,ie.map.generateMipmaps=N(),ie.map.minFilter=N()?an:Tt,document.pointerLockElement&&document.exitPointerLock(),s?.(X),document.body.append(A),we(X==="desktop"||X==="right"?1:0)),!0)}function De(X){if(X==="Escape")return J();let Y=Kr[y][0].length;if(X==="Tab")return Y>1&&we((C+1)%Y);if(X==="KeyM"&&I()!=="pinball"){h.toggle(),le();return}O()?.key(X)}function le(){let X=I();A.dataset.app=X,A.replaceChildren();function Y(R,T,$="",ce="div"){let xe=document.createElement(ce);return xe.className=T,xe.textContent=$,R.append(xe),xe}let ie=(R,T,$,ce="")=>{let xe=Y(R,ce,T,"button");return xe.type="button",$&&(xe.onclick=$,xe.ontouchend=K=>{K.preventDefault(),$()}),xe},_e=Y(A,"sf-bar sf-top");ie(_e,"\u2039   Back to Room",J,"sf-back"),["pinball","snake","merge","breakout","pong"].includes(X)&&ie(_e,"Restart",()=>De("KeyR"));let Fe=ie(_e,"",()=>{h.toggle(),le()},"sf-mute");Fe.setAttribute("aria-label",h.muted()?"Unmute":"Mute"),Fe.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(h.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let Re=Y(A,"sf-bar sf-bottom");Y(Re,"sf-hint",Bx[X]+" \xB7 Esc Exit");let ae=Y(Re,"sf-pad"),Pe=Y(Re,"sf-pad sf-actions");function Me(R,T){R.dataset.key=T,R.onpointerdown=$=>Z($,T)}if(["snake","merge","breakout","pong"].includes(X)){let R=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];X==="breakout"&&(R=[R[0],R[2]]),X==="pong"&&(R=[R[1],R[3]]),R.length===2&&(ae.style.gridTemplateColumns="repeat(2,60px)");for(let[T,$]of R){let ce=ie(ae,$);T==="ArrowDown"&&R.length===4&&(ce.style.gridColumn="2"),Me(ce,T)}}for(let[R,T]of zx[X]??[])Me(ie(Pe,T),R);!ae.children.length&&!Pe.children.length&&N()&&(Re.hidden=!0)}function Z(X,Y){X.preventDefault(),X.target.setPointerCapture(X.pointerId),d.set(X.pointerId,Y),m.add(Y),De(Y)}A.onlostpointercapture=X=>{let Y=d.get(X.pointerId);d.delete(X.pointerId),[...d.values()].includes(Y)||m.delete(Y)};function k(X){w.setFromCamera({x:X.clientX/innerWidth*2-1,y:1-X.clientY/innerHeight*2},e);let Y=w.intersectObject(f.get(y).mesh,!1)[0]?.uv;return Y?[1200*Y.x,720*(1-Y.y)]:null}A.onpointerdown=X=>{if(X.target!==A)return;let Y=k(X);if(!Y)return;let[ie,_e]=Y,Fe=Kr[y][0];if(I()==="pinball")return Z(X,ie>810&&ie<870&&b.pinball.state().ready?"Space":ie<578?"ArrowLeft":"ArrowRight");if(_e<=80){let Re=Math.floor((ie-600+Fe.length*103)/206);Re>=0&&Re<Fe.length&&we(Re);return}A.setPointerCapture(X.pointerId),P={id:X.pointerId,x:X.clientX,y:X.clientY},O()?.tap?.(ie,_e)},A.onpointermove=X=>{if(X.target!==A||!O()?.pointer)return;let Y=k(X);Y&&Y[1]>80&&O().pointer(...Y)},A.onpointerup=X=>{if(X.pointerId!==P?.id)return;let Y=X.clientX-P.x,ie=X.clientY-P.y;["merge","snake"].includes(I())&&Math.max(Math.abs(Y),Math.abs(ie))>15&&De(Math.abs(Y)>Math.abs(ie)?Y>0?"ArrowRight":"ArrowLeft":ie>0?"ArrowDown":"ArrowUp"),P=null};for(let X of["keydown","keyup"])window.addEventListener(X,Y=>{if(!y||Y.metaKey||Y.ctrlKey||Y.altKey)return;Y.stopImmediatePropagation(),Y.preventDefault();let ie=Vx[Y.code]??Y.code;X==="keyup"?m.delete(ie):Y.repeat||(m.add(ie),De(ie))},{capture:!0,signal:l});window.addEventListener("blur",V,{signal:l}),window.addEventListener("resize",()=>{y&&(W(),le())},{signal:l});function G(X){X.mesh.removeFromParent(),X.map.dispose(),X.mesh.geometry.dispose(),X.mesh.material.dispose(),X.b.id==="tv"&&g.removeFromParent()}function me(X,Y){if(!H){for(let ie of Object.values(op))if(ie.room===X){let _e=f.get(ie.id);if(_e?.roomRoot===Y)continue;_e&&G(_e);let Fe=Hx(ie,Y,t);f.set(ie.id,Fe),ie.id==="tv"&&(g.position.copy(js(ie.center)).addScaledVector(js(ie.right).cross(js(ie.up)),.31),g.position.y-=.21,Y.add(g),Fe.mesh.material.visible=!!u.channel)}}}function Q(X){let{c:Y,b:{id:ie}}=X;if(ie==="tv")u.draw(Y,_.t);else if(ie==="tablet")p.draw(Y,_.t,_.timeOfDay);else{let[_e,Fe,Re]=Kr[ie],ae=ie===y?C:Re,Pe=Fe[ae];_e.length&&zd(Y,_e,ae),Pe==="dashboard"?tp(Y,_):b[Pe].draw(Y,_.t,L&&y===ie)}X.map.needsUpdate=!0,X.age=0,X.frames++}function Se(X,Y=_.timeOfDay){if(!H){_.t+=X,_.timeOfDay=jt(Y,0,1),h.update(),y?W():e.updateMatrixWorld(),b.piano.update(X),y&&!["piano","sequencer"].includes(I())&&O()?.update(Math.min(X,.1),m);for(let[ie,_e]of f){_e.age+=X;let Fe=_e.mesh;Fe.material.color.setScalar(1.36-.58*_.timeOfDay),Fe.getWorldPosition(E);let Re=E.distanceTo(e.position),ae=Vu(Fe)?jt((5-Re)/3,0,1):0;ie==="desktop"&&b.sequencer.update(ae),ie==="tv"&&u.update(_.t,g,ae),ie===y&&Q(_e)}}}function Oe(){let X=!1;v.setFromProjectionMatrix(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[Y,ie]of f){if(Y===y||!ie.mesh.material.visible||!Vu(ie.mesh)||!v.intersectsObject(ie.mesh))continue;let _e=Kr[Y]?.[1][Kr[Y][2]];if(_e==="pinball"&&ie.age!==1/0)continue;let Fe=Y==="tv"?u.channel===3?1:18:_e==="sequencer"?18:_e==="dashboard"||Y==="tablet"?1:6;if(!(ie.age<1/Fe-.001)){if(_e==="sequencer"||_e==="piano"){let Re=b[_e].animated;if(!Re&&!ie.moving&&ie.age!==1/0)continue;ie.moving=Re}if((_e==="dashboard"||Y==="tablet")&&ie.age!==1/0){if(X)continue;X=!0}Q(ie)}}}function F(){return{focus:y,app:I(),muted:h.muted(),tv:u.state(),tablet:p.state(),screens:Object.fromEntries([...f].map(([X,Y])=>[X,Y.frames])),...Object.fromEntries(Object.entries(b).map(([X,Y])=>[X,Y.state()]))}}return{bindRoom:me,paintVisible:Oe,interact:Ne,exitFocus:J,isFocused:()=>!!y,update:Se,getState:F,pickables:()=>Array.from(f.values(),X=>X.mesh).filter(Vu),notifyPianoNote(X,Y){b.piano.notify(X,Y);let ie=f.get("laptop");ie&&(ie.age=1/0)},dispose(){H||(J(),H=!0,c.abort(),S.remove(),u.channel&&o?.(!1),f.forEach(G),f.clear(),h.dispose())}}}var Gx=`
varying vec3 pos, n, paint;
varying vec2 st;
void main(){
  mat4 m = modelMatrix * instanceMatrix;
  pos = (m * vec4(position,1.)).xyz;
  n = normalize(mat3(m) * normal);
  paint = instanceColor;
  st = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
}`,cp=`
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
`,lp=`
  gl_FragColor=vec4(rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Wx=cp+`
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
`+lp,qx=cp+`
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
`+lp;function Xx(i){let e=new Float32Array(i*i).fill(200);function t(c,l,h){let f=l.x-c.x,u=l.y-c.y,p=h.x-c.x,b=h.y-c.y,g=f*b-u*p;if(Math.abs(g)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,h.x))),d=Math.min(i-1,Math.max(c.x,l.x,h.x)),v=Math.max(0,Math.ceil(Math.min(c.y,l.y,h.y))),x=Math.min(i-1,Math.max(c.y,l.y,h.y));for(let _=v;_<=x;_++)for(let S=m;S<=d;S++){let A=((S-c.x)*b-(_-c.y)*p)/g,w=((_-c.y)*f-(S-c.x)*u)/g;if(A>=0&&w>=0&&A+w<=1){let E=_*i+S;e[E]=Math.min(e[E],c.z+A*(l.z-c.z)+w*(h.z-c.z))}}}let n=Array.from({length:8},()=>new z),r=new z(-1,.76,-1),s=new z;function o(c){for(let l=0;l<8;l++){let h=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),f=h.x+h.z;h.set(((h.x-h.z)/106+.5)*i-.5,(h.y+.38*f+28)/70*i-.5,f)}for(let l=0;l<3;l++){let h=s.setFromMatrixColumn(c,l).dot(r)>0?1<<l:0,f=h|1<<(l+1)%3,u=h|1<<(l+2)%3;t(n[h],n[f],n[u]),t(n[f|u],n[f],n[u])}}let a=new Qn(e,i,i,Ns,dn);return a.needsUpdate=!0,{box:o,map:a}}function up({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new Cn;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=(q,re)=>q+(re-q)*r(),o=z,a=new o(0,1,0),c=new zi().setPath(String(i).replace(/\/?$/,"/")),l=new Map,h=Xx(e?1024:2048);function f(q){if(!l.has(q)){let re=c.load(q+".webp",he=>{if(!e||q==="plane_tree"||q==="rooms")return;let j=document.createElement("canvas");j.width=j.height=512,j.getContext("2d").drawImage(he.image,0,0,512,512),he.image=j});re.wrapS=re.wrapT=yn,re.anisotropy=e?2:4,/nor_gl|nrm/.test(q)||(re.colorSpace=It),l.set(q,re)}return l.get(q)}let u=Array.from({length:9},()=>new o),p={sun:{value:new o},sky:{value:new He},tint:{value:new He},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:h.map},lampPositions:{value:u}},b=[];function g(q,re,he={},j,oe=1){let ue={...p,scale:{value:oe}};if(j){let Ie=!!he.PBR,B=j==="bark";ue.baseMap={value:f(j+(Ie?B?"_col":"_diff":""))},Ie&&(ue.relief={value:f(j+(B?"_nrm":"_nor_gl"))})}let ge=new Ct({name:q,defines:he,uniforms:ue,vertexShader:Gx,fragmentShader:qx,side:he.LEAF?on:pn}),ye=[];return b.push({name:q,geo:re,material:ge,rows:ye}),ye}let m=()=>new rr,d=g("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),v=g("Buff brick",m(),{PBR:1},"yellow_brick",2.3),x=g("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),_=g("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),S=g("Paint and steel",m()),A=g("Road paint",m(),{GROUND:1}),w=g("Sash",m()),E=g("Apartments",new li,{GLASS:1},"rooms"),M=g("Cedar staves",new cr(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),y=g("Slate",new Eo(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),C=g("Pipework",new cr(.5,.5,1,10)),D=g("Tank bands",new Ro(.5,.004,4,e?18:28)),P=g("Platanus",new cr(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),L=g("Canopy",new li,{LEAF:1},"plane_tree"),H=g("Light sources",new Is(.5,10,8),{BULB:1}),N=g("Lamp halos",new li),I=b.at(-1).material;I.uniforms.elapsed={value:0},I.onBeforeRender=()=>{I.uniforms.elapsed.value=performance.now()*.001},Object.assign(I,{transparent:!0,depthWrite:!1,blending:No,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let O=[.024,.023,.023],V=[.061,.067,.072],W=[1.49,1.62,1.74],J=[.72,.8,.89],we=[1.2,.58,.36],Ne=(q,re)=>q.map(he=>he*re),De=new o,le=new $t;function Z(q,re,he){De.set(q,0,re),le.setFromAxisAngle(a,he)}function k(q,re,he,j,oe,ue,ge,ye,Ie,B=!0){let se=new Ke().compose(new o(re,he,j).applyQuaternion(le).add(De),Ie?le.clone().multiply(Ie):le,new o(oe,ue,ge));q.push([se,ye]),B&&(q===S||q===x||q===d||q===v||q===w)&&h.box(se)}function G(q,re,he,j,oe){let ue=he.clone().sub(re),ge=re.clone().lerp(he,.5),ye=ue.length();k(q,ge.x,ge.y,ge.z,j,ye,j,oe,new $t().setFromUnitVectors(a,ue.normalize()))}function me(q,re,he,j){for(let ue of[-1,1]){for(let ge of[-1,1])k(S,q+ge*j,re+1.32,he+ue*j,.145,2.64,.145,O),G(S,new o(q+j*ge,re,he+ue*j),new o(q-j*ge,re+2.56,he+ue*j),.068,V),G(S,new o(q+j*ge,re,he+ue*j),new o(q+j*ge,re+2.56,he-ue*j),.068,V);k(S,q,re+2.62,he+j*ue,3.44*j,.24,.19,O)}k(C,q,re+1.35,he,.31,2.7,.31,V),k(S,q,re+2.79,he,j*3.4,.12,j*3.4,V);let oe=re+2.85+j*3.72;k(M,q,oe-j*1.86,he,3.2*j,j*3.72,3.2*j,[2.1,1.43,.95]);for(let ue of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])k(D,q,re+2.85+ue*j,he,j*3.23,j*3.23,j*3.23,O,new $t().setFromAxisAngle(new o(1,0,0),Math.PI/2));k(y,q,oe+.89,he,3.66*j,1.78,3.66*j,[.28,.37,.51]),k(C,q,oe+1.79,he,.13,.31,.13,O),k(C,q+1.05*j,oe-1.7,he+1.35*j,.085,5.1,.085,V)}function Q(q,re,he,j,oe){for(let ue=1;ue<j;ue++){let ge=re+ue*oe;k(S,q,ge,.68,he,.13,1.34,O);for(let Ie of[.18,.83,1.02])k(S,q,ge+Ie,1.33,he,.045,.045,O);let ye=Math.ceil(he/.155);for(let Ie=0;Ie<=ye;Ie++)k(S,q-he/2+Ie*he/ye,ge+.53,1.33,Ie%5?.023:.045,1.04,.032,O);for(let Ie of[-1,1]){let B=q+Ie*he/2;for(let pe of[.18,.83,1.02])k(S,B,ge+pe,.67,.04,.045,1.36,O);for(let pe=1;pe<8;pe++)k(S,B,ge+.52,pe*.16,.027,1,.027,O);if(G(S,new o(B,ge-.89,.01),new o(B,ge,1.25),.064,O),ue===1)continue;let se=Ie===1?1.02:.39;if(G(S,new o(q-.91,ge-oe,se),new o(q+.91,ge,se),.09,O),Ie===1){G(S,new o(q-.91,ge-oe+.8,se),new o(q+.91,ge+.8,se),.045,O);for(let pe=0;pe<=13;pe++){let Ae=q-.91+pe/13*1.82,ve=ge-oe+pe/13*oe;(pe%3===0||pe===13)&&k(S,Ae,ve+.4,se,.035,.82,.035,O),pe<13&&k(S,Ae,ve,.704,.18,.043,.64,O)}}}}for(let ue=0;ue<2;ue++)k(S,q+.72*ue,re+oe-.96,1.41,.05,3.9,.05,O);for(let ue=0;ue<13;ue++)k(S,q+.36,re+oe-2.9+.31*ue,1.41,.74,.034,.04,O)}function Se(q,re,he,j,oe,ue,ge,ye,Ie){if(k(E,q,re,-.232,he,j,1,[r(),r(),r()]),!!Ie){for(let B of[-1,1])k(w,q+B*(he-.074)/2,re,-.153,.084,j,.16,ue),k(w,q,re+B*(j-.077)/2,-.144,he,.086,.16,ue);if(k(w,q,re+.024,-.134,he,.076,.17,ue),ge!==1&&k(w,q,re+(ge===0?j*.25:0),-.17,.043,ge===0?j*.5:j,.09,ue),ge===0&&k(w,q,re+j*.29,-.17,he,.033,.091,ue),k(x,q,re-j/2-.074,.05,he+.29,.148,.4,oe),k(x,q,re+j/2+.127,.018,he+.34,.254,.24,oe),ge===1||ye===1){k(x,q,re+j/2+.29,.046,he+.52,.085,.36,oe),k(x,q,re+j/2+.17,.11,.25,.34,.2,Ne(oe,1.12));for(let B of[-1,1])k(x,q+B*he*.45,re-j/2-.23,.056,.13,.22,.21,oe)}if(r()<.16&&ye>0){k(S,q,re-j/2+.192,.114,.75,.41,.68,[.5,.48,.4]),k(S,q-.06,re-j/2+.204,.46,.53,.28,.02,V);for(let B=0;B<6;B++)k(S,q-.06,re-j/2+.09+B*.046,.476,.54,.014,.024,J)}}}function Oe(q,re,he,j,oe,ue,ge,ye,Ie,B=12){Z(q,re,he);let se=[3.18,3.36,3.05][ge],pe=-13.82,Ae=pe+se*oe,ve=ge===1?v:d,be=ge===0?[1.18,.95,.85]:ge===1?[.84,.77,.65]:[.73,.69,.65],ke=[W,[1.37,1.41,1.46],we][ge],te=[V,[.46,.426,.341],O][ge],Te=(j-1.16)/ue,Ce=Math.min(Te*.62,ge===1?1.63:1.38),Ee=se*.63,We=Xe=>(Xe+.5-ue/2)*Te;k(ve,0,(Ae+pe)/2,-B/2-.27,j,Ae-pe,B,be);for(let Xe=0;Xe<oe;Xe++){let pt=pe+Xe*se,lt=pt+se*.54,bt=Xe===0||ge===1&&Xe===1,zt=bt?x:ve,un=bt?J:be,ni=(Rt,rn)=>k(zt,0,(Rt+rn)/2,-.16,j,rn-Rt,.32,un);ni(pt,lt-Ee/2),ni(lt+Ee/2,pt+se);for(let Rt=0;Rt<=ue;Rt++){let rn=Rt===0?-j/2:We(Rt-1)+Ce/2,Kt=Rt===ue?j/2:We(Rt)-Ce/2;k(zt,(rn+Kt)/2,lt,-.16,Kt-rn,Ee,.32,un),Rt<ue&&Se(We(Rt),lt,Ce,Ee,ke,te,ge,Xe,!e||Xe>1)}(Xe===0||Xe===oe-2||ge===1&&Xe===1)&&(k(x,0,pt+se,.02,j+.11,.2,.39,ke),k(x,0,pt+se-.18,.03,j+.07,.073,.3,ke))}for(let Xe of[-1,1]){let pt=Xe*(j/2-.31);if(k(ve,pt,(Ae+pe)/2,.053,.53,Ae-pe,.145,be),ge===1)for(let lt=0;lt<oe*4;lt++)k(x,pt,pe+(lt+.5)*se/4,.12,lt%2?.53:.81,se/4-.03,.14,ke)}if(ge===0){k(S,0,Ae-.43,.033,j+.26,.088,.3,V);for(let Xe=.22;Xe<j;Xe+=.253)k(S,Xe-j/2,Ae-.34,.217,.104,.149,.108,V)}let rt=ge===0?[.26,.35,.39]:ke;for(let[Xe,pt,lt]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){k(x,0,Ae+Xe,lt/2-.14,j+lt*.67,pt,lt+.28,rt);for(let bt of[-1,1])k(x,bt*(j/2-.12+lt*.17),Ae+Xe,-B/2-.28,.24+lt*.34,pt,B,rt)}for(let Xe=.32;Xe<j;Xe+=ge===2?.39:.57)k(x,Xe-j/2,Ae-.052,.28,.19,.47,.43,rt);k(ve,0,Ae+.47,-.38,j,1,.44,be),k(x,0,Ae+1,-.38,j+.09,.16,.57,J),k(_,0,Ae,-B/2-.25,j,.1,B,J);let ht=ye>0?-j*.23:j*.25;k(ve,ht,Ae+1.27,-4.7,4.4,2.55,4.35,be),k(S,ht,Ae+2.61,-4.7,4.67,.16,4.57,V),k(S,ht+.4,Ae+1,-2.51,1.1,2,.12,O);for(let Xe=0;Xe<3;Xe++){let pt=(Xe-1)*(j/2-.73),lt=s(1.6,3.35),bt=-s(1.3,2.1);k(ve,pt,Ae+lt/2,bt,.94,lt,.86,be),k(x,pt,Ae+lt,bt,1.12,.19,1.01,J);for(let zt of[-.23,.23])k(C,pt+zt,Ae+lt+.27,bt,.28,.42,.28,[.25,.087,.041])}let St=he===F?Math.sign(q):-Math.sign(re),Ut=new o(St*j/2,0,-B*.5).applyQuaternion(le).add(De);Z(Ut.x,Ut.z,he+St*Math.PI/2);for(let Xe=0;Xe<3;Xe++){let pt=(Xe-1)*2.55;for(let lt=0;lt<oe;lt++){let bt=pe+(lt+.53)*se,zt=(lt*37+Xe*7+j)*.618;k(E,pt,bt,.022,1.12,1.81,1,[zt%1,zt*33%1,zt*3.7%1]),k(w,pt,bt,.043,1.2,.084,.092,te),k(x,pt,bt-.96,.059,1.38,.136,.235,J),k(x,pt,bt+.98,.03,1.35,.17,.12,J)}}Z(q,re,he);let nn=We(ue-2);k(S,nn,pe+1.18,.055,1.94,2.36,.24,O);for(let Xe of[-1,1])k(E,nn+Xe*.372,pe+1.3,.191,.69,1.81,1,[.24,.44,.32]),k(x,nn+Xe*.99,pe+1.16,.205,.24,2.32,.38,ke),k(S,nn+Xe*.094,pe+1.12,.236,.04,.37,.071,[.46,.228,.054]);k(S,nn,pe+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),k(S,nn,pe+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let Xe of[-1,1])k(C,nn+Xe*1.21,pe+1.22,2.42,.072,2.44,.072,V);for(let Xe=0;Xe<3;Xe++)k(x,nn,pe+.06+Xe*.125,.56-.16*Xe,2.25,.125,1.37-Xe*.32,J);ye&&me(ye*j*.211,Ae,-4,1),Ie!==null&&Q((We(Ie)+We(Ie+1))/2,pe+.42,Te+Ce+.62,oe,se)}let F=Math.PI,X=-Math.PI/2;Oe(-8.8,24.85,F,16,6,6,0,-1,2),Oe(-24.98,26,F,16.24,9,6,1,0,null),Oe(-41.85,25.3,F,17.3,8,7,2,1,4),Oe(12.8,27.5,F,15,7,6,1,0,null),Oe(25.6,11.4,X,17,8,6,2,-1,1),Oe(27,-5.47,X,16.6,6,6,1,1,null),Oe(24.67,-22.7,X,17.7,7,7,0,0,3),Oe(26,-39.64,X,16,9,6,1,0,null);function Y(q,re,he,j,oe,ue,ge){let ye=[d,v,x,d][ue],Ie=[[.91,.8,.78],[.77,.8,.86],W,[.67,.59,.56]][ue],B=-14,se=j;function pe(Ae){Z(q,re,he);let ve=Ae*3.18;k(ye,0,B+ve/2,0,se,ve,se,Ie,null,!1),k(x,0,B+ve,0,se+.45,.38,se+.45,J,null,!1);for(let be of[0,Math.PI/2,-Math.PI/2]){Z(q,re,he+be);let ke=Math.floor(se/2.57),te=se/ke;for(let Te=0;Te<ke;Te++){let Ce=(Te+.5)*te-se/2;(ue===2||Te%3===0&&ue===1)&&k(x,Ce-te*.45,B+ve/2,se/2,.42,ve,.51,W,null,!1);for(let Ee=0;Ee<Ae;Ee++){let We=B+(Ee+.5)*3.18;if(!(e&&Math.abs(be)>0&&Math.abs(q)+Math.abs(re)>93)){if(We<-3){let rt=Math.abs(Math.sin(Ce*156.41+We*21.2+q+re*24.1));k(E,Ce,We,se/2+.042,1.44,1.91,1,[rt,rt*21%1,rt*9%1]);continue}k(E,Ce,We,se/2+.035,ue===3?1.82:1.33,1.93,1,[r(),r(),r()]),e||(k(S,Ce,We-.98,se/2+.064,1.56,.117,.22,J,null,!1),k(w,Ce,We+.04,se/2+.06,ue===3?1.82:1.33,.073,.084,O,null,!1))}}}}B+=ve}if(pe(oe),oe>=9&&(se*=.71,pe(ge?4:2)),Z(q,re,he),k(ye,0,B+1,0,se*.56,2,se*.56,Ie,null,!1),ue===3||ue===1){for(let Ae of[0,Math.PI/2,-Math.PI/2]){Z(q,re,he+Ae),k(S,0,B-.16,se/2+.08,se,.116,.18,V,null,!1),k(x,0,B-.32,se/2+.078,se,.139,.24,J,null,!1);let ve=Math.floor(se/2.57);for(let be=0;be<=ve;be++)k(ye,se*(be/ve-.5),B-3.04,se/2+.12,.38,6.7,.31,Ie,null,!1)}Z(q,re,he)}if(ge){for(let Ae=0;Ae<5;Ae++)k(x,0,B+2+Ae*1.23,0,6.3-Ae*1.18,1.47,6.3-Ae*1.18,W,null,!1);k(C,0,B+10,0,.21,7,.21,V),k(H,0,B+13.48,0,.34,.34,.34,[1,.023,.006]),k(N,0,B+13.48,0,3.5,3.5,1,W)}else ue===0&&me(-se*.32,B,1,.76)}for(let[q,re,he,j,oe,ue]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])Y(q,re,q>re&&q>0?X:F,he,j,oe,ue);Z(0,0,0),k(_,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[q,re,he,j,oe]of[[0,21.6,F,-20,53],[21.42,0,X,-50,20]]){Z(q,re,he);for(let ue=j;ue<oe;ue+=2)k(x,ue+1,-13.937,-2.18,1.982,.195,5,Ne(J,s(.82,1.04))),k(x,ue+1,-13.91,.447,1.985,.24,.26,W),(ue-j)%6===0&&k(A,ue+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}Z(0,0,0);for(let q=0;q<8;q++)k(A,15,-13.984,9.8+q*1.13,3.2,.024,.55,[.68,.65,.58]);let ie=0;function _e(q,re){let he=[.039,.061,.053];k(C,q,-10.96,re,.147,5.96,.147,he),k(C,q,-13.46,re,.37,.96,.37,he),k(C,q,-8.08,re,.34,.18,.34,V),k(H,q,-7.72,re,.48,.66,.48,[1,.53,.19]),k(C,q,-7.36,re,.59,.11,.59,he),k(C,q,-7.23,re,.096,.25,.096,he),k(N,q,-7.72,re,6,6,1,W),u[ie++].set(q,-7.72,re)}for(let q of[-35,-19,-4,10])_e(q,20.64);for(let q of[-37,-22,-8,5,17])_e(20.52,q);function Fe(q,re,he,j,oe){let ue=new o(q,-13.94,re),ge=new o(q+.31,-13.94+he*.4,re-.27);k(S,q,re>23||q>23?-13.98:-13.814,re,1.42,.055,1.4,O),G(P,ue,ge,.64,W);let ye=oe?[1.54,.78,.39]:[.66,.91,.61];for(let Ie=0;Ie<8;Ie++){let B=Ie*2.4,se=j*(Ie<5?.73:.41),pe=new o(q+se*Math.cos(B),ue.y+he-(Ie<5?s(2.1,4.6):s(.6,1.8)),re+se*Math.sin(B)),Ae=ge.clone().lerp(ue,.19*(1+Math.sin(Ie*9.25))),ve=Ae.clone().lerp(pe,.48);ve.x+=s(-.56,.56),G(P,Ae,ve,.25,J),G(P,ve,pe,.16,J);for(let be=0;be<7;be++){let ke=s(0,6.28),te=s(-.9,1.28),Te=pe.clone().add(new o(Math.cos(ke)*Math.cos(te),Math.sin(te),Math.sin(ke)*Math.cos(te)).multiplyScalar(j*.48));G(P,ve.clone().lerp(pe,.52),Te,.064,J);for(let Ce=0;Ce<5;Ce++){let Ee=s(.46,.79)*j,We=ke+Ce*2.4,rt=s(-1.15,1.15),ht=new $t().setFromEuler(new qn(rt,We,s(-1.6,1.6),"YXZ")),St=Te.clone().add(new o(0,Ee*.29,0).applyQuaternion(ht)),Ut=Ne(ye,s(.4,1.2)*(.36+.51*(St.y-ue.y)/he+.27*Math.sin(We)));(!e||Ce<3)&&k(L,St.x,St.y,St.z,Ee,Ee,1,Ut,ht)}}}}for(let q of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])Fe(...q);let Re=[];for(let{name:q,geo:re,material:he,rows:j}of b){let oe=new Dr(re,he,j.length);oe.name=q,oe.userData.exterior=!0;let ue=new Map,ge=new yt;re.computeBoundingBox();for(let[ye,Ie]of j){let B=ye.elements,se=[B[12],B[13],B[14]].map(Ae=>Math.floor(Ae/2)).join();ue.has(se)||ue.set(se,{box:new yt,rows:[],visible:!1});let pe=ue.get(se);pe.box.union(ge.copy(re.boundingBox).applyMatrix4(ye)),pe.rows.push({m:ye,color:new He().fromArray(Ie)})}oe.frustumCulled=!1,oe.setColorAt(0,new He),oe.visible=!1,oe.count=0,oe.renderOrder=1,Re.push({mesh:oe,cells:[...ue.values()]}),t.add(oe),j.length=0}let ae=new o(1/0,0,0),Pe=new $t,Me=new Nn,R=0,T,$;function ce(q,re,he,j){if(!(j===R&&T===q.fov&&$===q.aspect&&ae.distanceToSquared(q.position)<.0064&&Math.abs(Pe.dot(q.quaternion))>.99995)){R=j,T=q.fov,$=q.aspect,ae.copy(q.position),Pe.copy(q.quaternion),Me.copy(he);for(let oe of Me.planes)oe.constant+=2.5;for(let oe of Re){let{mesh:ue,cells:ge}=oe,ye=!1;for(let B of ge){let se=!1;if(Me.intersectsBox(B.box)){for(let pe=0;pe<re.length;pe++)if(re[pe].sees(B.box)){se=!0;break}}se!==B.visible&&(ye=!0,B.visible=se)}if(!ye)continue;let Ie=0;for(let B of ge)if(B.visible)for(let se of B.rows)ue.setMatrixAt(Ie,se.m),ue.setColorAt(Ie++,se.color);ue.visible=Ie>0,ue.count=Ie,Ie&&(ue.instanceMatrix.needsUpdate=!0,ue.instanceColor.needsUpdate=!0)}}}let xe=new Lt(new Is(113,48,24),new Ct({uniforms:p,side:gn,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:Wx}));xe.userData.exterior=!0,xe.name="Atmosphere",xe.renderOrder=2,t.add(xe);function K(q,re,he,j){let oe=Ge.clamp(q,0,1),ue=Ge.smoothstep(oe,0,.5),ge=Ge.smoothstep(oe,.5,1);p.clockTime.value=oe,p.dusk.value=ue,p.night.value=ge;let ye=1.85+1.1*oe,Ie=Ge.degToRad((32-18*ue)*(1-ge)+5*ge);re?p.sun.value.copy(re).normalize():p.sun.value.set(Math.sin(ye)*Math.cos(Ie),Math.sin(Ie),-Math.cos(ye)*Math.cos(Ie));let B=(se,pe,Ae,ve,be)=>pe?se.value.copy(pe):se.value.setRGB(...Ae).lerp(new He(...ve),ue).lerp(new He(...be),ge);B(p.sky,he,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),B(p.tint,j,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function ze(){t.removeFromParent();for(let q of t.children)q.dispose?.(),q.geometry.dispose(),q.material.dispose();t.clear(),h.map.dispose(),l.forEach(q=>q.dispose()),l.clear()}return K(0),{group:t,select:ce,update:K,dispose:ze}}function Hu(i,e){if(e===au)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Os||e===Go){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Os)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Kc=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Gi.extractUrlBase(e);o=Gi.resolveURL(l,this.path)}else o=Gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Fr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===mp){try{o[ut.KHR_BINARY_GLTF]=new uh(e)}catch(f){r&&r(f);return}s=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case ut.KHR_MATERIALS_UNLIT:o[f]=new ju;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new hh(s,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[f]=new fh;break;case ut.KHR_MESH_QUANTIZATION:o[f]=new dh;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function jx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xu=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],sn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Vi(h),l.distance=f;break;case"spot":l=new Or(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},ju=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(e,t,n){let r=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,It))}return Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},eh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],sn),Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},oh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ah=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ch=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,f=r.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(p),h,f,u,r.mode,r.filter),p})})}else return null}},lh=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==ei.TRIANGLES&&l.mode!==ei.TRIANGLE_STRIP&&l.mode!==ei.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,p=[];for(let b of f){let g=new Ke,m=new z,d=new $t,v=new z(1,1,1),x=new Dr(b.geometry,b.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,g.compose(m,d,v));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];x.instanceColor=new ar(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&b.geometry.setAttribute(_,c[_]);kt.prototype.copy.call(x,b),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},mp="glTF",Ko=12,hp={JSON:1313821514,BIN:5130562},uh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ko,s=new DataView(e,Ko),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===hp.JSON){let l=new Uint8Array(e,Ko+o,a);this.content=n.decode(l)}else if(c===hp.BIN){let l=Ko+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=mh[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=mh[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Ys[u.componentType];l[f]=p.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){r.decodeDracoFile(h,function(p){for(let b in p.attributes){let g=p.attributes[b],m=c[b];m!==void 0&&(g.normalized=m)}f(p)},a,l,sn,u)})})}},fh=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dh=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Jc=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=r-t,f=(n-t)/h,u=f*f,p=u*f,b=e*l,g=b-l,m=-2*p+3*u,d=p-u,v=1-m,x=d-u+f;for(let _=0;_!==a;_++){let S=o[g+_+a],A=o[g+_+c]*h,w=o[b+_+a],E=o[b+_]*h;s[_]=v*S+x*A+m*w+d*E}return s}},Yx=new $t,ph=class extends Jc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Yx.fromArray(s).normalize().toArray(s),s}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fp={9728:Zt,9729:Tt,9984:ac,9985:Ls,9986:Gr,9987:an},dp={33071:$n,33648:_s,10497:yn},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kx={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pn})),i.DefaultMaterial}function Jr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zx(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(r){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(s){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function $x(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qx(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qu(t.attributes):e=i.indices+":"+qu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+qu(i.targets[n]);return e}function qu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ev(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tv=new Ke,bh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new zi(this.options.manager):this.textureLoader=new Uo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Jr(s,a,r),Ti(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Gi.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Gu[r.type],a=Ys[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Ot(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Gu[r.type],l=Ys[r.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,b=r.normalized===!0,g,m;if(p&&p!==f){let d=Math.floor(u/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,x=t.cache.get(v);x||(g=new l(a,d*p,r.count*p/h),x=new sr(g,p/h),t.cache.add(v,x)),m=new or(x,c,u%p/h,b)}else a===null?g=new l(r.count*c):g=new l(a,u,r.count*c),m=new Ot(g,c,b);if(r.sparse!==void 0){let d=Gu.SCALAR,v=Ys[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,S=new v(o[1],x,r.sparse.count*d),A=new l(o[2],_,r.sparse.count*c);a!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,E=S.length;w<E;w++){let M=S[w];if(m.setX(M,A[w*c]),c>=2&&m.setY(M,A[w*c+1]),c>=3&&m.setZ(M,A[w*c+2]),c>=4&&m.setW(M,A[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(s.samplers||{})[o.sampler]||{};return h.magFilter=fp[u.magFilter]||Tt,h.minFilter=fp[u.minFilter]||an,h.wrapS=dp[u.wrapS]||yn,h.wrapT=dp[u.wrapT]||yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==Tt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,p){let b=u;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Qt(g);m.needsUpdate=!0,u(m)}),t.load(Gi.resolveURL(f,s.path),b,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ti(f,o),f.userData.mimeType=o.mimeType||ev(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ps,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cs,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let f=r[ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,s,t))}else{let f=s.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],sn),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,It)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=on);let h=s.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mn&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new tt(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&o!==mn&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mn){let f=s.emissiveFactor;a.emissive=new He().setRGB(f[0],f[1],f[2],sn)}return s.emissiveTexture!==void 0&&o!==mn&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,It)),Promise.all(l).then(function(){let f=new o(a);return s.name&&(f.name=s.name),Ti(f,s),t.associations.set(f,{materials:e}),s.extensions&&Jr(r,f,s),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return pp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Qx(l),f=r[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=pp(new tn,l,t),r[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Jx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let p=0,b=h.length;p<b;p++){let g=h[p],m=o[p],d,v=l[p];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new vo(g,v):new Lt(g,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===ei.TRIANGLE_STRIP?d.geometry=Hu(d.geometry,Go):m.mode===ei.TRIANGLE_FAN&&(d.geometry=Hu(d.geometry,Os));else if(m.mode===ei.LINES)d=new yo(g,v);else if(m.mode===ei.LINE_STRIP)d=new Lr(g,v);else if(m.mode===ei.LINE_LOOP)d=new Mo(g,v);else if(m.mode===ei.POINTS)d=new So(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&$x(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Ti(d,s),m.extensions&&Jr(r,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,b=f.length;p<b;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return s.extensions&&Jr(r,f[0],s),f[0];let u=new Cn;s.extensions&&Jr(r,u,s),t.associations.set(u,{meshes:e});for(let p=0,b=f.length;p<b;p++)u.add(f[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Ge.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Hi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let u=new Ke;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _o(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=r.channels.length;f<u;f++){let p=r.channels[f],b=r.samplers[p.sampler],g=p.target,m=g.node,d=r.parameters!==void 0?r.parameters[b.input]:b.input,v=r.parameters!==void 0?r.parameters[b.output]:b.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",v)),l.push(b),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],p=f[1],b=f[2],g=f[3],m=f[4],d=[];for(let x=0,_=u.length;x<_;x++){let S=u[x],A=p[x],w=b[x],E=g[x],M=m[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let y=n._createAnimationTracks(S,A,w,E,M);if(y)for(let C=0;C<y.length;C++)d.push(y[C])}let v=new Io(s,void 0,d);return Ti(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,tv)});for(let p=0,b=f.length;p<b;p++)h.add(f[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Rs:l.length>1?h=new Cn:l.length===1?h=l[0]:h=new kt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=o),Ti(h,s),s.extensions&&Jr(n,h,s),s.matrix!==void 0){let f=new Ke;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let f=r.associations.get(h);r.associations.set(h,{...f})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Cn;n.name&&(s.name=r.createUniqueName(n.name)),Ti(s,n),n.extensions&&Jr(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)s.add(c[h]);let l=h=>{let f=new Map;for(let[u,p]of r.associations)(u instanceof Pn||u instanceof Qt)&&f.set(u,p);return h.traverse(u=>{let p=r.associations.get(u);p!=null&&f.set(u,p)}),f};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];gr[s.path]===gr.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(gr[s.path]){case gr.weights:l=bi;break;case gr.rotation:l=xi;break;case gr.translation:case gr.scale:l=vi;break;default:n.itemSize===1?l=bi:l=vi;break}let h=r.interpolation!==void 0?Kx[r.interpolation]:Cr,f=this._getArrayFromAccessor(n);for(let u=0,p=c.length;u<p;u++){let b=new l(c[u]+"."+gr[s.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),o.push(b)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof xi?ph:Jc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nv(i,e,t){let n=e.attributes,r=new yt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let h=gh(Ys[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new z,c=new z;for(let l=0,h=s.length;l<h;l++){let f=s[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],p=u.min,b=u.max;if(p!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(b[2]))),u.normalized){let g=gh(Ys[u.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Mn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function pp(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=mh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return dt.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Ti(i,e),nv(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Zx(i,e.targets,t):i})}var xh=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?a(e):a(i),s,o=WebAssembly.instantiate(r,{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function a(d){for(var v=new Uint8Array(d.length),x=0;x<d.length;++x){var _=d.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var S=0,x=0;x<d.length;++x)v[S++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,S)}function c(d,v,x,_,S,A,w){var E=d.exports.sbrk,M=_+3&-4,y=E(M*S),C=E(A.length),D=new Uint8Array(d.exports.memory.buffer);D.set(A,C);var P=v(y,_,S,C,A.length);if(P==0&&w&&w(y,M,S),x.set(D.subarray(y,y+_*S)),E(y-E(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function p(d){var v={object:new Worker(d),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function b(d){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),S=f.length;S<d;++S)f[S]=p(_);for(var S=d;S<f.length;++S)f[S].object.postMessage({});f.length=d,URL.revokeObjectURL(_)}function g(d,v,x,_,S){for(var A=f[0],w=1;w<f.length;++w)f[w].pending<A.pending&&(A=f[w]);return new Promise(function(E,M){var y=new Uint8Array(x),C=++u;A.pending+=d,A.requests[C]={resolve:E,reject:M},A.object.postMessage({id:C,count:d,size:v,source:y,mode:_,filter:S},[y.buffer])})}function m(d){var v=d.data;if(!v.id)return self.close();self.ready.then(function(x){try{var _=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],_,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(d){b(d)},decodeVertexBuffer:function(d,v,x,_,S){c(s,s.exports.meshopt_decodeVertexBuffer,d,v,x,_,s.exports[l[S]])},decodeIndexBuffer:function(d,v,x,_){c(s,s.exports.meshopt_decodeIndexBuffer,d,v,x,_)},decodeIndexSequence:function(d,v,x,_){c(s,s.exports.meshopt_decodeIndexSequence,d,v,x,_)},decodeGltfBuffer:function(d,v,x,_,S,A){c(s,s.exports[h[S]],d,v,x,_,s.exports[l[A]])},decodeGltfBufferAsync:function(d,v,x,_,S){return f.length>0?g(d,v,x,h[_],l[S]):o.then(function(){var A=new Uint8Array(d*v);return c(s,s.exports[h[_]],A,d,v,x,s.exports[l[S]]),A})}}})();var gp=()=>new Promise(requestAnimationFrame);function iv(i){let e=[];return i.traverse(t=>{t.isMesh&&e.push(t)}),e}var bp=i=>i.reduce((e,t)=>e+t.geometry.index.count/3,0);function xp(i,e,t,n,r){let s=i.rooms.map((N,I)=>({id:N.id,bit:1<<I,activeLod:"hidden",lod0Tris:0,lod1Tris:0})),o=new Map(s.map(N=>[N.id,N])),a=()=>!e.isTouchDevice&&e.settings.mode!=="Low"&&e.settings.tier!=="Low";xh.useWorkers(e.isTouchDevice?1:3);let c=new Kc().setMeshoptDecoder(xh),l=new mn,h;function f(N){return h??=new Worker("./lod-worker.js?v=29",{type:"module"}),new Promise((I,O)=>{h.onerror=O,h.onmessage=({data:V})=>{if(V.error){O(Error(V.error));return}I(V.meshes.map(({name:W,index:J,attributes:we,box:Ne,sphere:De})=>{let le=new tn;le.setIndex(new Ot(J,1));for(let[Z,k]of Object.entries(we))le.setAttribute(Z,k.stride?new or(new sr(k.array,k.stride),k.itemSize,k.offset,k.normalized):new Ot(k.array,k.itemSize,k.normalized));return le.boundingBox=new yt().copy(Ne),le.boundingSphere=new Mn().copy(De),{name:W,geometry:le}}))},h.postMessage("assets/"+N.id+".glb?v=29")})}let u=s.map(N=>c.loadAsync("assets/"+N.id+"-lod1.glb")),p=a()?f(s[0]):null,b={mirror:0,shadow:0,ao:0,violations:0},g,m=!1,d=0,v=0,x=0;i.prioritize=N=>{g=N;let I=o.get(N);I&&(v|=I.bit)};function _(N,I){let O=o.get(N);O.objects=iv(I),O.low=O.objects.map(V=>V.geometry),O.lod1Tris=bp(O.objects)}let S=new Ir;l.visible=!1;async function A(N){let I=e.gl,O=0;for(let V of N){let W=new Lt(V,l);W.frustumCulled=!1,S.add(W);for(let Ne of Object.values(V.attributes))O+=Ne.array.byteLength;if(O<4e6&&V!==N.at(-1))continue;await gp();let J=I.autoClear,we=I.shadowMap.needsUpdate;I.autoClear=!1,I.shadowMap.needsUpdate=!1;try{I.render(S,t)}finally{I.autoClear=J,I.shadowMap.needsUpdate=we,S.clear()}O=0}}async function w(N,I){let O=await I,V=O.map(W=>W.geometry);if(O.length!==N.objects.length||O.some((W,J)=>W.name!==N.objects[J].name))throw Error("Mismatched LOD primitives in "+N.id);await Promise.all([n.indexHigh(N.objects,V),A(V)]),N.lod0Tris=bp(O),N.high=V,x|=N.bit}function E(N){if(N.id===g)return-2;if(N.bit&d)return-1;let I=r.doors.find(O=>O.bit===N.bit);return I?I.box.distanceToPoint(t.position):0}async function M(){if(!(m||!a())){m=!0;try{for(;a();){let N=s.filter(I=>!I.high&&v&I.bit).sort((I,O)=>E(I)-E(O))[0];if(!N||(await gp(),!a()))return;await w(N,f(N))}}finally{h?.terminate(),h=null,m=!1}}}function y(N){for(let I of s){let O=N&I.bit&&I.high?I.high:I.low;if(!(I.bound===O||!O)){I.bound=O;for(let V=0;V<O.length;V++)I.objects[V].geometry=O[V]}}}function C(N,I){let O=r.bits.get(N)??1;for(let V of r.doors)V.opening.distanceToPoint(t.position)<=1.35&&i.openDoor(V.id)&&(O|=V.bit|1);v|=O&I,d=a()?r.bits.get(N)&I:0,y(d);for(let V of s){let W=I&V.bit?V.high&&V.bound===V.high?"lod0":"lod1":"hidden";V.activeLod!==W&&n.invalidatePick(),V.activeLod=W}!m&&a()&&v&~x&&i.streamReady&&M()}function D(N){y(0),b[N]++;for(let I of s)I.low&&I.objects.some((O,V)=>O.geometry!==I.low[V])&&b.violations++}let P=e.gl.shadowMap,L=P.render.bind(P);P.render=(N,I,O)=>{if(!P.needsUpdate||!N.length)return L(N,I,O);D("shadow"),r.reveal(!0);try{return L(N,I,O)}finally{r.reveal(!1),y(d)}};function H(){return Object.fromEntries(s.map(N=>[N.id,{lod0Loaded:!!N.high,activeLod:N.activeLod,lod0Tris:N.lod0Tris,lod1Tris:N.lod1Tris}]))}return{low:u,bind:_,entry:async()=>{p&&await w(s[0],p),p=null},stream:M,select:C,state:H,passes:b,mirror:()=>D("mirror"),ao:()=>D("ao"),restore:()=>y(d)}}var Zc=["Low","Medium","High","Ultra"],vp=[85e4,145e4,21e5,33e5],rv=[1,.85,.72,.62];function _p(i,e,t,n,r){return/swiftshader|llvmpipe/i.test(i)||t<4||n<4?0:e?t>=6&&n>=6?1:0:/RTX|Radeon RX [67]/i.test(i)&&!/Apple|Intel|Iris|UHD/i.test(i)&&t>=8&&n>=8?2:(/Apple M[1-9]/i.test(i)||/Intel|Iris|Vega|UHD/i.test(i)||t<6||r>84e5,1)}function yp(i,e){let t=new Float32Array(1024),n=new Uint16Array(201),r="Auto",s=i,o=0,a=0,c=0,l=0,h=0,f=0,u=0;function p(){n.fill(0),a=c=l=u=h=f=0}function b(){e(r,s,rv[o]),p()}function g(d){r=d,s=d==="Auto"?i:Zc.indexOf(d),o=0,b()}function m(d){if(r!=="Auto"||d<=0)return;if(d>1200){p();return}let v=Math.min(200,d);if(u+=v,u<400)return;for(h=h?h+(v-h)*(1-Math.exp(-v/1400)):v;c&&(l+v>2e3||c===t.length);){let _=t[a];n[Math.round(_)]--,l-=_,c--,a=(a+1)%t.length}if(t[(a+c)%t.length]=v,c++,l+=v,n[Math.round(v)]++,u>=1200&&h>32&&s>0){s--,o=0,b();return}if(u<2200||l<1500)return;let x=Math.ceil(c*.95);for(f=0;f<200&&(x-=n[f])>0;)f++;if(h>20&&f>24){if(o<3)o++;else if(s>0)s--,o=0;else return;b()}else if(u>=6e3&&h<17&&f<=20){if(o>0)o--;else if(s<i)s++;else return;b()}}return{sample:m,select:g,reset:p}}var vh=i=>new z(...i),Ks=i=>({value:i});function sv(i,e,t){let n=vh(i.center),r=vh(i.normal).normalize(),s=vh(i.up??[0,1,0]).cross(r).normalize(),o=r.clone().cross(s),a=new yt;for(let x of[-.5,.5])for(let _ of[-.5,.5])a.expandByPoint(n.clone().addScaledVector(s,i.width*x).addScaledVector(o,i.height*_));a.expandByScalar(.009);let c=new Ht;c.quaternion.setFromRotationMatrix(new Ke().makeBasis(s.clone().negate(),o,r.clone().negate()));let h=(e?384:768)/Math.max(i.width,i.height),f=new en(Math.round(h*i.width),Math.round(h*i.height),{type:Gt,samples:0,generateMipmaps:!!i.television,minFilter:i.television?an:Tt}),u=Ks(!1),p=new z,b=new z,g,m;function d(x){m=x===1?.0025:4e-4;let _=x===0?0:e?384:[0,384,512,768][x];if(!_)return;let S=_/Math.max(i.width,i.height);f.setSize(Math.round(S*i.width),Math.round(S*i.height)),g=void 0}function v(x,_,S,A,w,E,M,y){let C=(i.maxDistance??(e?5:9))+(u.value?.06:0);if(u.value=!1,w&&w!==i.room||E&&i.television||!A.intersectsBox(a))return;p.subVectors(S,n);let D=p.dot(r);if(D<.012||p.length()>C)return;if(g===y&&b.distanceToSquared(S)<=m)return u.value=!0,!1;c.position.copy(S).addScaledVector(r,-2*D),c.updateMatrixWorld();let P=p.dot(s),L=-p.dot(o);c.near=D+.001,c.far=D+80;let H=c.near/D;c.projectionMatrix.makePerspective((P-i.width/2)*H,(P+i.width/2)*H,(L+i.height/2)*H,(L-i.height/2)*H,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),x.setRenderTarget(f),t.mirrorLOD.mirror();let N=t.reflectRooms(c,i.room,n),I=x.shadowMap.needsUpdate;x.shadowMap.needsUpdate=!1;try{x.render(_,c)}finally{t.mirrorLOD.restore(),N(),x.shadowMap.needsUpdate=I}return b.copy(S),g=y,u.value=!0,!0}return{quality:d,capture:v,target:f,enabled:u,center:n,right:s,up:o,normal:r,spec:i}}function ov(i){let e={},t="",n="";return i.forEach(({center:r,right:s,up:o,normal:a,spec:c,enabled:l,target:h},f)=>{let u=String(f);e["image"+u]=Ks(h.texture),e["activePlane"+u]=l,e["center"+u]=Ks(r),e["right"+u]=Ks(s.clone().divideScalar(c.width)),e["up"+u]=Ks(o.clone().divideScalar(c.height)),e["face"+u]=Ks(a),t+=`uniform sampler2D image${u}; uniform bool activePlane${u};
      uniform vec3 center${u},right${u},up${u},face${u};
`,n+=`if(activePlane${u}){
      vec3 d=world-center${u};
      vec2 xy=vec2(-dot(d,right${u}),dot(d,up${u}));
      if(max(abs(xy.x),abs(xy.y))<.503 && abs(dot(d,face${u}))<.012){
        float fres=pow(1.-clamp(dot(normalize(cameraPosition-world),face${u}),0.,1.),5.);
        vec3 light=textureLod(image${u},xy+.5,${c.television?"2.5":"0."}).rgb;
        rgb=${c.television?"vec3(.006,.008,.012)+light/(1.+.38*light)*(.053+.136*fres)":"light*mix(vec3(.91,.92,.934),vec3(1.),fres)"};
      }
    }
`}),new Ct({uniforms:e,side:on,vertexShader:`varying vec3 world; void main(){
      vec4 p=modelMatrix*vec4(position,1.); world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`varying vec3 world; void main(){
      vec3 rgb=vec3(.006,.008,.012);
      ${n}
      gl_FragColor=vec4(rgb,1.);}`})}function av(i,e){let t=!1;for(let n=0,r=i.length-1;n<i.length;r=n++){let[s,o]=i[n],[a,c]=i[r];o>e.z!=c>e.z&&e.x<(a-s)*(e.z-o)/(c-o)+s&&(t=!t)}return t}function Mp(i,e,t,n,r){let s=r.mirrors,o=new Map,a=new Nn,c=new Ke,l=new z,h=!1,f=0;function u(g){let m=s.filter(v=>v.room===g.userData.room&&v.material===g.userData.reflectionPanel);if(!m.length||o.has(g))return;let d=m.map(v=>sv(v,t,r));for(let v of d)v.quality(f);o.set(g,{planes:d,material:ov(d),fallback:g.material})}function p(g,m){if(!o.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),m??=r.rooms.find(x=>x.walk?.some(_=>av(_,l)))?.id,a.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let d=i.getRenderTarget(),v=0;for(let[x,_]of o)x.material=_.fallback;if(!f)return 0;try{for(let[x,_]of o){_.active=!1;let S=x;for(;S&&S.visible&&S!==g;)S=S.parent;if(S===g){x.visible=!1;try{for(let A of _.planes)A.capture(i,g,l,a,m,h,e,r.reflectionState)&&v++,A.enabled.value&&(_.active=!0)}finally{x.visible=!0}}}}finally{i.setRenderTarget(d);for(let[x,_]of o)_.active&&(x.material=_.material)}return v}function b(){for(let[g,m]of o){g.material=m.fallback,m.material.dispose();for(let d of m.planes)d.target.dispose()}o.clear()}return{register:u,render:p,dispose:b,setTvOn:g=>{h=!!g,r.reflectionState++},quality(g){f=g;for(let m of o.values())for(let d of m.planes)d.quality(f)}}}var $c=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cv=new Hi(-1,1,1,-1,0,1),_h=class extends tn{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},lv=new _h,br=class{constructor(e){this._mesh=new Lt(lv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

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
		}`},Zo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Qc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Sp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=uv(e),n=t.length,r=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new z(Math.cos(c),Math.sin(c),0).normalize();r[o*4]=(l.x*.5+.5)*255,r[o*4+1]=(l.y*.5+.5)*255,r[o*4+2]=127,r[o*4+3]=255}let s=new Qn(r,e,e);return s.wrapS=yn,s.wrapT=yn,s.needsUpdate=!0,s}function uv(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let o=1;o<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=o++;s++,r--}return n}var $o={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:yh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function yh(i,e,t){let n=hv(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let o=n[s];r+=`vec3(${o.x}, ${o.y}, ${o.z})${s<i-1?",":")"}`}return r}function hv(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,o=Math.pow(r/(i-1),t);n.push(new z(Math.cos(s),Math.sin(s),o))}return n}var el={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var tl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,u=c-f,p=l-f,b=e-u,g=t-p,m,d;b>g?(m=1,d=0):(m=0,d=1);let v=b-m+h,x=g-d+h,_=b-1+2*h,S=g-1+2*h,A=c&255,w=l&255,E=this.perm[A+this.perm[w]]%12,M=this.perm[A+m+this.perm[w+d]]%12,y=this.perm[A+1+this.perm[w+1]]%12,C=.5-b*b-g*g;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[E],b,g));let D=.5-v*v-x*x;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[M],v,x));let P=.5-_*_-S*S;return P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[y],_,S)),70*(n+r+s)}noise3d(e,t,n){let r,s,o,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),u=Math.floor(n+l),p=1/6,b=(h+f+u)*p,g=h-b,m=f-b,d=u-b,v=e-g,x=t-m,_=n-d,S,A,w,E,M,y;v>=x?x>=_?(S=1,A=0,w=0,E=1,M=1,y=0):v>=_?(S=1,A=0,w=0,E=1,M=0,y=1):(S=0,A=0,w=1,E=1,M=0,y=1):x<_?(S=0,A=0,w=1,E=0,M=1,y=1):v<_?(S=0,A=1,w=0,E=0,M=1,y=1):(S=0,A=1,w=0,E=1,M=1,y=0);let C=v-S+p,D=x-A+p,P=_-w+p,L=v-E+2*p,H=x-M+2*p,N=_-y+2*p,I=v-1+3*p,O=x-1+3*p,V=_-1+3*p,W=h&255,J=f&255,we=u&255,Ne=this.perm[W+this.perm[J+this.perm[we]]]%12,De=this.perm[W+S+this.perm[J+A+this.perm[we+w]]]%12,le=this.perm[W+E+this.perm[J+M+this.perm[we+y]]]%12,Z=this.perm[W+1+this.perm[J+1+this.perm[we+1]]]%12,k=.6-v*v-x*x-_*_;k<0?r=0:(k*=k,r=k*k*this._dot3(this.grad3[Ne],v,x,_));let G=.6-C*C-D*D-P*P;G<0?s=0:(G*=G,s=G*G*this._dot3(this.grad3[De],C,D,P));let me=.6-L*L-H*H-N*N;me<0?o=0:(me*=me,o=me*me*this._dot3(this.grad3[le],L,H,N));let Q=.6-I*I-O*O-V*V;return Q<0?a=0:(Q*=Q,a=Q*Q*this._dot3(this.grad3[Z],I,O,V)),32*(r+s+o+a)}noise4d(e,t,n,r){let s=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,u,p,b,g=(e+t+n+r)*c,m=Math.floor(e+g),d=Math.floor(t+g),v=Math.floor(n+g),x=Math.floor(r+g),_=(m+d+v+x)*l,S=m-_,A=d-_,w=v-_,E=x-_,M=e-S,y=t-A,C=n-w,D=r-E,P=M>y?32:0,L=M>C?16:0,H=y>C?8:0,N=M>D?4:0,I=y>D?2:0,O=C>D?1:0,V=P+L+H+N+I+O,W=o[V][0]>=3?1:0,J=o[V][1]>=3?1:0,we=o[V][2]>=3?1:0,Ne=o[V][3]>=3?1:0,De=o[V][0]>=2?1:0,le=o[V][1]>=2?1:0,Z=o[V][2]>=2?1:0,k=o[V][3]>=2?1:0,G=o[V][0]>=1?1:0,me=o[V][1]>=1?1:0,Q=o[V][2]>=1?1:0,Se=o[V][3]>=1?1:0,Oe=M-W+l,F=y-J+l,X=C-we+l,Y=D-Ne+l,ie=M-De+2*l,_e=y-le+2*l,Fe=C-Z+2*l,Re=D-k+2*l,ae=M-G+3*l,Pe=y-me+3*l,Me=C-Q+3*l,R=D-Se+3*l,T=M-1+4*l,$=y-1+4*l,ce=C-1+4*l,xe=D-1+4*l,K=m&255,ze=d&255,q=v&255,re=x&255,he=a[K+a[ze+a[q+a[re]]]]%32,j=a[K+W+a[ze+J+a[q+we+a[re+Ne]]]]%32,oe=a[K+De+a[ze+le+a[q+Z+a[re+k]]]]%32,ue=a[K+G+a[ze+me+a[q+Q+a[re+Se]]]]%32,ge=a[K+1+a[ze+1+a[q+1+a[re+1]]]]%32,ye=.6-M*M-y*y-C*C-D*D;ye<0?h=0:(ye*=ye,h=ye*ye*this._dot4(s[he],M,y,C,D));let Ie=.6-Oe*Oe-F*F-X*X-Y*Y;Ie<0?f=0:(Ie*=Ie,f=Ie*Ie*this._dot4(s[j],Oe,F,X,Y));let B=.6-ie*ie-_e*_e-Fe*Fe-Re*Re;B<0?u=0:(B*=B,u=B*B*this._dot4(s[oe],ie,_e,Fe,Re));let se=.6-ae*ae-Pe*Pe-Me*Me-R*R;se<0?p=0:(se*=se,p=se*se*this._dot4(s[ue],ae,Pe,Me,R));let pe=.6-T*T-$*$-ce*ce-xe*xe;return pe<0?b=0:(pe*=pe,b=pe*pe*this._dot4(s[ge],T,$,ce,xe)),27*(h+f+u+p+b)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var Js=class i extends $c{constructor(e,t,n=512,r=512,s,o,a){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Sp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new en(this.width,this.height,{type:Gt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ct({defines:Object.assign({},Jo.defines),uniforms:fr.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Co,this.normalMaterial.blending=fn,this.pdMaterial=new Ct({defines:Object.assign({},$o.defines),uniforms:fr.clone($o.uniforms),vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ct({defines:Object.assign({},Zo.defines),uniforms:fr.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ct({uniforms:fr.clone(el.uniforms),vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Oo,blendDst:zr,blendEquation:Wn,blendSrcAlpha:Fo,blendDstAlpha:zr,blendEquationAlpha:Wn}),this.blendMaterial=new Ct({uniforms:fr.clone(Qc.uniforms),vertexShader:Qc.vertexShader,fragmentShader:Qc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ja,blendSrc:Oo,blendDst:zr,blendEquation:Wn,blendSrcAlpha:Fo,blendDstAlpha:zr,blendEquationAlpha:Wn}),this._fsQuad=new br(null),this._originalClearColor=new He,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Ur,this.depthTexture.format=hr,this.depthTexture.type=ur,this.normalRenderTarget=new en(this.width,this.height,{minFilter:Zt,magFilter:Zt,type:Gt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new tl,n=e*e*4,r=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;r[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,r[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new Qn(r,e,e,In,Xn);return s.wrapS=yn,s.wrapT=yn,s.needsUpdate=!0,s}};Js.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Mh=class extends Js{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function wp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=navigator.maxTouchPoints>0||n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),s=new Xc({canvas:i,powerPreference:r?"default":"high-performance"});s.toneMapping=rc,s.shadowMap.enabled=!0,s.shadowMap.type=Ka,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let o=s.getContext(),a=o.getInternalformatParameter(o.RENDERBUFFER,o.RGBA16F,o.SAMPLES),c=a.includes(2)?2:0,l=new en(1,1,{samples:c,type:Gt}),h=new en(1,1,{type:Gt,depthBuffer:!1}),f=new en(1,1,{type:Gt,depthBuffer:!1,generateMipmaps:!0,minFilter:an}),u=new en(1,1,{type:Gt,depthBuffer:!1});f.texture.name="UnrealBloom.bright",u.texture.name="UnrealBloom.glow";let p={value:null},b="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",g=new br(new Ct({vertexShader:b,uniforms:{source:{value:null}},fragmentShader:`
    varying vec2 v;
    uniform sampler2D source;
    void main(){
      vec3 c=texture2D(source,v).rgb;
      gl_FragColor=vec4(c*smoothstep(1.22,1.23,luminance(c)),1.);
    }`})),m=new br(new Ct({vertexShader:b,uniforms:{source:{value:f.texture},strength:{value:t.bloom??.012}},fragmentShader:`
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
    }`})),d={value:.0039},v={value:0},x={value:!1},_={detail:x,grain:d,vignette:v,gtao:!r,exposureScale:{value:1},bloom:!0},S={value:1},A={value:l.texture},w={value:null},E=fetch("assets/agx.bin?v=29").then(F=>F.arrayBuffer()).then(F=>{let X=new Ts(new Uint16Array(F),64,64,64);X.type=Gt,X.minFilter=X.magFilter=Tt,X.needsUpdate=!0,w.value=X}),M=new br(new Ct({uniforms:{resolutionScale:S,grain:d,vignette:v,frame:A,agx:w,bloomMap:p,useBloom:{value:!1}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})),y,C,D,P,L=o.getExtension("WEBGL_debug_renderer_info"),H=o.getParameter(L?L.UNMASKED_RENDERER_WEBGL:o.RENDERER),N=_p(H,r,navigator.hardwareConcurrency||4,navigator.deviceMemory||8,innerWidth*innerHeight*devicePixelRatio**2),I=Mp(s,e,r,c,t);function O(){let F=P==="Ultra"&&C===3&&!r?1:2;return[Math.ceil(l.width/F),Math.ceil(l.height/F)]}function V(){let F=innerWidth,X=innerHeight,Y=Math.min(vp[C],r?96e4:1/0),ie=Math.min(devicePixelRatio,r?1.5:2,Math.sqrt(Y/(F*X)))*D;s.setPixelRatio(ie),s.setSize(F,X,!1),l.setSize(i.width,i.height),h.setSize(l.width,l.height);let[_e,Fe]=O().map(Re=>Math.ceil(Re/2));f.setSize(_e,Fe),u.setSize(_e,Fe),y?.setSize(...O()),e.aspect=F/X,e.updateProjectionMatrix(),_.status=(P==="Auto"?"Auto \xB7 ":"")+Zc[C]+" \xB7 "+i.width+"\xD7"+i.height,_.tier=Zc[C],_.scale=D}function W(F,X,Y){if(C!==X||P!==F||D!==Y){let ie=X===0||X===1&&Y<1?0:F==="Ultra"&&X>=3&&!r&&a.includes(4)?4:c;l.samples!==ie&&(l.dispose(),l.samples=ie),x.value=X>=2,_.gtao=!r&&X>=3,_.bloom=X>0,C!==X&&I.quality(X)}_.mode=F,P=F,C=X,D=Y,V()}let J=yp(N,W),we=J.select;we("Auto"),document.addEventListener("visibilitychange",J.reset);function Ne(F){document.hidden||J.sample(F)}let De;addEventListener("resize",()=>{if(!r)return V();clearTimeout(De),De=setTimeout(V,160)});let le=136e6/t.rooms.length,Z=0,k=0;function G(F){if(!r)return;let X=F.image;for(;X.width>64&&3*Math.max(X.width/4,112)*X.width*8>4e6;){let Y=Math.floor(X.width/2),ie=Math.floor(X.height/2),_e=new X.data.constructor(Y*ie*4);for(let Fe=0;Fe<ie;Fe++)for(let Re=0;Re<Y;Re++){let ae=(Fe*X.width+Re)*8,Pe=(Fe*Y+Re)*4;for(let Me=0;Me<4;Me++)_e[Pe+Me]=X.data[ae+Me]}Object.assign(X,{data:_e,width:Y,height:ie})}}function me(F){Z+=F.image.width*F.image.height*8}function Q(F,X){let Y=X.id==="nyc_living_room"||X.id==="nyc_kitchen_dining",ie=r?{base:1024,day:1024,detail:1024,light:512,pbr:512}:{base:2048,day:Y&&N>=2?3072:2048,detail:1024,light:768,pbr:N>=2?1536:1280},_e=new Map,Fe={base:0,day:0,detail:0,light:0,pbr:0};for(let[Pe,Me]of F){let{width:R,height:T}=Pe.image,$=Pe.isCompressedTexture?1/0:Me==="pbr"&&N>=2&&s.extensions.has("EXT_texture_compression_bptc")?2048:ie[Me],ce=Math.min(1,$/Math.max(R,T));_e.set(Pe,ce),Fe[Me]+=R*T*ce**2*4*4/3}let Re=le-Z/t.rooms.length,ae=Math.min(1,Math.sqrt((Re-Fe.day)/(Fe.base+Fe.light+Fe.detail+Fe.pbr)));for(let[Pe,Me]of _e){let{width:R,height:T}=Pe.image,$=Me*(r&&F.get(Pe)!=="day"?ae:1);if($<1){let ce=document.createElement("canvas");ce.width=Math.max(1,Math.floor(R*$)),ce.height=Math.max(1,Math.floor(T*$));let xe=ce.getContext("2d");xe.imageSmoothingQuality="high",xe.drawImage(Pe.image,0,0,ce.width,ce.height),Pe.image=ce}Pe.anisotropy=Math.min(N>=2?8:4,s.capabilities.getMaxAnisotropy()),k+=Pe.isCompressedTexture?Pe.mipmaps.reduce((ce,xe)=>ce+xe.data.byteLength,0):Pe.image.width*Pe.image.height*4*4/3}}function Se(F,X){let Y=s.getRenderTarget();s.setRenderTarget(l);try{return s.compileAsync(F,e,X)}finally{s.setRenderTarget(Y)}}function Oe(F,X){_.reflectionPasses=I.render(F,X),s.setRenderTarget(l),t.reveal(!1);try{s.render(F,e)}finally{t.reveal(!0)}if(_.gtao){if(!y){y=new Mh(F,e,...O()),y.output=Js.OUTPUT.Default,y.blendIntensity=t.gtaoStrength??.16;let ie=r?6:8;y.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:ie}),y.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:ie})}t.mirrorLOD?.ao?.();try{y.render(s,h,l)}finally{t.mirrorLOD?.restore?.()}}let Y=_.gtao?h:l;M.material.uniforms.useBloom.value=_.bloom,_.bloom&&(g.material.uniforms.source.value=Y.texture,s.setRenderTarget(f),g.render(s),s.setRenderTarget(u),m.render(s),p.value=u.texture),A.value=Y.texture,s.setRenderTarget(null),M.render(s)}return{gl:s,compile:Se,ready:E,registerPanel:I.register,setTvOn:I.setTvOn,disposePanels:I.dispose,settings:_,setQuality:we,render:Oe,fitProbe:G,countProbe:me,fitRoom:Q,isTouchDevice:r,isAppleTouch:n,monitor:Ne,get samples(){return l.samples},textureBytes:()=>Math.ceil(Z+k)}}var Zs=class extends Do{constructor(e){super(e),this.type=Gt}parse(e){let o=function(E,M){switch(E){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},f=function(E,M,y){M=M||1024;let D=E.pos,P=-1,L=0,H="",N=String.fromCharCode.apply(null,new Uint16Array(E.subarray(D,D+128)));for(;0>(P=N.indexOf(`
`))&&L<M&&D<E.byteLength;)H+=N,L+=N.length,D+=128,N+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(D,D+128)));return-1<P?(y!==!1&&(E.pos+=L+P+1),H+N.slice(0,P)):!1},u=function(E){let M=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,N;for((E.pos>=E.byteLength||!(H=f(E)))&&o(1,"no header found"),(N=H.match(M))||o(3,"bad initial token"),L.valid|=1,L.programtype=N[1],L.string+=H+`
`;H=f(E),H!==!1;){if(L.string+=H+`
`,H.charAt(0)==="#"){L.comments+=H+`
`;continue}if((N=H.match(y))&&(L.gamma=parseFloat(N[1])),(N=H.match(C))&&(L.exposure=parseFloat(N[1])),(N=H.match(D))&&(L.valid|=2,L.format=N[1]),(N=H.match(P))&&(L.valid|=4,L.height=parseInt(N[1],10),L.width=parseInt(N[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},p=function(E,M,y){let C=M;if(C<8||C>32767||E[0]!==2||E[1]!==2||E[2]&128)return new Uint8Array(E);C!==(E[2]<<8|E[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*M*y);D.length||o(4,"unable to allocate buffer space");let P=0,L=0,H=4*C,N=new Uint8Array(4),I=new Uint8Array(H),O=y;for(;O>0&&L<E.byteLength;){L+4>E.byteLength&&o(1),N[0]=E[L++],N[1]=E[L++],N[2]=E[L++],N[3]=E[L++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=C)&&o(3,"bad rgbe scanline format");let V=0,W;for(;V<H&&L<E.byteLength;){W=E[L++];let we=W>128;if(we&&(W-=128),(W===0||V+W>H)&&o(3,"bad scanline data"),we){let Ne=E[L++];for(let De=0;De<W;De++)I[V++]=Ne}else I.set(E.subarray(L,L+W),V),V+=W,L+=W}let J=C;for(let we=0;we<J;we++){let Ne=0;D[P]=I[we+Ne],Ne+=C,D[P+1]=I[we+Ne],Ne+=C,D[P+2]=I[we+Ne],Ne+=C,D[P+3]=I[we+Ne],P+=4}O--}return D},b=function(E,M,y,C){let D=E[M+3],P=Math.pow(2,D-128)/255;y[C+0]=E[M+0]*P,y[C+1]=E[M+1]*P,y[C+2]=E[M+2]*P,y[C+3]=1},g=function(E,M,y,C){let D=E[M+3],P=Math.pow(2,D-128)/255;y[C+0]=ir.toHalfFloat(Math.min(E[M+0]*P,65504)),y[C+1]=ir.toHalfFloat(Math.min(E[M+1]*P,65504)),y[C+2]=ir.toHalfFloat(Math.min(E[M+2]*P,65504)),y[C+3]=ir.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let d=u(m),v=d.width,x=d.height,_=p(m.subarray(m.pos),v,x),S,A,w;switch(this.type){case dn:w=_.length/4;let E=new Float32Array(w*4);for(let y=0;y<w;y++)b(_,y*4,E,y*4);S=E,A=dn;break;case Gt:w=_.length/4;let M=new Uint16Array(w*4);for(let y=0;y<w;y++)g(_,y*4,M,y*4);S=M,A=Gt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:x,data:S,header:d.string,gamma:d.gamma,exposure:d.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case dn:case Gt:o.colorSpace=sn,o.minFilter=Tt,o.magFilter=Tt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}};var Sh=.88;function wh(i,e){let t=Ge.clamp(i,0,1),n=t<.5?Ge.lerp(.13,.5,t*2):t,r=Ge.smoothstep(n,0,.5),s=Ge.smoothstep(n,.5,1),o=(u,p,b)=>Ge.lerp(Ge.lerp(u,p,r),b,s),a=(u,p,b)=>new He(...u).lerp(new He(...p),r).lerp(new He(...b),s),c=Ge.smoothstep(t,0,.5),l=c*(1-s),h=e.azimuth+n*e.sweep,f=Ge.degToRad(o(32,14,5));return{direction:new z(Math.sin(h)*Math.cos(f),Math.sin(f),-Math.cos(h)*Math.cos(f)),sun:new He(1,.80155872,.54311744).lerp(new He(1,.74,.4),c).lerp(new He(1,.48,.25),s),strength:Ge.lerp(e.intensity*1.4358848,8.4,c)*(1-s),sky:a([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:new He(.91952896,.88351408,.81432288).lerp(new He(.34,.424,.62),c).lerp(new He(.032,.071,.175),s),reflection:o(.72,.78,.35),exposure:o(e.exposure??1,.71,.67)+.052*l,auto:Ge.smoothstep(n,.2,.5)*Ge.lerp(.26,Sh,s)}}var fv=i=>new z(...i),xr=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",ti=i=>({value:i}),dv=`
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
`;async function Tp(i,e,t,n){await e.ready;let{gl:r,fitRoom:s,countProbe:o,isTouchDevice:a}=e,c=!a&&e.settings.detail.value&&r.capabilities.maxTextures>=16,l=new Vs(r),h={};await Promise.all(t.rooms.map(async P=>{let L=await(await fetch("assets/"+P.id+".json?v=29")).json();h[P.id]={args:[L.min,L.max,L.center].map(xr).join(","),waiters:[]}}));let f=t.rooms.length,u=!1;async function p(P){let L=await new Zs().loadAsync("assets/"+P.id+".hdr");e.fitProbe(L);let H=h[P.id];if(H.map=l.fromEquirectangular(L).texture,H.local=[],H.fixtures={},c)for(let N of t.fixtures.filter(I=>I.room===P.id&&I.id!=="gallery")){let I=await new Zs().loadAsync("assets/"+P.id+"-"+N.id+".hdr"),O=l.fromEquirectangular(I).texture;o(O),H.fixtures[N.id]=O,I.dispose()}if(c)for(let[N,I]of(P.localProbes??[]).entries()){let O=await new Zs().loadAsync("assets/"+P.id+"-local"+N+".hdr"),V=l.fromEquirectangular(O).texture;o(V),H.local.push({map:V,spec:I}),O.dispose()}if(!u){u=!0;for(let N of t.rooms)o(H.map)}for(let N of H.waiters)N.value=H.map;H.waiters.length=0,L.dispose(),--f||l.dispose()}let b=new kr;b.castShadow=!0,b.shadow.mapSize.setScalar(a?1024:2048);let g=11.75;b.target.position.set(-4.75,1.55,-1.275),Object.assign(b.shadow.camera,{left:-g,right:g,bottom:-g,top:g,near:.1,far:4*g}),b.shadow.camera.updateProjectionMatrix(),b.shadow.normalBias=.012,i.add(b,b.target);let m=ti(new He),d=ti(new z),v={};for(let P of t.fixtures){let L=new Vi(P.color,0);L.position.fromArray(P.position),i.add(L),v[P.id]={f:P,point:L,power:ti(0),override:null,bulbs:[]}}let x=[],_=ti(new He);async function S(P,L,H){let N=!a&&r.extensions.has("EXT_texture_compression_bptc")&&typeof OffscreenCanvas<"u"?new Worker("./atlas.js?v=29"):null;async function I(ae,Pe){if(N&&Pe){let Me=await new Promise(R=>{N.onmessage=T=>R(T.data),N.onerror=()=>R(null),N.postMessage({url:ae})});if(Me){let R=new wo(Me,Me[0].width,Me[0].height,Fs);return R.needsUpdate=!0,R}}return new zi().loadAsync(ae)}let O=[],V=new Map;async function W(ae){let Pe=ae==="base"||ae==="day",Me=await I("assets/"+P.id+"-"+ae+".webp"+(N&&Pe?"?v=29":""),Pe);return Me.userData.label=P.id+"-"+ae,V.set(Me,["base","pbr","day"].includes(ae)?ae:"light"),Me.flipY=!1,Me.channel=1,Me}let J=p(P),we=new Map;for(let{f:ae}of Object.values(v))(ae.room===P.id||P.spill?.[ae.id])&&we.set(ae.id,W(ae.id));let[Ne,De]=await Promise.all(["base","pbr"].map(W)),le=await W("day");Ne.colorSpace=It;let Z={solar:d,tint:m,reflection:_,highDetail:e.settings.detail,pbrMap:ti(De),dayGI:ti(le)},k=`uniform bool highDetail; vec3 daylightGI, lampGI; uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,G=(P.dayGain??1).toFixed(5),me=P.id==="nyc_living_room"?"mix(vec3(1.),vec3(.51,.46,.41),smoothstep(-.68,-.12,worldAt.x))":P.id==="nyc_kitchen_dining"?"vec3(1.13,1.,.82)*(1.+1.9*smoothstep(-10.4,-6.5,worldAt.x))":"vec3(1.)",Q=P.id==="nyc_bedroom"?"dayBounce/=1.+max(dayBounce.g-2.,0.)*mix(.44,.04,smoothstep(.07,.38,tint.g));":"",Se="",Oe="vec3(0.)",F="vec3(0.)";for(let ae of Object.values(v)){let Pe=ae.f,Me=P.spill?.[Pe.id];if(!Me&&Pe.room!==P.id)continue;let R=O.length;O.push(ae),Z["mapGI"+R]=ti(await we.get(Pe.id)),Z["power"+R]=Me?ti(0):ae.power,Me&&x.push(()=>Z["power"+R].value=ae.power.value*(n.get(Me)?.open??0)),k+=`uniform sampler2D mapGI${R}; uniform float power${R};
`,Me||!c||Pe.id==="gallery"?Oe+=`+lamp${R}`:(k+=`uniform sampler2D lampProbe${R};
`,F+=`+(power${R}>.005?power${R}*textureCubeUV(lampProbe${R},projected,roughness).rgb:vec3(0.))`),k+=`vec3 lamp${R};
`,Se+=`lamp${R}=vec3(0.);if(power${R}>.005)lamp${R}=power${R}*decodeGI(mapGI${R});lampGI+=lamp${R};
`}await J;let X=h[P.id];O.forEach(({f:ae},Pe)=>{X.fixtures[ae.id]&&(Z["lampProbe"+Pe]=ti(X.fixtures[ae.id]))});let Y=`vec3 projected=boxRay(reflectVec,${X.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);
                     vec3 bounce=lampGI*(.22+.28*roughness);
                     if(highDetail && roughness<.72){`;for(let[ae,Pe]of t.props.filter(Me=>Me.rooms?.includes(P.id)).entries()){let Me=h[Pe.rooms.find(T=>T!==P.id)];if(!c||!Me||ae+O.length+X.local.length+Object.keys(X.fixtures).length+7>=16)continue;let R=fv(Pe.pivot).add(new z(Pe.leaf[0],0,Pe.leaf[1]).multiplyScalar(.5));k+=`uniform sampler2D neighbor${ae}; uniform float opened${ae};
`,Z["neighbor"+ae]=ti(Me.map??h[P.id].map),Me.map||Me.waiters.push(Z["neighbor"+ae]),Z["opened"+ae]=ti(0),x.push(()=>Z["opened"+ae].value=n.get(Pe.id)?.open??0),Y+=`if(opened${ae}>.005 && distance(worldAt.xz,${xr(R.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${ae},boxRay(reflectVec,${Me.args}),roughness),.5*opened${ae}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${xr(R.toArray())}.xz))));`}for(let[ae,{map:Pe,spec:Me}]of h[P.id].local.entries()){let R=xr(Me.center),T=Me.radius.toFixed(5);k+=`uniform sampler2D local${ae};
`,Z["local"+ae]=ti(Pe);let $=Me.min&&Me.max?`boxRay(reflectVec,${xr(Me.min)},${xr(Me.max)},${R})`:"reflectVec";Y+=`if(distance(worldAt,${R})<${T})result=mix(result,textureCubeUV(local${ae},${$},roughness),
        1.-smoothstep(.45*${T},${T},distance(worldAt,${R})));`}let ie=P.windows.map(ae=>`aperture(${xr(ae.center)},${xr(ae.normal)},vec2(${ae.size.map(Pe=>(Pe/2).toFixed(6)).join(",")}))`).join("+")||"0.";k+=`vec3 decodeGI(sampler2D tex);
`;let _e=Qe.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );","").replace("return envMapColor.rgb * envMapIntensity;",Y+`bounce=(${Oe})*(.22+.28*roughness)+(${F});}
        return envMapIntensity*(result.rgb*reflection*${G}*mix(.23,1.,smoothstep(.02,.85,dot(daylightGI,vec3(.3333))))+bounce);`),Fe=/^(upholstery_|wool_felt|velvet_nap|cotton_bands|linen_arcs|pillow_)/;if(N&&P.id==="nyc_living_room"){let ae=new Map;L.traverse(Pe=>{let Me=Pe.material?.map;Me&&Fe.test(Me.name)&&ae.set(Me.name,Me)});for(let Pe of H.json.images){let Me=Pe.name,R=ae.get(Me);if(!R)continue;let T=await I(new URL("assets/"+Pe.uri+"?v=29",location.href).href,!0);T.name=Me,T.colorSpace=R.colorSpace,T.flipY=!1,T.wrapS=R.wrapS,T.wrapT=R.wrapT,ae.set(Me,T)}L.traverse(Pe=>{let Me=Pe.material?.map;Me&&ae.has(Me.name)&&(Pe.material.map=ae.get(Me.name))})}let Re=Qe.lights_fragment_begin.replace("pointLight = pointLights[ i ];","pointLight = pointLights[ i ]; if(any(greaterThan(pointLight.color,vec3(0.)))) {").replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint; }").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${G}*min(1.,${ie});directLight.visible=any(greaterThan(directLight.color,vec3(0.)));`);L.traverse(ae=>{if(!ae.isMesh||ae.userData.exterior)return;ae.castShadow=ae.receiveShadow=!0;let Pe=ae.material,Me=Pe.userData,R=Me.optical;if(ae.userData.room=P.id,R==="WindowPane"){if(ae.castShadow=ae.receiveShadow=!1,ae.userData.exterior=!0,t.exterior)ae.visible=!1;else{let oe=new He().fromArray(Me.radiance);ae.material=new mn({side:on}),x.push(()=>ae.material.color.copy(oe).multiply(m.value).multiplyScalar(Math.min(1,m.value.g*1.9)))}return}(R==="PanelTV"||R==="Mirror")&&(ae.userData.reflectionPanel=R==="PanelTV"?"tv":Me.sourceName);let T=ae.userData.part||ae.parent.userData.part,$={musicDoor:.105,officeDoor:.42}[T]??1,ce=R==="MuseumGlass",xe=R==="ClearGlass",K=ae.material=new Sn;K.name=Pe.name,K.userData=Me,K.ior=Me.eta??1.5;let ze=Me.coatRough>=0;if(K.clearcoat=ze?1:0,K.clearcoatRoughness=ze?Me.coatRough:0,K.specularIntensity=ze?2*Me.specLevel:1,Me.sheenWeight&&(K.sheen=Me.sheenWeight,K.sheenRoughness=Me.sheenRoughness,K.sheenColor.setRGB(1,1,1)),Me.gain&&Pe.map){K.map=Pe.map,K.color.fromArray(Me.gain);let oe={Garnet:[.59,.67,.69],Parquet:R==="SatinFloor"?[.71,.91,1.13]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]};if(P.id==="nyc_living_room"){let ge={velvet_nap:[[.7,.89,1.14],[.07,.115,.19],1.28],wool_felt:[[.68,.78,.89],[.31,.4,.5],1.42],upholstery_wool_tweed:[[.64,.74,.83],[.39,.47,.56],1.43],pillow_white_scandi:[[.96,.97,.99],[.55,.55,.55],1.43],pillow_dark_mcm:[[.92,.95,1],[.42,.42,.46],1.43],cotton_bands:[[.95,.98,1],[.56,.55,.51],1.43],linen_arcs:[[.88,.94,1],[.44,.47,.5],1.43],Stripe:[[.81,.88,.98],[.44,.49,.56],1.43]}[K.map.name];ge&&(K.color.multiply(new He(...ge[0])),K.sheenColor.fromArray(ge[1]),K.ior=ge[2])}let ue=oe[K.map.name];ue&&K.color.multiply(new He(...ue)),Me.bumpHeight&&(c||P.id==="nyc_living_room"&&(Fe.test(Pe.map.name)||Pe.map.name==="Stripe")&&r.capabilities.maxTextures>=20)&&(K.bumpMap=Pe.map,K.bumpScale=Me.bumpHeight)}Pe.emissive&&(K.emissive.copy(Pe.emissive),K.emissiveMap=Pe.emissiveMap,K.emissiveIntensity=Pe.emissiveIntensity);for(let oe of Object.values(K))oe?.isTexture&&!V.has(oe)&&V.set(oe,oe.name==="vintage_globe_atlas"?"base":"detail");Me.weave&&(K.defines.USE_UV="",K.transparent=!0,K.depthWrite=!1,ae.castShadow=!1),ce&&(ae.userData.glass=!0,ae.castShadow=!1,K.transparent=!0,K.depthWrite=!1,K.polygonOffset=!0,K.polygonOffsetFactor=K.polygonOffsetUnits=-1,K.opacity=.048),xe&&(ae.userData.glass=!0,ae.castShadow=!1,K.transparent=!0,K.depthWrite=!1,K.forceSinglePass=!0,K.opacity=Math.max(.075,1-Me.transmissionWeight));let q=O.find(oe=>oe.f.emitters.includes(Me.sourceName||K.name));q&&(K.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:3.8}[K.name]??q.f.glow??3,q.bulbs.push(K),K.emissive.getHex()||K.emissive.set(q.f.color),K.name==="galleryOpal"&&K.emissive.setRGB(1,.79,.6)),K.side=Me.sheet||Me.weave||xe||ce||R==="Evergreen"?on:pn,K.envMap=h[P.id].map,K.envMapIntensity=(P.reflection??1)*(R==="SatinFloor"?.36:K.map?.name==="Parquet"?.91:1),K.lightMap=Ne;let re=K.map?.name==="Tabriz",he=P.id==="nyc_living_room"&&K.map?.name==="upholstery_oatmeal_linen",j=K.name==="galleryOpal"||K.map?.name==="Garnet"?K.name:R==="Jacquard"||R==="Evergreen"?R:"";K.customProgramCacheKey=()=>he+"/"+re+"/"+P.id+"/"+j+"/"+ze+"/"+(Me.weave??"")+"/"+!!Me.modulated+"/"+$,K.onBeforeCompile=oe=>{if(Object.assign(oe.uniforms,Z),oe.vertexShader=`varying vec3 worldAt;
`+oe.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),Me.weave){let[ue,ge]=Me.weave.map(ye=>ye.toFixed(7));oe.fragmentShader=oe.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${ue},${ge})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}oe.fragmentShader=k+oe.fragmentShader.replace("#include <envmap_physical_pars_fragment>",dv+_e).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${he?"if(vMapUv.y < -15.) discard;":""}
                ${re?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${Me.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               ${K.name==="galleryOpal"?"diffuseColor.rgb=vec3(.78,.746,.698);":""}
               ${K.map?.name==="Garnet"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.24);":""}
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${R==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",Qe.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.r;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",Qe.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",ze?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",`daylightGI=decodeGI(dayGI);lampGI=vec3(0.);${Se}
`+Re).replace("#include <normal_fragment_maps>",Qe.normal_fragment_maps.replace("normal = perturbNormalArb","if(highDetail || dot(vViewPosition,vViewPosition)<6.25)normal = perturbNormalArb")).replace("#include <lights_fragment_maps>",Qe.lights_fragment_maps.slice(Qe.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
               vec3 dayBounce=daylightGI;
               ${Q}
               vec3 bakedIrradiance=${$.toFixed(4)}*${G}*${me}*tint*dayBounce+lampGI;
               ${R==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`)}}),L.traverse(ae=>{ae.userData.reflectionPanel&&e.registerPanel(ae)}),s(V,P);for(let ae of V.keys())await new Promise(requestAnimationFrame),r.initTexture(ae);N?.terminate()}let A=Object.values(v),w,E=wh(t.time,t.day).auto,M=()=>Ge.clamp(E*2.5,.15,1),y={living:.88,gallery:.53,kitchen:.88,music:.71,bedroom:1.1,office:.75,xmas:1.12};function C(P){let L=v[P],H=(L.override??(P==="xmas"?M():E))>=.1;L.override=H?0:E>=.1?null:Sh}function D(P,L){if(P!==w){let N=wh(P,t.day);w=P,E=N.auto,d.value.copy(N.direction),m.value.copy(N.tint),b.position.copy(b.target.position).addScaledVector(N.direction,2*g),b.color.copy(N.sun),b.intensity=N.strength,i.background=N.sky,_.value.copy(N.tint).multiplyScalar(N.reflection),t.exterior?.update?.(P,N.direction,N.sky,N.tint),r.toneMappingExposure=N.exposure,r.shadowMap.needsUpdate=!0}let H=Ge.smoothstep(P,.5,1);for(let N of A){let I=N.f.id,O=I==="xmas"?M():Math.min(I==="gallery"?.2:.26,E),V=N.override??Ge.lerp(O,y[I],H);N.power.value=Ge.damp(N.power.value,V,9,L),!V&&N.power.value<.005&&(N.power.value=0),N.point.intensity=N.power.value>.005?N.power.value*N.f.intensity:0;for(let W of N.bulbs)W.emissiveIntensity=N.power.value*W.userData.ratedGlow}for(let N of x)N()}return{patch:S,update:D,toggle:C,fixtures:v}}var Th=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],pv=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],mv={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},CM=Th.map(i=>i.name),Qo=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Ap=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ep(i,e,t,n,r){let s=new Map;for(let b of pv){let g;for(let[m,d,v]of b){s.has(m)||s.set(m,{id:m,x:d,z:v,edges:[]});let x=s.get(m);if(g){let _=mv[g.id+" "+m]||(g.id==="musicDoor"&&m==="music"?"musicDoor":void 0);g.edges.push({node:x,gate:_}),x.edges.push({node:g,gate:_})}g=x}}let o=[],a=0,c=0,l=0;function h(){o=[],a=c=l=0}function f(b){let g=Math.ceil(Qo(i,b)/.028);for(let m=1;m<=g;m++)if(!e({x:Ge.lerp(i.x,b.x,m/g),z:Ge.lerp(i.z,b.z,m/g)}))return!1;return!0}function u(b){h();let m=Array.from(s.values()).sort((v,x)=>Qo(i,v)-Qo(i,x)).find(f);if(!m)return!1;o.push({node:m});let d=b===void 0?[0,1,2,4,3,0]:[b];for(let v of d){let x=s.get(Th[v].at),_=[{node:m,route:[]}],S=new Set([m]);for(let{node:A,route:w}of _){if(A===x){o.push(...w);for(let[E,M,y]of Th[v].views)o.push({yaw:E,pitch:M,time:y});v===2&&o.push({node:s.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:x}),v===4&&o.push({node:s.get("officeTurn")},{node:s.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:s.get("officeTurn")},{node:x}),v===1&&o.push({node:s.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:x}),m=x;break}for(let E of A.edges)S.has(E.node)||(S.add(E.node),_.push({node:E.node,route:[...w,E]}))}}return!0}function p(b,g,m,d){let v=o[0],{node:x,gate:_}=v;if(!x){let y=Ap(v.yaw-g);return g+=Ge.clamp(y*(1-Math.exp(-2.4*b)),-1.65*b,1.65*b),m=Ge.damp(m,v.pitch,3,b),Math.abs(y)<.5&&(c+=b),c>=v.time&&(c=0,o.shift()),[g,m]}let S=Qo(i,x);if(S<.007)return o.shift(),[g,m];let A=x.x-i.x,w=x.z-i.z,E=Ap(Math.atan2(-A,-w)-g);if(g+=Ge.clamp(E*(1-Math.exp(-4*b)),-2.15*b,2.15*b),m=Ge.damp(m,-.125,3,b),_){let y=t.get(_);if(!y||y.p.rooms.some(C=>!r.has(C)))return[g,m];if(y.target||n(y.p),y.open<.965)return[g,m]}a=Ge.damp(a,Math.max(0,Math.cos(E))*1.32,6,b);let M=Math.min(a*b,S);return d(A/S*M,w/S*M),M>.001&&Qo(i,x)>S-1e-4?l+=b:l=0,l>.5&&h(),[g,m]}return{start:u,update:p,cancel:h,get active(){return o.length>0}}}function Rp(i,e){return ea(i[0],i[1],e)}function ea(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let[o,a]=t[r],[c,l]=t[s];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function hi(i,e){for(let t of i.rooms)for(let n of t.walk)if(ea(e.x,e.z,n))return t;for(let t of i.props){if(!t.rooms||!ea(e.x,e.z,t.corridor))continue;let n=t.leaf[0]*(e.z-t.pivot[2])-t.leaf[1]*(e.x-t.pivot[0]),r;for(let a of i.rooms)a.id===t.rooms[1]&&(r=a.probe);let s=r&&t.leaf[0]*(r[2]-t.pivot[2])-t.leaf[1]*(r[0]-t.pivot[0]),o=t.rooms[n*s>0?1:0];for(let a of i.rooms)if(a.id===o)return a}for(let t of i.seats)if(Math.hypot(t.eye[0]-e.x,t.eye[2]-e.z)<.45){for(let n of i.rooms)if(n.id===t.room)return n}}function Cp(i,e,t,n,r,s,o){let a=new z(...t.start),c=new Set,l=t.props.filter(G=>G.leaf),h=t.radius??.16,f=t.yaw??0,u=-.185,p=2,b=0,g=0,m=null,d=null,v=new z,x=new z,_={x:0,z:0,u:0,v:0,distance(G){let{x:me,z:Q,u:Se,v:Oe}=this,F=Ge.clamp(((G.x-me)*Se+(G.z-Q)*Oe)/(Se*Se+Oe*Oe),0,1);return Math.hypot(G.x-me-F*Se,G.z-Q-F*Oe)}};function S(G,me){let[Q,,Se]=G.pivot,[Oe,F]=G.leaf,X=G.angle*me,Y=Math.cos(X),ie=Math.sin(X),_e=Oe*Y+F*ie,Fe=F*Y-Oe*ie;return _.x=Q,_.z=Se,_.u=_e,_.v=Fe,_}function A(G,me=!1){let Q=!1;for(let Se of t.rooms){if(!Q&&o.has(Se.id)){for(let Oe of Se.walk)if(ea(G.x,G.z,Oe)){Q=!0;break}}if(Se.walkExclusions){for(let Oe of Se.walkExclusions)if(Math.hypot(G.x-Oe[0],G.z-Oe[1])<Oe[2]+h)return!1}}for(let Se of l)if(!Q&&n.has(Se.id)&&o.has(Se.rooms[0])&&o.has(Se.rooms[1])&&ea(G.x,G.z,Se.corridor)&&(Q=!0),me){if(Math.hypot(G.x-Se.pivot[0],G.z-Se.pivot[2])<=Math.hypot(...Se.leaf)+h)return!1}else if(S(Se,n.get(Se.id)?.value??0).distance(G)<=h)return!1;return Q}function w(G,me){return x.set(a.x+G,a.y,a.z+me),A(x)?(a.copy(x),!0):!1}function E(G,me){let Q=Math.ceil(Math.hypot(G,me)/(.4*h));if(Q){G/=Q,me/=Q;for(let Se=0;Se<Q;Se++)if(!(w(G,me)||G&&w(G,0)||me&&w(0,me)))for(let Oe of l){let F=S(Oe,n.get(Oe.id)?.value??0),{u:X,v:Y}=F,ie=(G*X+me*Y)/(X*X+Y*Y);if(F.distance(a)<h*1.6&&w(X*ie,Y*ie))break}}}let M="walk",y,C,D,P=!0,L=e.fov;function H(){e.fov=L=Ge.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}H(),addEventListener("resize",H);function N(G){D=null,L=Ge.clamp(L+.035*G,29,85)}let I=Ep(a,A,n,G=>C(G,!0),o);function O(G,me){(G!==M||G==="tour")&&(c.clear(),I.cancel(),M=G,D=null,M!=="free"&&H(),y=M==="tour"?{index:me}:null,M!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function V(){D=null,M==="tour"&&O("walk")}function W(G){if(G&&V(),d||(m&&(G=null),!G&&!m))return;let me=new z(...(G??m).exitPos);if(!A(me,!0))throw Error("Seat exit intersects a wall or door sweep");let Q=G??m;s(G?Q.clip:Q.standClip,n.get(Q.id).group,Q),g=0,d={from:a.clone(),to:G?new z(...G.eye):me,t:0,target:G,yaw:f,pitch:u},m=G??m}let J=1;function we(G,me,Q=J){if(d)return;(G||me)&&V(),f-=G*Q;let Se=M==="free"?1.45:1.25;u=Ge.clamp(u-me*Q,-Se,Se),m&&(f=Ge.clamp(f,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{p=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",G=>{if(document.pointerLockElement!==i)return;if(p>0){p--;return}let{movementX:me,movementY:Q}=G;!Number.isFinite(me+Q)||Math.max(Math.abs(me),Math.abs(Q))>120||we(Ge.clamp(me,-60,60)*.0018,Ge.clamp(Q,-60,60)*.0018)}),addEventListener("keydown",G=>{G.ctrlKey||G.altKey||G.metaKey||G.code==="Space"&&G.target.matches?.("input,button")||G.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(G.code)&&(G.target.matches?.("input,select,[role=slider]")||(m?(G.preventDefault(),G.repeat||W(null)):G.code!=="Space"&&M!=="free"&&(G.preventDefault(),c.add(G.code))))}),addEventListener("keyup",G=>c.delete(G.code)),addEventListener("blur",()=>c.clear());function Ne(G,me,Q,Se){let[Oe,F]=G.leaf,X=Math.hypot(Oe,F);if(G.id==="musicDoor"&&Q>me&&me<.01&&a.z>1.05&&a.z<1.71&&a.x>-5.65&&a.x<-4.9)return E(-Math.min(1.18*Se,Math.max(0,a.x+5.67)),Ge.clamp(1.46-a.z,-Se,Se)),!1;if(Math.hypot(a.x-G.pivot[0],a.z-G.pivot[2])>X+h)return!0;let Y=Math.ceil(Math.abs(Q-me)*X*Math.abs(G.angle)/.04);for(let ie=1;ie<=Y;ie++)if(!(S(G,Ge.lerp(me,Q,ie/Y)).distance(a)>h)){if(Q>me&&!m&&!d){let Fe=Math.sign(G.angle)*Se*1.08/X,Re=n.get(G.id);Re.value=me;let ae=a.x,Pe=a.z;E(F*Fe,-Oe*Fe),ae===a.x&&Pe===a.z&&E(Oe*Math.abs(Fe),F*Math.abs(Fe)),Re.value=Q}return!1}return!0}let De=(G,me)=>Number(c.has(G)||c.has(me));function le(G,me){let Q=me.x+De("KeyD","ArrowRight")-De("KeyA","ArrowLeft"),Se=me.z+De("KeyS","ArrowDown")-De("KeyW","ArrowUp");if((Q||Se)&&V(),y&&!d&&(m?W(null):(I.start(y.index)||O("walk"),y=null)),D){let Y=D;Y.t=Math.min(1,Y.t+G/1.65);let ie=Ge.smoothstep(Y.t,0,1);a.lerpVectors(Y.from,Y.to,ie),f=Y.yaw+Y.delta*ie,u=Ge.lerp(Y.pitch,Y.endPitch,ie),Y.t===1&&(D=null)}else if(d){let Y=d;Y.t=Math.min(1,Y.t+G/.65);let ie=Ge.smoothstep(Y.t,0,1);if(a.lerpVectors(Y.from,Y.to,ie),u=Ge.lerp(Y.pitch,-.12,ie),Y.target){let _e=Y.target.yaw-Y.yaw;f=Y.yaw+Math.atan2(Math.sin(_e),Math.cos(_e))*ie}Y.t===1&&(m=Y.target,m&&(f=m.yaw),d=null)}else if(m)(Q||Se)&&W(null);else{let Y=v.copy(a),ie=G*1.28/Math.max(1,Math.hypot(Q,Se));if(I.active){let ae=I.update(G,f,u,E);f=ae[0],u=ae[1],I.active||O("walk")}else M==="walk"&&E((Math.cos(f)*Q+Math.sin(f)*Se)*ie,(Math.cos(f)*Se-Math.sin(f)*Q)*ie);let _e=Y.distanceTo(a),Fe=G?Math.min(1,_e/(1.28*G)):0;b+=Math.PI*1.85*Fe*G;let Re=hi(t,a);a.y=(Re?.floor??0)+t.eye,_e&&r(a,Re,_e),g=P?Ge.damp(g,Fe,11,G):0}let Oe=Math.sin(b)*g;e.position.copy(a),e.position.x+=.005*Oe*Math.cos(f),e.position.z-=.005*Oe*Math.sin(f),e.position.y+=.015*g*Math.sin(2*b);let F=M==="free"&&!D&&!d?1-Math.exp(-12*G):1,X=f-e.rotation.y;e.rotation.set(Ge.lerp(e.rotation.x,u,F),e.rotation.y+Math.atan2(Math.sin(X),Math.cos(X))*F,.0035*Oe,"YXZ"),e.fov!==L&&(e.fov=Ge.damp(e.fov,L,12,G),Math.abs(e.fov-L)<.001&&(e.fov=L),e.updateProjectionMatrix()),e.updateMatrixWorld()}function Z({position:G,yaw:me,pitch:Q}){let Se=new z(...G),Oe=a.distanceTo(Se),F=!m&&Oe<2.6&&hi(t,a)===hi(t,Se);for(let Y=.05;F&&Y<Oe;Y+=.05)F=A(a.clone().lerp(Se,Y/Oe));let X=M;if(!F){k(G,me,Q),e.rotation.set(Q,me,0,"YXZ"),X==="free"&&O("free");return}V(),c.clear(),g=0,D={from:a.clone(),to:Se,yaw:f,pitch:u,endPitch:Q,delta:Math.atan2(Math.sin(me-f),Math.cos(me-f)),t:0}}function k(G,me=0,Q=0){O("walk"),D=null,a.fromArray(G),f=me,u=Q,m=d=null,g=0,c.clear()}return{keys:c,turn:we,zoom:N,viewpoint:Z,get fov(){return L},get bob(){return P},set bob(G){P=G,G||(g=0)},get sensitivity(){return J},get standing(){return d?.target===null},set sensitivity(G){J=G},move:E,allowed:A,clearSwing:Ne,sit:W,update:le,pos:a,place:k,get mode(){return M},get touring(){return M==="tour"},setMode:O,interrupt:V,onDoor(G){C=G},get pitch(){return u},get yaw(){return f},get seat(){return m},get moving(){return!!d}}}var Ip=new Uint16Array(32);for(let i=0;i<32;i++)for(let e=0;e<5;e++)Ip[i]|=(i>>e&1)<<3*e;var Pp=()=>new Promise(requestAnimationFrame);async function Ah(i,e,t=i.geometry){let n=t.attributes.position,r=t.index;t.boundingBox||t.computeBoundingBox();let s=(r?.count??n.count)/3,o={mesh:i,box:t.boundingBox,ix:r?.array,pos:n,order:null,tree:null,count:s};if(s<96)return o;let a=new z,c=t.boundingBox.getSize(new z),l=t.boundingBox.min,h=new Uint16Array(s),f=new Uint32Array(32768),u=new Uint32Array(s),p=(g,m,d)=>Ip[Math.min(31,Math.max(0,(g/3-m)*32/(d||1)|0))];for(let g=0;g<s;g++){let m=g*3,d=r?r.getX(m):m,v=r?r.getX(m+1):m+1,x=r?r.getX(m+2):m+2,_=p(n.getX(d)+n.getX(v)+n.getX(x),l.x,c.x)|p(n.getY(d)+n.getY(v)+n.getY(x),l.y,c.y)<<1|p(n.getZ(d)+n.getZ(v)+n.getZ(x),l.z,c.z)<<2;h[g]=_,f[_]++,!(g&2047)&&performance.now()>e.until&&(await Pp(),e.until=performance.now()+4)}for(let g=0,m=0;g<f.length;g++){let d=f[g];f[g]=m,m+=d}for(let g=0;g<s;g++)u[f[h[g]]++]=3*g;o.order=u;let b=[];for(let g=0;g<s;g+=32){let m=Math.min(g+32,s),d=new yt;for(let v=g;v<m;v++)for(let x=0;x<3;x++){let _=u[v]+x;d.expandByPoint(a.fromBufferAttribute(n,r?r.getX(_):_))}b.push({box:d,start:g,end:m,children:null}),!(g&1023)&&performance.now()>e.until&&(await Pp(),e.until=performance.now()+4)}for(;b.length>1;){let g=[];for(let m=0;m<b.length;m+=8){let d=b.slice(m,m+8),v=new yt;for(let x of d)v.union(x.box);g.push({box:v,start:0,end:0,children:d})}b=g}return o.tree=b[0],o}function Dp(i){let e=new gi,t=new Ke,n=new z,r=new z,s=new z,o=new z,a=new z,c={action:null,uv:new tt,point:new z,distance:1/0},l,h,f;function u(g,m){let{mesh:d,pos:v,ix:x,order:_,action:S}=h;for(let A=g;A<m;A++){let w=_?_[A]:3*A,E=x?x[w]:w,M=x?x[w+1]:w+1,y=x?x[w+2]:w+2;if(n.fromBufferAttribute(v,E),r.fromBufferAttribute(v,M),s.fromBufferAttribute(v,y),!e.intersectTriangle(n,r,s,d.material.side===pn,o))continue;let C=e.origin.distanceTo(o);if(!(C>=l)){if(f)return!0;if(l=c.distance=C,c.action=S,c.point.copy(o).applyMatrix4(d.matrixWorld),S.kind==="screen"){let D=d.geometry.attributes.uv;pi.getBarycoord(o,n,r,s,a),c.uv.set(D.getX(E)*a.x+D.getX(M)*a.y+D.getX(y)*a.z,D.getY(E)*a.x+D.getY(M)*a.y+D.getY(y)*a.z)}}}return!1}function p(g){if(!e.intersectsBox(g.box))return!1;if(!g.children)return u(g.start,g.end);for(let m=0;m<g.children.length;m++)if(p(g.children[m]))return!0;return!1}function b(g){for(let m=0;m<g.length;m++){h=g[m];let d=h.mesh;if(h.high?.pos===d.geometry.attributes.position&&(h=h.high),!!d.visible&&(h.action&&d.updateWorldMatrix(!0,!1),e.copy(i.ray).applyMatrix4(t.copy(d.matrixWorld).invert()),!!e.intersectsBox(h.box)&&(h.tree?p(h.tree):u(0,h.count))))return!0}return!1}return(g,m)=>{if(l=i.far,c.action=null,f=!1,b(g),!!c.action){f=!0,l-=.001;for(let d=0;d<m.length;d++){let v=m[d];if(i.ray.intersectsBox(v.bounds)&&b(v.fixed))return}return c}}}function Lp(i,e,t,n,r,s,o,a,c,l){let h=new Br;h.far=n.reach??3;let f=[],u=[],p=Dp(h),b=new tt,g=new z,m=new z,d=new z,v=[0,1,0],x=new WeakMap,_=!1,S,A;async function w(I,O){_=!1;let V=[];O.traverse(De=>{De.isMesh&&!De.userData.exterior&&!De.userData.glass&&V.push(De)});for(let De of[...n.props,...n.seats]){if(De.room!==I)continue;let le=new Cn;le.position.fromArray(De.pivot??De.eye),e.add(le);let Z=[];if(e.traverse(G=>{G.userData.part===De.id&&Z.push(G)}),!Z.length)throw Error("Missing part "+De.id);for(let G of Z)le.attach(G);le.userData.action=De;let k=De.defaultOpen?1:0;k&&(le.rotation.y=De.angle),r.set(De.id,{group:le,p:De,value:k,velocity:0,target:k,open:k})}e.updateMatrixWorld();let W=[],J=new yt,we=new yt,Ne={until:performance.now()+4};for(let De of V){let le=De;for(;le&&!le.userData.action;)le=le.parent;let Z=await Ah(De,Ne);if(x.set(De,Z),le){let k=Z.action=le.userData.action;if(f.push(Z),!k.pickResult){let G=k.rooms?k.id.replace("Door"," door"):k.label?.toLowerCase();Object.defineProperty(k,"pickResult",{value:{...k,openLabel:"Open "+G,closeLabel:"Close "+G}})}}else W.push(Z),J.union(we.copy(Z.box).applyMatrix4(De.matrixWorld));performance.now()>Ne.until&&(await new Promise(requestAnimationFrame),Ne.until=performance.now()+4)}u.push({fixed:W,bounds:J}),_=!1}async function E(I,O){let V={until:performance.now()+3};for(let W=0;W<I.length;W++){let J=x.get(I[W]);if(!J)continue;let we=await Ah(I[W],V,O[W]);we.action=J.action,J.high=we}}function M(){_=!1,C=-1/0}function y(I=innerWidth/2,O=innerHeight/2){if(h.setFromCamera(b.set(I/innerWidth*2-1,1-O/innerHeight*2),t),_&&g.equals(h.ray.origin)&&m.equals(h.ray.direction))return S;_=!0,g.copy(h.ray.origin),m.copy(h.ray.direction);let V=p(f,u);if(!V)return S=void 0;let W=V.action,J=W.pickResult;if(J.kind==="screen"&&(J.uv=V.uv),J.kind==="piano"&&(J.hit=V.point),J.rooms||J.kind==="cabinet"||J.kind==="drawer"){let we=J.rooms&&(!c.has(J.rooms[0])||!c.has(J.rooms[1]));J.label=we?"Opening soon\u2026":r.get(J.id).target?J.closeLabel:J.openLabel}return S=J}let C=-1/0,D;function P(I,O){let V=performance.now();return V-C>=50&&(C=V,D=y(I,O)),D}function L(I,O=!1){if(!I)return;if(O||o.interrupt(),_=!1,I.kind==="screen")return l.interact(I.id,I.uv);if(I.kind==="piano"){let[W,J]=I.keyRange,we=60;if(I.hit&&I.hit.y<.79&&I.hit.y>.62){let Ne=Ge.clamp((I.hit.z-W)/(J-W)*52,0,51.99),De=Math.floor(Ne);if(we=21+12*Math.floor(De/7)+[0,2,3,5,7,8,10][De%7],I.hit.y>.694){let le=Math.round(Ne),Z=[0,2,3,5,7,8,10][(le+6)%7];le>0&&le<52&&![2,7].includes(Z)&&(we=22+12*Math.floor((le-1)/7)+Z)}}A?A(we):a.piano(we,.8);return}let V=r.get(I.id);if(I.eye)return o.sit(I);if(!I.rooms?.some(W=>!c.has(W))){if(I.kind==="player")return a.onMusicControl("toggle");I.fixture?s.toggle(I.fixture):V.target=1-V.target,a.onInteract(!V.target&&I.closeClip?I.closeClip:I.clip,V.group,I)}}function H(I){let O=!1,V=!1;for(let W of r.values()){let{p:J,group:we}=W;if(J.eye||J.kind==="player"&&!J.speed)continue;J.kind==="player"&&(W.target=Number(a.musicState().playing));let Ne=W.value;if(J.fixture&&(W.target=s.fixtures[J.fixture].power.value),J.kind==="motor"||J.kind==="player")W.velocity=Ge.damp(W.velocity,W.target*J.speed,W.target?3:1.5,I),Math.abs(W.velocity)<.001&&!W.target&&(W.velocity=0),W.value+=W.velocity*I,J.kind==="motor"&&a.motor(J,we,Math.abs(W.velocity/J.speed));else{let De=J.frequency??9,le=Math.exp(-De*I),Z=W.value-W.target,k=W.velocity+De*Z;W.value=Ge.clamp(W.target+(Z+k*I)*le,0,1),W.velocity=(W.velocity-De*k*I)*le,Math.abs(W.value-W.target)+Math.abs(W.velocity)<1e-4&&(W.value=W.target,W.velocity=0),J.rooms&&!o.clearSwing(J,Ne,W.value,I)&&(W.value=Ne,W.velocity=0,W.target||(W.target=1)),W.open=Math.sin(Math.min(Math.PI/2,Math.abs(W.value*(J.angle??Math.PI/2))))}Math.abs(Ne-W.value)<1e-7||(O=!0,(J.rooms||J.kind==="drawer"||J.kind==="cabinet")&&(V=!0),J.rooms&&a.onDoorAngle(J.id,J.angle*W.value),J.displacement?we.position.fromArray(J.pivot).addScaledVector(d.fromArray(J.displacement),W.value):we.setRotationFromAxisAngle(d.fromArray(J.axis??v),W.value*(J.angle??1)),!W.velocity&&Ne!==W.target&&a.onInteract(J.stopClip,we,J))}return O&&(_=!1),V}o.onDoor(L),i.addEventListener("wheel",I=>{o.mode==="free"&&(I.preventDefault(),o.zoom(I.deltaY))},{passive:!1});let N;return i.addEventListener("pointerdown",I=>{if(!(I.pointerType!=="mouse"||I.button!==0)){if(o.interrupt(),document.pointerLockElement===i)return L(y());N={x:I.clientX,y:I.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(I.pointerId)}}),i.addEventListener("pointermove",I=>{if(!N)return;let O=I.clientX-N.x,V=I.clientY-N.y;!N.moved&&Math.hypot(O,V)<5||(N.moved=!0,o.turn(O-N.dx,V-N.dy,.0028*o.fov/60),N.dx=O,N.dy=V)}),i.addEventListener("pointerup",I=>{if(!N||I.pointerType!=="mouse"||I.button!==0)return;let O=!N.moved&&Math.hypot(I.clientX-N.x,I.clientY-N.y)<5;if(N=null,!O)return;let V=y(I.clientX,I.clientY);V?L(V):o.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{N=null}),i.addEventListener("pointercancel",()=>{N=null}),document.addEventListener("pointerlockchange",()=>{N=null}),{register:w,indexHigh:E,invalidatePick:M,activate:L,pick:y,hover:P,update:H,onPiano(I){A=I}}}function gv(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let r=n.shift(),s=t.get(r);for(let{p:o,open:a}of i.values()){if(!o.rooms?.includes(r))continue;let c=o.rooms.find(u=>u!==r),l=s.hops+1,h=l===1?a:.2*(s.through+a)+.6*s.through*a,f=l===1?.3+.38*a:(.18+.24*h)*.6**(l-2);f>(t.get(c)?.gain??0)&&(t.set(c,{gain:f,through:h,hops:l}),n.push(c))}}return t}function Up(i,e,t){let{clips:n,ir:r,stride:s,player:o,playlist:a}=i.audio,c=i.props.find(te=>te.kind==="piano"),l=i.props.find(te=>te.id==="vinyl"),h={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},f=.8,u=.72,p=1,b=i.audio.ambience?.accents,g=[],m=[],d,v,x,_=0,S=new Map,A=new Map,w=new Set,E=new Map,M=[],y=[],C=new z(...i.start),D,P,L,H,N,I,O,V,W,J,we,Ne=hi(i,C).irSends,De=0,le=!1,Z=0,k=i.time,G=i.audio.musicVolume,me=0,Q=!1,Se=0,Oe=0,F,X;function Y(){for(;De<(t?2:4)&&M.length;){let{url:te,request:Te,buf:Ce,resolve:Ee,reject:We}=M.shift();if(S.get(te)!==Te){Ee();continue}De++,new Promise((rt,ht)=>P.decodeAudioData(Ce.slice(0),rt,ht)).then(Ee,We).finally(()=>{De--,Y()})}}function ie(te,Te=!0){if(!S.has(te)){let Ce=fetch(te).then(Ee=>{if(!Ee.ok)throw Error(Ee.statusText);return Ee.arrayBuffer()}).then(Ee=>new Promise((We,rt)=>{let ht={url:te,request:Ce,buf:Ee,resolve:We,reject:rt};Te?M.unshift(ht):M.push(ht),Y()})).catch(Ee=>{S.get(te)===Ce&&(y.push(te+": "+Ee),S.delete(te))});S.set(te,Ce)}return S.get(te)}function _e(){!document.hidden&&["suspended","interrupted"].includes(P.state)&&P.resume().catch(()=>{})}function Fe(te){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!V&&["touchstart","touchend","click"].includes(te.type))try{V=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),V.setAttribute("playsinline",""),V.play()?.catch(()=>{V=null})}catch{}if(P?.state!=="running")try{let Te=window.AudioContext||window.webkitAudioContext;P??=new Te({latencyHint:"interactive"}),P.resume().catch(()=>{});let Ce=P.createBufferSource();if(Ce.buffer=P.createBuffer(1,1,P.sampleRate),Ce.connect(P.destination),Ce.start(),L)return;P.addEventListener("statechange",_e),document.addEventListener("visibilitychange",_e),L=P.createGain(),L.gain.value=le?0:u,d=P.createGain(),d.gain.value=p,d.connect(L),H=P.createAnalyser(),L.connect(H).connect(P.destination),N=P.createConvolver(),N.connect(L),I=P.createBiquadFilter(),I.type="lowpass",I.frequency.value=4500,I.connect(N),O=P.createDelay(.1),O.delayTime.value=.018;let Ee=P.createBiquadFilter();Ee.type="highshelf",Ee.frequency.value=3800,Ee.gain.value=-3,D=P.createConvolver(),O.connect(Ee).connect(D).connect(L),ie(r).then(We=>{We&&(N.buffer=We)});for(let[We,rt]of Object.entries(n))rt.forEach((ht,St)=>ie(ht,St<2&&["wood","tile","rug"].includes(We)));T()}catch(Te){y.push(String(Te))}}for(let te of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(te,Fe,{capture:!0,passive:!0});let Re=new z,ae=new z,Pe=new z;function Me(te,Te=!1){let{group:Ce,anchor:Ee,pan:We,lp:rt,hp:ht,level:St,foot:Ut,key:nn,send:Xe}=te,pt=Ce?Ce.localToWorld(Re.copy(Ee)):Ee,lt=Ut?J:te.room??hi(i,pt)?.id;W??=gv(e,J);let{gain:bt,through:zt,hops:un}=W.get(lt)??{gain:.12,through:0,hops:2},ni=C.distanceTo(pt),Rt=Ge.clamp((ni-1)/4.5,0,1),rn=P.currentTime;We.positionX.value=pt.x,We.positionY.value=pt.y,We.positionZ.value=pt.z;let Kt=un===0?18e3-6e3*Rt:un===1?900+3300*zt:520+1080*zt,is=un===0?32+38*Rt:un===1?65+10*Rt+10*(1-zt):105+10*Rt+15*(1-zt),U=bt*te.volume;if(te.piano&&(Kt=Math.min(Kt,te.cutoff),un||(is=20)),te.platter&&(Kt=Math.min(Kt,670)),te.window&&(Kt=un?420+240*zt:1050-300*Rt,te.trim.gain.setTargetAtTime(nn==="exterior_day"?1-k:k,rn,.15)),te.detail&&(U*=1-Ge.smoothstep(ni,.6,2.5)),te.music){un?un===1&&(Kt=1050+7150*zt):(Kt=18e3,is=22);let ee=.105+.055*Rt+.06*(1-bt);Xe.gain.setTargetAtTime(ee,rn,.08)}Te&&!te.window&&!te.music&&!te.detail&&(Ut||(rt.frequency.value=Kt),ht.frequency.value=is,St.gain.value=U),Ut||rt.frequency.setTargetAtTime(Kt,rn,.08),ht.frequency.setTargetAtTime(is,rn,.08),St.gain.setTargetAtTime(U,rn,te.window?.15:te.detail?.045:.08)}async function R(te,Te,Ce,Ee={}){if(!L)return;let{loop:We=!1,foot:rt=!1,volume:ht=.5}=Ee,St=Ee.music?[a[me].url]:Ee.piano?[Ee.sample.url]:n[te];if(!St?.length)return;let Ut=Math.floor(Math.random()*St.length);A.get(te)===Ut&&(Ut=(Ut+1)%St.length),A.set(te,Ut);let nn=Ee.buffer??await ie(St[Ut]);if(!nn||Ee.id!=null&&Ee.id!==Se)return;let Xe=P.createBufferSource(),pt=P.createBiquadFilter(),lt=P.createBiquadFilter(),bt=P.createPanner(),zt=P.createGain(),un=P.createGain();Xe.buffer=nn,Xe.loop=We,Ee.piano&&(Xe.playbackRate.value=Ee.rate),Ee.platter&&(Xe.playbackRate.value=.18,Xe.playbackRate.setTargetAtTime(.47,P.currentTime,.18)),rt&&(Xe.playbackRate.value=.96+.08*Math.random()),pt.type="lowpass",pt.frequency.value=Ee.window?1050:rt?te==="rug"?170:te==="tile"?470:220:18e3,pt.Q.value=rt?.6:.707,lt.type="highpass",lt.frequency.value=32,bt.panningModel="HRTF",bt.distanceModel="inverse",bt.refDistance=Ee.detail?.35:1.1,bt.rolloffFactor=Ee.music?.62:1.3;let ni=!Ee.window&&!Ee.detail&&!Ee.music&&!Ee.piano;un.gain.value=ni?Ne[rt?0:1]:Ee.detail?.04:Ee.piano?.17:.105,zt.gain.value=We||Ee.music?0:ht;let Rt=P.createGain();if(Rt.gain.value=Ee.window?0:Ee.music?G/f:1,Ee.piano){let Kt=P.createBiquadFilter();Kt.type="peaking",Kt.frequency.value=235,Kt.Q.value=.76,Kt.gain.value=1.65,Xe.connect(Kt).connect(Rt)}else Xe.connect(Rt);Rt.connect(lt).connect(pt).connect(zt).connect(bt),bt.connect(Ee.window?d:L),Ee.window||bt.connect(un).connect(ni?I:Ee.music?O:N);let rn={...Ee,contact:ni,trim:Rt,source:Xe,pan:bt,lp:pt,hp:lt,level:zt,group:Te,anchor:Ce,foot:rt,volume:ht,key:te,send:un,started:P.currentTime};return Me(rn,!0),w.add(rn),Xe.onended=()=>{w.delete(rn),bt.disconnect(),un.disconnect(),F===rn&&(F=null,K("next"))},Xe.start(0,(Ee.offset??0)%nn.duration),rn}async function T(){if(b)for(let We of n[b.clip])ie(We).then(rt=>{rt&&m.push(rt)});let te=0;for(let We of i.rooms)for(let rt of We.windows){let ht=new z(...rt.center),St={loop:!0,window:!0,volume:.105,room:We.id,offset:te++*3.71};R("exterior_day",null,ht,St).then(Ut=>{Ut&&b&&g.push(Ut.hp)}),R("exterior_night",null,ht,St)}let Te=await ie(n.room_tone[0]);if(!Te)return;let Ce=P.createGain(),Ee=P.createBufferSource();Ce.gain.value=0,Ee.buffer=Te,Ee.loop=!0,Ee.connect(Ce).connect(d),Ee.start(),Ce.gain.setTargetAtTime(.032,P.currentTime,.15)}function $(){return 1-Ge.smoothstep(k,b.fadeStart,b.fadeEnd)}function ce(){if(!g.length||!m.length||!$())return;let te=P.currentTime;if(x??=te+9+Math.random()*9,te<x||v)return;x=null;let Te=P.createBufferSource();Te.buffer=m[_++%m.length],v=P.createGain(),v.gain.value=$(),Te.connect(v).connect(g[Math.floor(Math.random()*g.length)]),Te.onended=()=>{v.disconnect(),v=null},Te.start()}function xe(te){te&&(w.delete(te),te.platter&&te.source.playbackRate.setTargetAtTime(.1,P.currentTime,.22),te.level.gain.setTargetAtTime(0,P.currentTime,te.platter?.135:.025),te.source.stop(P.currentTime+(te.platter?.81:.15)))}async function K(te){if(!L||!a.length)return;let Te=++Se;if(te==="toggle"?(Q=!Q,F&&(Oe=P.currentTime-F.started+F.offset)):(S.delete(a[me].url),me=Number.isInteger(te)?te:(me+(te==="next"?1:-1)+a.length)%a.length,Q=!0,Oe=0),xe(F),xe(X),F=X=null,!Q)return;D.buffer||ie(i.audio.musicIR).then(ht=>{ht&&!D.buffer&&(D.buffer=ht)});let Ce=new z(...o.position),Ee=await R("music",null,Ce,{id:Te,music:!0,offset:Oe,volume:.68,room:o.room});if(Se!==Te||(F=Ee,Q=!!Ee,!Q))return;let We=l?new z(...l.pivot):Ce,rt=await R(o.motor,null,We,{id:Te,detail:!0,platter:!0,loop:!0,volume:.022,room:o.room});Se===Te&&(X=rt)}function ze(te){G=Ge.clamp(te,0,1),F?.trim.gain.setTargetAtTime(G/f,P.currentTime,.04)}function q(te){p=Ge.clamp(te,0,1),d?.gain.setTargetAtTime(p,P.currentTime,.04)}function re(te){u=Ge.clamp(te,0,1),le||L?.gain.setTargetAtTime(u,P.currentTime,.025)}function he(){return le=!le,L?.gain.setTargetAtTime(le?0:u,P.currentTime,.025),le}function j(te,Te,Ce){if(Z+=Ce,Z<s||!Te)return;Z%=s;let We=Te.zones?.find(rt=>Rp([te.x,te.z],rt.polygon))?.surface??Te.surface;R(We,null,new z(te.x,(Te.floor??0)+.04,te.z),{foot:!0,volume:We==="rug"?.112:.158})}function oe(te,Te,Ce){if(!te)return;let Ee=Ce.eye?[0,-.61,0]:Ce.kind==="cabinet"?[.21,.21,0]:[0,0,0];return R(te,Te,new z(...Ce.anchor??Ee),{room:Ce.room,volume:h[te]})}let ue=!1;function ge(){if(!(ue||!L||P.state!=="running")){ue=!0;for(let{midi:te,url:Te}of i.audio.piano)(te===48||te>=57&&te<=84)&&ie(Te,!1)}}function ye(te,Te=!1){if(!te||!w.has(te))return;let Ce=P.currentTime,Ee=te.trim.gain,We=Te?Ce:Math.max(Ce,te.started+.085);if(Ee.cancelScheduledValues(Ce),Ee.setValueAtTime(Ee.value,Ce),Te)w.delete(te),Ee.linearRampToValueAtTime(0,Ce+.04),te.source.stop(Ce+.041);else{let rt=te.midi>=89?.48:Ge.lerp(.24,.09,(te.midi-21)/87);Ee.setTargetAtTime(0,We,rt),te.source.stop(We+rt*8)}}async function Ie(te,Te=.8,Ce=!1){if(!L||!c||!Number.isFinite(te)||!(Te>0))return;te=Ge.clamp(Math.round(te),21,108),Te=Math.min(1,Te);let Ee=i.audio.piano[Math.round((te-21)/3)],We=ie(Ee.url);ge();let rt=await We;if(!rt)return;let ht=[...w].filter(nn=>nn.piano);ht.length>=16&&ye(ht[0],!0);let St=new z(...c.pivot);St.z=Ge.lerp(...c.keyRange,(te-21)/87);let Ut=await R("piano",null,St,{piano:!0,buffer:rt,room:c.room,sample:Ee,midi:te,rate:2**((te-Ee.midi)/12),cutoff:Ge.lerp(1800,14e3,Te**1.5),volume:.89*Te**1.3});return Ce||setTimeout(()=>ye(Ut),1150),Ut}function B(te,Te,Ce){if(!te.loop||!L)return;!E.has(te.id)&&Ce>.01&&(E.set(te.id,null),R(te.loop,Te,new z(...te.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:te.room}).then(We=>E.set(te.id,We)));let Ee=E.get(te.id);Ee&&(Ee.source.playbackRate.setTargetAtTime(.4+.6*Ce,P.currentTime,.07),Ee.volume=Ce*.45,Ce===0&&(xe(Ee),E.delete(te.id)))}function se(te,Te){W=null}function pe(te){if(k=te,b&&!$()&&(x=null),v){let Te=v.gain;Te.cancelScheduledValues(P.currentTime),Te.setValueAtTime(Te.value,P.currentTime),Te.linearRampToValueAtTime($(),P.currentTime+.04)}}function Ae(te){C.copy(te.position);let Te=hi(i,C),Ce=Te?.id??J;if(Te&&Ce!==J){Ne=Te.irSends;for(let We of w)We.contact&&We.send.gain.setTargetAtTime(Ne[We.foot?0:1],P.currentTime,.08)}if((Ce!==J||e.size!==we)&&(J=Ce,we=e.size,W=null),!L)return;!ue&&J===c?.room&&ge(),b&&ce(),te.getWorldDirection(ae),Pe.copy(te.up).applyQuaternion(te.quaternion);let Ee=P.listener;Ee.positionX.value=C.x,Ee.positionY.value=C.y,Ee.positionZ.value=C.z,Ee.forwardX.value=ae.x,Ee.forwardY.value=ae.y,Ee.forwardZ.value=ae.z,Ee.upX.value=Pe.x,Ee.upY.value=Pe.y,Ee.upZ.value=Pe.z;for(let We of w)Me(We)}let ve;function be(){return(!ve||me!==ve.track||Q!==ve.playing||u!==ve.volume||G!==ve.musicVolume||p!==ve.ambienceVolume||le!==ve.muted)&&(ve={track:me,playing:Q,volume:u,musicVolume:G,ambienceVolume:p,muted:le}),ve}function ke(){let te=new Float32Array(H?.fftSize??1);return H?.getFloatTimeDomainData(te),{...be(),musicGain:F?.trim.gain.value??0,irLoaded:!!N?.buffer,errors:y,context:P?.state??"inactive",masterGain:L?.gain.value??(le?0:u),rms:Math.sqrt(te.reduce((Te,Ce)=>Te+Ce*Ce,0)/te.length),voices:[...w].map(Te=>({low:Te.lp.frequency.value,high:Te.hp.frequency.value,position:["X","Y","Z"].map(Ce=>Te.pan["position"+Ce].value),gain:Te.level.gain.value*(Te.window?Te.trim.gain.value:1),send:Te.window?0:Te.send.gain.value,foot:Te.foot,key:Te.key,...Te.piano&&{midi:Te.midi,sample:Te.sample.url,rate:Te.source.playbackRate.value}}))}}return{masterNode:()=>L,getAnalyser:()=>H,onMute:he,onInteract:oe,motor:B,onStep:j,onTimeChange:pe,onDoorAngle:se,setVolume:re,setAmbienceVolume:q,onMusicVolume:ze,onMusicControl:K,musicState:be,update:Ae,state:ke,play:R,piano:Ie,dampNote:ye}}function Np(i,e,t,n){let r=i("keysPad"),s=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],o="AWSEDFTGYHUJK",a=[],c=60,l=d=>s[d%12]+(Math.floor(d/12)-1),h=new Map;function f(d){h.get(d)?.then(e.dampNote),h.delete(d)}function u(){for(let d of h.keys())f(d)}addEventListener("blur",u),addEventListener("keyup",d=>f(d.code));function p(){u(),r.hidden=!0,document.body.classList.remove("piano")}function b(d){c=Math.max(24,Math.min(96,d)),i("note").value=l(c),a.forEach((v,x)=>v.setAttribute("aria-label",l(c+x)))}function g(d,v){r.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),r.hidden=!1,b(12*Math.floor(d/12))),i("note").value=l(d);let x=e.piano(d,.8,v!=null);v!=null&&h.set(v,x),n.notifyPianoNote(d,.8);let _=a[d-c];_&&(_.classList.add("pressed"),clearTimeout(_.timer),_.timer=setTimeout(()=>_.classList.remove("pressed"),170))}let m=0;for(let[d,v]of[...o].entries()){let x=document.createElement("button");x.innerHTML="<span>"+v+"</span>",s[d%12].includes("\u266F")?(x.className="sharp",x.style.left=100*m/8+"%"):m++,x.onpointerdown=_=>{_.preventDefault(),x.setPointerCapture(_.pointerId),g(c+d,_.pointerId)},x.onlostpointercapture=_=>f(_.pointerId),x.onclick=_=>{!_.detail&&!_.pointerType&&g(c+d)},i("octave").append(x),a.push(x)}return i("up").onclick=()=>b(c+12),i("down").onclick=()=>b(c-12),i("closePiano").onclick=p,addEventListener("keydown",d=>{if(document.querySelector("dialog[open]")||r.hidden||d.altKey||d.ctrlKey||d.metaKey)return;if(d.code==="Escape")return d.preventDefault(),p();if(!d.code.startsWith("Key"))return;let v=o.indexOf(d.code.slice(3));v<0||(d.preventDefault(),d.repeat||g(c+v,d.code))},!0),{play:g,hide:p}}var qe=i=>document.getElementById(i),$s=(i,e)=>qe(i).setAttribute("aria-pressed",e);function ta(i,e){let t=qe(i);t.hidden!==e&&(t.hidden=e)}function Eh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,qe(i).append(n),n}var Fp;function na(i){let e=qe("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(Fp),Fp=setTimeout(()=>e.hidden=!0,1500)}function bv(i,e){let t=Array.from(document.querySelectorAll("#time button"),d=>d.title);t.forEach((d,v)=>Eh("moods",d,()=>c(v)));let n=qe("scrub"),r=document.querySelectorAll("#moods button,#time button"),s=document.createElement("input");Object.assign(s,{type:"range",min:0,max:1,step:.001,value:i});let o,a;function c(d){e(),a={from:+s.value,to:d/2,elapsed:0}}function l(d){let v=(a?.to??+s.value)*2,x=((d>0?Math.floor(v):Math.ceil(v))+d+3)%3;c(x),na(t[x])}function h(d){a=null,e(),s.value=d}function f(d){if(a){a.elapsed+=d;let v=Math.min(1,a.elapsed/.65);s.value=a.from+(a.to-a.from)*v*v*(3-2*v),v===1&&(a=null)}m()}let u=qe("time"),p=Array.from(u.querySelectorAll("button")),b=null;p.forEach((d,v)=>{d.onclick=x=>{x.detail||c(v)}});let g=d=>{let v=qe("rail").getBoundingClientRect();h(Math.max(0,Math.min(1,(d.clientX-v.left)/v.width)))};u.onpointerdown=d=>{if(b||d.button!==0)return;let v=p.indexOf(d.target.closest("button"));b={id:d.pointerId,x:d.clientX,stop:v},u.setPointerCapture(d.pointerId),v<0&&g(d)},u.onpointermove=d=>{b?.id===d.pointerId&&(b.stop>=0&&Math.abs(d.clientX-b.x)<5||(b.stop=-1,g(d)))},u.onpointerup=d=>{b?.id===d.pointerId&&(b.stop>=0?c(b.stop):g(d),b=null)},u.onpointercancel=u.onlostpointercapture=d=>{b?.id===d.pointerId&&(b=null)},n.onkeydown=d=>{let v={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[d.key];v&&(d.preventDefault(),d.stopPropagation(),h(Math.max(0,Math.min(1,+s.value+v))))};function m(){o!==s.value&&(o=s.value,n.setAttribute("aria-valuenow",o),qe("thumb").style.setProperty("--position",o*100+"%"),r.forEach((d,v)=>d.setAttribute("aria-pressed",Math.abs(+o-v%3/2)<.01)))}return m(),{slider:s,update:f,step:l,set:h}}function Op(i,e,t,n){let r=e.isTouchDevice;document.body.classList.toggle("touch",r),qe("touch").hidden=!r,qe("keys").hidden=r;let s=qe("settings"),o={},a=bv(i.time,()=>{for(let le of Object.values(o))le.override=null}),c=qe("playlist"),l=qe("musicTrack"),h=t.musicState(),f=[0,0],u,p,b,g;function m(le){c.inert=!le,qe("playlistToggle").setAttribute("aria-expanded",le),le&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}qe("playlistToggle").onclick=()=>m(c.inert),document.addEventListener("pointerdown",le=>{!c.inert&&!le.target.closest("#nowPlaying")&&m(!1)},!0),i.audio.playlist.forEach(({title:le},Z)=>{l.add(new Option(le)),Eh("playlist",le,()=>{t.onMusicControl(Z),m(!1),qe("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let le of document.querySelectorAll("[data-music]"))le.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(le.dataset.music)+1]);qe("playlistToggle").title=r?"":"J / K \xB7 Prev / Next \xB7 N Next",qe("quickMute").onclick=()=>t.onMute(),qe("flash").onclick=qe("light").onclick=()=>{n.visible=!n.visible,$s("flash",n.visible),$s("light",n.visible),na(n.visible?"Flashlight on":"Flashlight off")},$s("flash",!1),$s("light",!1);function d(le,Z,k,G,me,Q=1,Se=.01,Oe=0){let F=document.createElement("label");F.className="row",F.htmlFor=Z,F.textContent=k;let X=document.createElement("input");if(X.id=Z,qe(le).append(F),typeof G=="boolean")X.type="checkbox",X.checked=G,X.onchange=()=>me(X.checked),F.append(X);else{let Y=document.createElement("output");Y.id=Z+"Out",F.append(Y),Object.assign(X,{type:"range",min:Oe,max:Q,step:Se,value:G});let ie=()=>{Y.value=Z==="grain"?Number(X.value).toFixed(3):Math.round(100*X.value)+"%"};X.oninput=()=>{ie(),me(+X.value)},ie(),qe(le).append(X)}}let v=e.settings;d("adjust","exposure","Exposure",v.exposureScale.value,le=>v.exposureScale.value=le,2,.01,.45),d("adjust","vignette","Vignette",v.vignette.value,le=>v.vignette.value=le),d("adjust","grain","Film Grain",v.grain.value,le=>v.grain.value=le,.05,.001),d("adjust","gtao","Contact AO",v.gtao,le=>v.gtao=le),d("adjust","bloom","Bloom",v.bloom,le=>v.bloom=le),d("adjust","treeLights","Christmas Tree",!1,le=>o.xmas.override=Number(le)),d("input","bob","Head Bob",!0,le=>u.bob=le),d("input","sensitivity",r?"Look Sensitivity":"Mouse Sensitivity",1,le=>u.sensitivity=le,1.65,.05,.35),d("input","volume","Sound Volume",h.volume,t.setVolume),d("input","musicVolume","Music Volume",h.musicVolume,le=>{qe("pillVolume").value=le,t.onMusicVolume(le)}),d("input","ambienceVolume","Ambience",h.ambienceVolume,t.setAmbienceVolume),d("input","mute","Mute",h.muted,t.onMute),qe("pillVolume").value=h.musicVolume,qe("pillVolume").oninput=le=>{qe("musicVolume").value=le.target.value,qe("musicVolume").oninput()},qe("quality").onchange=le=>{e.setQuality(le.target.value),qe("gtao").checked=v.gtao,qe("bloom").checked=v.bloom};let x=qe("room");function _(){s.close(),qe("touch").before(qe("quick")),qe("menu").setAttribute("aria-expanded",!1),x.focus()}function S(){if(s.open)return _();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),m(!1),g=null,s.prepend(qe("quick")),s.showModal(),qe("sheet").scrollTop=0,qe("menu").setAttribute("aria-expanded",!0)}qe("menu").onclick=S,s.oncancel=le=>{le.preventDefault(),_()},s.onclick=le=>{le.target===s&&_()};let A=["walk","free","tour"],{living:w,gallery:E,kitchen:M,bedroom:y,office:C}=i.qa.views,D={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},P=[w,E,M,D,y,C],L=-1;function H(){return g&&!document.pointerLockElement?b.pick(...g):b.pick()}function N(le,Z,k,G){o=k.fixtures,b=Z,u=le,p=Np(qe,t,u,G),b.onPiano(p.play);function me(Q){p.hide(),L=-1,u.setMode(Q),_(),Q==="walk"&&!r&&x.requestPointerLock?.()?.catch(()=>{}),na({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[Q])}for(let Q of A)qe(Q).onclick=()=>me(Q);qe("resume").onclick=()=>me("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((Q,Se)=>{let Oe=Eh("views",Q,()=>{p.hide(),u.setMode("free"),i.prioritize?.(i.rooms[Math.max(0,Se-1)].id),u.viewpoint(P[Se]),L=Se,_()});Oe.disabled=!0}),qe("stand").onclick=()=>u.sit(null),qe("interact").onclick=()=>b.activate(b.pick()),x.addEventListener("pointermove",Q=>{g=!r&&!Q.buttons&&!document.pointerLockElement?f:null,f[0]=Q.clientX,f[1]=Q.clientY,Q.buttons&&(L=-1)}),x.addEventListener("pointerleave",()=>{g=null}),document.addEventListener("pointerlockchange",()=>{g=null}),addEventListener("keydown",Q=>{if(!(Q.defaultPrevented||Q.repeat||Q.altKey||Q.metaKey||Q.ctrlKey)){if(Q.code==="Escape"){Q.preventDefault(),c.inert?s.open?_():document.pointerLockElement?document.exitPointerLock():u.touring?u.interrupt():S():(m(!1),qe("playlistToggle").focus());return}Q.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(Q.code)&&qe("flash").click(),!s.open&&(Q.key==="?"&&S(),Q.code==="KeyH"&&document.body.classList.toggle("nohud"),Q.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(Q.code)&&t.onMusicControl("next"),(Q.code==="KeyQ"||Q.code==="KeyE")&&a.step(Q.code==="KeyE"?1:-1),Q.code==="KeyT"&&me(u.touring?"free":"tour"),/^Digit[1-6]$/.test(Q.code)&&!document.pointerLockElement&&qe("views").children[Number(Q.key)-1]?.click(),Q.code==="KeyF"&&(u.seat?u.sit(null):b.activate(H())))}})}let I={},O,V,W,J,we;function Ne(le){let{track:Z,playing:k,muted:G}=le;Z!==I.track&&(qe("piece").textContent=i.audio.playlist[Z].title,I.track!==void 0&&na(qe("piece").textContent),l.selectedIndex=Z,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[Z].setAttribute("aria-current","true")),k!==I.playing&&(qe("playMusic").textContent=k?"\u275A\u275A":"\u25B6",qe("playMusic").setAttribute("aria-label",k?"Pause music":"Play music")),G!==I.muted&&(I.muted!==void 0&&na(G?"Muted":"Unmuted"),qe("mute").checked=G,$s("quickMute",G),qe("quickMute").title=G?"Unmute":"Mute",qe("quickMute").setAttribute("aria-label",qe("quickMute").title)),I=le;let me=v.status;if(J!==me&&(qe("qualityStatus").textContent=J=me,qe("gtao").checked=v.gtao,qe("bloom").checked=v.bloom),!u)return;!qe("keysPad").hidden&&hi(i,u.pos)?.id!==i.rooms[2].id&&p.hide();let Q=i.getLightState().tree;qe("treeLights").checked!==Q&&(qe("treeLights").checked=Q);let{mode:Se,seat:Oe,moving:F}=u,X=!!document.pointerLockElement,Y=!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(ta("touch",!r||Y),ta("keys",r||Y||u.touring),Se!==O&&(O=Se,A.forEach(Fe=>$s(Fe,Se===Fe)),qe("joystick").hidden=Se!=="walk"),L!==we&&(we=L,Array.from(qe("views").children).forEach((Fe,Re)=>Fe.setAttribute("aria-pressed",Re===L))),Y){De(null),ta("reticle",!0);return}let ie=!F&&!u.touring&&(r||X||g)?g&&!X?b.hover(g[0],g[1]):b.hover():null;De(Oe&&ie?.kind!=="screen"?null:ie),ta("reticle",!X&&!(r&&Se==="walk")),ta("stand",!Oe||F);let _e=Oe?F?u.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(Se==="free"?"Drag to look":X?"ESC Cursor":"Click room to look"):Se==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":X?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";_e!==V&&(qe("keys").textContent=V=_e)}function De(le){let Z=g&&le?"pointer":"";qe("room").style.cursor!==Z&&(qe("room").style.cursor=Z);let k=le?.eye?"Sit on "+le.label.split(" \xB7 ").at(-1):le?.label??"",G=qe(r?"interact":"action");if(k!==W&&(W=k,G.hidden=!k,G.textContent=r?k.split(" \xB7 ")[0]:"Click / F \xB7 "+k),!k||r)return;let me=g?.[0]??innerWidth/2,Q=g?.[1]??innerHeight/2,Se=G.offsetWidth/2+4;G.style.left=Math.max(Se,Math.min(innerWidth-Se,me))+"px",G.style.top=Q+(Q>innerHeight-55?-42:18)+"px"}return{connect:N,sync:Ne,update:a.update,setTime:a.set,slider:a.slider,clearFocus(){g=null,p.hide(),De(null),m(!1)}}}function kp(i,e,t,n){let r=document.getElementById("joystick"),s=document.getElementById("nub"),o={x:0,z:0,reset:l};if(n){for(let u of["gesturestart","gesturechange","gestureend"])document.addEventListener(u,p=>p.preventDefault(),{passive:!1});for(let u of document.querySelectorAll("button:not(#playlist button,#octave button)"))u.onpointerup=p=>{p.pointerType==="touch"&&!p.isPrimary&&document.elementFromPoint(p.clientX,p.clientY)?.closest("button")===u&&u.click()}}let a=null,c=null;function l(){a=null,c=null,o.x=o.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform="")}function h(u,p,b,g){!r||!s||(r.classList.add("active"),r.style.transform=`translate3d(${u-r.offsetWidth/2}px,${p-r.offsetHeight/2}px,0)`,s.style.transform=`translate3d(${b}px,${g}px,0)`)}i.addEventListener("pointerdown",u=>{if(u.pointerType!=="touch")return;let p=i.getBoundingClientRect(),b=Math.min(p.width,p.height),g=u.clientX-p.left<p.width*.5;if(g&&e.mode!=="free"&&!a){let m=Math.max(40,Math.min(78,b*.14));a={id:u.pointerId,x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,time:u.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(u.pointerId),r.style.setProperty("--diameter",2*m+"px"),h(a.x,a.y,0,0),u.preventDefault();return}(!g||e.mode==="free")&&!c&&(c={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,b)},i.setPointerCapture(u.pointerId),u.preventDefault())}),i.addEventListener("pointermove",u=>{if(a&&u.pointerId===a.id){let p=u.clientX-a.x,b=u.clientY-a.y,g=Math.hypot(p,b);a.distanceMoved+=Math.hypot(u.clientX-a.startX,u.clientY-a.startY),a.startX=u.clientX,a.startY=u.clientY;let m=Math.min(1,Math.max(0,(g/a.radius-.085)/.915)),d=p/(g||1),v=b/(g||1);o.x=m*d,o.z=m*v,g>a.radius&&(a.x=u.clientX-d*a.radius,a.y=u.clientY-v*a.radius);let x=Math.min(g,a.radius);h(a.x,a.y,d*x,v*x);return}if(c&&u.pointerId===c.id){let p=u.clientX-c.x,b=u.clientY-c.y;c.x=u.clientX,c.y=u.clientY,c.distanceMoved+=Math.hypot(p,b),Math.abs(p)<=160&&Math.abs(b)<=160&&(p||b)&&e.turn(p*c.scale,b*c.scale)}});function f(u){if(a&&u.pointerId===a.id){let p=u.type==="pointerup"&&a.distanceMoved<12&&u.timeStamp-a.time<300;a=null,o.x=o.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform=""),p&&t&&t.activate(t.pick(u.clientX,u.clientY));return}if(c&&u.pointerId===c.id){let p=u.type==="pointerup"&&c.distanceMoved<12&&u.timeStamp-c.time<300;c=null,p&&t&&t.activate(t.pick(u.clientX,u.clientY))}}return i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),i.addEventListener("lostpointercapture",u=>{(a?.id===u.pointerId||c?.id===u.pointerId)&&f(u)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),o}var Qs=i=>document.getElementById(i);function ts(i){Qs("progress").textContent="Loading NYC Apartment... "+i+"%",Qs("bar").style.width=i+"%"}ts(5);var ct=await(await fetch("./showcase_manifest.json?v=29")).json(),fi=document.querySelector("canvas"),Ai=new Ir,Et=new Ht(68,1,.1,115),Xt=wp(fi,Et,ct);fi.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});fi.addEventListener("webglcontextrestored",()=>location.reload());var Qr=new Or(16774109,14,14,.46,.65);Qr.visible=!1;Qr.target.position.z=-1;Et.add(Qr,Qr.target);Ai.add(Et);var Ei=new Map,di=Up(ct,Ei,Xt.isTouchDevice);ct.audio.ambienceVolume!=null&&di.setAmbienceVolume(ct.audio.ambienceVolume);var es=Op(ct,Xt,di,Qr);es.sync(di.musicState());ts(15);ct.exterior=up({isTouch:Xt.isTouchDevice});Ai.add(ct.exterior.group);var Ji=await Tp(Ai,Xt,ct,Ei),ra=es.slider,Ph=Ji.fixtures.xmas,Rh={},xv=Object.values(Ji.fixtures);function vv(i){return i.override===0}ct.getLightState=()=>(Rh.tree=(Ph.override??Ph.power.value)>=.1,Rh.mode=+ra.value<.25?0:+ra.value<.75?1:xv.every(vv)?3:2,Rh);var Zr,ia;function Xp(){return{position:Et.position.clone(),rotation:Et.quaternion.clone(),near:Et.near}}var ji=ap({scene:Ai,camera:Et,gl:Xt.gl,cfg:ct,sound:di,onTvModeChange:Xt.setTvOn,onFocusChange(i){Zr={start:i?Xp():ia,near:i?null:Et.near,elapsed:0},vr.keys.clear(),Fh.reset(),es.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||fi.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){Ph.override=t?1:0;return}es.setTime(e),!n&&e===1&&Object.values(Ji.fixtures).forEach(r=>r.override=0)}});addEventListener("pagehide",i=>{i.persisted||(ji.dispose(),Xt.disposePanels(),ct.exterior.dispose())});var Ih,Ki=new Set,jp=new Map,vr=Cp(fi,Et,ct,Ei,di.onStep,di.onInteract,Ki),ns=Lp(fi,Ai,Et,ct,Ei,Ji,vr,di,Ki,ji);es.connect(vr,ns,Ji,ji);var Fh=kp(fi,vr,ns,Xt.isTouchDevice);Hc.setURLModifier(i=>i.startsWith("assets/nyc_")&&!i.includes("?")?i+"?v=29":i);var An=Od(ct,Ei);ct.openDoor=i=>Ei.get(i)?.value>.005;var Yi=xp(ct,Xt,Et,ns,An);async function Yp(i){let{scene:e,parser:t}=await Yi.low[ct.rooms.indexOf(i)];return Yi.low[ct.rooms.indexOf(i)]=null,Yi.bind(i.id,e),i===ol&&ts(50),await Ji.patch(i,e,t),await Xt.compile(e,Ai),e}async function Kp(i){let e=await(al.get(i)??Yp(i));jp.set(i.id,e),Ai.add(e),ji.bindRoom(i.id,e),await ns.register(i.id,e),An.bind(i.id,e),i===ol&&(e.traverse(n=>{n.userData.surrounds&&(Ih=n)}),Ai.attach(Ih)),Ki.add(i.id);let t=ct.rooms.indexOf(i);Qs("views").children[t?t+1:0].disabled=!1,t||(Qs("views").children[1].disabled=!1),Xt.gl.shadowMap.needsUpdate=!0}var[ol,...Bp]=ct.rooms;ts(25);var al=new Map;if(!Xt.isTouchDevice)for(let i of ct.rooms)al.set(i,Yp(i));await Kp(ol);al.delete(ol);var _v=Yi.entry();ts(90);var nl=!1,Ch=0,zp;function sa(i){es.update(i);let e=+ra.value;zp!==e&&(di.onTimeChange(e),zp=e),Ji.update(e,i);let t=ns.update(i);if(Ch+=i,nl||=t,nl&&Ch>=.1&&(Xt.gl.shadowMap.needsUpdate=!0,Ch=0,nl=!1),!ji.isFocused()&&!document.querySelector("dialog[open]")&&vr.update(i,Fh),ji.update(i,e),Zr?.start){let n=Zr.start;Zr.elapsed+=i;let r=Ge.smoothstep(Zr.elapsed,0,.32);Et.position.lerp(n.position,1-r),Et.quaternion.slerp(n.rotation,1-r),Et.near=Ge.lerp(n.near,Zr.near??Et.near,r),Et.updateProjectionMatrix(),Et.updateMatrixWorld(),r===1&&(Zr=null)}ji.isFocused()&&(ia??=Xp(),ia.position.copy(Et.position),ia.rotation.copy(Et.quaternion),ia.near=Et.near),di.update(Et),es.sync(di.musicState())}var rl=location.search==="?qa",yv=Array.from({length:1<<ct.rooms.length},(i,e)=>new Set(ct.rooms.filter(t=>e&An.bits.get(t.id)).map(t=>t.id))),Dh=Object.values(Ji.fixtures),Vp=new Float64Array(Dh.length),Hp=new Float64Array(An.doors.length),Lh=0,Gp,Wp,qp,Uh,Nh;ct.reflectionState=0;function Mv(){let i=+ra.value,e=Gp!==Qr.visible||Wp!==i||qp!==Ki.size;Gp=Qr.visible,Wp=i,qp=Ki.size;for(let t=0;t<Dh.length;t++){let n=Math.round(Dh[t].power.value*1e4);Vp[t]!==n&&(e=!0,Vp[t]=n)}for(let t=0;t<An.doors.length;t++){let n=Math.round(Ei.get(An.doors[t].id).value*1e4);Hp[t]!==n&&(e=!0,Hp[t]=n)}e&&ct.reflectionState++}function sl(i,e,t=!0){Ih.visible=t;for(let n=0;n<ct.rooms.length;n++){let r=jp.get(ct.rooms[n].id);r&&(r.visible=!!(i&1<<n))}for(let n of Ei.values()){let r=n.p;n.group.visible=!!(i&An.bits.get(r.room))||!!(r.rooms&&(t||i&An.bits.get(r.rooms[1])))}ct.exterior.group.visible=e}function Sv(){An.restoreMirror(),sl(Lh,Uh,Nh)}ct.reveal=An.reveal;ct.mirrorLOD=Yi;ct.reflectRooms=(i,e,t)=>{let n=An.mask(i,e,t);return sl(n,!1),An.mirror(n,e,t),Sv};function $r(){let i=vr.seat?.room??hi(ct,Et.position)?.id??An.closest(Et.position);Et.updateMatrixWorld();let e=An.mask(Et,i);Yi.select(i,e),ct.visibleRooms=yv[e],Uh=An.exterior(e,Et,i),Nh=An.surrounds(e),sl(e,Uh,Nh),ji.paintVisible(),Lh!==e&&!nl&&(Xt.gl.shadowMap.needsUpdate=!0),Lh=e,Mv();let t=Xt.gl.toneMappingExposure;Xt.gl.toneMappingExposure=t*Xt.settings.exposureScale.value;try{Xt.render(Ai,i)}finally{Xt.gl.toneMappingExposure=t,sl(-1,!0)}}var il=performance.now();function Jp(i){!rl&&Ki.size===ct.rooms.length&&Xt.monitor(i-il),sa(Math.min(.08,(i-il)/1e3)),il=i,!rl&&!document.hidden&&Ki.size===ct.rooms.length&&$r(),requestAnimationFrame(Jp)}Jp(il);rl&&($r(),window.entryCheck={cfg:ct,player:vr,resident:Ki,parts:Ei,actions:ns,update:sa,draw:$r});for(let[i,e]of Bp.entries())await Kp(e),al.delete(e),ts(90+Math.round(10*(i+1)/Bp.length));await _v;sa(0);$r();ts(100);Qs("loader").remove();Qs("nowPlaying").hidden=!1;ct.streamReady=!0;window.demo={lodState:Yi.state,lodPasses:Yi.passes};Yi.stream();rl&&(sa(0),$r(),window.demo={...window.demo,cfg:ct,scene:Ai,camera:Et,screens:ji,view:Xt,resident:Ki,player:vr,parts:Ei,lights:Ji,actions:ns,sound:di,slider:ra,update:sa,draw:$r,input:Fh,luminance(){$r();let i=Xt.gl.getContext(),e=new Uint8Array(fi.width*fi.height*4);i.readPixels(0,0,fi.width,fi.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
