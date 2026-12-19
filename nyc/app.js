var Mf=0,Yl=1,Sf=2;var Kl=1,$a=2,xi=3,ln=0,un=1,nn=2,an=0,As=1,zs=2,Zl=3,Jl=4,Qa=5,Bn=100,wf=101,Tf=102,Af=103,Ef=104,Vs=200,Rf=201,Cf=202,Pf=203,Ua=204,Fa=205,Bo=206,If=207,zo=208,Df=209,Lf=210,Uf=211,Ff=212,Nf=213,Of=214,ec=0,tc=1,nc=2,Es=3,ic=4,sc=5,rc=6,oc=7,$l=0,kf=1,Bf=2,Hi=0,zf=1,Vf=2,Hf=3,Gf=4,Wf=5,ac=6,Xf=7,Nl="attached",qf="detached",Ql=300,Hs=301,Gs=302,cc=303,lc=304,Vo=306,bn=1e3,qn=1001,_r=1002,Zt=1003,uc=1004;var Ws=1005;var vt=1006,Lr=1007;var hn=1008;var Vn=1009,eu=1010,tu=1011,Ur=1012,hc=1013,as=1014,cn=1015,It=1016,fc=1017,dc=1018,cs=1020,nu=35902,iu=35899,su=1021,ru=1022,An=1023,yr=1026,ls=1027,Fr=1028,pc=1029,ou=1030,mc=1031;var gc=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,bc=35840,xc=35841,vc=35842,_c=35843,yc=36196,Mc=37492,Sc=37496,wc=37808,Tc=37809,Ac=37810,Ec=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Dc=37816,Lc=37817,Uc=37818,Fc=37819,Nc=37820,Oc=37821,Nr=36492,kc=36494,Bc=36495,zc=36283,Vc=36284,Hc=36285,Gc=36286;var Rs=2300,Cs=2301,La=2302,Ol=2400,kl=2401,Bl=2402,jf=2500;var au=0,qo=1,Or=2,Yf=3200,Kf=3201;var Wc=0,Zf=1,Gi="",Et="srgb",en="srgb-linear",go="linear",mt="srgb";var Ts=7680;var zl=519,Jf=512,$f=513,Qf=514,cu=515,ed=516,td=517,nd=518,id=519,Na=35044;var lu="300 es",ii=2e3,bo=2001;var Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,po=Math.PI/180,Ps=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function $p(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qp(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function em(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function tm(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rm(i,e){return i+Math.random()*(e-i)}function om(i){return i*(.5-Math.random())}function am(i){i!==void 0&&(Oh=i);let e=Oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*po}function lm(i){return i*Ps}function um(i){return(i&i-1)===0&&i!==0}function hm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ve={DEG2RAD:po,RAD2DEG:Ps,generateUUID:si,clamp:rt,euclideanModulo:uu,mapLinear:$p,inverseLerp:Qp,lerp:mo,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:cm,radToDeg:lm,isPowerOfTwo:um,ceilPowerOfTwo:hm,floorPowerOfTwo:fm,setQuaternionFromProperEuler:dm,normalize:dt,denormalize:ni},je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(f!==b||c!==u||l!==p||h!==g){let m=1-a,d=c*u+l*p+h*g+f*b,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let M=Math.sqrt(x),T=Math.atan2(M,d*v);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let _=a*v;if(c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,f=f*m+b*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-a*p,e[t+2]=l*g+h*p+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new V,kh=new Wt,it=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],b=s[0],m=s[3],d=s[6],v=s[1],x=s[4],_=s[7],M=s[2],T=s[5],R=s[8];return r[0]=o*b+a*v+c*M,r[3]=o*m+a*x+c*T,r[6]=o*d+a*_+c*R,r[1]=l*b+h*v+f*M,r[4]=l*m+h*x+f*T,r[7]=l*d+h*_+f*R,r[2]=u*b+p*v+g*M,r[5]=u*m+p*x+g*T,r[8]=u*d+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(s*l-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new it;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Mr("canvas");return i.style.display="block",i}var Bh={};function Sr(i){i in Bh||(Bh[i]=!0,console.warn(i))}function rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:go,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var lt=pm();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Mr("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,fl=new V,Jt=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,s=qn,r=vt,o=hn,a=An,c=Vn,l=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=si(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Ql;Jt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],b=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(p+1)/2,M=(d+1)/2,T=(h+u)/4,R=(f+b)/4,P=(g+m)/4;return x>_&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=R/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=R/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),ua.subVectors(this.max,ro),or.subVectors(e.a,ro),ar.subVectors(e.b,ro),cr.subVectors(e.c,ro),Ki.subVectors(ar,or),Zi.subVectors(cr,ar),ys.subVectors(or,cr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-ys.z,ys.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,ys.z,0,-ys.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-ys.y,ys.x,0];return!dl(t,or,ar,cr,ua)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,or,ar,cr,ua))?!1:(ha.crossVectors(Ki,Zi),t=[ha.x,ha.y,ha.z],dl(t,or,ar,cr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new V,new V,new V,new V,new V,new V,new V,new V],Qn=new V,la=new St,or=new V,ar=new V,cr=new V,Ki=new V,Zi=new V,ys=new V,ro=new V,ua=new V,ha=new V,Ms=new V;function dl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=e.dot(Ms),l=t.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var bm=new St,oo=new V,pl=new V,xn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(pl)),this.expandByPoint(oo.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=new V,ml=new V,fa=new V,Ji=new V,gl=new V,da=new V,bl=new V,pi=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=Ji.dot(this.direction),c=-Ji.dot(fa),l=Ji.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ml).addScaledVector(fa,u),p}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){gl.subVectors(t,e),da.subVectors(n,e),bl.crossVectors(gl,da);let o=this.direction.dot(bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(da.crossVectors(Ji,da));if(c<0)return null;let l=a*this.direction.dot(gl.cross(Ji));if(l<0||c+l>o)return null;let h=-a*Ji.dot(bl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,u,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,p,g,b,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,p,g,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,g=a*h,b=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-b*l,t[9]=-a*c,t[2]=b-u*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,b=l*f;t[0]=u+b*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=b+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,b=l*f;t[0]=u-b*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=b-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*f,g=a*h,b=a*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+b,t[1]=c*f,t[5]=b*l+u,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,g=a*c,b=a*l;t[0]=c*h,t[4]=b-u*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-b*f}else if(e.order==="XZY"){let u=o*c,p=o*l,g=a*c,b=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+b,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,vm)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),$i.crossVectors(n,On),$i.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),$i.crossVectors(n,On)),$i.normalize(),pa.crossVectors(On,$i),s[0]=$i.x,s[4]=pa.x,s[8]=On.x,s[1]=$i.y,s[5]=pa.y,s[9]=On.y,s[2]=$i.z,s[6]=pa.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],b=n[6],m=n[10],d=n[14],v=n[3],x=n[7],_=n[11],M=n[15],T=s[0],R=s[4],P=s[8],w=s[12],S=s[1],C=s[5],E=s[9],k=s[13],L=s[2],B=s[6],O=s[10],D=s[14],z=s[3],H=s[7],Y=s[11],re=s[15];return r[0]=o*T+a*S+c*L+l*z,r[4]=o*R+a*C+c*B+l*H,r[8]=o*P+a*E+c*O+l*Y,r[12]=o*w+a*k+c*D+l*re,r[1]=h*T+f*S+u*L+p*z,r[5]=h*R+f*C+u*B+p*H,r[9]=h*P+f*E+u*O+p*Y,r[13]=h*w+f*k+u*D+p*re,r[2]=g*T+b*S+m*L+d*z,r[6]=g*R+b*C+m*B+d*H,r[10]=g*P+b*E+m*O+d*Y,r[14]=g*w+b*k+m*D+d*re,r[3]=v*T+x*S+_*L+M*z,r[7]=v*R+x*C+_*B+M*H,r[11]=v*P+x*E+_*O+M*Y,r[15]=v*w+x*k+_*D+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],b=e[7],m=e[11],d=e[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*p-n*c*p)+b*(+t*c*p-t*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*f+t*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],b=e[13],m=e[14],d=e[15],v=f*m*l-b*u*l+b*c*p-a*m*p-f*c*d+a*u*d,x=g*u*l-h*m*l-g*c*p+o*m*p+h*c*d-o*u*d,_=h*b*l-g*f*l+g*a*p-o*b*p-h*a*d+o*f*d,M=g*f*c-h*b*c-g*a*u+o*b*u+h*a*m-o*f*m,T=t*v+n*x+s*_+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=v*R,e[1]=(b*u*r-f*m*r-b*s*p+n*m*p+f*s*d-n*u*d)*R,e[2]=(a*m*r-b*c*r+b*s*l-n*m*l-a*s*d+n*c*d)*R,e[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*p-n*c*p)*R,e[4]=x*R,e[5]=(h*m*r-g*u*r+g*s*p-t*m*p-h*s*d+t*u*d)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*R,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*p+t*c*p)*R,e[8]=_*R,e[9]=(g*f*r-h*b*r-g*n*p+t*b*p+h*n*d-t*f*d)*R,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*d+t*a*d)*R,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*p-t*a*p)*R,e[12]=M*R,e[13]=(h*b*s-g*f*s+g*n*u-t*b*u-h*n*m+t*f*m)*R,e[14]=(g*a*s-o*b*s-g*n*c+t*b*c+o*n*m-t*a*m)*R,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,g=r*f,b=o*h,m=o*f,d=a*f,v=c*l,x=c*h,_=c*f,M=n.x,T=n.y,R=n.z;return s[0]=(1-(b+d))*M,s[1]=(p+_)*M,s[2]=(g-x)*M,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(u+d))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+x)*R,s[9]=(m-v)*R,s[10]=(1-(u+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,h=1/o,f=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===ii)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new V,ei=new Xe,xm=new V(0,0,0),vm=new V(1,1,1),$i=new V,pa=new V,On=new V,Hh=new Xe,Gh=new Wt,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Wh=new V,ur=new Wt,Ri=new Xe,ma=new V,ao=new V,ym=new V,Mm=new Wt,Xh=new V(1,0,0),qh=new V(0,1,0),jh=new V(0,0,1),Yh={type:"added"},Sm={type:"removed"},hr={type:"childadded",child:null},xl={type:"childremoved",child:null},Nt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new zn,n=new Wt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new it}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(ao,ma,this.up):Ri.lookAt(ma,ao,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Ri),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new V(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new V,Ci=new V,vl=new V,Pi=new V,fr=new V,dr=new V,Kh=new V,_l=new V,yl=new V,Ml=new V,Sl=new ht,wl=new ht,Tl=new ht,fi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ci.subVectors(n,t),vl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ci),c=ti.dot(vl),l=Ci.dot(Ci),h=Ci.dot(vl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ci.subVectors(e,t),ti.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),_l.subVectors(e,n);let c=fr.dot(_l),l=dr.dot(_l);if(c<=0&&l<=0)return t.copy(n);yl.subVectors(e,s);let h=fr.dot(yl),f=dr.dot(yl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(fr,o);Ml.subVectors(e,r);let p=fr.dot(Ml),g=dr.dot(Ml);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(dr,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Kh.subVectors(r,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(Kh,a);let d=1/(m+b+u);return o=b*d,a=u*d,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=uu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return lt.workingToColorSpace(gn.copy(this),e),Math.round(rt(gn.r*255,0,255))*65536+Math.round(rt(gn.g*255,0,255))*256+Math.round(rt(gn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Et){lt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(ga);let n=mo(Qi.h,ga.h,t),s=mo(Qi.s,ga.s,t),r=mo(Qi.l,ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ze;ze.NAMES=od;var wm=0,Tn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=si(),this.name="",this.type="Material",this.blending=As,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Fa,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Di=Tm();function Tm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Am(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=rt(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function Em(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var ts=class{static toHalfFloat(e){return Am(e)}static fromHalfFloat(e){return Em(e)}},Kt=new V,ba=new je,Rm=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Na,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Na&&(e.usage=this.usage),e}};var vo=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=0,Xn=new Xe,El=new Nt,pr=new V,kn=new St,co=new St,on=new V,$t=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?_o:vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(kn.min,co.min),kn.expandByPoint(on),on.addVectors(kn.max,co.max),kn.expandByPoint(on)):(kn.expandByPoint(co.min),kn.expandByPoint(co.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),on.add(pr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new V,c[P]=new V;let l=new V,h=new V,f=new V,u=new je,p=new je,g=new je,b=new V,m=new V;function d(P,w,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(b),a[w].add(b),a[S].add(b),c[P].add(m),c[w].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,w=v.length;P<w;++P){let S=v[P],C=S.start,E=S.count;for(let k=C,L=C+E;k<L;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new V,_=new V,M=new V,T=new V;function R(P){M.fromBufferAttribute(s,P),T.copy(M);let w=a[P];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(T,w);let C=_.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,w=v.length;P<w;++P){let S=v[P],C=S.start,E=S.count;for(let k=C,L=C+E;k<L;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,f=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new Ft(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new Xe,Ss=new pi,xa=new xn,Jh=new V,va=new V,_a=new V,ya=new V,Rl=new V,Ma=new V,$h=new V,Sa=new V,Ct=class extends Nt{constructor(e=new $t,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Rl.fromBufferAttribute(f,e),o?Ma.addScaledVector(Rl,h):Ma.addScaledVector(Rl.sub(t),h))}t.add(Ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(xa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(xa,Jh)===null||Ss.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,M=x;_<M;_+=3){let T=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=wa(this,d,e,n,l,h,f,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=wa(this,o,e,n,l,h,f,v,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,M=x;_<M;_+=3){let T=_,R=_+1,P=_+2;s=wa(this,d,e,n,l,h,f,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let v=m,x=m+1,_=m+2;s=wa(this,o,e,n,l,h,f,v,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pm(i,e,t,n,s,r,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ln,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sa);return l<t.near||l>t.far?null:{distance:l,point:Sa.clone(),object:i}}function wa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,va),i.getVertexPosition(c,_a),i.getVertexPosition(l,ya);let h=Pm(i,e,t,n,va,_a,ya,$h);if(h){let f=new V;fi.getBarycoord($h,va,_a,ya,f),s&&(h.uv=fi.getInterpolatedAttribute(s,a,c,l,f,new je)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,c,l,f,new je)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,c,l,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};fi.getNormal(va,_a,ya,u.normal),h.face=u,h.barycoord=f}return h}var ns=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function g(b,m,d,v,x,_,M,T,R,P,w){let S=_/R,C=M/P,E=_/2,k=M/2,L=T/2,B=R+1,O=P+1,D=0,z=0,H=new V;for(let Y=0;Y<O;Y++){let re=Y*C-k;for(let we=0;we<B;we++){let Le=we*S-E;H[b]=Le*v,H[m]=re*x,H[d]=L,l.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[d]=T>0?1:-1,h.push(H.x,H.y,H.z),f.push(we/R),f.push(1-Y/P),D+=1}}for(let Y=0;Y<P;Y++)for(let re=0;re<R;re++){let we=u+re+B*Y,Le=u+re+B*(Y+1),Se=u+(re+1)+B*(Y+1),ce=u+(re+1)+B*Y;c.push(we,Le,ce),c.push(Le,Se,ce),z+=6}a.addGroup(p,z,w),p+=z,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function Im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var ai={clone:Xs,merge:_n},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new V,Qh=new je,ef=new je,Bt=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ef),t.subVectors(ef,Qh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,Ba=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Bt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Bt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Bt(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new Bt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mo=class extends Jt{constructor(e=[],t=Hs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:an});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===hn&&(t.minFilter=vt),new Ba(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(l,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Is=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Na,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new V,ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var tf=new V,nf=new ht,sf=new ht,Fm=new V,rf=new Xe,Ta=new V,Cl=new xn,of=new Xe,Pl=new pi,So=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new St),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(s),e.ray.intersectsSphere(Cl)!==!1&&(of.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(of),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nf.fromBufferAttribute(s.attributes.skinIndex,e),sf.fromBufferAttribute(s.attributes.skinWeight,e),tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sf.getComponent(r);if(o!==0){let a=nf.getComponent(r);rf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fm.copy(tf).applyMatrix4(rf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jn=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Zt,h=Zt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new Xe,Nm=new Xe,wo=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Nm;af.multiplyMatrices(a,t[r]),af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jn(t,e,e,An,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},rs=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Xe,cf=new Xe,Aa=[],lf=new St,Om=new Xe,lo=new Ct,uo=new xn,Ds=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new St),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),lf.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),uo.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),cf.multiplyMatrices(n,br),lo.matrixWorld=cf,lo.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=r,c.object=this,t.push(c)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Fr,cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Il=new V,km=new V,Bm=new it,hi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Il.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new xn,zm=new je(.5,.5),Ea=new V,Yn=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],b=r[9],m=r[10],d=r[11],v=r[12],x=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,p-h,d-g,M-v).normalize(),s[1].setComponents(l+o,p+h,d+g,M+v).normalize(),s[2].setComponents(l+a,p+f,d+b,M+x).normalize(),s[3].setComponents(l-a,p-f,d-b,M-x).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,p-u,d-m,M-_).normalize();else if(s[4].setComponents(l-c,p-u,d-m,M-_).normalize(),t===ii)s[5].setComponents(l+c,p+u,d+m,M+_).normalize();else if(t===bo)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=zm.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ea.x=s.normal.x>0?e.max.x:e.min.x,Ea.y=s.normal.y>0?e.max.y:e.min.y,Ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Va=new V,Ha=new V,uf=new Xe,ho=new pi,Ra=new xn,Dl=new V,hf=new V,Ls=class extends Nt{constructor(e=new $t,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Va.fromBufferAttribute(t,s-1),Ha.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Va.distanceTo(Ha);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;uf.copy(s).invert(),ho.copy(e.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=p,m=g-1;b<m;b+=l){let d=h.getX(b),v=h.getX(b+1),x=Ca(this,e,ho,c,d,v,b);x&&t.push(x)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),d=Ca(this,e,ho,c,b,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=p,m=g-1;b<m;b+=l){let d=Ca(this,e,ho,c,b,b+1,b);d&&t.push(d)}if(this.isLineLoop){let b=Ca(this,e,ho,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Va.fromBufferAttribute(a,s),Ha.fromBufferAttribute(a,r),t.distanceSqToSegment(Va,Ha,Dl,hf)>n)return;Dl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dl);if(!(l<e.near||l>e.far))return{distance:l,point:hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ff=new V,df=new V,To=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ff.fromBufferAttribute(t,s),df.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ff.distanceTo(df);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new Xe,Vl=new pi,Pa=new xn,Ia=new V,Eo=class extends Nt{constructor(e=new $t,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;pf.copy(s).invert(),Vl.copy(e.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=u,b=p;g<b;g++){let m=l.getX(g);Ia.fromBufferAttribute(f,m),mf(Ia,m,c,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,b=p;g<b;g++)Ia.fromBufferAttribute(f,g),mf(Ia,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(i,e,t,n,s,r,o){let a=Vl.distanceSqToPoint(i);if(a<t){let c=new V;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ro=class extends Jt{constructor(e,t,n,s,r,o,a,c,l,h,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Co=class extends Jt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Us=class extends Jt{constructor(e,t,n=as,s,r,o,a=Zt,c=Zt,l,h=yr,f=1){if(h!==yr&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var os=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,b=[],m=n/2,d=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(p,2));function v(){let _=new V,M=new V,T=0,R=(t-e)/n;for(let P=0;P<=r;P++){let w=[],S=P/r,C=S*(t-e)+e;for(let E=0;E<=s;E++){let k=E/s,L=k*c+a,B=Math.sin(L),O=Math.cos(L);M.x=C*B,M.y=-S*n+m,M.z=C*O,f.push(M.x,M.y,M.z),_.set(B,R,O).normalize(),u.push(_.x,_.y,_.z),p.push(k,1-S),w.push(g++)}b.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let S=b[w][P],C=b[w+1][P],E=b[w+1][P+1],k=b[w][P+1];(e>0||w!==0)&&(h.push(S,C,k),T+=3),(t>0||w!==r-1)&&(h.push(C,E,k),T+=3)}l.addGroup(d,T,0),d+=T}function x(_){let M=g,T=new je,R=new V,P=0,w=_===!0?e:t,S=_===!0?1:-1;for(let E=1;E<=s;E++)f.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;let C=g;for(let E=0;E<=s;E++){let L=E/s*c+a,B=Math.cos(L),O=Math.sin(L);R.x=w*O,R.y=m*S,R.z=w*B,f.push(R.x,R.y,R.z),u.push(0,S,0),T.x=B*.5+.5,T.y=O*.5*S+.5,p.push(T.x,T.y),g++}for(let E=0;E<s;E++){let k=M+E,L=C+E;_===!0?h.push(L,L+1,k):h.push(L+1,L,k),P+=3}l.addGroup(d,P,_===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends os{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ri=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,p=[],g=[],b=[],m=[];for(let d=0;d<h;d++){let v=d*u-o;for(let x=0;x<l;x++){let _=x*f-r;g.push(_,-v,0),b.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let x=v+l*d,_=v+l*(d+1),M=v+1+l*(d+1),T=v+1+l*d;p.push(x,_,T),p.push(_,M,T)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(b,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new V,u=new V,p=[],g=[],b=[],m=[];for(let d=0;d<=n;d++){let v=[],x=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let T=M/t;f.x=-e*Math.cos(s+T*r)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(T+_,1-x),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let x=h[d][v+1],_=h[d][v],M=h[d+1][v],T=h[d+1][v+1];(d!==0||o>0)&&p.push(x,_,T),(d!==n-1||c<Math.PI)&&p.push(_,M,T)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(b,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Do=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,f=new V,u=new V;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let b=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let b=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(b,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fs=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends Fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lo=class extends Tn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Ga=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function ad(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:r=e,a=2*t-n;break;case Bl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:o=e,c=2*n-t;break;case Bl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,d=-u*m+2*u*b-u*g,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,x=(-1-p)*m+(1.5+p)*b+.5*g,_=p*m-p*b;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+v*o[l+M]+x*o[c+M]+_*o[f+M];return r}},qa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},ja=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Vm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[u+g]||b!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Cs;var Ni=class extends In{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Rs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="color";var mi=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";var Ya=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Wt.slerpFlat(r,0,o,l-a,o,l,c);return r}},gi=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends In{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Rs;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};bi.prototype.ValueTypeName="vector";var Fo=class{constructor(e="",t=-1,n=[],s=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Wm(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Hm(c);c=gf(c,1,h),l=gf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,p,g,b){if(p.length!==0){let m=[],d=[];ad(p,m,d,g),m.length!==0&&b.push(new f(u,m,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let b=0;b<u[g].morphTargets.length;b++)p[u[g].morphTargets[b]]=-1;for(let b in p){let m=[],d=[];for(let v=0;v!==u[g].morphTargets.length;++v){let x=u[g];m.push(x.time),d.push(x.morphTarget===b?1:0)}s.push(new mi(".morphTargetInfluence["+b+"]",m,d))}c=p.length*o}else{let p=".bones["+t[f].name+"]";n(bi,p+".position",u,"pos",s),n(gi,p+".quaternion",u,"rot",s),n(bi,p+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return Uo;case"quaternion":return gi;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gm(i.type);if(i.times===void 0){let t=[],n=[];ad(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ka=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xc=new Ka,oi=class{constructor(e){this.manager=e!==void 0?e:Xc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Hl=class extends Error{constructor(e,t){super(e),this.response=t}},Ns=class extends oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,b=0,m=new ReadableStream({start(d){v();function v(){f.read().then(({done:x,value:_})=>{if(x)d.close();else{b+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let T=0,R=h.length;T<R;T++){let P=h[T];P.onProgress&&P.onProgress(M)}d.enqueue(_),v()}},x=>{d.error(x)})}}});return new Response(m)}else throw new Hl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{di.add(`file:${e}`,l);let h=Ii[e];delete Ii[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,Za=class extends oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=xr.get(o);f===void 0&&(f=[],xr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Mr("img");function c(){h(),t&&t(this);let f=xr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),di.remove(`image:${e}`);let u=xr.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var No=class extends oi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new jn,a=new Ns(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:qn,o.wrapT=l.wrapT!==void 0?l.wrapT:qn,o.magFilter=l.magFilter!==void 0?l.magFilter:vt,o.minFilter=l.minFilter!==void 0?l.minFilter:vt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=hn),l.mipmapCount===1&&(o.minFilter=vt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},ki=class extends oi{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,o=new Za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Dr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ll=new Xe,bf=new V,xf=new V,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yn,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gl=class extends Oo{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Os=class extends Dr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vf=new Xe,fo=new V,Ul=new V,Wl=class extends Oo{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(fo),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,n.coordinateSystem,n.reversedDepth)}},Bi=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zi=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Oo{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fl=new WeakMap,ko=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Fl.has(o)===!0)s&&s(Fl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Fl.set(c,l),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ja=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var du="\\[\\]\\.:\\/",Xm=new RegExp("["+du+"]","g"),pu="[^"+du+"]",qm="[^"+du.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",pu),Ym=/(WCOD+)?/.source.replace("WCOD",qm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Jm=new RegExp("^"+jm+Ym+Km+Zm+"$"),$m=["material","materials","bones","map"],ql=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(e){let t=Jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=ql;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var _f=new Xe,Bs=class{constructor(e,t,n=0,s=1/0){this.ray=new pi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,n=[]){return jl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jl(e[s],this,n,t);return n.sort(yf),n}};function yf(i,e){return i.distance-e.distance}function jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)jl(r[o],e,t,!0)}}function mu(i,e,t,n){let s=Qm(n);switch(t){case su:return i*e;case Fr:return i*e/s.components*s.byteLength;case pc:return i*e/s.components*s.byteLength;case ou:return i*e*2/s.components*s.byteLength;case mc:return i*e*2/s.components*s.byteLength;case ru:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case gc:return i*e*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case _c:return Math.max(i,16)*Math.max(e,8)/4;case bc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nr:case kc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(i){switch(i){case Vn:case eu:return{byteLength:1,components:1};case Ur:case tu:case It:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case as:case hc:case cn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Id(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function t0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],b=f[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let b=f[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,u1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,R1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:o0,alphatest_pars_fragment:a0,aomap_fragment:c0,aomap_pars_fragment:l0,batching_pars_vertex:u0,batching_vertex:h0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:w0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:D0,colorspace_pars_fragment:L0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:N0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Y0,envmap_vertex:k0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:V0,fog_pars_fragment:H0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:j0,lights_toon_fragment:K0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:Q0,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:ug,map_particle_pars_fragment:hg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:bg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Lg,dithering_pars_fragment:Ug,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:kg,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Vg,skinning_pars_vertex:Hg,skinning_vertex:Gg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:jg,tonemapping_pars_fragment:Yg,transmission_fragment:Kg,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:$g,uv_vertex:Qg,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:c1,distanceRGBA_vert:l1,distanceRGBA_frag:u1,equirect_vert:h1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:b1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:A1,meshtoon_vert:E1,meshtoon_frag:R1,points_vert:C1,points_frag:P1,shadow_vert:I1,shadow_frag:D1,sprite_vert:L1,sprite_frag:U1},Oe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},vi={basic:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:_n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:_n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:_n([Oe.points,Oe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:_n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:_n([Oe.common,Oe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:_n([Oe.sprite,Oe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:_n([Oe.common,Oe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:_n([Oe.lights,Oe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};vi.physical={uniforms:_n([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var qc={r:0,b:0,g:0},qs=new zn,F1=new Xe;function N1(i,e,t,n,s,r,o){let a=new ze(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function b(x){let _=!1,M=g(x);M===null?d(a,c):M&&M.isColor&&(d(M,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Vo)?(h===void 0&&(h=new Ct(new ns(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Xs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(_.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(qs)),h.material.toneMapped=lt.getTransfer(M.colorSpace)!==mt,(f!==M||u!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ct(new ri(2,2),new gt({name:"BackgroundMaterial",uniforms:Xs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(qc,fu(i)),n.buffers.color.setClear(qc.r,qc.g,qc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:b,addToRenderList:m,dispose:v}}function O1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(S,C,E,k,L){let B=!1,O=f(k,E,C);r!==O&&(r=O,l(r.object)),B=p(S,k,E,L),B&&g(S,k,E,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(S,C,E,k),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,C,E){let k=E.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let B=L[C.id];B===void 0&&(B={},L[C.id]=B);let O=B[k];return O===void 0&&(O=u(c()),B[k]=O),O}function u(S){let C=[],E=[],k=[];for(let L=0;L<t;L++)C[L]=0,E[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,C,E,k){let L=r.attributes,B=C.attributes,O=0,D=E.getAttributes();for(let z in D)if(D[z].location>=0){let Y=L[z],re=B[z];if(re===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),Y===void 0||Y.attribute!==re||re&&Y.data!==re.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function g(S,C,E,k){let L={},B=C.attributes,O=0,D=E.getAttributes();for(let z in D)if(D[z].location>=0){let Y=B[z];Y===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));let re={};re.attribute=Y,Y&&Y.data&&(re.data=Y.data),L[z]=re,O++}r.attributes=L,r.attributesNum=O,r.index=k}function b(){let S=r.newAttributes;for(let C=0,E=S.length;C<E;C++)S[C]=0}function m(S){d(S,0)}function d(S,C){let E=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;E[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),L[S]!==C&&(i.vertexAttribDivisor(S,C),L[S]=C)}function v(){let S=r.newAttributes,C=r.enabledAttributes;for(let E=0,k=C.length;E<k;E++)C[E]!==S[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function x(S,C,E,k,L,B,O){O===!0?i.vertexAttribIPointer(S,C,E,L,B):i.vertexAttribPointer(S,C,E,k,L,B)}function _(S,C,E,k){b();let L=k.attributes,B=E.getAttributes(),O=C.defaultAttributeValues;for(let D in B){let z=B[D];if(z.location>=0){let H=L[D];if(H===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){let Y=H.normalized,re=H.itemSize,we=e.get(H);if(we===void 0)continue;let Le=we.buffer,Se=we.type,ce=we.bytesPerElement,X=Se===i.INT||Se===i.UNSIGNED_INT||H.gpuType===hc;if(H.isInterleavedBufferAttribute){let U=H.data,G=U.stride,oe=H.offset;if(U.isInstancedInterleavedBuffer){for(let ee=0;ee<z.locationSize;ee++)d(z.location+ee,U.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ee=0;ee<z.locationSize;ee++)m(z.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let ee=0;ee<z.locationSize;ee++)x(z.location+ee,re/z.locationSize,Se,Y,G*ce,(oe+re/z.locationSize*ee)*ce,X)}else{if(H.isInstancedBufferAttribute){for(let U=0;U<z.locationSize;U++)d(z.location+U,H.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let U=0;U<z.locationSize;U++)m(z.location+U);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let U=0;U<z.locationSize;U++)x(z.location+U,re/z.locationSize,Se,Y,re*ce,re/z.locationSize*U*ce,X)}}else if(O!==void 0){let Y=O[D];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(z.location,Y);break;case 3:i.vertexAttrib3fv(z.location,Y);break;case 4:i.vertexAttrib4fv(z.location,Y);break;default:i.vertexAttrib1fv(z.location,Y)}}}}v()}function M(){P();for(let S in n){let C=n[S];for(let E in C){let k=C[E];for(let L in k)h(k[L].object),delete k[L];delete C[E]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let E in C){let k=C[E];for(let L in k)h(k[L].object),delete k[L];delete C[E]}delete n[S.id]}function R(S){for(let C in n){let E=n[C];if(E[S.id]===void 0)continue;let k=E[S.id];for(let L in k)h(k[L].object),delete k[L];delete E[S.id]}}function P(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function k1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b]*u[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===It&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function z1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new hi,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,x=v*4,_=d.clippingState||null;c.value=_,_=h(g,u,x,p);for(let M=0;M!==x;++M)_[M]=t[M];d.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let d=p+b*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==b;++x,_+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function V1(i){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=Hs:a===lc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===lc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new za(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Br=4,cd=[.125,.215,.35,.446,.526,.582],Ks=20,gu=new zi,ld=new ze,bu=null,xu=0,vu=0,_u=!1,Ys=(1+Math.sqrt(5))/2,kr=1/Ys,ud=[new V(-Ys,kr,0),new V(Ys,kr,0),new V(-kr,0,Ys),new V(kr,0,Ys),new V(0,Ys,-kr),new V(0,Ys,kr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],H1=new V,Vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=H1}=r;bu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,xu,vu),this._renderer.xr.enabled=_u,e.scissorTest=!1,jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:It,format:An,colorSpace:en,depthBuffer:!1},s=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=W1(r,e,t)}return s}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,n,s,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(ld),f.toneMapping=Hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let b=new tn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Ct(new ns,b),d=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,d=!0):(b.color.copy(ld),d=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let M=this._cubeSize;jc(s,_*M,x>2?M:0,M,M),f.setRenderTarget(s),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;jc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ud[(s-r-1)%ud.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ct(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ks-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let d=[],v=0;for(let R=0;R<Ks;++R){let P=R/b,w=Math.exp(-P*P/2);d.push(w),R===0?v+=w:R<m&&(v+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[s],M=3*_*(s>x-Br?s-x+Br:0),T=4*(this._cubeSize-_);jc(t,M,T,3*_,2*_),c.setRenderTarget(t),c.render(f,gu)}};function G1(i){let e=[],t=[],n=[],s=i,r=i-Br+1+cd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Br?c=cd[o-i+Br-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,b=3,m=2,d=1,v=new Float32Array(b*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,P=T>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(w,b*g*T),x.set(u,m*g*T);let S=[T,T,T,T,T,T];_.set(S,d*g*T)}let M=new $t;M.setAttribute("position",new Ft(v,b)),M.setAttribute("uv",new Ft(x,m)),M.setAttribute("faceIndex",new Ft(_,d)),e.push(M),s>Br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hd(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W1(i,e,t){let n=new Float32Array(Ks),s=new V(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function fd(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function dd(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:an,depthTest:!1,depthWrite:!1})}function Pu(){return`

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
	`}function X1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===cc||c===lc,h=c===Hs||c===Gs;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Vr(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Vr(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,g=f.attributes.position,b=0;if(p!==null){let v=p.array;b=p.version;for(let x=0,_=v.length;x<_;x+=3){let M=v[x+0],T=v[x+1],R=v[x+2];u.push(M,T,T,R,R,M)}}else if(g!==void 0){let v=g.array;b=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let M=x+0,T=x+1,R=x+2;u.push(M,T,T,R,R,M)}}else return;let m=new(hu(u)?_o:vo)(u,1);m.version=b;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Y1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(u,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,b,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*b[v];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function K1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let _=a.attributes.position.count*x,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*M*4*f),R=new xo(T,_,M,f);R.type=cn,R.needsUpdate=!0;let P=x*4;for(let S=0;S<f;S++){let C=m[S],E=d[S],k=v[S],L=_*M*4*S;for(let B=0;B<C.count;B++){let O=B*P;p===!0&&(s.fromBufferAttribute(C,B),T[L+O+0]=s.x,T[L+O+1]=s.y,T[L+O+2]=s.z,T[L+O+3]=0),g===!0&&(s.fromBufferAttribute(E,B),T[L+O+4]=s.x,T[L+O+5]=s.y,T[L+O+6]=s.z,T[L+O+7]=0),b===!0&&(s.fromBufferAttribute(k,B),T[L+O+8]=s.x,T[L+O+9]=s.y,T[L+O+10]=s.z,T[L+O+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new je(_,M)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function J1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Dd=new Jt,pd=new Us(1,1),Ld=new xo,Ud=new Tr,Fd=new Mo,md=[],gd=[],bd=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),rn(t,n)}}function ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),rn(t,n)}}function sb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),rn(t,n)}}function rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function db(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pd.compareFunction=cu,r=pd):r=Dd,t.setTexture2D(e||r,s)}function pb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function mb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fd,s)}function gb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ld,s)}function bb(i){switch(i){case 5126:return $1;case 35664:return Q1;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return cb;case 5125:return lb;case 36294:return ub;case 36295:return hb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function xb(i,e){i.uniform1fv(this.addr,e)}function vb(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function _b(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function yb(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Mb(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sb(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wb(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tb(i,e){i.uniform1iv(this.addr,e)}function Ab(i,e){i.uniform2iv(this.addr,e)}function Eb(i,e){i.uniform3iv(this.addr,e)}function Rb(i,e){i.uniform4iv(this.addr,e)}function Cb(i,e){i.uniform1uiv(this.addr,e)}function Pb(i,e){i.uniform2uiv(this.addr,e)}function Ib(i,e){i.uniform3uiv(this.addr,e)}function Db(i,e){i.uniform4uiv(this.addr,e)}function Lb(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Dd,r[o])}function Ub(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ud,r[o])}function Fb(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fd,r[o])}function Nb(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ld,r[o])}function Ob(i){switch(i){case 5126:return xb;case 35664:return vb;case 35665:return _b;case 35666:return yb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Nb}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ob(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function kb(i,e,t){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),o=yu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_d(t,l===void 0?new Mu(a,i,e):new Su(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new wu(a),_d(t,f)),t=f}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);kb(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bb=37297,zb=0;function Vb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Md=new it;function Hb(i){lt._getMatrix(Md,lt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vb(i.getShaderSource(e),a)}else return r}function Gb(i,e){let t=Hb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wb(i,e){let t;switch(e){case zf:t="Linear";break;case Vf:t="Reinhard";break;case Hf:t="Cineon";break;case Gf:t="ACESFilmic";break;case ac:t="AgX";break;case Xf:t="Neutral";break;case Wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yc=new V;function Xb(){lt.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),e=Yc.y.toFixed(4),t=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function jb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Kb,Jb)}var Zb=new Map;function Jb(i,e){let t=et[e];if(t===void 0){let n=Zb.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace($b,Qb)}function Qb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$a?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gs&&(e="ENVMAP_MODE_REFRACTION"),e}function ix(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Bf:e="ENVMAP_BLENDING_ADD";break}return e}function sx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ex(t),l=tx(t),h=nx(t),f=ix(t),u=sx(t),p=qb(t),g=jb(r),b=s.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),d.length>0&&(d+=`
`)):(m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),d=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?et.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Wb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Gb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=Tu(o),o=wd(o,t),o=Td(o,t),a=Tu(a),a=wd(a,t),a=Td(a,t),o=Ad(o),a=Ad(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=v+m+o,_=v+d+a,M=yd(s,s.VERTEX_SHADER,x),T=yd(s,s.FRAGMENT_SHADER,_);s.attachShader(b,M),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(b)||"",k=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(T)||"",B=E.trim(),O=k.trim(),D=L.trim(),z=!0,H=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,M,T);else{let Y=Sd(s,M,"vertex"),re=Sd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+Y+`
`+re)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||D==="")&&(H=!1);H&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:D,prefix:d}})}s.deleteShader(M),s.deleteShader(T),P=new zr(s,b),w=Yb(s,b)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,Bb)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=T,this}var ox=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function ax(i,e,t,n,s,r,o){let a=new Ar,c=new Au,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,C,E,k){let L=E.fog,B=k.geometry,O=w.isMeshStandardMaterial?E.environment:null,D=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),z=D&&D.mapping===Vo?D.image.height:null,H=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=Y!==void 0?Y.length:0,we=0;B.morphAttributes.position!==void 0&&(we=1),B.morphAttributes.normal!==void 0&&(we=2),B.morphAttributes.color!==void 0&&(we=3);let Le,Se,ce,X;if(H){let Te=vi[H];Le=Te.vertexShader,Se=Te.fragmentShader}else Le=w.vertexShader,Se=w.fragmentShader,c.update(w),ce=c.getVertexShaderID(w),X=c.getFragmentShaderID(w);let U=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),oe=k.isInstancedMesh===!0,ee=k.isBatchedMesh===!0,ge=!!w.map,Ee=!!w.matcap,F=!!D,Q=!!w.aoMap,J=!!w.lightMap,se=!!w.bumpMap,ye=!!w.normalMap,he=!!w.displacementMap,le=!!w.emissiveMap,de=!!w.metalnessMap,Ue=!!w.roughnessMap,te=w.anisotropy>0,A=w.clearcoat>0,y=w.dispersion>0,N=w.iridescence>0,W=w.sheen>0,Z=w.transmission>0,K=te&&!!w.anisotropyMap,Re=A&&!!w.clearcoatMap,pe=A&&!!w.clearcoatNormalMap,me=A&&!!w.clearcoatRoughnessMap,_e=N&&!!w.iridescenceMap,ue=N&&!!w.iridescenceThicknessMap,ve=W&&!!w.sheenColorMap,Ne=W&&!!w.sheenRoughnessMap,Fe=!!w.specularMap,Ce=!!w.specularColorMap,qe=!!w.specularIntensityMap,q=Z&&!!w.transmissionMap,xe=Z&&!!w.thicknessMap,Ae=!!w.gradientMap,De=!!w.alphaMap,j=w.alphaTest>0,ne=!!w.alphaHash,Me=!!w.extensions,be=Hi;w.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(be=i.toneMapping);let ke={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:Le,fragmentShader:Se,defines:w.defines,customVertexShaderID:ce,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:ee,batchingColor:ee&&k._colorsTexture!==null,instancing:oe,instancingColor:oe&&k.instanceColor!==null,instancingMorph:oe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:en,alphaToCoverage:!!w.alphaToCoverage,map:ge,matcap:Ee,envMap:F,envMapMode:F&&D.mapping,envMapCubeUVHeight:z,aoMap:Q,lightMap:J,bumpMap:se,normalMap:ye,displacementMap:u&&he,emissiveMap:le,normalMapObjectSpace:ye&&w.normalMapType===Zf,normalMapTangentSpace:ye&&w.normalMapType===Wc,metalnessMap:de,roughnessMap:Ue,anisotropy:te,anisotropyMap:K,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,dispersion:y,iridescence:N,iridescenceMap:_e,iridescenceThicknessMap:ue,sheen:W,sheenColorMap:ve,sheenRoughnessMap:Ne,specularMap:Fe,specularColorMap:Ce,specularIntensityMap:qe,transmission:Z,transmissionMap:q,thicknessMap:xe,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===As&&w.alphaToCoverage===!1,alphaMap:De,alphaTest:j,alphaHash:ne,combine:w.combine,mapUv:ge&&b(w.map.channel),aoMapUv:Q&&b(w.aoMap.channel),lightMapUv:J&&b(w.lightMap.channel),bumpMapUv:se&&b(w.bumpMap.channel),normalMapUv:ye&&b(w.normalMap.channel),displacementMapUv:he&&b(w.displacementMap.channel),emissiveMapUv:le&&b(w.emissiveMap.channel),metalnessMapUv:de&&b(w.metalnessMap.channel),roughnessMapUv:Ue&&b(w.roughnessMap.channel),anisotropyMapUv:K&&b(w.anisotropyMap.channel),clearcoatMapUv:Re&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&b(w.sheenRoughnessMap.channel),specularMapUv:Fe&&b(w.specularMap.channel),specularColorMapUv:Ce&&b(w.specularColorMap.channel),specularIntensityMapUv:qe&&b(w.specularIntensityMap.channel),transmissionMapUv:q&&b(w.transmissionMap.channel),thicknessMapUv:xe&&b(w.thicknessMap.channel),alphaMapUv:De&&b(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||te),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(ge||De),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:G,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:ge&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===mt,decodeVideoTextureEmissive:le&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&w.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)S.push(C),S.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(S,w),x(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let S=g[w.type],C;if(S){let E=vi[S];C=ai.clone(E.uniforms)}else C=w.uniforms;return C}function M(w,S){let C;for(let E=0,k=h.length;E<k;E++){let L=h[E];if(L.cacheKey===S){C=L,++C.usedTimes;break}}return C===void 0&&(C=new rx(i,S,w,r),h.push(C)),C}function T(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function cx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,p,g,b,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=b,d.group=m),e++,d}function a(f,u,p,g,b,m){let d=o(f,u,p,g,b,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(f,u,p,g,b,m){let d=o(f,u,p,g,b,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||lx),n.length>1&&n.sort(u||Rd),s.length>1&&s.sort(u||Rd)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ux(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cd,i.set(n,[o])):s>=r.length?(o=new Cd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ze};break;case"SpotLight":t={position:new V,direction:new V,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){let e=new hx,t=fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new Xe,o=new Xe;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,b=0,m=0,d=0,v=0,x=0,_=0,M=0,T=0,R=0;l.sort(px);for(let w=0,S=l.length;w<S;w++){let C=l[w],E=C.color,k=C.intensity,L=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=E.r*k,f+=E.g*k,u+=E.b*k;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],k);R++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let D=C.shadow,z=t.get(C);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize=D.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=C.shadow.matrix,v++}n.directional[p]=O,p++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(E).multiplyScalar(k),O.distance=L,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[b]=O;let D=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,D.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[b]=D.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize=D.mapSize,n.spotShadow[b]=z,n.spotShadowMap[b]=B,_++}b++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(E).multiplyScalar(k),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let D=C.shadow,z=t.get(C);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize=D.mapSize,z.shadowCameraNear=D.camera.near,z.shadowCameraFar=D.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(k),O.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[d]=O,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=R,n.version=dx++)}function c(l,h){let f=0,u=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let x=l[d];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function Pd(i){let e=new mx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pd(i),e.set(s,[a])):r>=o.length?(a=new Pd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`;function vx(i,e,t){let n=new Yn,s=new je,r=new je,o=new ht,a=new Ga({depthPacking:Kf}),c=new Wa,l={},h=t.maxTextureSize,f={[ln]:un,[un]:ln,[nn]:nn},u=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:bx,fragmentShader:xx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ct(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let d=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),E=i.state;E.setBlending(an),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let k=d!==xi&&this.type===xi,L=d===xi&&this.type!==xi;for(let B=0,O=T.length;B<O;B++){let D=T[B],z=D.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();if(s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y)),z.map===null||k===!0||L===!0){let re=this.type!==xi?{minFilter:Zt,magFilter:Zt}:{};z.map!==null&&z.map.dispose(),z.map=new zt(s.x,s.y,re),z.map.texture.name=D.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Y=z.getViewportCount();for(let re=0;re<Y;re++){let we=z.getViewport(re);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),E.viewport(o),z.updateMatrices(D,re),n=z.getFrustum(),_(R,P,z.camera,D,this.type)}z.isPointLightShadow!==!0&&this.type===xi&&v(z,P),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,C)};function v(T,R){let P=e.update(b);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zt(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,P,u,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,P,p,b,null)}function x(T,R,P,w){let S=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let E=S.uuid,k=R.uuid,L=l[E];L===void 0&&(L={},l[E]=L);let B=L[k];B===void 0&&(B=S.clone(),L[k]=B,R.addEventListener("dispose",M)),S=B}if(S.visible=R.visible,S.wireframe=R.wireframe,w===xi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:f[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=i.properties.get(S);E.light=P}return S}function _(T,R,P,w,S){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===xi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=e.update(T),L=T.material;if(Array.isArray(L)){let B=k.groups;for(let O=0,D=B.length;O<D;O++){let z=B[O],H=L[z.materialIndex];if(H&&H.visible){let Y=x(T,H,w,S);T.onBeforeShadow(i,T,R,P,k,Y,z),i.renderBufferDirect(P,null,k,Y,T,z),T.onAfterShadow(i,T,R,P,k,Y,z)}}}else if(L.visible){let B=x(T,L,w,S);T.onBeforeShadow(i,T,R,P,k,B,null),i.renderBufferDirect(P,null,k,B,T,null),T.onAfterShadow(i,T,R,P,k,B,null)}}let E=T.children;for(let k=0,L=E.length;k<L;k++)_(E[k],R,P,w,S)}function M(T){T.target.removeEventListener("dispose",M);for(let P in l){let w=l[P],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var _x={[ec]:tc,[nc]:rc,[ic]:oc,[Es]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:Es};function yx(i,e){function t(){let q=!1,xe=new ht,Ae=null,De=new ht(0,0,0,0);return{setMask:function(j){Ae!==j&&!q&&(i.colorMask(j,j,j,j),Ae=j)},setLocked:function(j){q=j},setClear:function(j,ne,Me,be,ke){ke===!0&&(j*=be,ne*=be,Me*=be),xe.set(j,ne,Me,be),De.equals(xe)===!1&&(i.clearColor(j,ne,Me,be),De.copy(xe))},reset:function(){q=!1,Ae=null,De.set(-1,0,0,0)}}}function n(){let q=!1,xe=!1,Ae=null,De=null,j=null;return{setReversed:function(ne){if(xe!==ne){let Me=e.get("EXT_clip_control");ne?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),xe=ne;let be=j;j=null,this.setClear(be)}},getReversed:function(){return xe},setTest:function(ne){ne?U(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(ne){Ae!==ne&&!q&&(i.depthMask(ne),Ae=ne)},setFunc:function(ne){if(xe&&(ne=_x[ne]),De!==ne){switch(ne){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ne}},setLocked:function(ne){q=ne},setClear:function(ne){j!==ne&&(xe&&(ne=1-ne),i.clearDepth(ne),j=ne)},reset:function(){q=!1,Ae=null,De=null,j=null,xe=!1}}}function s(){let q=!1,xe=null,Ae=null,De=null,j=null,ne=null,Me=null,be=null,ke=null;return{setTest:function(Te){q||(Te?U(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Te){xe!==Te&&!q&&(i.stencilMask(Te),xe=Te)},setFunc:function(Te,Je,Ye){(Ae!==Te||De!==Je||j!==Ye)&&(i.stencilFunc(Te,Je,Ye),Ae=Te,De=Je,j=Ye)},setOp:function(Te,Je,Ye){(ne!==Te||Me!==Je||be!==Ye)&&(i.stencilOp(Te,Je,Ye),ne=Te,Me=Je,be=Ye)},setLocked:function(Te){q=Te},setClear:function(Te){ke!==Te&&(i.clearStencil(Te),ke=Te)},reset:function(){q=!1,xe=null,Ae=null,De=null,j=null,ne=null,Me=null,be=null,ke=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,b=!1,m=null,d=null,v=null,x=null,_=null,M=null,T=null,R=new ze(0,0,0),P=0,w=!1,S=null,C=null,E=null,k=null,L=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,D=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=D>=1):z.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=D>=2);let H=null,Y={},re=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Le=new ht().fromArray(re),Se=new ht().fromArray(we);function ce(q,xe,Ae,De){let j=new Uint8Array(4),ne=i.createTexture();i.bindTexture(q,ne),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<Ae;Me++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(xe+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return ne}let X={};X[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Es),se(!1),ye(Yl),U(i.CULL_FACE),Q(an);function U(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function G(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function oe(q,xe){return f[q]!==xe?(i.bindFramebuffer(q,xe),f[q]=xe,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ee(q,xe){let Ae=p,De=!1;if(q){Ae=u.get(xe),Ae===void 0&&(Ae=[],u.set(xe,Ae));let j=q.textures;if(Ae.length!==j.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Me=j.length;ne<Me;ne++)Ae[ne]=i.COLOR_ATTACHMENT0+ne;Ae.length=j.length,De=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,De=!0);De&&i.drawBuffers(Ae)}function ge(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let Ee={[Bn]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Ee[Af]=i.MIN,Ee[Ef]=i.MAX;let F={[Vs]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[zo]:i.DST_COLOR,[Bo]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(q,xe,Ae,De,j,ne,Me,be,ke,Te){if(q===an){b===!0&&(G(i.BLEND),b=!1);return}if(b===!1&&(U(i.BLEND),b=!0),q!==Qa){if(q!==m||Te!==w){if((d!==Bn||_!==Bn)&&(i.blendEquation(i.FUNC_ADD),d=Bn,_=Bn),Te)switch(q){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,x=null,M=null,T=null,R.set(0,0,0),P=0,m=q,w=Te}return}j=j||xe,ne=ne||Ae,Me=Me||De,(xe!==d||j!==_)&&(i.blendEquationSeparate(Ee[xe],Ee[j]),d=xe,_=j),(Ae!==v||De!==x||ne!==M||Me!==T)&&(i.blendFuncSeparate(F[Ae],F[De],F[ne],F[Me]),v=Ae,x=De,M=ne,T=Me),(be.equals(R)===!1||ke!==P)&&(i.blendColor(be.r,be.g,be.b,ke),R.copy(be),P=ke),m=q,w=!1}function J(q,xe){q.side===nn?G(i.CULL_FACE):U(i.CULL_FACE);let Ae=q.side===un;xe&&(Ae=!Ae),se(Ae),q.blending===As&&q.transparent===!1?Q(an):Q(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let De=q.stencilWrite;a.setTest(De),De&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),le(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(q){S!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),S=q)}function ye(q){q!==Mf?(U(i.CULL_FACE),q!==C&&(q===Yl?i.cullFace(i.BACK):q===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),C=q}function he(q){q!==E&&(O&&i.lineWidth(q),E=q)}function le(q,xe,Ae){q?(U(i.POLYGON_OFFSET_FILL),(k!==xe||L!==Ae)&&(i.polygonOffset(xe,Ae),k=xe,L=Ae)):G(i.POLYGON_OFFSET_FILL)}function de(q){q?U(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function Ue(q){q===void 0&&(q=i.TEXTURE0+B-1),H!==q&&(i.activeTexture(q),H=q)}function te(q,xe,Ae){Ae===void 0&&(H===null?Ae=i.TEXTURE0+B-1:Ae=H);let De=Y[Ae];De===void 0&&(De={type:void 0,texture:void 0},Y[Ae]=De),(De.type!==q||De.texture!==xe)&&(H!==Ae&&(i.activeTexture(Ae),H=Ae),i.bindTexture(q,xe||X[q]),De.type=q,De.texture=xe)}function A(){let q=Y[H];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function W(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Z(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ue(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(q){Le.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),Le.copy(q))}function Ne(q){Se.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Se.copy(q))}function Fe(q,xe){let Ae=l.get(xe);Ae===void 0&&(Ae=new WeakMap,l.set(xe,Ae));let De=Ae.get(q);De===void 0&&(De=i.getUniformBlockIndex(xe,q.name),Ae.set(q,De))}function Ce(q,xe){let De=l.get(xe).get(q);c.get(xe)!==De&&(i.uniformBlockBinding(xe,De,q.__bindingPointIndex),c.set(xe,De))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,Y={},f={},u=new WeakMap,p=[],g=null,b=!1,m=null,d=null,v=null,x=null,_=null,M=null,T=null,R=new ze(0,0,0),P=0,w=!1,S=null,C=null,E=null,k=null,L=null,Le.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:G,bindFramebuffer:oe,drawBuffers:ee,useProgram:ge,setBlending:Q,setMaterial:J,setFlipSided:se,setCullFace:ye,setLineWidth:he,setPolygonOffset:le,setScissorTest:de,activeTexture:Ue,bindTexture:te,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:_e,texImage3D:ue,updateUBOMapping:Fe,uniformBlockBinding:Ce,texStorage2D:pe,texStorage3D:me,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:Re,scissor:ve,viewport:Ne,reset:qe}}function Mx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):Mr("canvas")}function b(A,y,N){let W=1,Z=te(A);if((Z.width>N||Z.height>N)&&(W=N/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(W*Z.width),Re=Math.floor(W*Z.height);f===void 0&&(f=g(K,Re));let pe=y?g(K,Re):f;return pe.width=K,pe.height=Re,pe.getContext("2d").drawImage(A,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+Re+")."),pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,y,N,W,Z=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=y;if(y===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),y===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),y===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){let Re=Z?go:lt.getTransfer(W);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=Re===mt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(A,y){let N;return A?y===null||y===as||y===cs?N=i.DEPTH24_STENCIL8:y===cn?N=i.DEPTH32F_STENCIL8:y===Ur&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===as||y===cs?N=i.DEPTH_COMPONENT24:y===cn?N=i.DEPTH_COMPONENT32F:y===Ur&&(N=i.DEPTH_COMPONENT16),N}function M(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Zt&&A.minFilter!==vt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function T(A){let y=A.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function R(A){let y=A.target;y.removeEventListener("dispose",R),S(y)}function P(A){let y=n.get(A);if(y.__webglInit===void 0)return;let N=A.source,W=u.get(N);if(W){let Z=W[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(A),Object.keys(W).length===0&&u.delete(N)}n.remove(A)}function w(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let N=A.source,W=u.get(N);delete W[y.__cacheKey],o.memory.textures--}function S(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let Z=0;Z<y.__webglFramebuffer[W].length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[W][Z]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=A.textures;for(let W=0,Z=N.length;W<Z;W++){let K=n.get(N[W]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(N[W])}n.remove(A)}let C=0;function E(){C=0}function k(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function L(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function B(A,y){let N=n.get(A);if(A.isVideoTexture&&de(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,A,y);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function O(A,y){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){X(N,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function D(A,y){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){X(N,A,y);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function z(A,y){let N=n.get(A);if(A.version>0&&N.__version!==A.version){U(N,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}let H={[bn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[_r]:i.MIRRORED_REPEAT},Y={[Zt]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},re={[Jf]:i.NEVER,[id]:i.ALWAYS,[$f]:i.LESS,[cu]:i.LEQUAL,[Qf]:i.EQUAL,[nd]:i.GEQUAL,[ed]:i.GREATER,[td]:i.NOTEQUAL};function we(A,y){if(y.type===cn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===vt||y.magFilter===Lr||y.magFilter===Ws||y.magFilter===hn||y.minFilter===vt||y.minFilter===Lr||y.minFilter===Ws||y.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,H[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,H[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,H[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Y[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Y[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Zt||y.minFilter!==Ws&&y.minFilter!==hn||y.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Le(A,y){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",T));let W=y.source,Z=u.get(W);Z===void 0&&(Z={},u.set(W,Z));let K=L(y);if(K!==A.__cacheKey){Z[K]===void 0&&(Z[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Z[K].usedTimes++;let Re=Z[A.__cacheKey];Re!==void 0&&(Z[A.__cacheKey].usedTimes--,Re.usedTimes===0&&w(y)),A.__cacheKey=K,A.__webglTexture=Z[K].texture}return N}function Se(A,y,N){return Math.floor(Math.floor(A/N)/y)}function ce(A,y,N,W){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,N,W,y.data);else{K.sort((ue,ve)=>ue.start-ve.start);let Re=0;for(let ue=1;ue<K.length;ue++){let ve=K[Re],Ne=K[ue],Fe=ve.start+ve.count,Ce=Se(Ne.start,y.width,4),qe=Se(ve.start,y.width,4);Ne.start<=Fe+1&&Ce===qe&&Se(Ne.start+Ne.count-1,y.width,4)===Ce?ve.count=Math.max(ve.count,Ne.start+Ne.count-ve.start):(++Re,K[Re]=Ne)}K.length=Re+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),me=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ue=0,ve=K.length;ue<ve;ue++){let Ne=K[ue],Fe=Math.floor(Ne.start/4),Ce=Math.ceil(Ne.count/4),qe=Fe%y.width,q=Math.floor(Fe/y.width),xe=Ce,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,qe,q,xe,Ae,N,W,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function X(A,y,N){let W=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=i.TEXTURE_3D);let Z=Le(A,y),K=y.source;t.bindTexture(W,A.__webglTexture,i.TEXTURE0+N);let Re=n.get(K);if(K.version!==Re.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);let pe=lt.getPrimaries(lt.workingColorSpace),me=y.colorSpace===Gi?null:lt.getPrimaries(y.colorSpace),_e=y.colorSpace===Gi||pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ue=b(y.image,!1,s.maxTextureSize);ue=Ue(y,ue);let ve=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),Fe=x(y.internalFormat,ve,Ne,y.colorSpace,y.isVideoTexture);we(W,y);let Ce,qe=y.mipmaps,q=y.isVideoTexture!==!0,xe=Re.__version===void 0||Z===!0,Ae=K.dataReady,De=M(y,ue);if(y.isDepthTexture)Fe=_(y.format===ls,y.type),xe&&(q?t.texStorage2D(i.TEXTURE_2D,1,Fe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ue.width,ue.height,0,ve,Ne,null));else if(y.isDataTexture)if(qe.length>0){q&&xe&&t.texStorage2D(i.TEXTURE_2D,De,Fe,qe[0].width,qe[0].height);for(let j=0,ne=qe.length;j<ne;j++)Ce=qe[j],q?Ae&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ce.width,Ce.height,ve,Ne,Ce.data):t.texImage2D(i.TEXTURE_2D,j,Fe,Ce.width,Ce.height,0,ve,Ne,Ce.data);y.generateMipmaps=!1}else q?(xe&&t.texStorage2D(i.TEXTURE_2D,De,Fe,ue.width,ue.height),Ae&&ce(y,ue,ve,Ne)):t.texImage2D(i.TEXTURE_2D,0,Fe,ue.width,ue.height,0,ve,Ne,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){q&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Fe,qe[0].width,qe[0].height,ue.depth);for(let j=0,ne=qe.length;j<ne;j++)if(Ce=qe[j],y.format!==An)if(ve!==null)if(q){if(Ae)if(y.layerUpdates.size>0){let Me=mu(Ce.width,Ce.height,y.format,y.type);for(let be of y.layerUpdates){let ke=Ce.data.subarray(be*Me/Ce.data.BYTES_PER_ELEMENT,(be+1)*Me/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,be,Ce.width,Ce.height,1,ve,ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ce.width,Ce.height,ue.depth,ve,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Fe,Ce.width,Ce.height,ue.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ce.width,Ce.height,ue.depth,ve,Ne,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Fe,Ce.width,Ce.height,ue.depth,0,ve,Ne,Ce.data)}else{q&&xe&&t.texStorage2D(i.TEXTURE_2D,De,Fe,qe[0].width,qe[0].height);for(let j=0,ne=qe.length;j<ne;j++)Ce=qe[j],y.format!==An?ve!==null?q?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ce.width,Ce.height,ve,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Fe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ae&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ce.width,Ce.height,ve,Ne,Ce.data):t.texImage2D(i.TEXTURE_2D,j,Fe,Ce.width,Ce.height,0,ve,Ne,Ce.data)}else if(y.isDataArrayTexture)if(q){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Fe,ue.width,ue.height,ue.depth),Ae)if(y.layerUpdates.size>0){let j=mu(ue.width,ue.height,y.format,y.type);for(let ne of y.layerUpdates){let Me=ue.data.subarray(ne*j/ue.data.BYTES_PER_ELEMENT,(ne+1)*j/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ue.width,ue.height,1,ve,Ne,Me)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ve,Ne,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ue.width,ue.height,ue.depth,0,ve,Ne,ue.data);else if(y.isData3DTexture)q?(xe&&t.texStorage3D(i.TEXTURE_3D,De,Fe,ue.width,ue.height,ue.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ve,Ne,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ue.width,ue.height,ue.depth,0,ve,Ne,ue.data);else if(y.isFramebufferTexture){if(xe)if(q)t.texStorage2D(i.TEXTURE_2D,De,Fe,ue.width,ue.height);else{let j=ue.width,ne=ue.height;for(let Me=0;Me<De;Me++)t.texImage2D(i.TEXTURE_2D,Me,Fe,j,ne,0,ve,Ne,null),j>>=1,ne>>=1}}else if(qe.length>0){if(q&&xe){let j=te(qe[0]);t.texStorage2D(i.TEXTURE_2D,De,Fe,j.width,j.height)}for(let j=0,ne=qe.length;j<ne;j++)Ce=qe[j],q?Ae&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ve,Ne,Ce):t.texImage2D(i.TEXTURE_2D,j,Fe,ve,Ne,Ce);y.generateMipmaps=!1}else if(q){if(xe){let j=te(ue);t.texStorage2D(i.TEXTURE_2D,De,Fe,j.width,j.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ne,ue)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ve,Ne,ue);m(y)&&d(W),Re.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function U(A,y,N){if(y.image.length!==6)return;let W=Le(A,y),Z=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let K=n.get(Z);if(Z.version!==K.__version||W===!0){t.activeTexture(i.TEXTURE0+N);let Re=lt.getPrimaries(lt.workingColorSpace),pe=y.colorSpace===Gi?null:lt.getPrimaries(y.colorSpace),me=y.colorSpace===Gi||Re===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let _e=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!_e&&!ue?ve[ne]=b(y.image[ne],!0,s.maxCubemapSize):ve[ne]=ue?y.image[ne].image:y.image[ne],ve[ne]=Ue(y,ve[ne]);let Ne=ve[0],Fe=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type),qe=x(y.internalFormat,Fe,Ce,y.colorSpace),q=y.isVideoTexture!==!0,xe=K.__version===void 0||W===!0,Ae=Z.dataReady,De=M(y,Ne);we(i.TEXTURE_CUBE_MAP,y);let j;if(_e){q&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,qe,Ne.width,Ne.height);for(let ne=0;ne<6;ne++){j=ve[ne].mipmaps;for(let Me=0;Me<j.length;Me++){let be=j[Me];y.format!==An?Fe!==null?q?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,0,0,be.width,be.height,Fe,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,qe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,0,0,be.width,be.height,Fe,Ce,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,qe,be.width,be.height,0,Fe,Ce,be.data)}}}else{if(j=y.mipmaps,q&&xe){j.length>0&&De++;let ne=te(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ue){q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Fe,Ce,ve[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,qe,ve[ne].width,ve[ne].height,0,Fe,Ce,ve[ne].data);for(let Me=0;Me<j.length;Me++){let ke=j[Me].image[ne].image;q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,0,0,ke.width,ke.height,Fe,Ce,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,qe,ke.width,ke.height,0,Fe,Ce,ke.data)}}else{q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Fe,Ce,ve[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,qe,Fe,Ce,ve[ne]);for(let Me=0;Me<j.length;Me++){let be=j[Me];q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,0,0,Fe,Ce,be.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,qe,Fe,Ce,be.image[ne])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),K.__version=Z.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function G(A,y,N,W,Z,K){let Re=r.convert(N.format,N.colorSpace),pe=r.convert(N.type),me=x(N.internalFormat,Re,pe,N.colorSpace),_e=n.get(y),ue=n.get(N);if(ue.__renderTarget=y,!_e.__hasExternalTextures){let ve=Math.max(1,y.width>>K),Ne=Math.max(1,y.height>>K);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,K,me,ve,Ne,y.depth,0,Re,pe,null):t.texImage2D(Z,K,me,ve,Ne,0,Re,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Z,ue.__webglTexture,0,he(y)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Z,ue.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(A,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let W=y.depthTexture,Z=W&&W.isDepthTexture?W.type:null,K=_(y.stencilBuffer,Z),Re=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=he(y);le(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,K,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,A)}else{let W=y.textures;for(let Z=0;Z<W.length;Z++){let K=W[Z],Re=r.convert(K.format,K.colorSpace),pe=r.convert(K.type),me=x(K.internalFormat,Re,pe,K.colorSpace),_e=he(y);N&&le(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,me,y.width,y.height):le(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),B(y.depthTexture,0);let Z=W.__webglTexture,K=he(y);if(y.depthTexture.format===yr)le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(y.depthTexture.format===ls)le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ge(A){let y=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=W}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?ee(y.__webglFramebuffer[0],A):ee(y.__webglFramebuffer,A)}else if(N){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=i.createRenderbuffer(),oe(y.__webglDepthbuffer[W],A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),oe(y.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(A,y,N){let W=n.get(A);y!==void 0&&G(W.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ge(A)}function F(A){let y=A.texture,N=n.get(A),W=n.get(y);A.addEventListener("dispose",R);let Z=A.textures,K=A.isWebGLCubeRenderTarget===!0,Re=Z.length>1;if(Re||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=y.version,o.memory.textures++),K){N.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[pe]=[];for(let me=0;me<y.mipmaps.length;me++)N.__webglFramebuffer[pe][me]=i.createFramebuffer()}else N.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let pe=0;pe<y.mipmaps.length;pe++)N.__webglFramebuffer[pe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Re)for(let pe=0,me=Z.length;pe<me;pe++){let _e=n.get(Z[pe]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&le(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pe=0;pe<Z.length;pe++){let me=Z[pe];N.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[pe]);let _e=r.convert(me.format,me.colorSpace),ue=r.convert(me.type),ve=x(me.internalFormat,_e,ue,me.colorSpace,A.isXRRenderTarget===!0),Ne=he(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,ve,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,N.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),we(i.TEXTURE_CUBE_MAP,y);for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)G(N.__webglFramebuffer[pe][me],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else G(N.__webglFramebuffer[pe],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,me=Z.length;pe<me;pe++){let _e=Z[pe],ue=n.get(_e),ve=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ue.__webglTexture),we(ve,_e),G(N.__webglFramebuffer,A,_e,i.COLOR_ATTACHMENT0+pe,ve,0),m(_e)&&d(ve)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,W.__webglTexture),we(pe,y),y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)G(N.__webglFramebuffer[me],A,y,i.COLOR_ATTACHMENT0,pe,me);else G(N.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,pe,0);m(y)&&d(pe),t.unbindTexture()}A.depthBuffer&&ge(A)}function Q(A){let y=A.textures;for(let N=0,W=y.length;N<W;N++){let Z=y[N];if(m(Z)){let K=v(A),Re=n.get(Z).__webglTexture;t.bindTexture(K,Re),d(K),t.unbindTexture()}}}let J=[],se=[];function ye(A){if(A.samples>0){if(le(A)===!1){let y=A.textures,N=A.width,W=A.height,Z=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),pe=y.length>1;if(pe)for(let _e=0;_e<y.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let me=A.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let ue=n.get(y[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,N,W,0,0,N,W,Z,i.NEAREST),c===!0&&(J.length=0,se.length=0,J.push(i.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(K),se.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<y.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let ue=n.get(y[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function he(A){return Math.min(s.maxSamples,A.samples)}function le(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function de(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ue(A,y){let N=A.colorSpace,W=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==en&&N!==Gi&&(lt.getTransfer(N)===mt?(W!==An||Z!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=E,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=D,this.setTextureCube=z,this.rebindTextures=Ee,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=G,this.useMultisampledRTT=le}function Sx(i,e){function t(n,s=Gi){let r,o=lt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===tu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===It)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===An)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Fr)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===xc||n===vc||n===_c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===Mc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Uc||n===Fc||n===Nc||n===Oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===kc||n===Bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Vc||n===Hc||n===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new Ru,d={},v=t.getContextAttributes(),x=null,_=null,M=[],T=[],R=new je,P=null,w=new Bt;w.viewport=new ht;let S=new Bt;S.viewport=new ht;let C=[w,S],E=new Ja,k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let U=M[X];return U===void 0&&(U=new Er,M[X]=U),U.getTargetRaySpace()},this.getControllerGrip=function(X){let U=M[X];return U===void 0&&(U=new Er,M[X]=U),U.getGripSpace()},this.getHand=function(X){let U=M[X];return U===void 0&&(U=new Er,M[X]=U),U.getHandSpace()};function B(X){let U=T.indexOf(X.inputSource);if(U===-1)return;let G=M[U];G!==void 0&&(G.update(X.inputSource,X.frame,l||o),G.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",D);for(let X=0;X<M.length;X++){let U=T[X];U!==null&&(T[X]=null,M[X].disconnect(U))}k=null,L=null,m.reset();for(let X in d)delete d[X];e.setRenderTarget(x),p=null,u=null,f=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,oe=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?ls:yr,oe=v.stencil?cs:as);let ge={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new zt(u.textureWidth,u.textureHeight,{format:An,type:Vn,depthTexture:new Us(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new zt(p.framebufferWidth,p.framebufferHeight,{format:An,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(X){for(let U=0;U<X.removed.length;U++){let G=X.removed[U],oe=T.indexOf(G);oe>=0&&(T[oe]=null,M[oe].disconnect(G))}for(let U=0;U<X.added.length;U++){let G=X.added[U],oe=T.indexOf(G);if(oe===-1){for(let ge=0;ge<M.length;ge++)if(ge>=T.length){T.push(G),oe=ge;break}else if(T[ge]===null){T[ge]=G,oe=ge;break}if(oe===-1)break}let ee=M[oe];ee&&ee.connect(G)}}let z=new V,H=new V;function Y(X,U,G){z.setFromMatrixPosition(U.matrixWorld),H.setFromMatrixPosition(G.matrixWorld);let oe=z.distanceTo(H),ee=U.projectionMatrix.elements,ge=G.projectionMatrix.elements,Ee=ee[14]/(ee[10]-1),F=ee[14]/(ee[10]+1),Q=(ee[9]+1)/ee[5],J=(ee[9]-1)/ee[5],se=(ee[8]-1)/ee[0],ye=(ge[8]+1)/ge[0],he=Ee*se,le=Ee*ye,de=oe/(-se+ye),Ue=de*-se;if(U.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ue),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ee[10]===-1)X.projectionMatrix.copy(U.projectionMatrix),X.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let te=Ee+de,A=F+de,y=he-Ue,N=le+(oe-Ue),W=Q*F/A*te,Z=J*F/A*te;X.projectionMatrix.makePerspective(y,N,W,Z,te,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,U){U===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(U.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let U=X.near,G=X.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(G=m.depthFar)),E.near=S.near=w.near=U,E.far=S.far=w.far=G,(k!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),k=E.near,L=E.far),E.layers.mask=X.layers.mask|6,w.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let oe=X.parent,ee=E.cameras;re(E,oe);for(let ge=0;ge<ee.length;ge++)re(ee[ge],oe);ee.length===2?Y(E,w,S):E.projectionMatrix.copy(w.projectionMatrix),we(X,E,oe)};function we(X,U,G){G===null?X.matrix.copy(U.matrixWorld):(X.matrix.copy(G.matrixWorld),X.matrix.invert(),X.matrix.multiply(U.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(U.projectionMatrix),X.projectionMatrixInverse.copy(U.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ps*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(X){return d[X]};let Le=null;function Se(X,U){if(h=U.getViewerPose(l||o),g=U,h!==null){let G=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let oe=!1;G.length!==E.cameras.length&&(E.cameras.length=0,oe=!0);for(let F=0;F<G.length;F++){let Q=G[F],J=null;if(p!==null)J=p.getViewport(Q);else{let ye=f.getViewSubImage(u,Q);J=ye.viewport,F===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let se=C[F];se===void 0&&(se=new Bt,se.layers.enable(F),se.viewport=new ht,C[F]=se),se.matrix.fromArray(Q.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Q.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(J.x,J.y,J.width,J.height),F===0&&(E.matrix.copy(se.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),oe===!0&&E.cameras.push(se)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let F=f.getDepthInformation(G[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(ee&&ee.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let F=0;F<G.length;F++){let Q=G[F].camera;if(Q){let J=d[Q];J||(J=new Po,d[Q]=J);let se=f.getCameraImage(Q);J.sourceTexture=se}}}}for(let G=0;G<M.length;G++){let oe=T[G],ee=M[G];oe!==null&&ee!==void 0&&ee.update(oe,U,l||o)}Le&&Le(X,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let ce=new Id;ce.setAnimationLoop(Se),this.setAnimationLoop=function(X){Le=X},this.dispose=function(){}}},js=new zn,Ax=new Xe;function Ex(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,fu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),b(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,v,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,js.copy(_),js.x*=-1,js.y*=-1,js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(js)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(v,M);let T=e.render.frame;r[v.id]!==T&&(u(v),r[v.id]=T)}function h(v){let x=f();v.__bindingPointIndex=x;let _=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let x=s[v.id],_=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,R=_.length;T<R;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,S=P.length;w<S;w++){let C=P[w];if(p(C,T,w,M)===!0){let E=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],L=0;for(let B=0;B<k.length;B++){let O=k[B],D=b(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,E+L,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,_,M){let T=v.value,R=x+"_"+_;if(M[R]===void 0)return typeof T=="number"||typeof T=="boolean"?M[R]=T:M[R]=T.clone(),!0;{let P=M[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return M[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(v){let x=v.uniforms,_=0,M=16;for(let R=0,P=x.length;R<P;R++){let w=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,C=w.length;S<C;S++){let E=w[S],k=Array.isArray(E.value)?E.value:[E.value];for(let L=0,B=k.length;L<B;L++){let O=k[L],D=b(O),z=_%M,H=z%D.boundary,Y=z+H;_+=H,Y!==0&&M-Y<D.storage&&(_+=M-Y),E.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=D.storage}}}let T=_%M;return T>0&&(_+=M-T),v.__size=_,v.__cache={},this}function b(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Kc=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Et;let T=0,R=0,P=null,w=-1,S=null,C=new ht,E=new ht,k=null,L=new ze(0),B=0,O=t.width,D=t.height,z=1,H=null,Y=null,re=new ht(0,0,O,D),we=new ht(0,0,O,D),Le=!1,Se=new Yn,ce=!1,X=!1,U=new Xe,G=new V,oe=new ht,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ee(){return P===null?z:1}let F=n;function Q(I,$){return t.getContext(I,$)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",j,!1),F===null){let $="webgl2";if(F=Q($,I),F===null)throw Q($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let J,se,ye,he,le,de,Ue,te,A,y,N,W,Z,K,Re,pe,me,_e,ue,ve,Ne,Fe,Ce,qe;function q(){J=new q1(F),J.init(),Fe=new Sx(F,J),se=new B1(F,J,e,Fe),ye=new yx(F,J),se.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),he=new K1(F),le=new cx,de=new Mx(F,J,ye,le,se,Fe,he),Ue=new V1(_),te=new X1(_),A=new t0(F),Ce=new O1(F,A),y=new j1(F,A,he,Ce),N=new J1(F,y,A,he),ue=new Z1(F,se,de),pe=new z1(le),W=new ax(_,Ue,te,J,se,Ce,pe),Z=new Ex(_,le),K=new ux,Re=new gx(J),_e=new N1(_,Ue,te,ye,N,p,c),me=new vx(_,N,se),qe=new Rx(F,he,se,ye),ve=new k1(F,J,he),Ne=new Y1(F,J,he),he.programs=W.programs,_.capabilities=se,_.extensions=J,_.properties=le,_.renderLists=K,_.shadowMap=me,_.state=ye,_.info=he}q();let xe=new Cu(_,F);this.xr=xe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(O,D,!1))},this.getSize=function(I){return I.set(O,D)},this.setSize=function(I,$,ae=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,D=$,t.width=Math.floor(I*z),t.height=Math.floor($*z),ae===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(O*z,D*z).floor()},this.setDrawingBufferSize=function(I,$,ae){O=I,D=$,z=ae,t.width=Math.floor(I*ae),t.height=Math.floor($*ae),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(re)},this.setViewport=function(I,$,ae,fe){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,$,ae,fe),ye.viewport(C.copy(re).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(we)},this.setScissor=function(I,$,ae,fe){I.isVector4?we.set(I.x,I.y,I.z,I.w):we.set(I,$,ae,fe),ye.scissor(E.copy(we).multiplyScalar(z).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(I){ye.setScissorTest(Le=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ae=!0){let fe=0;if(I){let ie=!1;if(P!==null){let Pe=P.texture.format;ie=Pe===gc||Pe===mc||Pe===pc}if(ie){let Pe=P.texture.type,Be=Pe===Vn||Pe===as||Pe===Ur||Pe===cs||Pe===fc||Pe===dc,We=_e.getClearColor(),Ge=_e.getClearAlpha(),$e=We.r,Qe=We.g,Ke=We.b;Be?(g[0]=$e,g[1]=Qe,g[2]=Ke,g[3]=Ge,F.clearBufferuiv(F.COLOR,0,g)):(b[0]=$e,b[1]=Qe,b[2]=Ke,b[3]=Ge,F.clearBufferiv(F.COLOR,0,b))}else fe|=F.COLOR_BUFFER_BIT}$&&(fe|=F.DEPTH_BUFFER_BIT),ae&&(fe|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",j,!1),_e.dispose(),K.dispose(),Re.dispose(),le.dispose(),Ue.dispose(),te.dispose(),N.dispose(),Ce.dispose(),qe.dispose(),W.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ye),xe.removeEventListener("sessionend",ft),Mt.stop()};function Ae(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=he.autoReset,$=me.enabled,ae=me.autoUpdate,fe=me.needsUpdate,ie=me.type;q(),he.autoReset=I,me.enabled=$,me.autoUpdate=ae,me.needsUpdate=fe,me.type=ie}function j(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ne(I){let $=I.target;$.removeEventListener("dispose",ne),Me($)}function Me(I){be(I),le.remove(I)}function be(I){let $=le.get(I).programs;$!==void 0&&($.forEach(function(ae){W.releaseProgram(ae)}),I.isShaderMaterial&&W.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ae,fe,ie,Pe){$===null&&($=ee);let Be=ie.isMesh&&ie.matrixWorld.determinant()<0,We=pn(I,$,ae,fe,ie);ye.setMaterial(fe,Be);let Ge=ae.index,$e=1;if(fe.wireframe===!0){if(Ge=y.getWireframeAttribute(ae),Ge===void 0)return;$e=2}let Qe=ae.drawRange,Ke=ae.attributes.position,ct=Qe.start*$e,bt=(Qe.start+Qe.count)*$e;Pe!==null&&(ct=Math.max(ct,Pe.start*$e),bt=Math.min(bt,(Pe.start+Pe.count)*$e)),Ge!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Ge.count)):Ke!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,Ke.count));let kt=bt-ct;if(kt<0||kt===1/0)return;Ce.setup(ie,fe,We,ae,Ge);let At,xt=ve;if(Ge!==null&&(At=A.get(Ge),xt=Ne,xt.setIndex(At)),ie.isMesh)fe.wireframe===!0?(ye.setLineWidth(fe.wireframeLinewidth*Ee()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(ie.isLine){let Ze=fe.linewidth;Ze===void 0&&(Ze=1),ye.setLineWidth(Ze*Ee()),ie.isLineSegments?xt.setMode(F.LINES):ie.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else ie.isPoints?xt.setMode(F.POINTS):ie.isSprite&&xt.setMode(F.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))xt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ze=ie._multiDrawStarts,Lt=ie._multiDrawCounts,ut=ie._multiDrawCount,Fn=Ge?A.get(Ge).bytesPerElement:1,sr=le.get(fe).currentProgram.getUniforms();for(let Nn=0;Nn<ut;Nn++)sr.setValue(F,"_gl_DrawID",Nn),xt.render(Ze[Nn]/Fn,Lt[Nn])}else if(ie.isInstancedMesh)xt.renderInstances(ct,kt,ie.count);else if(ae.isInstancedBufferGeometry){let Ze=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Lt=Math.min(ae.instanceCount,Ze);xt.renderInstances(ct,kt,Lt)}else xt.render(ct,kt)};function ke(I,$,ae){I.transparent===!0&&I.side===nn&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,Yt(I,$,ae),I.side=ln,I.needsUpdate=!0,Yt(I,$,ae),I.side=nn):Yt(I,$,ae)}this.compile=function(I,$,ae=null){ae===null&&(ae=I),d=Re.get(ae),d.init($),x.push(d),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),I!==ae&&I.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),d.setupLights();let fe=new Set;return I.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let We=Pe[Be];ke(We,ae,ie),fe.add(We)}else ke(Pe,ae,ie),fe.add(Pe)}),d=x.pop(),fe},this.compileAsync=function(I,$,ae=null){let fe=this.compile(I,$,ae);return new Promise(ie=>{function Pe(){if(fe.forEach(function(Be){le.get(Be).currentProgram.isReady()&&fe.delete(Be)}),fe.size===0){ie(I);return}setTimeout(Pe,10)}J.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Te=null;function Je(I){Te&&Te(I)}function Ye(){Mt.stop()}function ft(){Mt.start()}let Mt=new Id;Mt.setAnimationLoop(Je),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(I){Te=I,xe.setAnimationLoop(I),I===null?Mt.stop():Mt.start()},xe.addEventListener("sessionstart",Ye),xe.addEventListener("sessionend",ft),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera($),$=xe.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,$,P),d=Re.get(I,x.length),d.init($),x.push(d),U.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Se.setFromProjectionMatrix(U,ii,$.reversedDepth),X=this.localClippingEnabled,ce=pe.init(this.clippingPlanes,X),m=K.get(I,v.length),m.init(),v.push(m),xe.enabled===!0&&xe.isPresenting===!0){let Pe=_.xr.getDepthSensingMesh();Pe!==null&&wt(Pe,$,-1/0,_.sortObjects)}wt(I,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(H,Y),ge=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ge&&_e.addToRenderList(m,I),this.info.render.frame++,ce===!0&&pe.beginShadows();let ae=d.state.shadowsArray;me.render(ae,I,$),ce===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=m.opaque,ie=m.transmissive;if(d.setupLights(),$.isArrayCamera){let Pe=$.cameras;if(ie.length>0)for(let Be=0,We=Pe.length;Be<We;Be++){let Ge=Pe[Be];Dt(fe,ie,I,Ge)}ge&&_e.render(I);for(let Be=0,We=Pe.length;Be<We;Be++){let Ge=Pe[Be];jt(m,I,Ge,Ge.viewport)}}else ie.length>0&&Dt(fe,ie,I,$),ge&&_e.render(I),jt(m,I,$);P!==null&&R===0&&(de.updateMultisampleRenderTarget(P),de.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(_,I,$),Ce.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],ce===!0&&pe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function wt(I,$,ae,fe){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Se.intersectsSprite(I)){fe&&oe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(U);let Be=N.update(I),We=I.material;We.visible&&m.push(I,Be,We,ae,oe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Se.intersectsObject(I))){let Be=N.update(I),We=I.material;if(fe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),oe.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),oe.copy(Be.boundingSphere.center)),oe.applyMatrix4(I.matrixWorld).applyMatrix4(U)),Array.isArray(We)){let Ge=Be.groups;for(let $e=0,Qe=Ge.length;$e<Qe;$e++){let Ke=Ge[$e],ct=We[Ke.materialIndex];ct&&ct.visible&&m.push(I,Be,ct,ae,oe.z,Ke)}}else We.visible&&m.push(I,Be,We,ae,oe.z,null)}}let Pe=I.children;for(let Be=0,We=Pe.length;Be<We;Be++)wt(Pe[Be],$,ae,fe)}function jt(I,$,ae,fe){let ie=I.opaque,Pe=I.transmissive,Be=I.transparent;d.setupLightsView(ae),ce===!0&&pe.setGlobalState(_.clippingPlanes,ae),fe&&ye.viewport(C.copy(fe)),ie.length>0&&Tt(ie,$,ae),Pe.length>0&&Tt(Pe,$,ae),Be.length>0&&Tt(Be,$,ae),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Dt(I,$,ae,fe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[fe.id]===void 0&&(d.state.transmissionRenderTarget[fe.id]=new zt(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?It:Vn,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Pe=d.state.transmissionRenderTarget[fe.id],Be=fe.viewport||C;Pe.setSize(Be.z*_.transmissionResolutionScale,Be.w*_.transmissionResolutionScale);let We=_.getRenderTarget(),Ge=_.getActiveCubeFace(),$e=_.getActiveMipmapLevel();_.setRenderTarget(Pe),_.getClearColor(L),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),ge&&_e.render(ae);let Qe=_.toneMapping;_.toneMapping=Hi;let Ke=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),d.setupLightsView(fe),ce===!0&&pe.setGlobalState(_.clippingPlanes,fe),Tt(I,ae,fe),de.updateMultisampleRenderTarget(Pe),de.updateRenderTargetMipmap(Pe),J.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let bt=0,kt=$.length;bt<kt;bt++){let At=$[bt],xt=At.object,Ze=At.geometry,Lt=At.material,ut=At.group;if(Lt.side===nn&&xt.layers.test(fe.layers)){let Fn=Lt.side;Lt.side=un,Lt.needsUpdate=!0,Pt(xt,ae,fe,Ze,Lt,ut),Lt.side=Fn,Lt.needsUpdate=!0,ct=!0}}ct===!0&&(de.updateMultisampleRenderTarget(Pe),de.updateRenderTargetMipmap(Pe))}_.setRenderTarget(We,Ge,$e),_.setClearColor(L,B),Ke!==void 0&&(fe.viewport=Ke),_.toneMapping=Qe}function Tt(I,$,ae){let fe=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,Pe=I.length;ie<Pe;ie++){let Be=I[ie],We=Be.object,Ge=Be.geometry,$e=Be.group,Qe=Be.material;Qe.allowOverride===!0&&fe!==null&&(Qe=fe),We.layers.test(ae.layers)&&Pt(We,$,ae,Ge,Qe,$e)}}function Pt(I,$,ae,fe,ie,Pe){I.onBeforeRender(_,$,ae,fe,ie,Pe),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ie.onBeforeRender(_,$,ae,fe,I,Pe),ie.transparent===!0&&ie.side===nn&&ie.forceSinglePass===!1?(ie.side=un,ie.needsUpdate=!0,_.renderBufferDirect(ae,$,fe,ie,I,Pe),ie.side=ln,ie.needsUpdate=!0,_.renderBufferDirect(ae,$,fe,ie,I,Pe),ie.side=nn):_.renderBufferDirect(ae,$,fe,ie,I,Pe),I.onAfterRender(_,$,ae,fe,ie,Pe)}function Yt(I,$,ae){$.isScene!==!0&&($=ee);let fe=le.get(I),ie=d.state.lights,Pe=d.state.shadowsArray,Be=ie.state.version,We=W.getParameters(I,ie.state,Pe,$,ae),Ge=W.getProgramCacheKey(We),$e=fe.programs;fe.environment=I.isMeshStandardMaterial?$.environment:null,fe.fog=$.fog,fe.envMap=(I.isMeshStandardMaterial?te:Ue).get(I.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,$e===void 0&&(I.addEventListener("dispose",ne),$e=new Map,fe.programs=$e);let Qe=$e.get(Ge);if(Qe!==void 0){if(fe.currentProgram===Qe&&fe.lightsStateVersion===Be)return Cn(I,We),Qe}else We.uniforms=W.getUniforms(I),I.onBeforeCompile(We,_),Qe=W.acquireProgram(We,Ge),$e.set(Ge,Qe),fe.uniforms=We.uniforms;let Ke=fe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=pe.uniform),Cn(I,We),fe.needsLights=xs(I),fe.lightsStateVersion=Be,fe.needsLights&&(Ke.ambientLightColor.value=ie.state.ambient,Ke.lightProbe.value=ie.state.probe,Ke.directionalLights.value=ie.state.directional,Ke.directionalLightShadows.value=ie.state.directionalShadow,Ke.spotLights.value=ie.state.spot,Ke.spotLightShadows.value=ie.state.spotShadow,Ke.rectAreaLights.value=ie.state.rectArea,Ke.ltc_1.value=ie.state.rectAreaLTC1,Ke.ltc_2.value=ie.state.rectAreaLTC2,Ke.pointLights.value=ie.state.point,Ke.pointLightShadows.value=ie.state.pointShadow,Ke.hemisphereLights.value=ie.state.hemi,Ke.directionalShadowMap.value=ie.state.directionalShadowMap,Ke.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ke.spotShadowMap.value=ie.state.spotShadowMap,Ke.spotLightMatrix.value=ie.state.spotLightMatrix,Ke.spotLightMap.value=ie.state.spotLightMap,Ke.pointShadowMap.value=ie.state.pointShadowMap,Ke.pointShadowMatrix.value=ie.state.pointShadowMatrix),fe.currentProgram=Qe,fe.uniformsList=null,Qe}function Qt(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=zr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Cn(I,$){let ae=le.get(I);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function pn(I,$,ae,fe,ie){$.isScene!==!0&&($=ee),de.resetTextureUnits();let Pe=$.fog,Be=fe.isMeshStandardMaterial?$.environment:null,We=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:en,Ge=(fe.isMeshStandardMaterial?te:Ue).get(fe.envMap||Be),$e=fe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Qe=!!ae.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Ke=!!ae.morphAttributes.position,ct=!!ae.morphAttributes.normal,bt=!!ae.morphAttributes.color,kt=Hi;fe.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(kt=_.toneMapping);let At=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,xt=At!==void 0?At.length:0,Ze=le.get(fe),Lt=d.state.lights;if(ce===!0&&(X===!0||I!==S)){let Mn=I===S&&fe.id===w;pe.setState(fe,I,Mn)}let ut=!1;fe.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Lt.state.version||Ze.outputColorSpace!==We||ie.isBatchedMesh&&Ze.batching===!1||!ie.isBatchedMesh&&Ze.batching===!0||ie.isBatchedMesh&&Ze.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ze.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ze.instancing===!1||!ie.isInstancedMesh&&Ze.instancing===!0||ie.isSkinnedMesh&&Ze.skinning===!1||!ie.isSkinnedMesh&&Ze.skinning===!0||ie.isInstancedMesh&&Ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ze.instancingMorph===!1&&ie.morphTexture!==null||Ze.envMap!==Ge||fe.fog===!0&&Ze.fog!==Pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==pe.numPlanes||Ze.numIntersection!==pe.numIntersection)||Ze.vertexAlphas!==$e||Ze.vertexTangents!==Qe||Ze.morphTargets!==Ke||Ze.morphNormals!==ct||Ze.morphColors!==bt||Ze.toneMapping!==kt||Ze.morphTargetsCount!==xt)&&(ut=!0):(ut=!0,Ze.__version=fe.version);let Fn=Ze.currentProgram;ut===!0&&(Fn=Yt(fe,$,ie));let sr=!1,Nn=!1,so=!1,Ut=Fn.getUniforms(),Gn=Ze.uniforms;if(ye.useProgram(Fn.program)&&(sr=!0,Nn=!0,so=!0),fe.id!==w&&(w=fe.id,Nn=!0),sr||S!==I){ye.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ut.setValue(F,"projectionMatrix",I.projectionMatrix),Ut.setValue(F,"viewMatrix",I.matrixWorldInverse);let Pn=Ut.map.cameraPosition;Pn!==void 0&&Pn.setValue(F,G.setFromMatrixPosition(I.matrixWorld)),se.logarithmicDepthBuffer&&Ut.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Ut.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Nn=!0,so=!0)}if(ie.isSkinnedMesh){Ut.setOptional(F,ie,"bindMatrix"),Ut.setOptional(F,ie,"bindMatrixInverse");let Mn=ie.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ut.setValue(F,"boneTexture",Mn.boneTexture,de))}ie.isBatchedMesh&&(Ut.setOptional(F,ie,"batchingTexture"),Ut.setValue(F,"batchingTexture",ie._matricesTexture,de),Ut.setOptional(F,ie,"batchingIdTexture"),Ut.setValue(F,"batchingIdTexture",ie._indirectTexture,de),Ut.setOptional(F,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ut.setValue(F,"batchingColorTexture",ie._colorsTexture,de));let Wn=ae.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ue.update(ie,ae,Fn),(Nn||Ze.receiveShadow!==ie.receiveShadow)&&(Ze.receiveShadow=ie.receiveShadow,Ut.setValue(F,"receiveShadow",ie.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Gn.envMap.value=Ge,Gn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&$.environment!==null&&(Gn.envMapIntensity.value=$.environmentIntensity),Nn&&(Ut.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&$n(Gn,so),Pe&&fe.fog===!0&&Z.refreshFogUniforms(Gn,Pe),Z.refreshMaterialUniforms(Gn,fe,z,D,d.state.transmissionRenderTarget[I.id]),zr.upload(F,Qt(Ze),Gn,de)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(zr.upload(F,Qt(Ze),Gn,de),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Ut.setValue(F,"center",ie.center),Ut.setValue(F,"modelViewMatrix",ie.modelViewMatrix),Ut.setValue(F,"normalMatrix",ie.normalMatrix),Ut.setValue(F,"modelMatrix",ie.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Mn=fe.uniformsGroups;for(let Pn=0,cl=Mn.length;Pn<cl;Pn++){let _s=Mn[Pn];qe.update(_s,Fn),qe.bind(_s,Fn)}}return Fn}function $n(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function xs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,$,ae){let fe=le.get(I);fe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),le.get(I.texture).__webglTexture=$,le.get(I.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ae,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ae=le.get(I);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0};let vs=F.createFramebuffer();this.setRenderTarget=function(I,$=0,ae=0){P=I,T=$,R=ae;let fe=!0,ie=null,Pe=!1,Be=!1;if(I){let Ge=le.get(I);if(Ge.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(F.FRAMEBUFFER,null),fe=!1;else if(Ge.__webglFramebuffer===void 0)de.setupRenderTarget(I);else if(Ge.__hasExternalTextures)de.rebindTextures(I,le.get(I.texture).__webglTexture,le.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(Ge.__boundDepthTexture!==Ke){if(Ke!==null&&le.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(I)}}let $e=I.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Be=!0);let Qe=le.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?ie=Qe[$][ae]:ie=Qe[$],Pe=!0):I.samples>0&&de.useMultisampledRTT(I)===!1?ie=le.get(I).__webglMultisampledFramebuffer:Array.isArray(Qe)?ie=Qe[ae]:ie=Qe,C.copy(I.viewport),E.copy(I.scissor),k=I.scissorTest}else C.copy(re).multiplyScalar(z).floor(),E.copy(we).multiplyScalar(z).floor(),k=Le;if(ae!==0&&(ie=vs),ye.bindFramebuffer(F.FRAMEBUFFER,ie)&&fe&&ye.drawBuffers(I,ie),ye.viewport(C),ye.scissor(E),ye.setScissorTest(k),Pe){let Ge=le.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,ae)}else if(Be){let Ge=$;for(let $e=0;$e<I.textures.length;$e++){let Qe=le.get(I.textures[$e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,ae,Ge)}}else if(I!==null&&ae!==0){let Ge=le.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ge.__webglTexture,ae)}w=-1},this.readRenderTargetPixels=function(I,$,ae,fe,ie,Pe,Be,We=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge){ye.bindFramebuffer(F.FRAMEBUFFER,Ge);try{let $e=I.textures[We],Qe=$e.format,Ke=$e.type;if(!se.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-fe&&ae>=0&&ae<=I.height-ie&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+We),F.readPixels($,ae,fe,ie,Fe.convert(Qe),Fe.convert(Ke),Pe))}finally{let $e=P!==null?le.get(P).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(I,$,ae,fe,ie,Pe,Be,We=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge)if($>=0&&$<=I.width-fe&&ae>=0&&ae<=I.height-ie){ye.bindFramebuffer(F.FRAMEBUFFER,Ge);let $e=I.textures[We],Qe=$e.format,Ke=$e.type;if(!se.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+We),F.readPixels($,ae,fe,ie,Fe.convert(Qe),Fe.convert(Ke),0);let bt=P!==null?le.get(P).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,bt);let kt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rd(F,kt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.deleteBuffer(ct),F.deleteSync(kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ae=0){let fe=Math.pow(2,-ae),ie=Math.floor(I.image.width*fe),Pe=Math.floor(I.image.height*fe),Be=$!==null?$.x:0,We=$!==null?$.y:0;de.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,ae,0,0,Be,We,ie,Pe),ye.unbindTexture()};let no=F.createFramebuffer(),io=F.createFramebuffer();this.copyTextureToTexture=function(I,$,ae=null,fe=null,ie=0,Pe=null){Pe===null&&(ie!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=ie,ie=0):Pe=0);let Be,We,Ge,$e,Qe,Ke,ct,bt,kt,At=I.isCompressedTexture?I.mipmaps[Pe]:I.image;if(ae!==null)Be=ae.max.x-ae.min.x,We=ae.max.y-ae.min.y,Ge=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,Qe=ae.min.y,Ke=ae.isBox3?ae.min.z:0;else{let Wn=Math.pow(2,-ie);Be=Math.floor(At.width*Wn),We=Math.floor(At.height*Wn),I.isDataArrayTexture?Ge=At.depth:I.isData3DTexture?Ge=Math.floor(At.depth*Wn):Ge=1,$e=0,Qe=0,Ke=0}fe!==null?(ct=fe.x,bt=fe.y,kt=fe.z):(ct=0,bt=0,kt=0);let xt=Fe.convert($.format),Ze=Fe.convert($.type),Lt;$.isData3DTexture?(de.setTexture3D($,0),Lt=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),Lt=F.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),Lt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);let ut=F.getParameter(F.UNPACK_ROW_LENGTH),Fn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),sr=F.getParameter(F.UNPACK_SKIP_PIXELS),Nn=F.getParameter(F.UNPACK_SKIP_ROWS),so=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke);let Ut=I.isDataArrayTexture||I.isData3DTexture,Gn=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let Wn=le.get(I),Mn=le.get($),Pn=le.get(Wn.__renderTarget),cl=le.get(Mn.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let _s=0;_s<Ge;_s++)Ut&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,le.get(I).__webglTexture,ie,Ke+_s),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,le.get($).__webglTexture,Pe,kt+_s)),F.blitFramebuffer($e,Qe,Be,We,ct,bt,Be,We,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ie!==0||I.isRenderTargetTexture||le.has(I)){let Wn=le.get(I),Mn=le.get($);ye.bindFramebuffer(F.READ_FRAMEBUFFER,no),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,io);for(let Pn=0;Pn<Ge;Pn++)Ut?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wn.__webglTexture,ie,Ke+Pn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Wn.__webglTexture,ie),Gn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mn.__webglTexture,Pe,kt+Pn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mn.__webglTexture,Pe),ie!==0?F.blitFramebuffer($e,Qe,Be,We,ct,bt,Be,We,F.COLOR_BUFFER_BIT,F.NEAREST):Gn?F.copyTexSubImage3D(Lt,Pe,ct,bt,kt+Pn,$e,Qe,Be,We):F.copyTexSubImage2D(Lt,Pe,ct,bt,$e,Qe,Be,We);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Lt,Pe,ct,bt,kt,Be,We,Ge,xt,Ze,At.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,Pe,ct,bt,kt,Be,We,Ge,xt,At.data):F.texSubImage3D(Lt,Pe,ct,bt,kt,Be,We,Ge,xt,Ze,At):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pe,ct,bt,Be,We,xt,Ze,At.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pe,ct,bt,At.width,At.height,xt,At.data):F.texSubImage2D(F.TEXTURE_2D,Pe,ct,bt,Be,We,xt,Ze,At);F.pixelStorei(F.UNPACK_ROW_LENGTH,ut),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,sr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Nn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,so),Pe===0&&$.generateMipmaps&&F.generateMipmap(Lt),ye.unbindTexture()},this.initRenderTarget=function(I){le.get(I).__webglFramebuffer===void 0&&de.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?de.setTextureCube(I,0):I.isData3DTexture?de.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?de.setTexture2DArray(I,0):de.setTexture2D(I,0),ye.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,ye.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Iu=[[-.1095,3.9696,-.091,3.9694],[-.3603,3.9719,-.404,3.9723],[-.2536,4.0147,-.254,3.971],[-.2628,2.9658,-.254,3.971],[-.0896,4.1194,-.0956,4.1195],[.0597,4.0372,.0604,4.118],[-.3603,3.9719,-.254,3.971],[-.1095,3.9696,-.254,3.971],[-.0956,4.1195,-.2526,4.121],[-.404,3.9723,-.4254,1.5285],[-.4254,1.5285,-.4311,.88],[-.2843,.522,-.2628,2.9658],[-.328,.5223,-.2843,.522],[-.328,.5223,-.408,.523],[4.6673,2.9103,4.578,2.911],[4.7261,2.6753,4.728,2.9098],[4.5767,2.7514,4.5748,2.517],[4.6355,2.5165,4.7248,2.5158],[4.6446,.1424,4.5554,.1431],[-.2532,4.0517,-.2536,4.0147],[-.2526,4.121,-.2532,4.0517],[.0597,4.0372,.059,3.968],[4.728,2.9098,4.6673,2.9103],[4.578,2.911,4.5767,2.7514],[4.7248,2.5158,4.7261,2.6753],[4.5748,2.517,4.6355,2.5165],[4.7054,.1419,4.6446,.1424],[-.2945,-.6419,-.2943,-.618],[-.3387,-.6996,-.295,-.7],[-.2943,-.618,-.3864,-.6172],[-.2945,-.6419,-.295,-.7],[4.5536,-.074,4.551,-.393],[4.7028,-.1771,4.7054,.1419],[4.6117,-.3935,4.701,-.3942],[-.3387,-.6996,-.396,-.6991],[-.396,-.6171,-.3864,-.6172],[4.5554,.1431,4.5536,-.074],[4.7028,-.1771,4.701,-.3942],[4.6117,-.3935,4.551,-.393],[-2.66,-2.86,-2.7108,-2.86],[-2.76,-2.96,-2.76,-3.6417],[-2.66,-4.3,-2.66,-3.6183],[-2.76,-4.4,-2.7092,-4.4],[-2.7108,-2.86,-2.76,-2.86],[-2.66,-3.6183,-2.66,-2.86],[-2.76,-3.6417,-2.76,-4.4],[-2.7092,-4.4,-2.66,-4.4],[-1.309,-3.381,-1.309,-3.2673],[-1.386,-3.381,-1.3587,-3.381],[-1.309,-3.2207,-1.309,-3.2661],[-1.41,-2.86,-1.41,-3.1244],[-1.309,-2.86,-1.3603,-2.86],[-1.309,-3.2661,-1.309,-3.2673],[-1.41,-3.381,-1.4094,-3.381],[-1.4094,-3.381,-1.386,-3.381],[-1.3587,-3.381,-1.309,-3.381],[-1.41,-3.1244,-1.41,-3.381],[-1.309,-3.1166,-1.309,-3.2207],[-1.3603,-2.86,-1.41,-2.86],[-1.309,-2.96,-1.309,-3.1166],[-.0896,4.1219,-.0896,4.1194],[-.0082,4.1866,-.089,4.1874],[-.0217,3.9687,.059,3.968],[.0607,4.1491,.0604,4.118],[-.0082,4.1866,.0111,4.1865],[-.089,4.1874,-.0896,4.1219],[.061,4.186,.0607,4.1491],[.0111,4.1865,.061,4.186],[-.091,3.9694,-.0217,3.9687],[4.6039,4.1424,4.535,4.143],[4.6791,3.4789,4.685,4.1417],[4.5299,3.5747,4.524,2.912],[4.5299,3.5747,4.5313,3.7333],[4.5932,2.9114,4.674,2.9107],[4.6157,4.1423,4.6039,4.1424],[4.685,4.1417,4.6157,4.1423],[4.5313,3.7333,4.535,4.143],[4.674,2.9107,4.6791,3.4789],[4.5932,2.9114,4.578,2.9115],[4.4637,-.5423,4.4872,-.5425],[4.4421,-.3921,4.315,-.391],[4.5504,-.462,4.551,-.393],[4.4421,-.3921,4.4726,-.3923],[4.4872,-.5425,4.5497,-.543],[4.5503,-.4737,4.5504,-.462],[4.4726,-.3923,4.551,-.393],[4.5497,-.543,4.5503,-.4737],[-.2102,-1.0092,-.2105,-1.09],[2.2234,-.9481,-.21,-.94],[1.8761,-1.0969,4.3095,-1.105],[4.3097,-1.0358,4.31,-.955],[-.2102,-1.0092,-.21,-.94],[-.2105,-1.09,1.8761,-1.0969],[2.2234,-.9481,4.31,-.955],[4.3095,-1.105,4.3097,-1.0358],[-2.66,-4.4,-1.9748,-4.4],[-1.41,-4.3,-1.9952,-4.3],[-1.31,-4.3492,-1.31,-4.3487],[-1.31,-4.4,-1.31,-4.3492],[-1.9952,-4.3,-2.66,-4.3],[-1.9748,-4.4,-1.31,-4.4],[-1.31,-4.3,-1.31,-4.3487],[-.295,-.7002,-.295,-.7003],[-.2696,-.7003,-.295,-.7],[-.295,-.7002,-.295,-.7],[-.2482,-.7005,-.2696,-.7003],[-.208,-.701,-.2482,-.7005],[-5.5132,.92,-5.6253,.92],[-5.509,.8247,-5.509,.8609],[-5.88,.908,-5.88,.9],[-5.86,.8,-5.6917,.8],[-5.509,.92,-5.5132,.92],[-5.509,.9194,-5.509,.92],[-5.509,.8609,-5.509,.9194],[-5.5132,.8,-5.509,.8],[-5.509,.8,-5.509,.8247],[-5.6253,.92,-5.6973,.92],[-5.6917,.8,-5.5132,.8],[-5.88,.92,-5.88,.908],[-5.6973,.92,-5.88,.92],[-1.961,.8915,-1.961,.8591],[-1.9566,.8,-1.5486,.8],[-1.9566,.92,-1.961,.92],[-1.961,.92,-1.961,.8915],[-1.961,.8591,-1.961,.8007],[-1.961,.8,-1.9566,.8],[-1.961,.8007,-1.961,.8],[-.45,.92,-1.2169,.92],[-1.2169,.92,-1.9566,.92],[-1.5486,.8,-1.1941,.8],[-1.1941,.8,-.45,.8],[-.45,.8895,-.45,.92],[-.45,.88,-.45,.8895],[-5.86,-2.9473,-5.86,-2.96],[-5.86,-2.96,-4.2358,-2.96],[-2.76,-2.86,-4.2842,-2.86],[-4.2842,-2.86,-5.86,-2.86],[-5.86,-2.94,-5.86,-2.9473],[-2.76,-2.96,-4.2358,-2.96],[-1.309,-2.96,-.9227,-2.96],[-.45,-2.86,-.9373,-2.86],[-.9227,-2.96,-.45,-2.96],[-1.309,-2.86,-.9373,-2.86],[-1.333,-4.097,-1.3603,-4.097],[-1.41,-4.0992,-1.41,-4.154],[-1.309,-4.3,-1.309,-4.197],[-1.3095,-4.3,-1.309,-4.3],[-1.41,-4.097,-1.41,-4.0992],[-1.3603,-4.097,-1.41,-4.097],[-1.3093,-4.097,-1.333,-4.097],[-1.309,-4.097,-1.3093,-4.097],[-1.309,-4.0992,-1.309,-4.097],[-1.41,-4.2,-1.41,-4.154],[-1.309,-4.197,-1.309,-4.0992],[-1.41,-4.3,-1.41,-4.2],[-1.3095,-4.3,-1.31,-4.3],[.0619,4.275,.061,4.186],[.6246,4.3306,.0624,4.336],[.4458,4.1823,1.008,4.1769],[1.0085,4.2378,1.0094,4.3269],[3.2797,4.2441,3.2789,4.1551],[4.026,4.2979,3.2803,4.3051],[3.7893,4.1502,4.535,4.143],[4.5356,4.2039,4.5364,4.293],[.0624,4.336,.0619,4.275],[.4458,4.1823,.061,4.186],[1.0094,4.3269,.6246,4.3306],[1.008,4.1769,1.0085,4.2378],[3.2803,4.3051,3.2797,4.2441],[3.2789,4.1551,3.7893,4.1502],[4.5364,4.293,4.026,4.2979],[4.5356,4.2039,4.535,4.143],[4.5531,2.9115,4.578,2.911],[4.578,2.911,4.578,2.9114],[4.5531,2.9115,4.5489,2.9115],[4.5489,2.9115,4.524,2.912],[4.578,2.9115,4.578,2.9114],[4.4627,-.6554,4.4637,-.5423],[4.3127,-.6514,4.31,-.955],[4.3792,-.9556,4.46,-.9563],[4.4623,-.696,4.4627,-.6554],[4.46,-.9563,4.4623,-.696],[4.315,-.391,4.3127,-.6514],[4.3792,-.9556,4.31,-.955],[-.295,-.7003,-.3079,-.7002],[-.3589,-.8101,-.36,-.9387],[-.2091,-.8297,-.208,-.701],[-.2907,-.9393,-.21,-.94],[-.3079,-.7002,-.358,-.6997],[-.358,-.6997,-.3589,-.8101],[-.36,-.9387,-.2907,-.9393],[-.2091,-.8297,-.21,-.94],[-5.9489,.465,-5.9142,.465],[-5.88,.9,-5.9158,.9],[-5.86,.465,-5.86,.6203],[-5.97,.9,-5.97,.6792],[-5.97,.465,-5.9697,.465],[-5.9697,.465,-5.9489,.465],[-5.97,.4677,-5.97,.465],[-5.9142,.465,-5.86,.465],[-5.86,.6203,-5.86,.6225],[-5.97,.6792,-5.97,.4677],[-5.9158,.9,-5.97,.9],[-5.86,.6225,-5.86,.6858],[-5.86,.6858,-5.86,.8],[-5.8811,-.465,-5.9158,-.465],[-5.97,-.4691,-5.97,-1.2499],[-5.97,-.465,-5.97,-.4691],[-5.9158,-.465,-5.97,-.465],[-5.8605,-.465,-5.8811,-.465],[-5.86,-.465,-5.8605,-.465],[-5.86,-.4691,-5.86,-.465],[-5.86,-2.86,-5.86,-1.6837],[-5.97,-2.94,-5.9142,-2.94],[-5.9142,-2.94,-5.9002,-2.94],[-5.86,-1.6837,-5.86,-.4691],[-5.97,-1.2499,-5.97,-1.7213],[-5.97,-1.7213,-5.97,-2.94],[-5.9002,-2.94,-5.86,-2.94],[-.45,.8,-.45,.6937],[-.4409,.513,-.4287,.513],[-.408,.513,-.408,.5165],[-.4311,.88,-.4396,.88],[-.45,.6937,-.45,.513],[-.408,.5165,-.408,.523],[-.45,.513,-.4409,.513],[-.4287,.513,-.4267,.513],[-.4267,.513,-.4257,.513],[-.4257,.513,-.408,.513],[-.4396,.88,-.4417,.88],[-.4417,.88,-.45,.88],[-.4077,-.612,-.4234,-.612],[-.45,-.612,-.45,-1.3114],[-.396,-.6166,-.396,-.612],[-.4459,-.612,-.45,-.612],[-.4234,-.612,-.4459,-.612],[-.396,-.612,-.4077,-.612],[-.396,-2.96,-.396,-1.7682],[-.396,-1.4754,-.396,-1.7682],[-.45,-2.96,-.4226,-2.96],[-.396,-.6171,-.396,-.6166],[-.45,-1.3114,-.45,-1.8038],[-.396,-.6991,-.396,-1.4754],[-.45,-1.8038,-.45,-2.86],[-.4226,-2.96,-.396,-2.96],[-4.721,.8953,-4.721,.8591],[-4.7168,.8,-4.1211,.8],[-2.7534,.92,-3.2859,.92],[-4.7168,.92,-4.721,.92],[-4.721,.92,-4.721,.8953],[-4.721,.8591,-4.721,.8006],[-4.721,.8,-4.7168,.8],[-4.721,.8006,-4.721,.8],[-2.749,.8285,-2.749,.8609],[-2.749,.92,-2.7534,.92],[-2.749,.9193,-2.749,.92],[-2.749,.8609,-2.749,.9193],[-2.749,.8,-2.749,.8285],[-2.7534,.8,-2.749,.8],[-3.7499,.92,-4.7168,.92],[-4.1211,.8,-3.7201,.8],[-3.2859,.92,-3.7499,.92],[-3.7201,.8,-2.7534,.8],[-13.9862,2.0066,-14.0052,2.0066],[-13.9862,2.0067,-13.9862,2.0066],[-14.0783,1.9328,-14.0782,1.8566],[-13.9101,2.0067,-13.9862,2.0067],[-13.8362,1.9305,-13.8362,2.0067],[-14.0782,1.8566,-14.0029,1.8566],[-14.0783,2.0066,-14.0052,2.0066],[-14.0783,1.9328,-14.0783,2.0066],[-13.8362,2.0067,-13.9101,2.0067],[-13.8362,1.8567,-13.8362,1.9305],[-13.9862,1.8566,-14.0029,1.8566],[-13.836,.5945,-13.8362,1.8567],[-13.986,.6368,-13.9861,1.3802],[-13.986,.6368,-13.9857,-.7754],[-13.9119,-.7754,-13.8357,-.7754],[-13.8357,-.8492,-13.8357,-.9254],[-12.7053,-.7751,-13.8357,-.7754],[-12.7391,-.9252,-11.6087,-.9249],[-11.6087,-.8511,-11.6087,-.7749],[-13.9861,1.3802,-13.9862,1.8566],[-13.8357,-.7754,-13.836,.5945],[-13.9857,-.7754,-13.9119,-.7754],[-13.8357,-.7754,-13.8357,-.8492],[-13.8357,-.9254,-12.7391,-.9252],[-12.7053,-.7751,-11.6087,-.7749],[-11.6087,-.9249,-11.6087,-.8511],[-14.1527,4.3815,-14.2288,4.3815],[-14.1527,4.3815,-14.1304,4.3815],[-14.0786,3.2869,-14.0788,4.3816],[-14.2285,3.2121,-14.2283,2.0066],[-14.1544,2.0066,-14.0783,2.0066],[-14.1304,4.3815,-14.0788,4.3816],[-14.0785,3.176,-14.0786,3.2869],[-14.2288,4.3815,-14.2285,3.2121],[-14.0785,3.176,-14.0783,2.0066],[-14.2283,2.0066,-14.1544,2.0066],[-11.5867,4.3279,-11.5867,4.2721],[-11.5867,4.3279,-11.5867,4.3442],[-11.5867,4.3821,-11.5868,4.3821],[-11.5867,4.3442,-11.5868,4.3821],[-11.2957,4.2722,-11.2957,4.2721],[-11.2196,4.4652,-11.2958,4.4651],[-11.1458,4.4446,-11.1458,4.4222],[-11.2218,4.2722,-11.1457,4.2722],[-11.2196,4.4652,-11.1969,4.4652],[-11.2958,4.4651,-11.2958,4.4321],[-11.1458,4.4652,-11.1458,4.4446],[-11.2957,4.2721,-11.2218,4.2722],[-11.1969,4.4652,-11.1458,4.4652],[-11.2958,4.4222,-11.2958,4.4321],[-9.2747,4.4656,-9.3438,4.4656],[-9.1934,2.5829,-9.1938,4.4656],[-9.3434,2.6393,-9.3435,3.202],[-9.3433,1.9397,-9.343,.7566],[-9.2676,4.4656,-9.2747,4.4656],[-9.1938,4.4656,-9.2676,4.4656],[-9.3435,3.202,-9.3438,4.4656],[-9.3434,2.6393,-9.3433,1.9397],[-9.1934,2.5829,-9.1931,.9066],[-5.9921,.7572,-6.04,.7572],[-6.04,.5699,-6.0399,.4822],[-5.89,.6695,-5.89,.7572],[-5.9378,.4822,-5.8899,.4822],[-5.89,.7572,-5.9921,.7572],[-6.04,.5699,-6.04,.7572],[-5.8899,.4822,-5.89,.6695],[-6.0399,.4822,-5.9378,.4822],[-5.992,-.4828,-6.0398,-.4828],[-5.8898,-.5293,-5.8898,-.4828],[-5.9376,-.6288,-5.8898,-.6288],[-6.0398,-.5822,-6.0398,-.6288],[-6.0398,-.4828,-6.0398,-.5822],[-5.8898,-.4828,-5.992,-.4828],[-5.8898,-.6288,-5.8898,-.5293],[-5.9376,-.6288,-6.0047,-.6288],[-11.1996,-1.042,-11.1996,-1.0898],[-11.1996,-1.042,-11.1996,-.9398],[-9.9113,-.9396,-11.1996,-.9398],[-8.449,-1.0893,-7.1606,-1.089],[-11.1996,-1.0898,-8.449,-1.0893],[-7.1607,-.939,-9.9113,-.9396],[-7.1607,-.9869,-7.1607,-.939],[-6.3045,-.9389,-6.3747,-.9389],[-6.3746,-1.041,-6.3746,-1.0889],[-6.1547,-.9867,-6.1547,-.9388],[-6.2248,-1.0888,-6.1546,-1.0888],[-7.1606,-1.089,-7.1607,-.9869],[-6.3747,-.9389,-6.3746,-1.041],[-6.3746,-1.0889,-6.2248,-1.0888],[-6.3045,-.9389,-6.1547,-.9388],[-6.1546,-1.0888,-6.1547,-.9867],[-11.1997,-.6409,-11.1997,-.5648],[-11.4011,-.5648,-11.6087,-.5648],[-11.4073,-.7148,-11.3497,-.7148],[-11.4587,-.7148,-11.4073,-.7148],[-11.1997,-.7148,-11.1997,-.6409],[-11.4011,-.5648,-11.3497,-.5648],[-14.0788,4.4734,-14.0788,4.3816],[-13.8106,4.5316,-14.0788,4.5316],[-13.909,4.3816,-13.6408,4.3817],[-13.6408,4.4398,-13.6408,4.5317],[-12.2358,4.4738,-12.2358,4.382],[-11.8383,4.5321,-12.2358,4.532],[-11.9842,4.382,-11.5868,4.3821],[-11.5868,4.4403,-11.5868,4.5321],[-14.0788,4.5316,-14.0788,4.4734],[-13.6408,4.5317,-13.8106,4.5316],[-13.909,4.3816,-14.0788,4.3816],[-13.6408,4.3817,-13.6408,4.4398],[-12.2358,4.532,-12.2358,4.4738],[-12.2358,4.382,-11.9842,4.382],[-11.5868,4.5321,-11.8383,4.5321],[-11.5868,4.4403,-11.5868,4.3821],[-11.3695,4.2721,-11.2957,4.2722],[-11.1457,4.4222,-11.1458,4.4222],[-11.1457,4.3461,-11.1457,4.4222],[-11.5867,4.4221,-11.5867,4.3944],[-11.3629,4.4221,-11.5867,4.4221],[-11.5867,4.2721,-11.3695,4.2721],[-11.1457,4.3461,-11.1457,4.2722],[-11.5867,4.3821,-11.5867,4.3944],[-11.3629,4.4221,-11.2958,4.4222],[-11.1458,4.5577,-11.1458,4.4652],[-10.9702,4.6153,-11.1458,4.6152],[-10.8608,4.5229,-10.8608,4.6153],[-11.0364,4.4653,-10.8608,4.4653],[-11.1458,4.6152,-11.1458,4.5577],[-11.0364,4.4653,-11.1458,4.4652],[-10.8608,4.6153,-10.9702,4.6153],[-10.8608,4.4653,-10.8608,4.5229],[-9.4029,4.6156,-9.4978,4.6156],[-9.4978,4.558,-9.4978,4.4656],[-9.3438,4.5232,-9.3438,4.6156],[-9.4387,4.4656,-9.3438,4.4656],[-9.4978,4.6156,-9.4978,4.558],[-9.4978,4.4656,-9.4387,4.4656],[-9.3438,4.6156,-9.4029,4.6156],[-9.3438,4.5232,-9.3438,4.4656],[-8.5785,.9067,-9.1931,.9066],[-7.7106,.7569,-9.343,.7566],[-7.7106,.7569,-6.946,.757],[-6.9461,.8592,-6.9461,.907],[-6.167,.805,-6.167,.7572],[-6.1265,.9072,-6.1671,.9072],[-6.04,.8594,-6.04,.9072],[-6.0805,.7572,-6.04,.7572],[-6.9461,.907,-8.5785,.9067],[-6.946,.757,-6.9461,.8592],[-6.1671,.9072,-6.167,.805],[-6.04,.9072,-6.1265,.9072],[-6.04,.8594,-6.04,.7572],[-6.167,.7572,-6.0805,.7572],[-6.1547,-.8399,-6.1547,-.9388],[-6.0047,-.7277,-6.0047,-.6288],[-6.0808,-.9388,-6.0047,-.9388],[-6.0786,-.6288,-6.1547,-.6288],[-6.0047,-.745,-6.0047,-.7277],[-6.0047,-.7861,-6.0047,-.745],[-6.1547,-.7815,-6.1547,-.8399],[-6.0808,-.9388,-6.1547,-.9388],[-6.1547,-.6288,-6.1547,-.7815],[-6.0786,-.6288,-6.0398,-.6288],[-6.0047,-.9388,-6.0047,-.7861],[-11.1997,-.7148,-11.1997,-.7552],[-11.2475,-.9399,-11.1996,-.9398],[-11.2736,-.5648,-11.3497,-.5648],[-11.3497,-.7495,-11.3496,-.9399],[-11.1997,-.7552,-11.1996,-.9398],[-11.2758,-.9399,-11.2475,-.9399],[-11.2736,-.5648,-11.1997,-.5648],[-11.3497,-.7495,-11.3497,-.7148],[-11.3496,-.9399,-11.2758,-.9399],[-11.6087,-.6683,-11.6087,-.7749],[-11.5349,-.7749,-11.4587,-.7749],[-11.4587,-.7749,-11.4587,-.7268],[-11.6087,-.5648,-11.6087,-.6683],[-11.5349,-.7749,-11.6087,-.7749],[-11.4587,-.7148,-11.4587,-.7268],[-7.8763,4.5558,-7.9546,4.5563],[-7.115,4.7282,-7.115,4.637],[-7.8154,2.7773,-7.8046,4.5554],[-6.9338,4.787,-7.115,4.787],[-6.9982,4.637,-6.817,4.637],[-6.817,4.6958,-6.817,4.787],[-7.8763,4.5558,-7.8046,4.5554],[-7.115,4.787,-7.115,4.7282],[-7.9546,4.5563,-7.9645,2.931],[-7.115,4.637,-6.9982,4.637],[-6.817,4.787,-6.9338,4.787],[-6.817,4.637,-6.817,4.6958],[-7.9645,2.931,-7.9752,1.1529],[-7.8713,1.1522,-7.8253,1.152],[-7.8264,1.1173,-7.8269,1.102],[-7.8264,1.1173,-7.8253,1.152],[-7.1194,1.1281,-7.8253,1.152],[-6.2322,1.0481,-5.5264,1.0243],[-7.8269,1.102,-6.2322,1.0481],[-5.5247,1.0742,-7.1194,1.1281],[-7.8154,2.7773,-7.8253,1.152],[-7.9036,1.1524,-7.8713,1.1522],[-7.9752,1.1529,-7.9036,1.1524],[-5.405,4.7282,-5.405,4.637],[-5.2931,4.787,-5.405,4.787],[-5.221,4.6958,-5.221,4.787],[-5.314,4.637,-5.221,4.637],[-5.405,4.787,-5.405,4.7282],[-5.405,4.637,-5.3329,4.637],[-5.221,4.6958,-5.221,4.637],[-5.221,4.787,-5.2931,4.787],[-5.3329,4.637,-5.314,4.637],[-5.5252,1.0589,-5.5247,1.0742],[-5.5264,1.0243,-5.5252,1.0589],[-4.7143,1.0122,-4.7149,.9968],[-4.6647,1.0452,-4.7132,1.0468],[-4.6054,.9931,-4.557,.9915],[-4.5558,1.0261,-4.5553,1.0415],[-4.7132,1.0468,-4.7143,1.0122],[-4.7149,.9968,-4.6054,.9931],[-4.6647,1.0452,-4.5553,1.0415],[-4.557,.9915,-4.5558,1.0261],[-7.1152,4.637,-7.1152,4.6445],[-7.8048,4.6338,-7.8046,4.5554],[-7.4446,4.7061,-7.8049,4.7054],[-7.4753,4.5561,-7.115,4.5568],[-7.8049,4.7054,-7.8048,4.6338],[-7.4753,4.5561,-7.8046,4.5554],[-7.1152,4.6445,-7.1153,4.7068],[-7.1153,4.7068,-7.4446,4.7061],[-5.221,4.5953,-5.221,4.57],[-5.1277,4.57,-5.071,4.57],[-5.071,4.6117,-5.071,4.637],[-5.221,4.5953,-5.221,4.6039],[-5.1643,4.637,-5.221,4.637],[-5.221,3.471,-5.221,3.434],[-5.221,3.471,-5.221,3.5015],[-5.1277,3.434,-5.071,3.434],[-5.071,4.637,-5.1643,4.637],[-5.221,4.57,-5.1277,4.57],[-5.071,4.57,-5.071,4.6117],[-5.221,4.6039,-5.221,4.637],[-5.221,3.434,-5.1277,3.434],[-5.221,3.532,-5.221,3.5015],[-7.1151,4.637,-7.1152,4.637],[-7.115,4.5985,-7.115,4.637],[-7.115,4.637,-7.1151,4.637],[-7.115,4.5985,-7.115,4.5951],[-7.115,4.5951,-7.115,4.5568],[-5.221,3.584,-5.221,3.5482],[-4.8694,3.584,-5.1277,3.584],[-4.5374,3.5056,-4.5374,3.584],[-4.8945,3.434,-4.5374,3.434],[-5.1323,3.584,-5.221,3.584],[-5.1277,3.584,-5.1323,3.584],[-4.8645,3.584,-4.8694,3.584],[-4.8638,3.584,-4.8645,3.584],[-5.221,3.532,-5.221,3.5482],[-4.8945,3.434,-5.071,3.434],[-4.5374,3.584,-4.8638,3.584],[-4.5374,3.434,-4.5374,3.5056],[-4.459,3.4334,-4.5374,3.434],[-4.3874,3.4329,-4.459,3.4334],[-4.3967,2.1829,-4.3874,3.4329],[-4.5498,1.7755,-4.5553,1.0415],[-4.4836,1.0409,-4.4053,1.0403],[-4.5374,3.434,-4.5459,2.2914],[-4.5459,2.2914,-4.5498,1.7755],[-4.3967,2.1829,-4.4053,1.0403],[-4.4836,1.0409,-4.5553,1.0415],[-1.1654,-3.1747,-1.165,-3.2153],[-.3901,-3.0585,-1.1663,-3.0653],[-1.1663,-3.0653,-1.1654,-3.1747],[.9257,-3.1969,-1.165,-3.2153],[.9257,-3.1969,1.7019,-3.1901],[-.3901,-3.0585,1.7006,-3.0401],[1.7009,-3.0807,1.7006,-3.0401],[2.3915,-3.1435,2.3919,-3.1841],[1.7019,-3.1901,1.7009,-3.0807],[2.3905,-3.0341,2.3915,-3.1435],[2.8544,-3.03,2.3905,-3.0341],[4.104,-3.0596,4.1037,-3.019],[3.6412,-3.1731,4.105,-3.169],[2.3919,-3.1841,3.6412,-3.1731],[4.1037,-3.019,2.8544,-3.03],[4.104,-3.0596,4.1042,-3.0762],[4.1911,-3.169,4.105,-3.169],[4.105,-3.2146,4.105,-3.276],[4.255,-3.2304,4.255,-3.169],[4.1689,-3.276,4.255,-3.276],[4.105,-5.18,4.0945,-5.18],[4.105,-5.0697,4.105,-5.18],[4.2,-5.18,4.218,-5.18],[4.1911,-4.787,4.105,-4.787],[4.255,-5.0127,4.255,-4.787],[4.1042,-3.0762,4.105,-3.169],[4.105,-3.2146,4.105,-3.169],[4.105,-3.276,4.1689,-3.276],[4.255,-3.169,4.1911,-3.169],[4.255,-3.276,4.255,-3.2304],[4.0945,-5.18,4.05,-5.18],[4.105,-4.9543,4.105,-5.0697],[4.218,-5.18,4.255,-5.18],[4.255,-4.787,4.1911,-4.787],[4.105,-4.787,4.105,-4.9543],[4.255,-5.18,4.255,-5.0127],[4.2,-5.2846,4.2,-5.18],[4.05,-5.4158,4.05,-5.64],[4.2,-5.4042,4.2,-5.4284],[4.2,-5.4284,4.2,-5.4614],[4.05,-5.64,4.1175,-5.64],[4.2,-5.3864,4.2,-5.2846],[4.2,-5.4614,4.2,-5.64],[4.05,-5.18,4.05,-5.4158],[4.2,-5.398,4.2,-5.3864],[4.2,-5.398,4.2,-5.4042],[4.122,-5.64,4.1175,-5.64],[-.5869,-5.23,-.65,-5.23],[-.51,-5.23,-.5869,-5.23],[-.66,-5.5169,-.66,-5.625],[-.66,-5.5091,-.66,-5.5169],[-.51,-5.4225,-.51,-5.23],[-.5831,-5.625,-.51,-5.625],[-.66,-5.4325,-.66,-5.5091],[-.66,-5.4325,-.66,-5.23],[-.65,-5.625,-.5831,-5.625],[-.51,-5.4225,-.51,-5.625],[-.6502,-7.3604,-.6504,-7.4335],[1.6756,-7.2904,-.65,-7.2835],[-.65,-7.2835,-.6502,-7.3604],[-.6504,-7.4335,1.796,-7.4408],[1.796,-7.4408,4.1216,-7.4477],[1.6756,-7.2904,2.269,-7.2922],[2.269,-7.2922,2.2691,-7.2922],[4.1218,-7.365,4.122,-7.2977],[2.2691,-7.2922,4.122,-7.2977],[4.1218,-7.3708,4.1218,-7.365],[4.1216,-7.4477,4.1218,-7.3708],[-.8,-5.6722,-.8,-5.69],[-.6911,-5.69,-.65,-5.69],[-.7589,-6.28,-.8,-6.28],[-.7589,-5.625,-.8,-5.625],[-.65,-5.6428,-.65,-5.625],[-.8,-5.625,-.8,-5.6722],[-.66,-5.625,-.7589,-5.625],[-.8,-5.69,-.6911,-5.69],[-.65,-5.69,-.65,-5.6428],[-.65,-6.28,-.7589,-6.28],[-.8,-6.4906,-.8,-6.57],[-.65,-6.3594,-.65,-6.28],[-.6911,-6.57,-.65,-6.57],[-.7589,-7.16,-.8,-7.16],[-.8,-7.2497,-.8,-7.2835],[-.65,-7.1938,-.65,-7.16],[-.6911,-7.2835,-.65,-7.2835],[-.8,-6.28,-.8,-6.4906],[-.65,-6.57,-.65,-6.3594],[-.8,-6.57,-.6911,-6.57],[-.65,-7.16,-.7589,-7.16],[-.8,-7.16,-.8,-7.2497],[-.8,-7.2835,-.6911,-7.2835],[-.65,-7.2835,-.65,-7.1938],[-1.0235,-4.275,-1.165,-4.275],[-1.165,-4.3519,-1.165,-4.425],[-.65,-4.3481,-.65,-4.275],[-.901,-4.425,-.8,-4.425],[-1.165,-4.3519,-1.165,-4.275],[-.914,-4.275,-1.0235,-4.275],[-1.165,-4.425,-.901,-4.425],[-.65,-4.425,-.65,-4.3481],[-.65,-4.275,-.914,-4.275],[4.2081,-5.64,4.2,-5.64],[4.272,-5.9679,4.272,-5.64],[4.122,-5.8831,4.122,-6.211],[4.1859,-6.211,4.272,-6.211],[4.2081,-7.174,4.122,-7.174],[4.122,-7.2267,4.122,-7.2977],[4.272,-7.245,4.272,-7.174],[4.1859,-7.2977,4.272,-7.2977],[4.272,-5.64,4.2081,-5.64],[4.122,-5.8831,4.122,-5.6814],[4.272,-6.211,4.272,-5.9679],[4.122,-6.211,4.1859,-6.211],[4.122,-5.6814,4.122,-5.64],[4.122,-7.174,4.122,-7.2267],[4.122,-7.2977,4.1859,-7.2977],[4.272,-7.174,4.2081,-7.174],[4.272,-7.2977,4.272,-7.245],[-.65,-4.425,-.65,-4.7404],[-.7231,-5.23,-.66,-5.23],[-.8,-4.7646,-.8,-5.23],[-.8,-4.7646,-.8,-4.425],[-.65,-4.7404,-.65,-5.23],[-.8,-5.23,-.7231,-5.23],[-1.2738,-3.2153,-1.315,-3.2153],[-1.165,-3.2558,-1.165,-3.2153],[-1.315,-3.3239,-1.315,-3.365],[-1.2062,-3.365,-1.165,-3.365],[-1.2738,-4.107,-1.315,-4.107],[-1.315,-3.2153,-1.315,-3.3239],[-1.2738,-3.2153,-1.165,-3.2153],[-1.165,-3.2564,-1.165,-3.2558],[-1.315,-3.365,-1.2062,-3.365],[-1.165,-3.365,-1.165,-3.2564],[-1.165,-4.107,-1.2738,-4.107],[-1.315,-4.2288,-1.315,-4.275],[-1.165,-4.1532,-1.165,-4.107],[-1.2062,-4.275,-1.165,-4.275],[-1.315,-4.107,-1.315,-4.2288],[-1.165,-4.1532,-1.165,-4.275],[-1.315,-4.275,-1.2062,-4.275],[-4.3465,4.225,-4.419,4.225],[-4.269,4.2975,-4.269,4.225],[-3.919,4.375,-4.269,4.375],[-3.895,4.225,-3.695,4.225],[-4.269,2.7045,-4.269,4.225],[-3.895,4.225,-4.269,4.225],[-4.269,4.375,-4.269,4.2975],[-4.3465,4.225,-4.269,4.225],[-3.919,4.375,-3.695,4.375],[-4.419,4.225,-4.419,2.6005],[-4.419,2.6005,-4.419,1.08],[-4.3415,1.08,-4.269,1.08],[-4.269,2.7045,-4.269,1.08],[-4.419,1.08,-4.3415,1.08],[-.757,4.38,-.757,4.3907],[-.8261,4.283,-.757,4.283],[-.8372,4.433,-.9,4.433],[-.9,4.3555,-.9,4.283],[-.8349,4.433,-.8372,4.433],[-.757,4.3907,-.757,4.433],[-.8309,4.433,-.8349,4.433],[-.9,4.283,-.8261,4.283],[-.757,4.433,-.8309,4.433],[-.9,4.3555,-.9,4.38],[-1.942,1.0478,-1.942,1.0075],[-1.942,.93,-1.834,.93],[-1.54,1.08,-1.7344,1.08],[-1.942,1.08,-1.942,1.0478],[-1.942,1.0075,-1.942,.93],[-1.54,.93,-1.54,1.0025],[-1.7344,1.08,-1.942,1.08],[-1.834,.93,-1.7476,.93],[-1.7476,.93,-1.54,.93],[-1.54,1.0025,-1.54,1.08],[-3.6225,4.38,-3.695,4.38],[-3.6175,4.225,-3.545,4.225],[-3.695,4.38,-3.695,4.377],[-3.6225,4.38,-3.6032,4.38],[-3.545,4.312,-3.545,4.38],[-3.695,4.225,-3.6175,4.225],[-3.545,4.3051,-3.545,4.312],[-3.6032,4.38,-3.545,4.38],[-3.695,4.375,-3.695,4.377],[-3.545,4.225,-3.545,4.3051],[-.7556,4.38,-.757,4.38],[-.75,4.3331,-.75,4.38],[-.75,4.38,-.7556,4.38],[-.75,4.3331,-.75,4.283],[-1.1614,2.242,-1.54,2.242],[-1.54,2.1645,-1.54,2.092],[-.757,2.1695,-.757,2.242],[-1.1356,2.092,-.757,2.092],[-1.54,2.242,-1.54,2.1645],[-1.1356,2.092,-1.39,2.092],[-1.1614,2.242,-.757,2.242],[-.757,2.092,-.757,2.1695],[-3.5325,4.53,-3.545,4.53],[-3.545,4.4653,-3.545,4.38],[-3.523,4.4447,-3.523,4.53],[-3.5355,4.38,-3.523,4.38],[-3.523,4.53,-3.5325,4.53],[-3.545,4.53,-3.545,4.4653],[-3.523,4.38,-3.523,4.4447],[-3.5355,4.38,-3.545,4.38],[-1.067,4.4653,-1.067,4.38],[-.9721,4.53,-1.067,4.53],[-.9949,4.38,-.9,4.38],[-.9,4.4447,-.9,4.53],[-1.067,4.53,-1.067,4.4653],[-1.067,4.38,-.9949,4.38],[-.9,4.53,-.9721,4.53],[-.9,4.4447,-.9,4.433],[-.6845,4.283,-.75,4.283],[-.607,3.2962,-.607,4.283],[-.757,3.2288,-.757,2.242],[-.607,4.283,-.6845,4.283],[-.757,4.283,-.757,3.2288],[-.607,3.2962,-.607,2.242],[-.6795,2.242,-.607,2.242],[-.6795,2.242,-.757,2.242],[-1.39,1.6802,-1.39,2.092],[-1.54,1.08,-1.54,1.6418],[-1.4625,1.08,-1.39,1.08],[-1.39,1.08,-1.39,1.6802],[-1.54,1.6418,-1.54,2.092],[-1.4625,1.08,-1.54,1.08],[-4.269,1.08,-4.269,1.0075],[-4.269,.93,-3.5419,.93],[-2.765,1.08,-3.1692,1.08],[-2.765,.9622,-2.765,1.0025],[-2.765,1.0025,-2.765,1.08],[-2.765,.93,-2.765,.9622],[-4.269,1.0075,-4.269,.93],[-3.4921,1.08,-4.269,1.08],[-3.4921,1.08,-3.1692,1.08],[-3.5419,.93,-2.765,.93]];function Px(i,e,t){let n=e-i.x,s=t-i.z;for(let r=0;r<Iu.length;r++){let o=Iu[r],a=o[2]-o[0],c=o[3]-o[1],l=n*c-s*a;if(Math.abs(l)<1e-8)continue;let h=o[0]-i.x,f=o[1]-i.z,u=(h*c-f*a)/l;if(u<.001||u>.999)continue;let p=(h*s-f*n)/l;if(p>=0&&p<=1)return!1}return!0}function Nd(i,e){let t=new Map(i.rooms.map((p,g)=>[p.id,1<<g])),n=t.get(i.rooms[0].id),s=i.props.filter(p=>p.rooms).map(p=>{let g=new V(...p.pivot),b=g.clone().add(new V(p.leaf[0],2.07,p.leaf[1])),m=new St().setFromPoints([g,b]);return{id:p.id,bit:t.get(p.rooms[1]),a:g,b,opening:m,box:m.clone().expandByScalar(.035)}}),r=i.rooms.flatMap(p=>p.windows.map(g=>{let b=g.normal,m=new V(Math.abs(b[2])*g.size[0]/2,g.size[1]/2,Math.abs(b[0])*g.size[0]/2),d=new V(...g.center);return{bit:t.get(p.id),box:new St(d.clone().sub(m),d.clone().add(m)).expandByScalar(.28)}})),o=new Yn,a=new Xe;function c(p,g){if(!(e.get(p.id)?.value>.005))return!1;if(p.box.distanceToPoint(g)<.18)return!0;if(!o.intersectsBox(p.box))return!1;let{a:b,b:m}=p;for(let d=0;d<17;d++){let v=(d+.5)/17;if(Px(g,b.x+v*(m.x-b.x),b.z+v*(m.z-b.z)))return!0}return!1}function l(p,g,b){let m=b??p.position;o.setFromProjectionMatrix(a.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let d=t.get(g)??n,v=d;if(d!==n)for(let x of s)x.bit===d&&c(x,m)&&(v|=n);if(v&n)for(let x of s)d!==x.bit&&c(x,m)&&(v|=x.bit);return v}function h(p){for(let g of r)if(p&g.bit&&o.intersectsBox(g.box))return!0;return!1}function f(p){if(p&n)return!0;for(let g of s)if(p&g.bit&&o.intersectsBox(g.surround))return!0;return!1}for(let p of s)p.surround=p.box.clone().expandByScalar(.45);function u(p){let g=1/0,b;for(let m of i.rooms)for(let d of m.walk)for(let v=0;v<d.length;v++){let[x,_]=d[v],[M,T]=d[(v+1)%d.length],R=M-x,P=T-_,w=Ve.clamp(((p.x-x)*R+(p.z-_)*P)/(R*R+P*P||1),0,1),S=(p.x-x-w*R)**2+(p.z-_-w*P)**2;S<g&&(g=S,b=m.id)}return b}return{bits:t,mask:l,exterior:h,doors:s,surrounds:f,closest:u}}var Od={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function kd(i){let e,t,n,s,r=!1,o=()=>i?.musicState?.()??{},a=()=>r||!!(i?.isMuted?.()??o().muted);function c(){if(!e){s=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=s?.context??new AudioContext,t=e.createGain(),t.gain.value=a()?0:.65,t.connect(s??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let p=n.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function h(){if(!e)return;let p=a()?0:.65*(s?1:o().volume??1);p!==l&&t.gain.setTargetAtTime(l=p,e.currentTime,.009)}function f(p,g=.09,b=.12,m="sine",d=0,v=0){if(!e||a()||b<=0)return;let x=e.currentTime+v,_=e.createGain(),M;if(m==="noise"){M=e.createBufferSource(),M.buffer=n;let T=e.createBiquadFilter();T.type=p>3e3?"highpass":"bandpass",T.frequency.value=p,M.connect(T).connect(_)}else M=e.createOscillator(),M.type=m,M.frequency.setValueAtTime(p,x),d&&M.frequency.exponentialRampToValueAtTime(d,x+g*.72),M.connect(_);_.gain.setValueAtTime(1e-5,x),_.gain.linearRampToValueAtTime(b,x+.004),_.gain.exponentialRampToValueAtTime(1e-5,x+g),_.connect(t),M.start(x),M.stop(x+g+.01)}function u(p,g=.12,b=0){let m=440*2**((p-69)/12);f(m,.95,g,"sine",0,b),f(m*2.003,.34,g*.32,"triangle",0,b),f(m*4.01,.11,g*.17,"sine",0,b)}return{unlock:c,play:f,note:u,update:h,muted:a,status:o,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():r=!r,h()},dispose(){t?.disconnect(),s||e?.close()}}}var Vt="#5c7a67",Dn="#f3ede2",Hn="#766353",Ot="#b8563c",Ln="#c6994b",st="#2b2520",En="#6e4e37",Xt=(i,e,t)=>Math.min(t,Math.max(e,i));function Ie(i,e,t,n,s,r,o=0){if(i.fillStyle=r,!o)return i.fillRect(e,t,n,s);i.beginPath(),i.roundRect(e,t,n,s,o),i.fill()}function nt(i,e,t,n,s){i.fillStyle=s,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function _t(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[s,r]of e)i.lineTo(s,r);i.stroke()}function tt(i,e,t,n,s=22,r=st,o=500,a="left",c=!1,l=1200){i.font=o+" "+s+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=a,i.fillStyle=r,i.fillText(e,t,n,l)}function yi(i,e,t,n,s=Hn,r="left",o=17){tt(i,e,t,n,o,s,600,r,!1)}function Un(i,e,t,n,s){let r=i.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),Ie(i,e-n,t-n,n*2,n*2,r)}function Yo(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),Ie(i,0,0,1200,720,n)}function Gr(){return new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"})}function Du(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function yn(i,e,t,n,s,r=st,o="left",a=1200){i.font="bold "+s+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=o,i.fillStyle=r,i.fillText(e,t,n,a)}function Rn(i,e,t,...n){let s=i.createLinearGradient(0,e,0,e+t);return n.forEach((r,o)=>s.addColorStop(o/(n.length-1),r)),s}function Ko(i,e,t,n,s){Ie(i,e,t,n,s,Rn(i,t,s,"#935937","#673824","#925635","#562e1e"));for(let r=0;r<s;r+=2){let o=Math.sin(r*.31);_t(i,Array.from({length:13},(a,c)=>[e+n*c/12,t+r+o*2*Math.sin(c*.72+r/20)]),r%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+o*.67)}}function Bd(i,e,t){Yo(i),Ie(i,0,79,1200,1,"#bfae95"),e.forEach((n,s)=>{let r=600+(s-(e.length-1)/2)*206;s===t&&Ie(i,r-80,75,160,5,Ot),tt(i,n,r,42,26,s===t?st:Hn,s===t?700:400,"center")})}function Zo(i,e){Ie(i,0,80,1200,640,"#f3ede2e5"),yn(i,e,600,365,70,st,"center"),yi(i,"Restart to play again",600,445,Ot,"center",24)}var zd=2*Math.PI;function Dx(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var Ht=Dx(65536);function us(i,e){let t=Math.floor(i),n=Math.floor(e),s=(n&255)*256,r=(n+1&255)*256,o=t&255,a=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(Ht[s+o]*(1-i)+Ht[s+a]*i)*(1-e)+(Ht[r+o]*(1-i)+Ht[r+a]*i)*e}function Lx(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),s=n.createImageData(e,t),r=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function o(a,c,l,h,f,u,p){a.save(),a.translate(c,l),a.rotate(f);let g=a.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((b,m)=>g.addColorStop(m/5,b)),Ie(a,0,-60,h,120,g,38);for(let b=0;b<360;b++){let m=26+Ht[b+300]*(h-60),d=Ht[b+128]*108-54,v=us(m*.014,p+d*.061+u*.15)>.58&&b%4===0,x=[[m-14,d],[m,d+4],[m+Ht[b+55]*33,d-2]];v&&Un(a,m,d,29,"#ff480984"),_t(a,x,v?b%3?"#ff5e0a":"#ffcb53":b%2?"#08050994":"#8e39182e",2+Ht[b]*6)}for(let b=0;b<9;b++)a.beginPath(),a.ellipse(19,1,30-b*3,56-b*6,0,0,zd),a.fillStyle=b%2?"#160907":"#2b0b07",a.fill();a.restore()}return(a,c)=>{for(let f=0,u=0;f<t;f++)for(let p=0;p<e;p++){let g=p/e,b=1-f/t,m=us(6*g,3*b-c*1.7)-.5,d=g*11+m*(b*3+.28),v=3*b-c*3,x=us(d,v)+.45*us(2*d,v*2.5),_=us(d+x,v+.6*m)+.5*us(2*d+x*2,2*v)+.24*us(5*d,v*5),M=1-Math.abs(g-.5)*1.64,R=Xt((_*.65+.26*x+M*.39-b*1.04-.135)*Math.min(1,M*2),0,.999)*8,P=R|0;R-=P;for(let w=0;w<3;w++)s.data[u++]=r[P][w]*(1-R)+r[P+1][w]*R;s.data[u++]=255}n.putImageData(s,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),Ie(n,0,t*.8,e,t*.2+1,l),a.drawImage(i,0,0,1200,720),o(a,281,560,797,-.071,c,30),o(a,34,512,704,.221,c,20),o(a,591,645,610,-.286,c,10);for(let f=0;f<360;f++){let u=1200*Ht[2*f],p=652+74*Ht[2*f+1],g=Ht[f+153]*8;nt(a,u,p,g,f%4?"#2b0c06":"#fe4a08"),f%6===0&&Un(a,u,p,25+13*Math.sin(c*4+f),"#ff6609e0")}a.globalCompositeOperation="lighter",a.globalAlpha=.46,a.drawImage(i,0,365,1200,365),a.globalAlpha=1;for(let f=0;f<128;f++){let u=(c*(.17+Ht[f]*.41)+Ht[f+211])%1,p=100+Ht[f+431]*1e3+Math.sin(u*14+f)*25,g=703-710*u;a.globalAlpha=1-u,Un(a,p,g,12,"#ff621a9a"),_t(a,[[p,g],[p+1,g+11*Ht[f+10]]],"#ffb03e",1+3*Ht[f])}a.globalAlpha=1,a.globalCompositeOperation="source-over";let h=a.createRadialGradient(600,420,285,600,420,679);h.addColorStop(0,"transparent"),h.addColorStop(1,"#100205bd"),Ie(a,0,0,1200,720,h)}}function Ux(i,e,t,n,s){Yo(i,"#fff1d0","#d8b483"),i.save(),i.translate(886,318),nt(i,0,0,215,"#201917");for(let a=84;a<211;a+=4)i.beginPath(),i.arc(0,0,a,0,zd),i.strokeStyle="#836d5d84",i.lineWidth=1,i.stroke();let r=i.createConicGradient(.3,0,0);[0,.5,1].forEach(a=>{r.addColorStop(a,"#f6c9a057"),a<1&&(r.addColorStop(a+.08,"transparent"),r.addColorStop(a+.44,"transparent"))}),nt(i,0,0,212,r),nt(i,0,0,79,Ot),i.rotate(e*1.1),nt(i,0,0,15,st),yi(i,"33 \u2153",0,44,st,"center"),i.restore(),yn(i,"Jazz",54,207,126),tt(i,s?"Now playing":"Paused",62,327,28,Ot,600),tt(i,n||"",56,392,45,st,500,"left",!1,548);let o=[];for(let a=0;a<560;a++){let c=t?t[Math.floor(a*t.length/560)]-128:0;o.push([56+a*1.94,610+c*.65])}_t(i,o,Vt,3)}function Fx(i,e){Ie(i,0,0,1200,720,Rn(i,0,720,"#57382c","#cc895c","#f3cb94","#a46540")),Un(i,960,222,155,"#ffe0b4aa"),nt(i,960,222,77,"#fff3d7");for(let t=0;t<3;t++)for(let n=0;n<35;n++){let s=n*52-22*t,r=510+t*72-170*Ht[n+t*51];n===15&&t===0&&(r=247,Ie(i,s+9,r-32,32,38,"#7a5445"),Ie(i,s+22,r-92,5,75,"#7a5445")),Ie(i,s,r,51,720-r,["#7a5445","#4d4239","#2f302b"][t]);for(let o=0;o<29;o++)Ht[n*41+o+t]>.74&&Ie(i,s+7+o%4*10,r+13+17*Math.floor(o/4),4,7,"#ffdc96b3")}for(let t=0;t<235;t++)nt(i,1200*Ht[t]+18*Math.sin(t+e),(Ht[t+570]*720+e*(27+Ht[t+70]*75))%720,1+Ht[t+625]*2.8,"#ffffffad");yn(i,Gr(),60,152,117,Dn),tt(i,new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"}),66,252,40,Dn)}function Vd({cfg:i,sound:e,audio:t,onTvModeChange:n}){let s=Lx(),r=0,o,a,c,l=0;function h(){r=(r+1)%4,n?.(!!r)}function f(p,g,b){g.color.set([0,16740910,16748423,16763783][r]),g.intensity=r===1?.34+.14*us(1,p*11):r?.18:0,r===1&&p>l&&b>0&&(l=p+.03+Math.random()*.12,t.play(380,.44,.06*b,"noise"),t.play(1300+Math.random()*2400,.02+Math.random()*.09,.14*b*Math.random(),"noise"))}function u(p,g){if(r===1&&s(p,g),r===2){let b=e?.getAnalyser?.();b!==o&&(o=b,a=b?new Uint8Array(b.frequencyBinCount):null,c=b?.getByteTimeDomainData?new Uint8Array(b.fftSize):null),c&&b.getByteTimeDomainData(c),b&&b.getByteFrequencyData(a);let m=t.status();Ux(p,g,c,m.title??i.audio?.playlist?.[m.track]?.title,m.playing??!!b)}r===3&&Fx(p,g)}return{cycle:h,draw:u,update:f,get channel(){return r},state:()=>({channel:r,peak:a?.reduce((p,g)=>Math.max(p,g),0)??0,forecast:!1})}}var Wi=Math.PI,Lu=10,Uu=.414,Nx=-.52,Fu=[[159,252],[336,252],[248,349]],Hd=[[93,433,151,550],[403,433,345,550]],Jo=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*Wi/48),255-171*Math.sin(t*Wi/48)];Jo.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)Jo.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;Jo.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var Gd=[179,249,319],Wd=[142,354],Xd=["ArrowDown","Space"],qd=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function Kd(i){let e,t,n,s,r,o,a,c,l,h,f,u,p,g,b,m,d,v,x,_,M;function T(){e=503,t=604,n=s=h=0,c=!0,l=!1,u=[!1,!1,!1],f=1}function R(){r=0,o=1,a=!1,b=[Uu,Uu],m=[!1,!1],d=[0,0],p=[0,0,0],g=[0,0],v={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},x=M=0,T()}R();function P(L){if(L==="KeyR")return R();a||(c&&Xd.includes(L)&&(l=!0),qd.forEach((B,O)=>{B.includes(L)&&(d[O]=.075)}))}function w(L){i.play(L,.65,.17),i.play(L*2.74,.24,.047),i.play(950,.038,.16,"noise")}function S(L,B,O,D,z,H,Y=0,re=0){let we=O-L,Le=D-B,Se=Xt(((e-L)*we+(t-B)*Le)/(we*we+Le*Le||1),0,1),ce=e-L-Se*we,X=t-B-Se*Le,U=Math.hypot(ce,X);if(U>=Lu+z)return!1;let G=ce/(U||1),oe=X/(U||1);e+=G*(Lu+z-U),t+=oe*(Lu+z-U);let ee=G*(n+Y*Se*Le)+oe*(s-Y*Se*we);if(ee>=0)return!1;let ge=-(1+H)*ee+re;return n+=G*ge,s+=oe*ge,ee<-18}function C(L,B){let O=b.map((H,Y)=>{let re=qd[Y].some(we=>B.has(we))||d[Y]>0;return d[Y]-=L,re!==m[Y]&&(i.play(re?1300:800,.046,.25,"noise"),i.play(re?242:172,.081,.15,"triangle",69),m[Y]=re),b[Y]=Xt(H+(re?-15:10)*L,Nx,Uu),(b[Y]-H)/L*(Y?-1:1)});if(a)return;if(c){if(!l)return;if(Xd.some(H=>B.has(H))){h=Math.min(1,h+L*1.18),t=604+h*39;return}c=l=!1,x=985+h*440,s=-x,h=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let D=t;s+=850*L;let z=Math.min(1-.085*L,1550/Math.hypot(n,s));n*=z,s*=z,e+=n*L,t+=s*L;for(let H of Jo)S(...H,4,.58);if(e>486&&t>604&&s>0){T();return}D<169&&t>=169&&Gd.forEach((H,Y)=>{Math.abs(H-e)>35||u[Y]||(v.rollover++,u[Y]=!0,r+=250*f,w(660+Y*110),u.filter(Boolean).length>=2&&(f=u.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Fu.forEach(([H,Y],re)=>{p[re]-=L,S(H,Y,H,Y,36,.67,0,p[re]<=0?530:0)&&p[re]<=0&&(v.bumper++,p[re]=.19,r+=100*f,w([784,988,1175][re]))}),Hd.forEach((H,Y)=>{g[Y]-=L,S(...H,6,.64,0,g[Y]<=0?390:0)&&g[Y]<=0&&(v.sling++,g[Y]=.15,r+=50*f,i.play(154,.13,.17,"triangle",52))}),Wd.forEach((H,Y)=>{let re=b[Y],we=Y?-1:1;S(H,609,H+we*87*Math.cos(re),609+87*Math.sin(re),10,.36,O[Y])&&(v.flipper++,O[Y]*we<0&&v.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),o===3?a=!0:(o++,T()))}function E(L,B){for(M+=L*360;M>=1;)C(1/360,B),M--}function k(L,B){if(!_){_=document.createElement("canvas"),_.width=1920,_.height=1152;let D=_.getContext("2d");D.scale(1.6,1.6),kx(D)}L.drawImage(_,0,0,1200,720),L.save(),L.translate(330,0),L.lineCap="round",jd(L,109,String(r).padStart(6,"0").slice(-6)),jd(L,449,String(o)),Gd.forEach((D,z)=>qr(L,D,168,u[z],10)),[2,3].forEach((D,z)=>{let H=211+74*z;qr(L,H,485,f>=D,22),tt(L,D+"\xD7",H,486,20,f>=D?dn:qt,700,"center")}),Fu.forEach(([D,z],H)=>Ox(L,D,z,H===2?Mi:fs,p[H])),Hd.forEach(([D,z,H,Y],re)=>{g[re]>0&&Un(L,(D+H)/2,490,102,"#ffbd39"),_t(L,[[D,z],[H,Y]],g[re]>0?"#fff5af":fs,10);for(let[we,Le]of[[D,z],[H,Y]])Wr(L,we,Le)}),Wd.forEach((D,z)=>{L.save(),L.translate(D,609),L.scale(z?-1:1,1),L.rotate(b[z]);for(let[H,Y,re]of[[4,"#43200e70",26],[1,dn,24],[0,fs,22],[-1,qt,15]])_t(L,[[0,H],[87,H]],Y,re);Wr(L,0,0),L.restore()});let O=c?t+11:615;_t(L,[[503,O],[503,692]],dn,7);for(let D=0;D<10;D++)_t(L,[[493,O+(684-O)*D/10],[513,O+(684-O)*(D+.7)/10]],fn,3);Ie(L,489,O,28,10,fs,4);for(let D=0;D<6;D++)qr(L,503,556-28*D,h*6>D||c&&!l&&Math.floor(B*5)%6===D,6);if(a)Ie(L,45,294,406,123,qt,10),yn(L,"Game over",248,337,50,dn,"center"),tt(L,"Restart to play again",248,385,22,fs,600,"center");else{nt(L,e+3,t+5,12,"#4220057a");let D=L.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((z,H)=>D.addColorStop(H/5,z)),nt(L,e,t,11,D),nt(L,e-3,t-5,3,"white")}L.restore()}return{key:P,draw:k,update:E,state:()=>({x:e,y:t,vx:n,vy:s,score:r,ball:o,over:a,ready:c,charge:h,launchSpeed:x,mult:f,lights:[...u],angles:[...b],hits:{...v}})}}var qt="#fff0cb",dn="#372219",fs="#a93626",Mi="#30594b",fn="#ca9448";function Xr(i,e,t){_t(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function hs(i,e,t,n,s,r=4){Xr(i,Array.from({length:2*r},(o,a)=>{let c=a*Wi/r,l=a%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),s)}function Wr(i,e,t){nt(i,e,t+1,7,dn),nt(i,e,t,6,Rn(i,t-6,12,qt,fn,"#845026")),_t(i,[[e-3,t+2],[e+3,t-2]],dn,1.3)}function qr(i,e,t,n,s){nt(i,e,t,s+3,fn),nt(i,e,t,s+1,dn),nt(i,e,t,s,Rn(i,t-s,2*s,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Un(i,e,t,s*3.3,"#ffcf45cc"),nt(i,e-s*.25,t-s*.48,s*.19,"#fff8d586")}function jd(i,e,t){Ie(i,e-5,10,t.length*37+7,55,dn,6);for(let n=0;n<t.length;n++){let s=e+n*37;Ie(i,s,14,34,47,Rn(i,14,47,"#a38960",qt,"#fff9de","#e8d3a5","#846340"),3),tt(i,t[n],s+17,39,38,dn,700,"center",!0),Ie(i,s,38,34,1,"#31160844")}}function Ox(i,e,t,n,s){let r=s>0;nt(i,e+2,t+6,41,"#45160d60");for(let[o,a]of[[40,dn],[38,fn],[36,qt],[32,n],[26,dn],[24,fn],[21,r?"#fff9ae":qt]])nt(i,e,t,o,a);for(let o=0;o<12;o++)nt(i,e+29*Math.sin(o*Wi/6),t+29*Math.cos(o*Wi/6),1.6,qt);hs(i,e,t,18,n,8),qr(i,e,t,!0,5),r&&Un(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function Yd(i,e,t){i.save(),i.translate(e,0);for(let[s,r]of[[-8,fn],[-5,dn],[-2,qt],[0,Mi]])Ie(i,s,43+s,250-2*s,634-2*s,r,[125-s,125-s,22,22]);i.clip();let n=t?96:151;for(let s=0;s<32;s++){let r=o=>[n+760*Math.cos(o*Wi/16),231+760*Math.sin(o*Wi/16)];Xr(i,[[n,231],r(s),r(s+.49)],"#ffffff0c")}nt(i,n,231,88,fn),nt(i,n,231,84,Mi),nt(i,n,231,79,"#efb851");for(let s=0;s<10;s++)Ie(i,n-79,228+s*8,158,1+s*.55,Mi);for(let[s,r,o]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])hs(i,s,r,o,qt);for(let s=0;s<3;s++)for(let r=0;r<10;r++){let o=r*34-12-s*7,a=330+s*78+Math.sin(r*23+s*4)*51;Ie(i,o,a,34,600-a,["#d3854b","#98452e","#5c3427"][s]),Ie(i,o+6,a-8,22,10,["#d3854b","#98452e","#5c3427"][s]);for(let c=0;c<18;c++)(c*47+r*7)%13<6&&Ie(i,o+5+c%3*9,a+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let s=0;s<2;s++){let r=37+s*128,o=380-145*s,a=31+s*44;for(let c=-1;c<=1;c+=2){let l=[];for(let h=0;h<26;h++){let f=h/25,u=r+c*170*f,p=o+12+(2*f-f*f)*(132+35*s);l.push([u,p]),h%2===0&&Ie(i,u,p,1.8,512-p-u*.27,qt)}_t(i,l,dn,6),_t(i,l,qt,2)}Ie(i,r-a/2,o,a,599-o,"#213e37");for(let c=0;c<3;c++)Ie(i,r-a/2-3,o+6*c,a+6,3,fn);for(let c=-1;c<=1;c+=2){let l=r+a*c*.21;Xr(i,[[l-a*.14,501],[l-a*.14,o+61],[l,o+31],[l+a*.14,o+61],[l+a*.14,501]],"#de8b45")}}_t(i,[[0,510],[250,443]],dn,19),_t(i,[[0,501],[250,434]],fn,4)}else for(let[s,r]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){Ie(i,101-r/2,s,r,588-s,"#213e37"),Ie(i,101-r/2,s,r*.35,588-s,"#497160");for(let o=1;o<r/7;o++)Ie(i,101-r/2+o*7,s+6,1.5,Math.min(50,582-s),fn)}Ie(i,0,576,250,110,Mi);for(let s=0;s<38;s++)Ie(i,s*79%238,580+s*23%75,14+13*Math.cos(s),2,s%3?fn:qt,1);i.restore()}function kx(i){Ko(i,0,0,1200,720),Yd(i,38,!1),Yd(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){Ie(i,e-10,0,20,720,Rn(i,0,720,fn,qt,fn)),Ie(i,e-8,0,16,720,dn);for(let t=0;t<16;t++)qr(i,e,22+t*45,t%3!==1,5)}Ie(i,0,73,540,647,dn,10),Ie(i,6,78,528,635,Rn(i,78,635,"#edcf91",qt,"#f1cf93"),8),tt(i,"SCORE",54,39,20,qt,700,"center"),tt(i,"BALL",397,39,20,qt,700,"center"),Wr(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*Wi/18),349+223*Math.sin(n*Wi/18)];Xr(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Fu)nt(i,e,t,57,fn),nt(i,e,t,55,qt),hs(i,e,t,52,e===248?fs:Mi,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let s=8*n;_t(i,[[t(124+s),301],[t(83+s),378],[t(18+s),442]],[Mi,fn,fs][n],6)}for(let n=0;n<3;n++)hs(i,t(40+n*24),532+n*13,10,Mi);Xr(i,[[t(155),433],[t(169),510],[t(97),550]],Mi),hs(i,t(142),502,18,qt),Xr(i,[[t(225),567],[t(225),690],[t(52),690]],Mi);for(let n=0;n<3;n++)hs(i,t(189-n*35),627+n*17,10,qt);for(let n=0;n<5;n++)qr(i,t(201),404+25*n,n%2===0,6)}hs(i,248,241,28,fn,8),hs(i,248,241,15,fs),Ie(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)_t(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],qt,4);for(let[e,t]of[[13,"#491a0a50"],[10,dn],[8,fn],[3,"#ffe3a1"]])for(let[n,s,r,o]of Jo)_t(i,[[n,s],[r,o]],t,e);for(let e of[68,428])for(let t of[279,343])Wr(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Wr(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Wr(i,e,t)}function Zd(i,e,t,n){for(let[s,r,o]of[[56,"Score",e],[56+n/2,"Best",t]])tt(i,r,s,405,23,Hn),yn(i,o,s,464,59,st,"left",n/2-10);for(let s of[357,521])Ie(i,56,s,n,1,"#bba98b")}var Jd=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],Nu=[-1,0,1,0],Ou=[0,-1,0,1];function $d(i){let e=Du("snake"),t=26,n=20,s,r,o,a,c,l,h,f,u=!0;function p(){let v=[];for(let x=0;x<t*n;x++)s.includes(x)||v.push(x);a=v[Math.floor(Math.random()*v.length)],v.length||(h=!0)}function g(){s=Array.from({length:7},(v,x)=>t*10+12-x),o=[],r=2,l=h=!1,f=c=0,p()}g();function b(v){if(v==="KeyR")return g();if(v==="KeyB"){u=!u;return}if(h)return;let x=Jd.indexOf(v);v==="Space"&&(l=!l),!(x<0)&&(l=!0,(o.at(-1)??r)%2!==x%2&&o.length<2&&o.push(x))}function m(v){if(!l||h)return;f+=v;let x=Math.max(.065,.153-c*55e-5);for(;f>=x&&!h;){f-=x,r=o.shift()??r;let _=s[0]%t+Nu[r],M=Math.floor(s[0]/t)+Ou[r],T=(M+n)%n*t+(_+t)%t;if(!u&&(_<0||_>=t||M<0||M>=n)||s.slice(0,-1).includes(T)){h=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}s.unshift(T),T===a?(c+=10,e(c),p(),i.play(790,.15)):s.pop()}}function d(v,x,_){let M=R=>451+R%t*28,T=R=>134+Math.floor(R/t)*28;v.save(),_?(tt(v,"Score   "+c,258,119,26,st,600),tt(v,u?"Wrap edges":"Solid walls",938,119,26,Vt,600,"right"),v.translate(-201,40),v.scale(1,.96)):(yn(v,"Snake",50,225,98),tt(v,"Collect the apples.",56,301,27,Hn),Zd(v,c,e(),314),tt(v,u?"Wrap edges":"Solid walls",56,615,25,st,600),Ie(v,295,595,74,40,u?Vt:"#c7b9a2",20),nt(v,u?349:315,615,15,"#fffaf2")),Ie(v,431,113,740,574,u?"#b9b297":En,13),Ie(v,435,117,732,566,"#efe9da",10);for(let R=0;R<t*n;R++)(R%t+Math.floor(R/t))%2&&Ie(v,M(R)-14,T(R)-14,28,28,"#886c4510");if(a!=null){let R=M(a),P=T(a);nt(v,R,P,11+Math.sin(x*5),Ot),nt(v,R-4,P-3,2.5,"#ffcf9f"),_t(v,[[R,P-9],[R+4,P-16]],En,2),v.fillStyle=Vt,v.beginPath(),v.ellipse(R-3,P-13,6,2.7,.55,0,Math.PI*2),v.fill()}s.forEach((R,P)=>{let w=M(R),S=T(R);if(Ie(v,w-13,S-13,26,26,P?"hsl(146 19% "+(34+P/s.length*23)+"%)":"#284b38",P?6:11),!P)for(let C of[-1,1])nt(v,w+Nu[r]*6+C*Ou[r]*6,S+Ou[r]*6+C*Nu[r]*6,2.9,Dn)}),v.restore(),h&&Zo(v,s.length===t*n?"Grid full":"Game over")}return{key:b,draw:d,update:m,tap(v,x){v>262&&v<400&&x>570&&b("KeyB")},state:()=>({head:s[0],dir:r,fruit:a,score:c,best:e(),wrap:u,over:h,running:l})}}function Qd(i){let e=Du("merge"),t,n,s,r,o,a,c;function l(){let p=t.flatMap((g,b)=>g?[]:[b]);o=p[Math.floor(Math.random()*p.length)],t[o]=Math.random()<.9?2:4}function h(){t=Array(16).fill(0),n=c=0,s=!1,r=[],a=1,l(),l()}h();function f(p){if(p==="KeyR")return h();let g=Jd.indexOf(p);if(g<0||s)return;let b=Array(16).fill(0),m=[],d=0;for(let v=0;v<4;v++){let x=T=>{let R=g<2?T:3-T;return g%2?v+R*4:R+v*4},_=[0,1,2,3].map(x).filter(T=>t[T]),M=0;for(;_.length;){let T=_.shift(),R=x(M++);b[R]=t[T],m.push({from:T,to:R,v:t[T]}),t[_[0]]===t[T]&&(m.push({from:_.shift(),to:R,v:t[T]}),b[R]*=2,d+=b[R])}}m.every(v=>v.from===v.to)||(a=0,r=m,t=b,c++,n+=d,e(n),l(),i.play(d?380+Math.log2(d)*55:190,.14,.09,"triangle"),s=t.every((v,x)=>v&&v!==t[x+4]&&(x%4===3||v!==t[x+1])))}function u(p,g,b){p.save(),b?(tt(p,"Score   "+n,317,117,26,st,600),tt(p,"Best   "+e(),883,117,26,Vt,600,"right"),p.translate(-250,45),p.scale(1,.96)):(yn(p,"2048",51,211,132,En),tt(p,"Slide matching tiles together.",56,301,27,Hn),Zd(p,n,e(),413),tt(p,t.some(x=>x>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,Vt,600)),Ie(p,553,108,594,584,"#a18a72",20),Ie(p,553,108,594,579,"#b59e85",20);let m=x=>637+x%4*142,d=x=>184+Math.floor(x/4)*142;function v(x,_,M,T=1){let R=Math.log2(M),P=M?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",Vt,"#355649",En,"#843e25","#633125",st][R]??st:"#d3c1a9";Ie(p,x-66*T,_-63*T,132*T,132*T,M?"#72533c99":"#a78d72",12),Ie(p,x-66*T,_-66*T,132*T,132*T,P,12),M&&(Ie(p,x-58*T,_-65*T,116*T,2,"#fff7",1),tt(p,M,x,_+4,(M>999?43:M>99?53:66)*T,R>3?"#fff7e7":st,700,"center"))}for(let x=0;x<16;x++)v(m(x),d(x),0);if(a<.122){let x=1-(1-a/.122)**3;for(let _ of r)v(m(_.from)*(1-x)+m(_.to)*x,d(_.from)*(1-x)+d(_.to)*x,_.v)}else t.forEach((x,_)=>{x&&v(m(_),d(_),x,_===o?Math.min(1,.45+(a-.122)*6):1)});p.restore(),s&&Zo(p,"No moves left")}return{key:f,update(p){a+=p},draw:u,state:()=>({score:n,best:e(),cells:[...t],over:s,moves:c})}}function ep(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});yn(i,"New York",64,209,60),tt(i,Gr(),61,330,95,En,500,"left",!0),tt(i,e,67,439,31,Hn),Ie(i,67,553,421,3,Ot),Ie(i,605,161,525,481,"#77503320",8),Ie(i,600,154,525,481,Rn(i,154,481,"#fffcf3","#fff9e8"),8),Ie(i,786,137,151,38,"#dfc59299"),yn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let s=344+t*91;Ie(i,650,s+37,427,1,"#cfbea0"),nt(i,667,s,6,[Ot,Vt,Ln][t]),tt(i,n,696,s,27,st)}}var Bx=[Ot,"#ce7950",Ln,Vt,"#39584b"],tp=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],Jc="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),ku=i=>Jc[i%12]+(Math.floor(i/12)-1);function np(i){let e=!1,t=104,n=-1,s=0,r=0,o=[0,0],a=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],h=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function f(m,d=0){m===0&&i.play(156,.37,.55*c,"sine",36,d),m===1&&(i.play(1700,.22,.42*c,"noise",0,d),i.play(196,.12,.24*c,"triangle",125,d)),m===2&&i.play(6400,.083,.21*c,"noise",0,d),m===3&&tp[r%4].forEach(v=>i.note(v,.129*c,d))}function u(m){let[d,v]=o;m==="Space"?(e=!e,s=i.now,n=-1,r=0):m==="Minus"||m==="Equal"?t=Xt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(h[v][d]^=1,h[v][d]&&f(v)):m.startsWith("Arrow")&&(o=[(d+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(v+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],a=!0)}function p(m,d){if(d<204&&m>930)return u("Space");if(d<202&&m>=655&&m<=914)return u(m<775?"Minus":"Equal");d>=340&&d<660&&m>=202&&m<1162&&(o=[Math.floor((m-202)/60),Math.floor((d-340)/80)],u("Enter"),a=!1)}function g(m){if(c=m,!!e)for(s<i.now-.15&&(s=i.now);s<=i.now+.032;)n===15&&r++,n=(n+1)%16,h.forEach((d,v)=>{d[n]&&f(v,Math.max(0,s-i.now))}),s+=15/t}function b(m,d){Ie(m,0,80,1200,640,Rn(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let x=80;x<720;x+=2)Ie(m,0,x,1200,1,x%6?"#ffffff1a":"#3628150d");for(let x of[0,1170])Ko(m,x,80,30,640);for(let x of[53,1147])for(let _ of[106,696])nt(m,x,_,8,Hn),nt(m,x,_-1,6,Dn),_t(m,[[x-4,_+2],[x+4,_-4]],Hn,2);for(let x=0;x<2;x++){let _=196+x*260;Ie(m,_-120,119,240,157,st,11),Ie(m,_-112,127,224,141,Rn(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let M=(R,P)=>[_+P*Math.sin(R),283-P*Math.cos(R)];for(let R=0;R<=40;R++){let P=(R-20)*.037;_t(m,[M(P,122),M(P,R%5?128:134)],R>30?Ot:st,2)}tt(m,"VU",_,221,20,Hn,700,"center");let T=e?.23+.12*Math.sin(d*18+x)+.57*h[x][Math.max(0,n)]:0;_t(m,[[_,266],M(-.74+1.46*T,126)],Ot,3),Ie(m,_-22,251,44,17,st,6)}let v=(x,_,M,T)=>{Ie(m,x,129,_,69,st,9),Ie(m,x+2,131,_-4,60,T,7),Ie(m,x+7,133,_-14,3,"#ffffff80",2),tt(m,M,x+_/2,163,27,T===Dn?st:Dn,700,"center")};v(661,55,"\u2212",Dn),v(858,55,"+",Dn),tt(m,t,788,152,42,st,700,"center",!0),yi(m,"BPM",788,187,Hn,"center"),v(946,180,e?"Stop":"Play",e?Ot:"#425f4f"),tt(m,["Cmaj7","Am7","Fmaj7","G7"][r%4],668,251,28,st,600),tt(m,"Bar "+(r+1),1121,251,23,st,500,"right"),Ie(m,57,295,1086,2,"#72695777"),l.forEach((x,_)=>{let M=346+_*80;nt(m,65,M+34,6,e&&h[_][n]?"#ffb02c":En),tt(m,x,81,M+35,24,st,600),h[_].forEach((T,R)=>{let P=205+R*60;_||(R===n&&Un(m,P+27,321,32,"#ffae23"),yi(m,String(R+1),P+27,321,R===n?Ot:st,"center",19)),a&&o[0]===R&&o[1]===_&&Ie(m,P-3,M-3,60,74,Ot,10),Ie(m,P,M,54,68,"#42382f",8),Ie(m,P+2,M+1,50,65,T?"#ad5923":"#928571",6);let w=R===n;Ie(m,P+2,M+1,50,59,Rn(m,M,59,...T?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),Ie(m,P+13,M+11,28,6,w?"#fff5c0":T?"#9c461c":"#b6a890",3),w&&Un(m,P+27,M+13,35,"#ffb339e0")})});for(let x=0;x<4;x++)Ie(m,206+x*240,674,232,5,[Ot,Ln,Vt,En][x],2)}return{key:u,tap:p,update:g,draw:b,get animated(){return e},state:()=>({playing:e,bpm:t,step:n,bar:r,pattern:h.map(m=>m.join(""))})}}function ip(i){let e=[],t=[],n=0;function s(u,p=1){if(Number.isFinite(u)&&(u=Xt(Math.round(u),0,127),e=e.filter(g=>g.m!==u),p>0)){let g={m:u,v:Math.min(1,p),t:n};e.push(g),t.push(g),t=t.slice(-14)}}function r(){let u=Array.from(new Set(e.map(p=>p.m%12)));for(let p of u)for(let[g,b]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(u.length===b.length&&b.every(m=>u.includes((p+m)%12)))return Jc[p]+g;return e.map(p=>ku(p.m)).join("  ")}let o=[],a=0;for(let u=48;u<=83;u++){let p=Jc[u%12].length>1;o.push({m:u,black:p,x:54+52*a-(p?16:0),w:p?31:49,h:p?106:172}),p||a++}o.sort((u,p)=>u.black-p.black);function c(u){i.note(u,.32),s(u)}function l(u,p){let g=o.findLast(b=>u>=b.x&&u<b.x+b.w&&p>=495&&p<495+b.h);g&&c(g.m)}function h(u){let p=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(u);p>=0&&tp[p].forEach(g=>c(g+12))}function f(u,p){yn(u,r()||"Piano",51,204,81,st,"left",730),tt(u,e.map(b=>ku(b.m)).slice(-5).join("  "),1148,208,28,Vt,600,"right");for(let b=0;b<5;b++)Ie(u,57,329+22*b,1085,2,"#958670");tt(u,"4",72,351,45,Ln,600),tt(u,"4",72,396,45,Ln,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(b=>({m:b}))).forEach(({m:b,t:m,v:d},v)=>{let x=163+v*71,_=Math.floor((b-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][b%12],M=Xt(440-_*11,306,462),R=m!=null&&n-m<1.3?Ot:st;(M>=439||M<=307)&&Ie(u,x-23,M-1,46,2,Hn),Jc[b%12].length>1&&tt(u,"\u266F",x-32,M,22,Ln),u.beginPath(),u.ellipse(x,M,14,10,-.4,0,Math.PI*2),u.fillStyle=R,u.fill(),Ie(u,x+(M<370?-13:10),M,3,M<370?52:-52,R)}),Ie(u,48,489,1104,185,En,8);for(let b of o){let m=e.find(d=>d.m===b.m);Ie(u,b.x,495,b.w,b.h,m?b.black?Ot:Ln:b.black?st:"#fffaf0",6),m&&nt(u,b.x+b.w/2,495+b.h-18,6*m.v,st),b.m%12===0&&yi(u,ku(b.m),b.x+24,635,st,"center")}}return{notify:s,key:h,tap:l,draw:f,get animated(){return e.length>0||n-t.at(-1)?.t<1.35},update(u){n+=u,e=e.filter(p=>n-p.t<1.35)},state:()=>({active:e.map(u=>u.m),chord:r(),notes:t.map(u=>u.m)})}}function Bu(i,e=!1){let t,n,s,r,o,a,c,l,h,f,u,p,g,b,m,d,v,x=()=>g>0?244:158;function _(){t=e?600:o,n=e?400:627,s=e?495:203,r=e?177:-391,b=!1,d=[],f=0}function M(){o=e?400:600,a=400,c=null,l=g=v=0,h=e?0:3,m=!1,p=[],u=Array.from({length:e?0:60},(E,k)=>({x:50+k%12*92,y:186+Math.floor(k/12)*43,row:Math.floor(k/12),alive:!0})),_()}M();function T(E){if(E==="KeyR")return M();if(!m){if(E==="Space"){b=!b;return}E.startsWith("Arrow")&&(c=null,o+=(["ArrowLeft","ArrowUp"].includes(E)?-1:1)*21,R())}}function R(){o=e?Xt(o,189,611):Xt(o,39+x()/2,1161-x()/2)}function P(E,k){c=e?k:E}function w(E,k){v+=E;let L=Number(k.has("ArrowRight")||k.has("ArrowDown"))-Number(k.has("ArrowLeft")||k.has("ArrowUp"));if(o+=L?L*E*724:c!=null?Xt(c-o,-1400*E,1400*E):0,g-=E,R(),!b||m){!e&&!m&&(t=o);return}let B=t,O=n;if(t+=s*E,n+=r*E,e){let D=s>0?n+r*Xt((1110-t)/s,0,.28):400;a=Xt(a+Xt(D+Math.sin(v*5)*38-a,-355*E,355*E),189,611),(n<125||n>675)&&(n=Xt(n,125,675),r=-r);let z=s<0,H=z?o:a;(z?B>=90&&t<=90:B<=1110&&t>=1110)&&Math.abs(n-H)<82&&(s=(z?1:-1)*Math.min(940,Math.abs(s)*1.055),r=(n-H)*6.8,i.play(z?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?h++:l++,i.note(t<20?43:70),_(),m=Math.max(l,h)>=5);return}if((t<48||t>1152)&&(s=-s,t=Xt(t,48,1152)),n<175&&(r=Math.abs(r),n=175),r>0&&O<=633&&n>=633&&Math.abs(t-o)<x()/2+8){let D=(t-o)/x()*2.07,z=Math.min(690,Math.hypot(s,r)+10);s=Math.sin(D)*z,r=-Math.cos(D)*z,f=0,i.play(264)}if(n>708){h--,g=0,p=[],_(),m=!h;return}for(let D of u)if(D.alive&&t>D.x-9&&t<D.x+98&&n>D.y-9&&n<D.y+45){if(D.alive=!1,O<=D.y-9||O>=D.y+45?r=-r:s=-s,l+=10*++f,i.note(60+[0,3,5,7,10,12,15,17][(f-1)%8]),!u.some(z=>z.alive)){m=!0,b=!1;return}(l===10||Math.random()<.16)&&p.push({x:D.x+44,y:D.y+38});break}p=p.filter(D=>(D.y+=182*E,D.y>=635&&D.y<665&&Math.abs(D.x-o)<x()/2+13?(g=9,i.note(81),!1):D.y<670))}function S(E,k){for(let L=E;L>0;L-=1/160)w(Math.min(L,1/160),k);b&&(d.push([t,n]),d.length>10&&d.shift())}function C(E,k){E.save();let L=e?110:164;if(Ko(E,31,L-7,1138,710-L),Ie(E,38,L,1124,696-L,e?"#ece2cc":"#e4ceb0",9),e){for(let B=118;B<690;B+=34)Ie(E,598,B,4,17,"#b39f7d");yi(E,"YOU",300,156,Vt,"center",21),yi(E,"CPU",900,156,Ot,"center",21),tt(E,l,300,246,106,Vt,600,"center",!0),tt(E,h,900,246,106,Ot,600,"center",!0);for(let[B,O,D]of[[62,o,Vt],[1120,a,Ot]])Ie(E,B,O-73,18,146,D,9)}else{tt(E,"Score   "+l,48,120,26,st,600),tt(E,"Combo   \xD7"+f,600,120,24,En,600,"center");for(let B=0;B<3;B++)nt(E,1064+B*36,120,10,B<h?Ot:"#c9bca7");for(let B of u)B.alive&&(Ie(E,B.x,B.y,87,35,Bx[B.row],8),Ie(E,B.x+6,B.y+4,75,4,"#ffffff70",3),Ie(E,B.x+3,B.y+28,81,6,"#4824164d",3));for(let B of p)nt(E,B.x,B.y,17,Ln),tt(E,"+",B.x,B.y,27,st,700,"center");Ie(E,o-x()/2,643,x(),18,g>0?Ln:Vt,9),g>0&&Ie(E,o-x()/2,665,x()*g/9,3,Ln)}d.forEach(([B,O],D)=>nt(E,B,O,D*.94,"#7c402018")),nt(E,t,n+3,13,"#5e3b2540"),nt(E,t,n,12,st),nt(E,t-3,n-4,3,Dn),E.restore(),m?Zo(E,e?l>h?"You win":"CPU wins":h?"Stage clear":"Game over"):b||yi(E,"Tap or press Space",600,538,En,"center",23)}return{key:T,pointer:P,draw:C,update:S,tap(E,k){P(E,k),b||T("Space")},state:()=>({running:b,over:m,x:t,y:n,pad:o,ai:a,score:l,lives:h,combo:f,wide:g>0,bricks:u.filter(E=>E.alive).length})}}var zu=["Daylight","Golden hour","Tree lights","Lights out"];function sp(i,e){let t=0,n=!1,s=!1;function r(c){s||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function o(c=!1){r(t/2),s=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:zu[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function a(c,l,h){r(h),Yo(c),tt(c,"Lighting",62,87,39,En,600),yn(c,zu[t],54,216,92,st,"left",655),tt(c,Gr(),62,334,51,Vt);for(let f=0;f<3;f++){let u=104+f*87,p=91+f*38;_t(c,[[935-p,u+134],[935,u],[935+p,u+134]],Vt,14)}for(let f=0;f<15;f++){let u=935+Math.sin(f*23)*(f*8),p=125+18*f;n&&Un(c,u,p,41,"#ffb233be"),nt(c,u,p,9,n?Ln:"#587370")}["Room preset","Christmas tree"].forEach((f,u)=>{let p=56+u*553,g=u?n:t===1||t===2;Ie(c,p,476,533,186,"#fffaf0",31),tt(c,f,p+38,531,41,st,600),tt(c,u?g?"On":"Off":"Next preset  \u2192",p+38,609,34,En),u&&(Ie(c,p+367,574,124,64,g?Vt:"#d8cdbc",32),nt(c,p+(g?458:400),606,23,Dn))})}return{cycle:o,draw:a,state:()=>({mode:t,preset:zu[t],tree:n})}}var rp=Object.fromEntries(Object.entries(Od).map(([i,e])=>[i,{...e,id:i}])),Zs={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},zx={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},Vx={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},Hx={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},jr=i=>new V(...i);function Gx(i,e,t){let n=e;e.traverse(f=>{f.isMesh&&(f.name===i.name||f.name===pt.sanitizeNodeName(i.name))&&(n=f)});let s=document.createElement("canvas");s.width=i.id==="tablet"?960:1536,s.height=Math.round(s.width*i.height/i.width);let r=s.getContext("2d",{alpha:!1});r.scale(s.width/1200,s.height/720);let o=new Co(s);o.colorSpace=Et,o.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let a=new Ct(new ri(i.width,i.height),new tn({map:o,toneMapped:!1}));a.geometry.computeBoundingBox(),a.name="NYC.display."+i.id,a.userData.screenId=i.id,a.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=jr(i.right).normalize(),l=c.clone().cross(jr(i.up)).normalize(),h=l.clone().cross(c);return a.matrix.makeBasis(c,h,l).setPosition(jr(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),a.matrix.premultiply(new Xe().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),a.matrixAutoUpdate=!1,n.add(a),a.updateWorldMatrix(!0,!1),{b:i,mesh:a,c:r,map:o,roomRoot:e,age:1/0,frames:0}}function Vu(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function op({scene:i,camera:e,gl:t,cfg:n={},sound:s,onFocusChange:r,onTvModeChange:o,onLightAction:a}){let c=new AbortController,{signal:l}=c,h=kd(s),f=new Map,u=Vd({cfg:n,sound:s,audio:h,bounds:rp,onTvModeChange:o,signal:l}),p=sp(n,a),g={pinball:Kd(h),snake:$d(h),merge:Qd(h),breakout:Bu(h),pong:Bu(h,!0),sequencer:np(h),piano:ip(h)},b=new Bi(16740389,0,1.7,2),m=new Set,d=new Map,v=new Yn,x=new Xe,_={t:0,timeOfDay:n.time??0},M=document.createElement("link");M.rel="stylesheet",M.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(M);let T=document.createElement("div");T.id="nyc-screen-focus",T.setAttribute("role","dialog"),T.setAttribute("aria-label","Screen controls");let R=new Bs,P=new V,w=new Wt,S=null,C=0,E,k,L=!1,B=!1,O=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,D=()=>S?Zs[S][1][C]:null,z=()=>g[D()];function H(){m.clear(),d.clear(),k=null}function Y(){let{mesh:Q,b:J}=f.get(S);Q.updateWorldMatrix(!0,!1),Q.getWorldPosition(P),Q.getWorldQuaternion(w),L=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(D());let se={pinball:556,snake:754,merge:648}[D()],ye=innerHeight-(O()?innerHeight<550?116:204:119),he=Xt(ye/innerHeight,.34,.9),le=Math.min(he,.94*e.aspect*J.height/J.width*(L?1200/se:1)),de=J.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*le);e.position.set(0,0,de).applyQuaternion(w).add(P),e.quaternion.copy(w),e.near=Math.max(.01,de-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function re(){if(!S)return;Zs[S][2]=C,S=null,H(),T.remove(),e.position.copy(E.position),e.quaternion.copy(E.quaternion),e.near=E.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let Q=f.get(E.id);Q.age=1/0,Q.map.generateMipmaps=!0,Q.map.minFilter=hn,r?.(null)}function we(Q){H(),C=Q,Y(),ce(),f.get(S).age=1/0}function Le(Q,J){Q=Q?.userData?.screenId??Q?.id??Q;let se=f.get(Q);return!se||B?!1:(h.unlock(),S&&re(),se.age=1/0,Q==="tv"?(u.cycle(),se.mesh.material.visible=!!u.channel,u.channel||(b.intensity=0)):Q==="tablet"?(p.cycle(J&&J.x>.5&&J.y<.36),h.play(540)):(E={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:Q},S=Q,se.map.generateMipmaps=O(),se.map.minFilter=O()?hn:vt,document.pointerLockElement&&document.exitPointerLock(),r?.(Q),document.body.append(T),we(Q==="desktop"||Q==="right"?1:0)),!0)}function Se(Q){if(Q==="Escape")return re();let J=Zs[S][0].length;if(Q==="Tab")return J>1&&we((C+1)%J);if(Q==="KeyM"&&D()!=="pinball"){h.toggle(),ce();return}z()?.key(Q)}function ce(){let Q=D();T.dataset.app=Q,T.replaceChildren();function J(A,y,N="",W="div"){let Z=document.createElement(W);return Z.className=y,Z.textContent=N,A.append(Z),Z}let se=(A,y,N,W="")=>{let Z=J(A,W,y,"button");return Z.type="button",N&&(Z.onclick=N,Z.ontouchend=K=>{K.preventDefault(),N()}),Z},ye=J(T,"sf-bar sf-top");se(ye,"\u2039   Back to Room",re,"sf-back"),["pinball","snake","merge","breakout","pong"].includes(Q)&&se(ye,"Restart",()=>Se("KeyR"));let he=se(ye,"",()=>{h.toggle(),ce()},"sf-mute");he.setAttribute("aria-label",h.muted()?"Unmute":"Mute"),he.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(h.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let le=J(T,"sf-bar sf-bottom");J(le,"sf-hint",zx[Q]+" \xB7 Esc Exit");let de=J(le,"sf-pad"),Ue=J(le,"sf-pad sf-actions");function te(A,y){A.dataset.key=y,A.onpointerdown=N=>X(N,y)}if(["snake","merge","breakout","pong"].includes(Q)){let A=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];Q==="breakout"&&(A=[A[0],A[2]]),Q==="pong"&&(A=[A[1],A[3]]),A.length===2&&(de.style.gridTemplateColumns="repeat(2,60px)");for(let[y,N]of A){let W=se(de,N);y==="ArrowDown"&&A.length===4&&(W.style.gridColumn="2"),te(W,y)}}for(let[A,y]of Vx[Q]??[])te(se(Ue,y),A);!de.children.length&&!Ue.children.length&&O()&&(le.hidden=!0)}function X(Q,J){Q.preventDefault(),Q.target.setPointerCapture(Q.pointerId),d.set(Q.pointerId,J),m.add(J),Se(J)}T.onlostpointercapture=Q=>{let J=d.get(Q.pointerId);d.delete(Q.pointerId),[...d.values()].includes(J)||m.delete(J)};function U(Q){R.setFromCamera({x:Q.clientX/innerWidth*2-1,y:1-Q.clientY/innerHeight*2},e);let J=R.intersectObject(f.get(S).mesh,!1)[0]?.uv;return J?[1200*J.x,720*(1-J.y)]:null}T.onpointerdown=Q=>{if(Q.target!==T)return;let J=U(Q);if(!J)return;let[se,ye]=J,he=Zs[S][0];if(D()==="pinball")return X(Q,se>810&&se<870&&g.pinball.state().ready?"Space":se<578?"ArrowLeft":"ArrowRight");if(ye<=80){let le=Math.floor((se-600+he.length*103)/206);le>=0&&le<he.length&&we(le);return}T.setPointerCapture(Q.pointerId),k={id:Q.pointerId,x:Q.clientX,y:Q.clientY},z()?.tap?.(se,ye)},T.onpointermove=Q=>{if(Q.target!==T||!z()?.pointer)return;let J=U(Q);J&&J[1]>80&&z().pointer(...J)},T.onpointerup=Q=>{if(Q.pointerId!==k?.id)return;let J=Q.clientX-k.x,se=Q.clientY-k.y;["merge","snake"].includes(D())&&Math.max(Math.abs(J),Math.abs(se))>15&&Se(Math.abs(J)>Math.abs(se)?J>0?"ArrowRight":"ArrowLeft":se>0?"ArrowDown":"ArrowUp"),k=null};for(let Q of["keydown","keyup"])window.addEventListener(Q,J=>{if(!S||J.metaKey||J.ctrlKey||J.altKey)return;J.stopImmediatePropagation(),J.preventDefault();let se=Hx[J.code]??J.code;Q==="keyup"?m.delete(se):J.repeat||(m.add(se),Se(se))},{capture:!0,signal:l});window.addEventListener("blur",H,{signal:l}),window.addEventListener("resize",()=>{S&&(Y(),ce())},{signal:l});function G(Q){Q.mesh.removeFromParent(),Q.map.dispose(),Q.mesh.geometry.dispose(),Q.mesh.material.dispose(),Q.b.id==="tv"&&b.removeFromParent()}function oe(Q,J){if(!B){for(let se of Object.values(rp))if(se.room===Q){let ye=f.get(se.id);if(ye?.roomRoot===J)continue;ye&&G(ye);let he=Gx(se,J,t);f.set(se.id,he),se.id==="tv"&&(b.position.copy(jr(se.center)).addScaledVector(jr(se.right).cross(jr(se.up)),.31),b.position.y-=.21,J.add(b),he.mesh.material.visible=!!u.channel)}}}function ee(Q){let{c:J,b:{id:se}}=Q;if(se==="tv")u.draw(J,_.t);else if(se==="tablet")p.draw(J,_.t,_.timeOfDay);else{let[ye,he,le]=Zs[se],de=se===S?C:le,Ue=he[de];ye.length&&Bd(J,ye,de),Ue==="dashboard"?ep(J,_):g[Ue].draw(J,_.t,L&&S===se)}Q.map.needsUpdate=!0,Q.age=0,Q.frames++}function ge(Q,J=_.timeOfDay){if(!B){_.t+=Q,_.timeOfDay=Xt(J,0,1),h.update(),S?Y():e.updateMatrixWorld(),g.piano.update(Q),S&&!["piano","sequencer"].includes(D())&&z()?.update(Math.min(Q,.1),m);for(let[se,ye]of f){ye.age+=Q;let he=ye.mesh;he.material.color.setScalar(1.36-.58*_.timeOfDay),he.getWorldPosition(P);let le=P.distanceTo(e.position),de=Vu(he)?Xt((5-le)/3,0,1):0;se==="desktop"&&g.sequencer.update(de),se==="tv"&&u.update(_.t,b,de),se===S&&ee(ye)}}}function Ee(){let Q=!1;v.setFromProjectionMatrix(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[J,se]of f){if(J===S||!se.mesh.material.visible||!Vu(se.mesh)||!v.intersectsObject(se.mesh))continue;let ye=Zs[J]?.[1][Zs[J][2]];if(ye==="pinball"&&se.age!==1/0)continue;let he=J==="tv"?u.channel===3?1:18:ye==="sequencer"?18:ye==="dashboard"||J==="tablet"?1:6;if(!(se.age<1/he-.001)){if(ye==="sequencer"||ye==="piano"){let le=g[ye].animated;if(!le&&!se.moving&&se.age!==1/0)continue;se.moving=le}if((ye==="dashboard"||J==="tablet")&&se.age!==1/0){if(Q)continue;Q=!0}ee(se)}}}function F(){return{focus:S,app:D(),muted:h.muted(),tv:u.state(),tablet:p.state(),screens:Object.fromEntries([...f].map(([Q,J])=>[Q,J.frames])),...Object.fromEntries(Object.entries(g).map(([Q,J])=>[Q,J.state()]))}}return{bindRoom:oe,paintVisible:Ee,interact:Le,exitFocus:re,isFocused:()=>!!S,update:ge,getState:F,pickables:()=>Array.from(f.values(),Q=>Q.mesh).filter(Vu),notifyPianoNote(Q,J){g.piano.notify(Q,J);let se=f.get("laptop");se&&(se.age=1/0)},dispose(){B||(re(),B=!0,c.abort(),M.remove(),u.channel&&o?.(!1),f.forEach(G),f.clear(),h.dispose())}}}var Wx=`
varying vec3 pos, n, paint;
varying vec2 st;
void main(){
  mat4 m = modelMatrix * instanceMatrix;
  pos = (m * vec4(position,1.)).xyz;
  n = normalize(mat3(m) * normal);
  paint = instanceColor;
  st = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
}`,ap=`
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
  return cycle(vec3(.82,1.65,2.84),vec3(3.9,1.29,.46),vec3(.063,.049,.088));
}
`,cp=`
  gl_FragColor=vec4(rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Xx=ap+`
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
  vec3 middle=cycle(vec3(.113,.449,1.29),vec3(.25,.133,.276),vec3(.012,.024,.069));
  vec3 rgb=mix(horizon(),middle,smoothstep(.0,.36,h));
  rgb=mix(rgb,zenith,smoothstep(.21,.75,h));
  vec2 p=d.xz/(h+.038)*vec2(1.16,2.8);
  float f=cloud(p+cloud(p*.48)*1.25);
  float vapor=smoothstep(.52,.87,f)*.82*smoothstep(.02,.18,h);
  vec3 clouds=cycle(sky*1.38, mix(vec3(3.85,1.41,.49),vec3(.72,.41,.5),smoothstep(.24,.64,h)),vec3(.034,.035,.07));
  rgb=mix(rgb,clouds,vapor);
  vec3 solar=mix(vec3(1.,.91,.72),vec3(1.,.43,.1),dusk);
  rgb+=solar*(1.-night)*(exp(-a*5.)*1.25 + .0024/(.00024+a*a)+
    (1.-smoothstep(.011,.014,a))*28.);
  rgb*=mix(4.8,1.,dusk);
  rgb*=.91+.09*clamp(sky/mix(vec3(3.),vec3(.055,.1,.23),night),.3,2.);
`+cp,qx=ap+`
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
    vec3 key=cycle(vec3(4.35,3.65,2.84),vec3(3.2,1.05,.26),vec3(0.));
    vec3 fill=tint*vec3(.34,.46,.69)*(.63+.44*N.y);
    fill+=cycle(vec3(.063,.043,.029),vec3(.098,.043,.019),vec3(.056,.037,.039))*(1.-N.y);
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
  rgb*=mix(10.4,1.,dusk);
  rgb+=vec3(.20,.24,.30)*(1.-dusk)*(.68+.65*smoothstep(4.,35.,dist));
  rgb=mix(rgb,horizon()*mix(4.8,1.,dusk),aerial*mix(.15,.16,night));
`+cp;function jx(i){let e=new Float32Array(i*i).fill(200);function t(c,l,h){let f=l.x-c.x,u=l.y-c.y,p=h.x-c.x,g=h.y-c.y,b=f*g-u*p;if(Math.abs(b)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,h.x))),d=Math.min(i-1,Math.max(c.x,l.x,h.x)),v=Math.max(0,Math.ceil(Math.min(c.y,l.y,h.y))),x=Math.min(i-1,Math.max(c.y,l.y,h.y));for(let _=v;_<=x;_++)for(let M=m;M<=d;M++){let T=((M-c.x)*g-(_-c.y)*p)/b,R=((_-c.y)*f-(M-c.x)*u)/b;if(T>=0&&R>=0&&T+R<=1){let P=_*i+M;e[P]=Math.min(e[P],c.z+T*(l.z-c.z)+R*(h.z-c.z))}}}let n=Array.from({length:8},()=>new V),s=new V(-1,.76,-1),r=new V;function o(c){for(let l=0;l<8;l++){let h=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),f=h.x+h.z;h.set(((h.x-h.z)/106+.5)*i-.5,(h.y+.38*f+28)/70*i-.5,f)}for(let l=0;l<3;l++){let h=r.setFromMatrixColumn(c,l).dot(s)>0?1<<l:0,f=h|1<<(l+1)%3,u=h|1<<(l+2)%3;t(n[h],n[f],n[u]),t(n[f|u],n[f],n[u])}}let a=new jn(e,i,i,Fr,cn);return a.needsUpdate=!0,{box:o,map:a}}function lp({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new wn;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=(te,A)=>te+(A-te)*s(),o=V,a=new o(0,1,0),c=new ki().setPath(String(i).replace(/\/?$/,"/")),l=new Map,h=jx(e?1024:2048);function f(te){if(!l.has(te)){let A=c.load(te+".webp",y=>{if(!e||te==="plane_tree"||te==="rooms")return;let N=document.createElement("canvas");N.width=N.height=512,N.getContext("2d").drawImage(y.image,0,0,512,512),y.image=N});A.wrapS=A.wrapT=bn,A.anisotropy=e?2:4,/nor_gl|nrm/.test(te)||(A.colorSpace=Et),l.set(te,A)}return l.get(te)}let u=Array.from({length:9},()=>new o),p={sun:{value:new o},sky:{value:new ze},tint:{value:new ze},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:h.map},lampPositions:{value:u}},g=[];function b(te,A,y={},N,W=1){let Z={...p,scale:{value:W}};if(N){let pe=!!y.PBR,me=N==="bark";Z.baseMap={value:f(N+(pe?me?"_col":"_diff":""))},pe&&(Z.relief={value:f(N+(me?"_nrm":"_nor_gl"))})}let K=new gt({name:te,defines:y,uniforms:Z,vertexShader:Wx,fragmentShader:qx,side:y.LEAF?nn:ln}),Re=[];return g.push({name:te,geo:A,material:K,rows:Re}),Re}let m=()=>new ns,d=b("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),v=b("Buff brick",m(),{PBR:1},"yellow_brick",2.3),x=b("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),_=b("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),M=b("Paint and steel",m()),T=b("Road paint",m(),{GROUND:1}),R=b("Sash",m()),P=b("Apartments",new ri,{GLASS:1},"rooms"),w=b("Cedar staves",new os(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),S=b("Slate",new Io(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),C=b("Pipework",new os(.5,.5,1,10)),E=b("Tank bands",new Do(.5,.004,4,e?18:28)),k=b("Platanus",new os(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),L=b("Canopy",new ri,{LEAF:1},"plane_tree"),B=b("Light sources",new Ir(.5,10,8),{BULB:1}),O=b("Lamp halos",new ri),D=g.at(-1).material;D.uniforms.elapsed={value:0},D.onBeforeRender=()=>{D.uniforms.elapsed.value=performance.now()*.001},Object.assign(D,{transparent:!0,depthWrite:!1,blending:zs,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let z=[.024,.023,.023],H=[.061,.067,.072],Y=[1.49,1.62,1.74],re=[.72,.8,.89],we=[1.2,.58,.36],Le=(te,A)=>te.map(y=>y*A),Se=new o,ce=new Wt;function X(te,A,y){Se.set(te,0,A),ce.setFromAxisAngle(a,y)}function U(te,A,y,N,W,Z,K,Re,pe,me=!0){let _e=new Xe().compose(new o(A,y,N).applyQuaternion(ce).add(Se),pe?ce.clone().multiply(pe):ce,new o(W,Z,K));te.push([_e,Re]),me&&(te===M||te===x||te===d||te===v||te===R)&&h.box(_e)}function G(te,A,y,N,W){let Z=y.clone().sub(A),K=A.clone().lerp(y,.5),Re=Z.length();U(te,K.x,K.y,K.z,N,Re,N,W,new Wt().setFromUnitVectors(a,Z.normalize()))}function oe(te,A,y,N){for(let Z of[-1,1]){for(let K of[-1,1])U(M,te+K*N,A+1.32,y+Z*N,.145,2.64,.145,z),G(M,new o(te+N*K,A,y+Z*N),new o(te-N*K,A+2.56,y+Z*N),.068,H),G(M,new o(te+N*K,A,y+Z*N),new o(te+N*K,A+2.56,y-Z*N),.068,H);U(M,te,A+2.62,y+N*Z,3.44*N,.24,.19,z)}U(C,te,A+1.35,y,.31,2.7,.31,H),U(M,te,A+2.79,y,N*3.4,.12,N*3.4,H);let W=A+2.85+N*3.72;U(w,te,W-N*1.86,y,3.2*N,N*3.72,3.2*N,[2.1,1.43,.95]);for(let Z of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])U(E,te,A+2.85+Z*N,y,N*3.23,N*3.23,N*3.23,z,new Wt().setFromAxisAngle(new o(1,0,0),Math.PI/2));U(S,te,W+.89,y,3.66*N,1.78,3.66*N,[.28,.37,.51]),U(C,te,W+1.79,y,.13,.31,.13,z),U(C,te+1.05*N,W-1.7,y+1.35*N,.085,5.1,.085,H)}function ee(te,A,y,N,W){for(let Z=1;Z<N;Z++){let K=A+Z*W;U(M,te,K,.68,y,.13,1.34,z);for(let pe of[.18,.83,1.02])U(M,te,K+pe,1.33,y,.045,.045,z);let Re=Math.ceil(y/.155);for(let pe=0;pe<=Re;pe++)U(M,te-y/2+pe*y/Re,K+.53,1.33,pe%5?.023:.045,1.04,.032,z);for(let pe of[-1,1]){let me=te+pe*y/2;for(let ue of[.18,.83,1.02])U(M,me,K+ue,.67,.04,.045,1.36,z);for(let ue=1;ue<8;ue++)U(M,me,K+.52,ue*.16,.027,1,.027,z);if(G(M,new o(me,K-.89,.01),new o(me,K,1.25),.064,z),Z===1)continue;let _e=pe===1?1.02:.39;if(G(M,new o(te-.91,K-W,_e),new o(te+.91,K,_e),.09,z),pe===1){G(M,new o(te-.91,K-W+.8,_e),new o(te+.91,K+.8,_e),.045,z);for(let ue=0;ue<=13;ue++){let ve=te-.91+ue/13*1.82,Ne=K-W+ue/13*W;(ue%3===0||ue===13)&&U(M,ve,Ne+.4,_e,.035,.82,.035,z),ue<13&&U(M,ve,Ne,.704,.18,.043,.64,z)}}}}for(let Z=0;Z<2;Z++)U(M,te+.72*Z,A+W-.96,1.41,.05,3.9,.05,z);for(let Z=0;Z<13;Z++)U(M,te+.36,A+W-2.9+.31*Z,1.41,.74,.034,.04,z)}function ge(te,A,y,N,W,Z,K,Re,pe){if(U(P,te,A,-.232,y,N,1,[s(),s(),s()]),!!pe){for(let me of[-1,1])U(R,te+me*(y-.074)/2,A,-.153,.084,N,.16,Z),U(R,te,A+me*(N-.077)/2,-.144,y,.086,.16,Z);if(U(R,te,A+.024,-.134,y,.076,.17,Z),K!==1&&U(R,te,A+(K===0?N*.25:0),-.17,.043,K===0?N*.5:N,.09,Z),K===0&&U(R,te,A+N*.29,-.17,y,.033,.091,Z),U(x,te,A-N/2-.074,.05,y+.29,.148,.4,W),U(x,te,A+N/2+.127,.018,y+.34,.254,.24,W),K===1||Re===1){U(x,te,A+N/2+.29,.046,y+.52,.085,.36,W),U(x,te,A+N/2+.17,.11,.25,.34,.2,Le(W,1.12));for(let me of[-1,1])U(x,te+me*y*.45,A-N/2-.23,.056,.13,.22,.21,W)}if(s()<.16&&Re>0){U(M,te,A-N/2+.192,.114,.75,.41,.68,[.5,.48,.4]),U(M,te-.06,A-N/2+.204,.46,.53,.28,.02,H);for(let me=0;me<6;me++)U(M,te-.06,A-N/2+.09+me*.046,.476,.54,.014,.024,re)}}}function Ee(te,A,y,N,W,Z,K,Re,pe,me=12){X(te,A,y);let _e=[3.18,3.36,3.05][K],ue=-13.82,ve=ue+_e*W,Ne=K===1?v:d,Fe=K===0?[1.18,.95,.85]:K===1?[.84,.77,.65]:[.73,.69,.65],Ce=[Y,[1.37,1.41,1.46],we][K],qe=[H,[.46,.426,.341],z][K],q=(N-1.16)/Z,xe=Math.min(q*.62,K===1?1.63:1.38),Ae=_e*.63,De=Te=>(Te+.5-Z/2)*q;U(Ne,0,(ve+ue)/2,-me/2-.27,N,ve-ue,me,Fe);for(let Te=0;Te<W;Te++){let Je=ue+Te*_e,Ye=Je+_e*.54,ft=Te===0||K===1&&Te===1,Mt=ft?x:Ne,wt=ft?re:Fe,jt=(Dt,Tt)=>U(Mt,0,(Dt+Tt)/2,-.16,N,Tt-Dt,.32,wt);jt(Je,Ye-Ae/2),jt(Ye+Ae/2,Je+_e);for(let Dt=0;Dt<=Z;Dt++){let Tt=Dt===0?-N/2:De(Dt-1)+xe/2,Pt=Dt===Z?N/2:De(Dt)-xe/2;U(Mt,(Tt+Pt)/2,Ye,-.16,Pt-Tt,Ae,.32,wt),Dt<Z&&ge(De(Dt),Ye,xe,Ae,Ce,qe,K,Te,!e||Te>1)}(Te===0||Te===W-2||K===1&&Te===1)&&(U(x,0,Je+_e,.02,N+.11,.2,.39,Ce),U(x,0,Je+_e-.18,.03,N+.07,.073,.3,Ce))}for(let Te of[-1,1]){let Je=Te*(N/2-.31);if(U(Ne,Je,(ve+ue)/2,.053,.53,ve-ue,.145,Fe),K===1)for(let Ye=0;Ye<W*4;Ye++)U(x,Je,ue+(Ye+.5)*_e/4,.12,Ye%2?.53:.81,_e/4-.03,.14,Ce)}if(K===0){U(M,0,ve-.43,.033,N+.26,.088,.3,H);for(let Te=.22;Te<N;Te+=.253)U(M,Te-N/2,ve-.34,.217,.104,.149,.108,H)}let j=K===0?[.26,.35,.39]:Ce;for(let[Te,Je,Ye]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){U(x,0,ve+Te,Ye/2-.14,N+Ye*.67,Je,Ye+.28,j);for(let ft of[-1,1])U(x,ft*(N/2-.12+Ye*.17),ve+Te,-me/2-.28,.24+Ye*.34,Je,me,j)}for(let Te=.32;Te<N;Te+=K===2?.39:.57)U(x,Te-N/2,ve-.052,.28,.19,.47,.43,j);U(Ne,0,ve+.47,-.38,N,1,.44,Fe),U(x,0,ve+1,-.38,N+.09,.16,.57,re),U(_,0,ve,-me/2-.25,N,.1,me,re);let ne=Re>0?-N*.23:N*.25;U(Ne,ne,ve+1.27,-4.7,4.4,2.55,4.35,Fe),U(M,ne,ve+2.61,-4.7,4.67,.16,4.57,H),U(M,ne+.4,ve+1,-2.51,1.1,2,.12,z);for(let Te=0;Te<3;Te++){let Je=(Te-1)*(N/2-.73),Ye=r(1.6,3.35),ft=-r(1.3,2.1);U(Ne,Je,ve+Ye/2,ft,.94,Ye,.86,Fe),U(x,Je,ve+Ye,ft,1.12,.19,1.01,re);for(let Mt of[-.23,.23])U(C,Je+Mt,ve+Ye+.27,ft,.28,.42,.28,[.25,.087,.041])}let Me=y===F?Math.sign(te):-Math.sign(A),be=new o(Me*N/2,0,-me*.5).applyQuaternion(ce).add(Se);X(be.x,be.z,y+Me*Math.PI/2);for(let Te=0;Te<3;Te++){let Je=(Te-1)*2.55;for(let Ye=0;Ye<W;Ye++){let ft=ue+(Ye+.53)*_e,Mt=(Ye*37+Te*7+N)*.618;U(P,Je,ft,.022,1.12,1.81,1,[Mt%1,Mt*33%1,Mt*3.7%1]),U(R,Je,ft,.043,1.2,.084,.092,qe),U(x,Je,ft-.96,.059,1.38,.136,.235,re),U(x,Je,ft+.98,.03,1.35,.17,.12,re)}}X(te,A,y);let ke=De(Z-2);U(M,ke,ue+1.18,.055,1.94,2.36,.24,z);for(let Te of[-1,1])U(P,ke+Te*.372,ue+1.3,.191,.69,1.81,1,[.24,.44,.32]),U(x,ke+Te*.99,ue+1.16,.205,.24,2.32,.38,Ce),U(M,ke+Te*.094,ue+1.12,.236,.04,.37,.071,[.46,.228,.054]);U(M,ke,ue+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),U(M,ke,ue+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let Te of[-1,1])U(C,ke+Te*1.21,ue+1.22,2.42,.072,2.44,.072,H);for(let Te=0;Te<3;Te++)U(x,ke,ue+.06+Te*.125,.56-.16*Te,2.25,.125,1.37-Te*.32,re);Re&&oe(Re*N*.211,ve,-4,1),pe!==null&&ee((De(pe)+De(pe+1))/2,ue+.42,q+xe+.62,W,_e)}let F=Math.PI,Q=-Math.PI/2;Ee(-8.8,24.85,F,16,6,6,0,-1,2),Ee(-24.98,26,F,16.24,9,6,1,0,null),Ee(-41.85,25.3,F,17.3,8,7,2,1,4),Ee(12.8,27.5,F,15,7,6,1,0,null),Ee(25.6,11.4,Q,17,8,6,2,-1,1),Ee(27,-5.47,Q,16.6,6,6,1,1,null),Ee(24.67,-22.7,Q,17.7,7,7,0,0,3),Ee(26,-39.64,Q,16,9,6,1,0,null);function J(te,A,y,N,W,Z,K){let Re=[d,v,x,d][Z],pe=[[.91,.8,.78],[.77,.8,.86],Y,[.67,.59,.56]][Z],me=-14,_e=N;function ue(ve){X(te,A,y);let Ne=ve*3.18;U(Re,0,me+Ne/2,0,_e,Ne,_e,pe,null,!1),U(x,0,me+Ne,0,_e+.45,.38,_e+.45,re,null,!1);for(let Fe of[0,Math.PI/2,-Math.PI/2]){X(te,A,y+Fe);let Ce=Math.floor(_e/2.57),qe=_e/Ce;for(let q=0;q<Ce;q++){let xe=(q+.5)*qe-_e/2;(Z===2||q%3===0&&Z===1)&&U(x,xe-qe*.45,me+Ne/2,_e/2,.42,Ne,.51,Y,null,!1);for(let Ae=0;Ae<ve;Ae++){let De=me+(Ae+.5)*3.18;if(!(e&&Math.abs(Fe)>0&&Math.abs(te)+Math.abs(A)>93)){if(De<-3){let j=Math.abs(Math.sin(xe*156.41+De*21.2+te+A*24.1));U(P,xe,De,_e/2+.042,1.44,1.91,1,[j,j*21%1,j*9%1]);continue}U(P,xe,De,_e/2+.035,Z===3?1.82:1.33,1.93,1,[s(),s(),s()]),e||(U(M,xe,De-.98,_e/2+.064,1.56,.117,.22,re,null,!1),U(R,xe,De+.04,_e/2+.06,Z===3?1.82:1.33,.073,.084,z,null,!1))}}}}me+=Ne}if(ue(W),W>=9&&(_e*=.71,ue(K?4:2)),X(te,A,y),U(Re,0,me+1,0,_e*.56,2,_e*.56,pe,null,!1),Z===3||Z===1){for(let ve of[0,Math.PI/2,-Math.PI/2]){X(te,A,y+ve),U(M,0,me-.16,_e/2+.08,_e,.116,.18,H,null,!1),U(x,0,me-.32,_e/2+.078,_e,.139,.24,re,null,!1);let Ne=Math.floor(_e/2.57);for(let Fe=0;Fe<=Ne;Fe++)U(Re,_e*(Fe/Ne-.5),me-3.04,_e/2+.12,.38,6.7,.31,pe,null,!1)}X(te,A,y)}if(K){for(let ve=0;ve<5;ve++)U(x,0,me+2+ve*1.23,0,6.3-ve*1.18,1.47,6.3-ve*1.18,Y,null,!1);U(C,0,me+10,0,.21,7,.21,H),U(B,0,me+13.48,0,.34,.34,.34,[1,.023,.006]),U(O,0,me+13.48,0,3.5,3.5,1,Y)}else Z===0&&oe(-_e*.32,me,1,.76)}for(let[te,A,y,N,W,Z]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])J(te,A,te>A&&te>0?Q:F,y,N,W,Z);X(0,0,0),U(_,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[te,A,y,N,W]of[[0,21.6,F,-20,53],[21.42,0,Q,-50,20]]){X(te,A,y);for(let Z=N;Z<W;Z+=2)U(x,Z+1,-13.937,-2.18,1.982,.195,5,Le(re,r(.82,1.04))),U(x,Z+1,-13.91,.447,1.985,.24,.26,Y),(Z-N)%6===0&&U(T,Z+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}X(0,0,0);for(let te=0;te<8;te++)U(T,15,-13.984,9.8+te*1.13,3.2,.024,.55,[.68,.65,.58]);let se=0;function ye(te,A){let y=[.039,.061,.053];U(C,te,-10.96,A,.147,5.96,.147,y),U(C,te,-13.46,A,.37,.96,.37,y),U(C,te,-8.08,A,.34,.18,.34,H),U(B,te,-7.72,A,.48,.66,.48,[1,.53,.19]),U(C,te,-7.36,A,.59,.11,.59,y),U(C,te,-7.23,A,.096,.25,.096,y),U(O,te,-7.72,A,6,6,1,Y),u[se++].set(te,-7.72,A)}for(let te of[-35,-19,-4,10])ye(te,20.64);for(let te of[-37,-22,-8,5,17])ye(20.52,te);function he(te,A,y,N,W){let Z=new o(te,-13.94,A),K=new o(te+.31,-13.94+y*.4,A-.27);U(M,te,A>23||te>23?-13.98:-13.814,A,1.42,.055,1.4,z),G(k,Z,K,.64,Y);let Re=W?[1.54,.78,.39]:[.66,.91,.61];for(let pe=0;pe<8;pe++){let me=pe*2.4,_e=N*(pe<5?.73:.41),ue=new o(te+_e*Math.cos(me),Z.y+y-(pe<5?r(2.1,4.6):r(.6,1.8)),A+_e*Math.sin(me)),ve=K.clone().lerp(Z,.19*(1+Math.sin(pe*9.25))),Ne=ve.clone().lerp(ue,.48);Ne.x+=r(-.56,.56),G(k,ve,Ne,.25,re),G(k,Ne,ue,.16,re);for(let Fe=0;Fe<7;Fe++){let Ce=r(0,6.28),qe=r(-.9,1.28),q=ue.clone().add(new o(Math.cos(Ce)*Math.cos(qe),Math.sin(qe),Math.sin(Ce)*Math.cos(qe)).multiplyScalar(N*.48));G(k,Ne.clone().lerp(ue,.52),q,.064,re);for(let xe=0;xe<5;xe++){let Ae=r(.46,.79)*N,De=Ce+xe*2.4,j=r(-1.15,1.15),ne=new Wt().setFromEuler(new zn(j,De,r(-1.6,1.6),"YXZ")),Me=q.clone().add(new o(0,Ae*.29,0).applyQuaternion(ne)),be=Le(Re,r(.4,1.2)*(.36+.51*(Me.y-Z.y)/y+.27*Math.sin(De)));(!e||xe<3)&&U(L,Me.x,Me.y,Me.z,Ae,Ae,1,be,ne)}}}}for(let te of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])he(...te);for(let{name:te,geo:A,material:y,rows:N}of g){let W=new Ds(A,y,N.length);W.name=te,W.userData.exterior=!0;let Z=new ze;N.forEach(([K,Re],pe)=>{W.setMatrixAt(pe,K),W.setColorAt(pe,Z.fromArray(Re))}),t.add(W),N.length=0}let le=new Ct(new Ir(113,48,24),new gt({uniforms:p,side:un,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:Xx}));le.userData.exterior=!0,le.name="Atmosphere",le.renderOrder=2,t.add(le);function de(te,A,y,N){let W=Ve.clamp(te,0,1),Z=Ve.smoothstep(W,0,.5),K=Ve.smoothstep(W,.5,1);p.clockTime.value=W,p.dusk.value=Z,p.night.value=K;let Re=1.85+1.1*W,pe=Ve.degToRad((32-18*Z)*(1-K)+5*K);A?p.sun.value.copy(A).normalize():p.sun.value.set(Math.sin(Re)*Math.cos(pe),Math.sin(pe),-Math.cos(Re)*Math.cos(pe));let me=(_e,ue,ve,Ne,Fe)=>ue?_e.value.copy(ue):_e.value.setRGB(...ve).lerp(new ze(...Ne),Z).lerp(new ze(...Fe),K);me(p.sky,y,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),me(p.tint,N,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function Ue(){t.removeFromParent();for(let te of t.children)te.dispose?.(),te.geometry.dispose(),te.material.dispose();t.clear(),h.map.dispose(),l.forEach(te=>te.dispose()),l.clear()}return de(0),{group:t,update:de,dispose:Ue}}function Hu(i,e){if(e===au)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Or||e===qo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Or)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var $c=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);o=Vi.resolveURL(l,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ns(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pp){try{o[ot.KHR_BINARY_GLTF]=new uh(e)}catch(f){s&&s(f);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case ot.KHR_MATERIALS_UNLIT:o[f]=new ju;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[f]=new hh(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[f]=new fh;break;case ot.KHR_MESH_QUANTIZATION:o[f]=new dh;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Yx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ze(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ks(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bi(h),l.distance=f;break;case"spot":l=new Os(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},ju=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let s=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(a,a)}return Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],en),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},oh=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ah=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ch=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(p),h,f,u,s.mode,s.filter),p})})}else return null}},lh=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Kn.TRIANGLES&&l.mode!==Kn.TRIANGLE_STRIP&&l.mode!==Kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,p=[];for(let g of f){let b=new Xe,m=new V,d=new Wt,v=new V(1,1,1),x=new Ds(g.geometry,g.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,b.compose(m,d,v));for(let _ in c)if(_==="_COLOR_0"){let M=c[_];x.instanceColor=new rs(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Nt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},pp="glTF",$o=12,up={JSON:1313821514,BIN:5130562},uh=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$o,r=new DataView(e,$o),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===up.JSON){let l=new Uint8Array(e,$o+o,a);this.content=n.decode(l)}else if(c===up.BIN){let l=$o+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=mh[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=mh[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Yr[u.componentType];l[f]=p.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}f(p)},a,l,en,u)})})}},fh=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dh=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Qc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,f=(n-t)/h,u=f*f,p=u*f,g=e*l,b=g-l,m=-2*p+3*u,d=p-u,v=1-m,x=d-u+f;for(let _=0;_!==a;_++){let M=o[b+_+a],T=o[b+_+c]*h,R=o[g+_+a],P=o[g+_]*h;r[_]=v*M+x*T+m*R+d*P}return r}},Kx=new Wt,ph=class extends Qc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Kx.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hp={9728:Zt,9729:vt,9984:uc,9985:Lr,9986:Ws,9987:hn},fp={33071:qn,33648:_r,10497:bn},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zx={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ln})),i.DefaultMaterial}function Js(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $x(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Qx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ev(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xu(t.attributes):e=i.indices+":"+Xu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xu(i.targets[n]);return e}function Xu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nv=new Xe,bh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ki(this.options.manager):this.textureLoader=new ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ns(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Js(r,a,s),Si(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Gu[s.type],a=Yr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ft(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Gu[s.type],l=Yr[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==f){let d=Math.floor(u/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,x=t.cache.get(v);x||(b=new l(a,d*p,s.count*p/h),x=new is(b,p/h),t.cache.add(v,x)),m=new ss(x,c,u%p/h,g)}else a===null?b=new l(s.count*c):b=new l(a,u,s.count*c),m=new Ft(b,c,g);if(s.sparse!==void 0){let d=Gu.SCALAR,v=Yr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new v(o[1],x,s.sparse.count*d),T=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=M.length;R<P;R++){let w=M[R];if(m.setX(w,T[R*c]),c>=2&&m.setY(w,T[R*c+1]),c>=3&&m.setZ(w,T[R*c+2]),c>=4&&m.setW(w,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=hp[u.magFilter]||vt,h.minFilter=hp[u.minFilter]||hn,h.wrapS=fp[u.wrapS]||bn,h.wrapT=fp[u.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==vt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,p){let g=u;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Jt(b);m.needsUpdate=!0,u(m)}),t.load(Vi.resolveURL(f,r.path),g,void 0,p)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Si(f,o),f.userData.mimeType=o.mimeType||tv(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Pr,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cr,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Fs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let f=s[ot.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],en),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Et)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);let h=r.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let f=r.emissiveFactor;a.emissive=new ze().setRGB(f[0],f[1],f[2],en)}return r.emissiveTexture!==void 0&&o!==tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Si(f,r),t.associations.set(f,{materials:e}),r.extensions&&Js(s,f,r),f})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return dp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ev(l),f=s[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=dp(new $t,l,t),s[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Jx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=o[p],d,v=l[p];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new So(b,v):new Ct(b,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?d.geometry=Hu(d.geometry,qo):m.mode===Kn.TRIANGLE_FAN&&(d.geometry=Hu(d.geometry,Or));else if(m.mode===Kn.LINES)d=new To(b,v);else if(m.mode===Kn.LINE_STRIP)d=new Ls(b,v);else if(m.mode===Kn.LINE_LOOP)d=new Ao(b,v);else if(m.mode===Kn.POINTS)d=new Eo(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Qx(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Si(d,r),m.extensions&&Js(s,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Js(s,f[0],r),f[0];let u=new wn;r.extensions&&Js(s,u,r),t.associations.set(u,{meshes:e});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Ve.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let u=new Xe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new wo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let p=s.channels[f],g=s.samplers[p.sampler],b=p.target,m=b.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],p=f[1],g=f[2],b=f[3],m=f[4],d=[];for(let x=0,_=u.length;x<_;x++){let M=u[x],T=p[x],R=g[x],P=b[x],w=m[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,T,R,P,w);if(S)for(let C=0;C<S.length;C++)d.push(S[C])}let v=new Fo(r,void 0,d);return Si(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,nv)});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Rr:l.length>1?h=new wn:l.length===1?h=l[0]:h=new Nt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&Js(n,h,r),r.matrix!==void 0){let f=new Xe;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wn;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&Js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)r.add(c[h]);let l=h=>{let f=new Map;for(let[u,p]of s.associations)(u instanceof Tn||u instanceof Jt)&&f.set(u,p);return h.traverse(u=>{let p=s.associations.get(u);p!=null&&f.set(u,p)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ds[r.path]===ds.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(ds[r.path]){case ds.weights:l=mi;break;case ds.rotation:l=gi;break;case ds.translation:case ds.scale:l=bi;break;default:n.itemSize===1?l=mi:l=bi;break}let h=s.interpolation!==void 0?Zx[s.interpolation]:Cs,f=this._getArrayFromAccessor(n);for(let u=0,p=c.length;u<p;u++){let g=new l(c[u]+"."+ds[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?ph:Qc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iv(i,e,t){let n=e.attributes,s=new St;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),a.normalized){let h=gh(Yr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,c=new V;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let b=gh(Yr[u.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function dp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=mh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Si(i,e),iv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$x(i,e.targets,t):i})}var xh=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?a(e):a(i),r,o=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function a(d){for(var v=new Uint8Array(d.length),x=0;x<d.length;++x){var _=d.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var M=0,x=0;x<d.length;++x)v[M++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,M)}function c(d,v,x,_,M,T,R){var P=d.exports.sbrk,w=_+3&-4,S=P(w*M),C=P(T.length),E=new Uint8Array(d.exports.memory.buffer);E.set(T,C);var k=v(S,_,M,C,T.length);if(k==0&&R&&R(S,w,M),x.set(E.subarray(S,S+_*M)),P(S-P(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function p(d){var v={object:new Worker(d),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(d){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),M=f.length;M<d;++M)f[M]=p(_);for(var M=d;M<f.length;++M)f[M].object.postMessage({});f.length=d,URL.revokeObjectURL(_)}function b(d,v,x,_,M){for(var T=f[0],R=1;R<f.length;++R)f[R].pending<T.pending&&(T=f[R]);return new Promise(function(P,w){var S=new Uint8Array(x),C=++u;T.pending+=d,T.requests[C]={resolve:P,reject:w},T.object.postMessage({id:C,count:d,size:v,source:S,mode:_,filter:M},[S.buffer])})}function m(d){var v=d.data;if(!v.id)return self.close();self.ready.then(function(x){try{var _=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],_,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:o,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,v,x,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,d,v,x,_,r.exports[l[M]])},decodeIndexBuffer:function(d,v,x,_){c(r,r.exports.meshopt_decodeIndexBuffer,d,v,x,_)},decodeIndexSequence:function(d,v,x,_){c(r,r.exports.meshopt_decodeIndexSequence,d,v,x,_)},decodeGltfBuffer:function(d,v,x,_,M,T){c(r,r.exports[h[M]],d,v,x,_,r.exports[l[T]])},decodeGltfBufferAsync:function(d,v,x,_,M){return f.length>0?b(d,v,x,h[_],l[M]):o.then(function(){var T=new Uint8Array(d*v);return c(r,r.exports[h[_]],T,d,v,x,r.exports[l[M]]),T})}}})();var mp=()=>new Promise(requestAnimationFrame);function sv(i){let e=[];return i.traverse(t=>{t.isMesh&&e.push(t)}),e}var gp=i=>i.reduce((e,t)=>e+t.geometry.index.count/3,0);function bp(i,e,t,n,s){let r=i.rooms.map((B,O)=>({id:B.id,bit:1<<O,activeLod:"hidden",lod0Tris:0,lod1Tris:0})),o=new Map(r.map(B=>[B.id,B])),a=()=>!e.isTouchDevice&&e.settings.mode!=="Low"&&e.settings.tier!=="Low";xh.useWorkers(e.isTouchDevice?1:3);let c=new $c().setMeshoptDecoder(xh),l=new tn,h;function f(B){return h??=new Worker("./lod-worker.js?v=27",{type:"module"}),new Promise((O,D)=>{h.onerror=D,h.onmessage=({data:z})=>{if(z.error){D(Error(z.error));return}O(z.meshes.map(({name:H,index:Y,attributes:re,box:we,sphere:Le})=>{let Se=new $t;Se.setIndex(new Ft(Y,1));for(let[ce,X]of Object.entries(re))Se.setAttribute(ce,X.stride?new ss(new is(X.array,X.stride),X.itemSize,X.offset,X.normalized):new Ft(X.array,X.itemSize,X.normalized));return Se.boundingBox=new St().copy(we),Se.boundingSphere=new xn().copy(Le),{name:H,geometry:Se}}))},h.postMessage("assets/"+B.id+".glb?v=27")})}let u=r.map(B=>c.loadAsync("assets/"+B.id+"-lod1.glb")),p=a()?f(r[0]):null,g={mirror:0,shadow:0,ao:0,violations:0},b,m=!1,d=0,v=0;i.prioritize=B=>{b=B;let O=o.get(B);O&&(v|=O.bit)};function x(B,O){let D=o.get(B);D.objects=sv(O),D.low=D.objects.map(z=>z.geometry),D.lod1Tris=gp(D.objects)}let _=new Is;l.visible=!1;async function M(B){let O=e.gl,D=0;for(let z of B){let H=new Ct(z,l);H.frustumCulled=!1,_.add(H);for(let we of Object.values(z.attributes))D+=we.array.byteLength;if(D<4e6&&z!==B.at(-1))continue;await mp();let Y=O.autoClear,re=O.shadowMap.needsUpdate;O.autoClear=!1,O.shadowMap.needsUpdate=!1;try{O.render(_,t)}finally{O.autoClear=Y,O.shadowMap.needsUpdate=re,_.clear()}D=0}}async function T(B,O){let D=await O,z=D.map(H=>H.geometry);if(D.length!==B.objects.length||D.some((H,Y)=>H.name!==B.objects[Y].name))throw Error("Mismatched LOD primitives in "+B.id);await Promise.all([n.indexHigh(B.objects,z),M(z)]),B.lod0Tris=gp(D),B.high=z}function R(B){if(B.id===b)return-2;if(B.bit&d)return-1;let O=s.doors.find(D=>D.bit===B.bit);return O?O.box.distanceToPoint(t.position):0}async function P(){if(!(m||!a())){m=!0;try{for(;a();){let B=r.filter(O=>!O.high&&v&O.bit).sort((O,D)=>R(O)-R(D))[0];if(!B||(await mp(),!a()))return;await T(B,f(B))}}finally{h?.terminate(),h=null,m=!1}}}function w(B){for(let O of r){let D=B&O.bit&&O.high?O.high:O.low;if(!(O.bound===D||!D)){O.bound=D;for(let z=0;z<D.length;z++)O.objects[z].geometry=D[z]}}}function S(B,O){let D=s.bits.get(B)??1;for(let z of s.doors)z.opening.distanceToPoint(t.position)<=1.35&&i.openDoor(z.id)&&(D|=z.bit|1);v|=D&O,d=a()?D&O:0,w(d);for(let z of r){let H=O&z.bit?z.high&&z.bound===z.high?"lod0":"lod1":"hidden";z.activeLod!==H&&n.invalidatePick(),z.activeLod=H}!m&&a()&&r.some(z=>!z.high&&v&z.bit)&&i.streamReady&&P()}function C(B){w(0),g[B]++;for(let O of r)O.low&&O.objects.some((D,z)=>D.geometry!==O.low[z])&&g.violations++}let E=e.gl.shadowMap,k=E.render.bind(E);E.render=(B,O,D)=>{if(!E.needsUpdate||!B.length)return k(B,O,D);C("shadow");try{return k(B,O,D)}finally{w(d)}};function L(){return Object.fromEntries(r.map(B=>[B.id,{lod0Loaded:!!B.high,activeLod:B.activeLod,lod0Tris:B.lod0Tris,lod1Tris:B.lod1Tris}]))}return{low:u,bind:x,entry:async()=>{p&&await T(r[0],p),p=null},stream:P,select:S,state:L,passes:g,mirror:()=>C("mirror"),ao:()=>C("ao"),restore:()=>w(d)}}var el=["Low","Medium","High","Ultra"],xp=[85e4,15e5,21e5,33e5],rv=[1,.85,.72,.62];function vp(i,e,t,n,s){return/swiftshader|llvmpipe/i.test(i)||t<4||n<4?0:e?t>=6&&n>=6?1:0:/RTX|Radeon RX [67]/i.test(i)&&!/Apple|Intel|Iris|UHD/i.test(i)&&t>=8&&n>=8?2:(/Apple M[1-9]/i.test(i)||/Intel|Iris|Vega|UHD/i.test(i)||t<6||s>84e5,1)}function _p(i,e){let t=new Float32Array(1024),n=new Uint16Array(201),s="Auto",r=i,o=0,a=0,c=0,l=0,h=0,f=0,u=0;function p(){n.fill(0),a=c=l=u=h=f=0}function g(){e(s,r,rv[o]),p()}function b(d){s=d,r=d==="Auto"?i:el.indexOf(d),o=0,g()}function m(d){if(s!=="Auto"||d<=0)return;if(d>1200){p();return}let v=Math.min(200,d);if(u+=v,u<400)return;for(h=h?h+(v-h)*(1-Math.exp(-v/1400)):v;c&&(l+v>2e3||c===t.length);){let _=t[a];n[Math.round(_)]--,l-=_,c--,a=(a+1)%t.length}if(t[(a+c)%t.length]=v,c++,l+=v,n[Math.round(v)]++,u>=1200&&h>42&&r>0){r--,o=0,g();return}if(u<2200||l<1500)return;let x=Math.ceil(c*.95);for(f=0;f<200&&(x-=n[f])>0;)f++;if(h>25&&f>30){if(o<3)o++;else if(r>0)r--,o=0;else return;g()}else if(u>=6e3&&h<17&&f<=20){if(o>0)o--;else if(r<i)r++;else return;g()}}return{sample:m,select:b,reset:p}}var vh=i=>new V(...i),Kr=i=>({value:i});function ov(i,e,t){let n=vh(i.center),s=vh(i.normal).normalize(),r=vh(i.up??[0,1,0]).cross(s).normalize(),o=s.clone().cross(r),a=new St;for(let x of[-.5,.5])for(let _ of[-.5,.5])a.expandByPoint(n.clone().addScaledVector(r,i.width*x).addScaledVector(o,i.height*_));a.expandByScalar(.009);let c=new Bt;c.quaternion.setFromRotationMatrix(new Xe().makeBasis(r.clone().negate(),o,s.clone().negate()));let h=(e?384:768)/Math.max(i.width,i.height),f=new zt(Math.round(h*i.width),Math.round(h*i.height),{type:It,samples:0,generateMipmaps:!!i.television,minFilter:i.television?hn:vt}),u=Kr(!1),p=new V,g=new V,b=new Wt,m;function d(x){let _=e?384:[0,384,512,768][x];if(!_)return;let M=_/Math.max(i.width,i.height);f.setSize(Math.round(M*i.width),Math.round(M*i.height)),m=void 0}function v(x,_,M,T,R,P,w,S){let C=(i.maxDistance??(e?5:9))+(u.value?.06:0);if(u.value=!1,R&&R!==i.room||P&&i.television||!T.intersectsBox(a))return;p.subVectors(M,n);let E=p.dot(s);if(E<.012||p.length()>C)return;if(m===S&&g.distanceToSquared(M)<=1e-4)return u.value=!0,!1;c.position.copy(M).addScaledVector(s,-2*E),c.updateMatrixWorld();let k=p.dot(r),L=-p.dot(o);c.near=E+.001,c.far=E+80;let B=c.near/E;c.projectionMatrix.makePerspective((k-i.width/2)*B,(k+i.width/2)*B,(L+i.height/2)*B,(L-i.height/2)*B,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),x.setRenderTarget(f),t.mirrorLOD.mirror();let O=t.reflectRooms(c,i.room,n),D=x.shadowMap.needsUpdate;x.shadowMap.needsUpdate=!1;try{x.render(_,c)}finally{t.mirrorLOD.restore(),O(),x.shadowMap.needsUpdate=D}return g.copy(M),b.copy(w.quaternion),m=S,u.value=!0,!0}return{quality:d,capture:v,target:f,enabled:u,center:n,right:r,up:o,normal:s,spec:i}}function av(i){let e={},t="",n="";return i.forEach(({center:s,right:r,up:o,normal:a,spec:c,enabled:l,target:h},f)=>{let u=String(f);e["image"+u]=Kr(h.texture),e["activePlane"+u]=l,e["center"+u]=Kr(s),e["right"+u]=Kr(r.clone().divideScalar(c.width)),e["up"+u]=Kr(o.clone().divideScalar(c.height)),e["face"+u]=Kr(a),t+=`uniform sampler2D image${u}; uniform bool activePlane${u};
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
`}),new gt({uniforms:e,side:nn,vertexShader:`varying vec3 world; void main(){
      vec4 p=modelMatrix*vec4(position,1.); world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`varying vec3 world; void main(){
      vec3 rgb=vec3(.006,.008,.012);
      ${n}
      gl_FragColor=vec4(rgb,1.);}`})}function cv(i,e){let t=!1;for(let n=0,s=i.length-1;n<i.length;s=n++){let[r,o]=i[n],[a,c]=i[s];o>e.z!=c>e.z&&e.x<(a-r)*(e.z-o)/(c-o)+r&&(t=!t)}return t}function yp(i,e,t,n,s){let r=s.mirrors,o=new Map,a=new Yn,c=new Xe,l=new V,h=!1,f=0;function u(b){let m=r.filter(v=>v.room===b.userData.room&&v.material===b.userData.reflectionPanel);if(!m.length||o.has(b))return;let d=m.map(v=>ov(v,t,s));for(let v of d)v.quality(f);o.set(b,{planes:d,material:av(d),fallback:b.material})}function p(b,m){if(!o.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),m??=s.rooms.find(x=>x.walk?.some(_=>cv(_,l)))?.id,a.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let d=i.getRenderTarget(),v=0;for(let[x,_]of o)x.material=_.fallback;if(!f)return 0;try{for(let[x,_]of o){_.active=!1;let M=x;for(;M&&M.visible&&M!==b;)M=M.parent;if(M===b){x.visible=!1;try{for(let T of _.planes)T.capture(i,b,l,a,m,h,e,s.reflectionState)&&v++,T.enabled.value&&(_.active=!0)}finally{x.visible=!0}}}}finally{i.setRenderTarget(d);for(let[x,_]of o)_.active&&(x.material=_.material)}return v}function g(){for(let[b,m]of o){b.material=m.fallback,m.material.dispose();for(let d of m.planes)d.target.dispose()}o.clear()}return{register:u,render:p,dispose:g,setTvOn:b=>{h=!!b,s.reflectionState++},quality(b){f=b;for(let m of o.values())for(let d of m.planes)d.quality(f)}}}var Zr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lv=new zi(-1,1,1,-1,0,1),_h=class extends $t{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},uv=new _h,ps=class{constructor(e){this._mesh=new Ct(uv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Qo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new je},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Xe},cameraProjectionMatrixInverse:{value:new Xe},cameraWorldMatrix:{value:new Xe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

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
		}`},ea={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},tl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Mp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=hv(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new V(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new jn(s,e,e);return r.wrapS=bn,r.wrapT=bn,r.needsUpdate=!0,r}function hv(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var ta={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:yh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new je},cameraProjectionMatrixInverse:{value:new Xe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function yh(i,e,t){let n=fv(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function fv(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new V(Math.cos(r),Math.sin(r),o))}return n}var ms={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var nl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,u=c-f,p=l-f,g=e-u,b=t-p,m,d;g>b?(m=1,d=0):(m=0,d=1);let v=g-m+h,x=b-d+h,_=g-1+2*h,M=b-1+2*h,T=c&255,R=l&255,P=this.perm[T+this.perm[R]]%12,w=this.perm[T+m+this.perm[R+d]]%12,S=this.perm[T+1+this.perm[R+1]]%12,C=.5-g*g-b*b;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[P],g,b));let E=.5-v*v-x*x;E<0?s=0:(E*=E,s=E*E*this._dot(this.grad3[w],v,x));let k=.5-_*_-M*M;return k<0?r=0:(k*=k,r=k*k*this._dot(this.grad3[S],_,M)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),u=Math.floor(n+l),p=1/6,g=(h+f+u)*p,b=h-g,m=f-g,d=u-g,v=e-b,x=t-m,_=n-d,M,T,R,P,w,S;v>=x?x>=_?(M=1,T=0,R=0,P=1,w=1,S=0):v>=_?(M=1,T=0,R=0,P=1,w=0,S=1):(M=0,T=0,R=1,P=1,w=0,S=1):x<_?(M=0,T=0,R=1,P=0,w=1,S=1):v<_?(M=0,T=1,R=0,P=0,w=1,S=1):(M=0,T=1,R=0,P=1,w=1,S=0);let C=v-M+p,E=x-T+p,k=_-R+p,L=v-P+2*p,B=x-w+2*p,O=_-S+2*p,D=v-1+3*p,z=x-1+3*p,H=_-1+3*p,Y=h&255,re=f&255,we=u&255,Le=this.perm[Y+this.perm[re+this.perm[we]]]%12,Se=this.perm[Y+M+this.perm[re+T+this.perm[we+R]]]%12,ce=this.perm[Y+P+this.perm[re+w+this.perm[we+S]]]%12,X=this.perm[Y+1+this.perm[re+1+this.perm[we+1]]]%12,U=.6-v*v-x*x-_*_;U<0?s=0:(U*=U,s=U*U*this._dot3(this.grad3[Le],v,x,_));let G=.6-C*C-E*E-k*k;G<0?r=0:(G*=G,r=G*G*this._dot3(this.grad3[Se],C,E,k));let oe=.6-L*L-B*B-O*O;oe<0?o=0:(oe*=oe,o=oe*oe*this._dot3(this.grad3[ce],L,B,O));let ee=.6-D*D-z*z-H*H;return ee<0?a=0:(ee*=ee,a=ee*ee*this._dot3(this.grad3[X],D,z,H)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,u,p,g,b=(e+t+n+s)*c,m=Math.floor(e+b),d=Math.floor(t+b),v=Math.floor(n+b),x=Math.floor(s+b),_=(m+d+v+x)*l,M=m-_,T=d-_,R=v-_,P=x-_,w=e-M,S=t-T,C=n-R,E=s-P,k=w>S?32:0,L=w>C?16:0,B=S>C?8:0,O=w>E?4:0,D=S>E?2:0,z=C>E?1:0,H=k+L+B+O+D+z,Y=o[H][0]>=3?1:0,re=o[H][1]>=3?1:0,we=o[H][2]>=3?1:0,Le=o[H][3]>=3?1:0,Se=o[H][0]>=2?1:0,ce=o[H][1]>=2?1:0,X=o[H][2]>=2?1:0,U=o[H][3]>=2?1:0,G=o[H][0]>=1?1:0,oe=o[H][1]>=1?1:0,ee=o[H][2]>=1?1:0,ge=o[H][3]>=1?1:0,Ee=w-Y+l,F=S-re+l,Q=C-we+l,J=E-Le+l,se=w-Se+2*l,ye=S-ce+2*l,he=C-X+2*l,le=E-U+2*l,de=w-G+3*l,Ue=S-oe+3*l,te=C-ee+3*l,A=E-ge+3*l,y=w-1+4*l,N=S-1+4*l,W=C-1+4*l,Z=E-1+4*l,K=m&255,Re=d&255,pe=v&255,me=x&255,_e=a[K+a[Re+a[pe+a[me]]]]%32,ue=a[K+Y+a[Re+re+a[pe+we+a[me+Le]]]]%32,ve=a[K+Se+a[Re+ce+a[pe+X+a[me+U]]]]%32,Ne=a[K+G+a[Re+oe+a[pe+ee+a[me+ge]]]]%32,Fe=a[K+1+a[Re+1+a[pe+1+a[me+1]]]]%32,Ce=.6-w*w-S*S-C*C-E*E;Ce<0?h=0:(Ce*=Ce,h=Ce*Ce*this._dot4(r[_e],w,S,C,E));let qe=.6-Ee*Ee-F*F-Q*Q-J*J;qe<0?f=0:(qe*=qe,f=qe*qe*this._dot4(r[ue],Ee,F,Q,J));let q=.6-se*se-ye*ye-he*he-le*le;q<0?u=0:(q*=q,u=q*q*this._dot4(r[ve],se,ye,he,le));let xe=.6-de*de-Ue*Ue-te*te-A*A;xe<0?p=0:(xe*=xe,p=xe*xe*this._dot4(r[Ne],de,Ue,te,A));let Ae=.6-y*y-N*N-W*W-Z*Z;return Ae<0?g=0:(Ae*=Ae,g=Ae*Ae*this._dot4(r[Fe],y,N,W,Z)),27*(h+f+u+p+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Jr=class i extends Zr{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new zt(this.width,this.height,{type:It}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new gt({defines:Object.assign({},Qo.defines),uniforms:ai.clone(Qo.uniforms),vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader,blending:an,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Lo,this.normalMaterial.blending=an,this.pdMaterial=new gt({defines:Object.assign({},ta.defines),uniforms:ai.clone(ta.uniforms),vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new gt({defines:Object.assign({},ea.defines),uniforms:ai.clone(ea.uniforms),vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader,blending:an}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gt({uniforms:ai.clone(ms.uniforms),vertexShader:ms.vertexShader,fragmentShader:ms.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zo,blendDst:Vs,blendEquation:Bn,blendSrcAlpha:Bo,blendDstAlpha:Vs,blendEquationAlpha:Bn}),this.blendMaterial=new gt({uniforms:ai.clone(tl.uniforms),vertexShader:tl.vertexShader,fragmentShader:tl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Qa,blendSrc:zo,blendDst:Vs,blendEquation:Bn,blendSrcAlpha:Bo,blendDstAlpha:Vs,blendEquationAlpha:Bn}),this._fsQuad=new ps(null),this._originalClearColor=new ze,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Us,this.depthTexture.format=ls,this.depthTexture.type=cs,this.normalRenderTarget=new zt(this.width,this.height,{minFilter:Zt,magFilter:Zt,type:It,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new nl,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new jn(s,e,e,An,Vn);return r.wrapS=bn,r.wrapT=bn,r.needsUpdate=!0,r}};Jr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Sp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $r=class i extends Zr{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new je(e.x,e.y):new je(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,o,{type:It}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new zt(r,o,{type:It});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new zt(r,o,{type:It});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Sp;this.highPassUniforms=ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new je(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ai.clone(ms.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:ms.vertexShader,fragmentShader:ms.fragmentShader,blending:zs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new je(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new je(.5,.5)},direction:{value:new je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};$r.BlurDirectionX=new je(1,0);$r.BlurDirectionY=new je(0,1);var Mh=class extends Jr{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function wp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,s=navigator.maxTouchPoints>0||n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),r=new Kc({canvas:i,powerPreference:s?"default":"high-performance"});r.toneMapping=ac,r.shadowMap.enabled=!0,r.shadowMap.type=$a,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=r.getContext(),a=o.getInternalformatParameter(o.RENDERBUFFER,o.RGBA16F,o.SAMPLES),c=a.includes(2)?2:0,l=new zt(1,1,{samples:c,type:It}),h=new zt(1,1,{type:It,depthBuffer:!1}),f=new $r(new je(1,1),t.bloom??.012,.4,1.22),u={value:.0039},p={value:0},g={grain:u,vignette:p,gtao:!s,exposureScale:{value:1},bloom:!0},b={value:1},m={value:l.texture},d={value:null},v=fetch("assets/agx.bin?v=25").then(X=>X.arrayBuffer()).then(X=>{let U=new Tr(new Uint16Array(X),64,64,64);U.type=It,U.minFilter=U.magFilter=vt,U.needsUpdate=!0,d.value=U}),x=new ps(new gt({uniforms:{resolutionScale:b,grain:u,vignette:p,frame:m,agx:d},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;
 uniform sampler2D frame;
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
 sceneRGB*=toneMappingExposure*(1.-vignette*dot(d,d));
 vec3 uvw=(log2(max(sceneRGB,vec3(.0001220703125)))+13.)/19.;
 gl_FragColor=vec4(texture(agx,(uvw*63.+.5)/64.).rgb,1.);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722))),.085);
 gl_FragColor.rgb+=.018*(1.-smoothstep(vec3(.0),vec3(.35),gl_FragColor.rgb));
 gl_FragColor.rgb+=grain*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);
 }`})),_,M,T,R,P=o.getExtension("WEBGL_debug_renderer_info"),w=o.getParameter(P?P.UNMASKED_RENDERER_WEBGL:o.RENDERER),S=vp(w,s,navigator.hardwareConcurrency||4,navigator.deviceMemory||8,innerWidth*innerHeight*devicePixelRatio**2),C=yp(r,e,s,c,t);function E(){let X=R==="Ultra"&&M===3&&!s?1:2;return[Math.ceil(l.width/X),Math.ceil(l.height/X)]}function k(){let X=innerWidth,U=innerHeight,G=Math.min(xp[M],s?96e4:1/0),oe=Math.min(devicePixelRatio,s?1.5:2,Math.sqrt(G/(X*U)))*T;r.setPixelRatio(oe),r.setSize(X,U,!1),l.setSize(i.width,i.height),h.setSize(l.width,l.height),f.setSize(...E()),_?.setSize(...E()),e.aspect=X/U,e.updateProjectionMatrix(),g.status=(R==="Auto"?"Auto \xB7 ":"")+el[M]+" \xB7 "+i.width+"\xD7"+i.height,g.tier=el[M],g.scale=T}function L(X,U,G){if(M!==U||R!==X){let oe=U?X==="Ultra"&&U>=3&&!s&&a.includes(4)?4:c:0;l.samples!==oe&&(l.dispose(),l.samples=oe),g.gtao=!s&&U>=2,g.bloom=U>0,C.quality(U)}g.mode=X,R=X,M=U,T=G,k()}let B=_p(S,L),O=B.select;O("Auto"),document.addEventListener("visibilitychange",B.reset);function D(X){document.hidden||B.sample(X)}let z;addEventListener("resize",()=>{if(!s)return k();clearTimeout(z),z=setTimeout(k,160)});let H=136e6/t.rooms.length,Y=0,re=0;function we(X){if(!s)return;let U=X.image;for(;U.width>64&&3*Math.max(U.width/4,112)*U.width*8>4e6;){let G=Math.floor(U.width/2),oe=Math.floor(U.height/2),ee=new U.data.constructor(G*oe*4);for(let ge=0;ge<oe;ge++)for(let Ee=0;Ee<G;Ee++){let F=(ge*U.width+Ee)*8,Q=(ge*G+Ee)*4;for(let J=0;J<4;J++)ee[Q+J]=U.data[F+J]}Object.assign(U,{data:ee,width:G,height:oe})}}function Le(X){Y+=X.image.width*X.image.height*8}function Se(X){let U=new Map,G={base:0,day:0,detail:0,light:0};for(let[ge,Ee]of X){let{width:F,height:Q}=ge.image,J=s?{base:1024,day:1024,detail:1024,light:512}[Ee]:r.capabilities.maxTextureSize,se=Math.min(1,J/Math.max(F,Q));U.set(ge,se),G[Ee]+=F*Q*se**2*4*4/3}let oe=H-Y/t.rooms.length,ee=Math.min(1,Math.sqrt((oe-G.day)/(G.base+G.light+G.detail)));for(let[ge,Ee]of U){let{width:F,height:Q}=ge.image,J=Ee*(s&&X.get(ge)!=="day"?ee:1);if(J<1){let se=document.createElement("canvas");se.width=Math.max(1,Math.floor(F*J)),se.height=Math.max(1,Math.floor(Q*J));let ye=se.getContext("2d");ye.imageSmoothingQuality="high",ye.drawImage(ge.image,0,0,se.width,se.height),ge.image=se}ge.anisotropy=Math.min(s?4:16,r.capabilities.getMaxAnisotropy()),re+=ge.isCompressedTexture?ge.mipmaps.reduce((se,ye)=>se+ye.data.byteLength,0):ge.image.width*ge.image.height*4*4/3}}function ce(X,U){if(g.reflectionPasses=C.render(X,U),r.setRenderTarget(l),r.render(X,e),g.gtao){if(!_){_=new Mh(X,e,...E()),_.output=Jr.OUTPUT.Default,_.blendIntensity=t.gtaoStrength??.16;let oe=s?6:8;_.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:oe}),_.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:oe})}t.mirrorLOD?.ao?.();try{_.render(r,h,l)}finally{t.mirrorLOD?.restore?.()}}let G=g.gtao?h:l;g.bloom&&f.render(r,null,G),m.value=G.texture,r.setRenderTarget(null),x.render(r)}return{gl:r,ready:v,registerPanel:C.register,setTvOn:C.setTvOn,disposePanels:C.dispose,settings:g,setQuality:O,render:ce,fitProbe:we,countProbe:Le,fitRoom:Se,isTouchDevice:s,isAppleTouch:n,monitor:D,get samples(){return l.samples},textureBytes:()=>Math.ceil(Y+re)}}var Qr=class extends No{constructor(e){super(e),this.type=It}parse(e){let o=function(P,w){switch(P){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},f=function(P,w,S){w=w||1024;let E=P.pos,k=-1,L=0,B="",O=String.fromCharCode.apply(null,new Uint16Array(P.subarray(E,E+128)));for(;0>(k=O.indexOf(`
`))&&L<w&&E<P.byteLength;)B+=O,L+=O.length,E+=128,O+=String.fromCharCode.apply(null,new Uint16Array(P.subarray(E,E+128)));return-1<k?(S!==!1&&(P.pos+=L+k+1),B+O.slice(0,k)):!1},u=function(P){let w=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},B,O;for((P.pos>=P.byteLength||!(B=f(P)))&&o(1,"no header found"),(O=B.match(w))||o(3,"bad initial token"),L.valid|=1,L.programtype=O[1],L.string+=B+`
`;B=f(P),B!==!1;){if(L.string+=B+`
`,B.charAt(0)==="#"){L.comments+=B+`
`;continue}if((O=B.match(S))&&(L.gamma=parseFloat(O[1])),(O=B.match(C))&&(L.exposure=parseFloat(O[1])),(O=B.match(E))&&(L.valid|=2,L.format=O[1]),(O=B.match(k))&&(L.valid|=4,L.height=parseInt(O[1],10),L.width=parseInt(O[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},p=function(P,w,S){let C=w;if(C<8||C>32767||P[0]!==2||P[1]!==2||P[2]&128)return new Uint8Array(P);C!==(P[2]<<8|P[3])&&o(3,"wrong scanline width");let E=new Uint8Array(4*w*S);E.length||o(4,"unable to allocate buffer space");let k=0,L=0,B=4*C,O=new Uint8Array(4),D=new Uint8Array(B),z=S;for(;z>0&&L<P.byteLength;){L+4>P.byteLength&&o(1),O[0]=P[L++],O[1]=P[L++],O[2]=P[L++],O[3]=P[L++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=C)&&o(3,"bad rgbe scanline format");let H=0,Y;for(;H<B&&L<P.byteLength;){Y=P[L++];let we=Y>128;if(we&&(Y-=128),(Y===0||H+Y>B)&&o(3,"bad scanline data"),we){let Le=P[L++];for(let Se=0;Se<Y;Se++)D[H++]=Le}else D.set(P.subarray(L,L+Y),H),H+=Y,L+=Y}let re=C;for(let we=0;we<re;we++){let Le=0;E[k]=D[we+Le],Le+=C,E[k+1]=D[we+Le],Le+=C,E[k+2]=D[we+Le],Le+=C,E[k+3]=D[we+Le],k+=4}z--}return E},g=function(P,w,S,C){let E=P[w+3],k=Math.pow(2,E-128)/255;S[C+0]=P[w+0]*k,S[C+1]=P[w+1]*k,S[C+2]=P[w+2]*k,S[C+3]=1},b=function(P,w,S,C){let E=P[w+3],k=Math.pow(2,E-128)/255;S[C+0]=ts.toHalfFloat(Math.min(P[w+0]*k,65504)),S[C+1]=ts.toHalfFloat(Math.min(P[w+1]*k,65504)),S[C+2]=ts.toHalfFloat(Math.min(P[w+2]*k,65504)),S[C+3]=ts.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let d=u(m),v=d.width,x=d.height,_=p(m.subarray(m.pos),v,x),M,T,R;switch(this.type){case cn:R=_.length/4;let P=new Float32Array(R*4);for(let S=0;S<R;S++)g(_,S*4,P,S*4);M=P,T=cn;break;case It:R=_.length/4;let w=new Uint16Array(R*4);for(let S=0;S<R;S++)b(_,S*4,w,S*4);M=w,T=It;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:x,data:M,header:d.string,gamma:d.gamma,exposure:d.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case cn:case It:o.colorSpace=en,o.minFilter=vt,o.magFilter=vt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var Sh=.88;function wh(i,e){let t=Ve.clamp(i,0,1),n=t<.5?Ve.lerp(.13,.5,t*2):t,s=Ve.smoothstep(n,0,.5),r=Ve.smoothstep(n,.5,1),o=(h,f,u)=>Ve.lerp(Ve.lerp(h,f,s),u,r),a=(h,f,u)=>new ze(...h).lerp(new ze(...f),s).lerp(new ze(...u),r),c=e.azimuth+n*e.sweep,l=Ve.degToRad(o(32,14,5));return{direction:new V(Math.sin(c)*Math.cos(l),Math.sin(l),-Math.cos(c)*Math.cos(l)),sun:a([1,.82,.58],[1,.71,.36],[1,.48,.25]),strength:(e.intensity??1.75)*o(1,3.6,0),sky:a([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:a([1,.995,.93],[.52,.33,.24],[.032,.071,.175]),reflection:o(.72,.78,.35),exposure:o(e.exposure??1,.71,.67),auto:Ve.smoothstep(n,.2,.5)*Ve.lerp(.2,Sh,r)}}var dv=i=>new V(...i),gs=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",Zn=i=>({value:i}),pv=`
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
`;async function Tp(i,e,t,n){await e.ready;let{gl:s,fitRoom:r,countProbe:o,isTouchDevice:a}=e,c=new Vr(s),l={};await Promise.all(t.rooms.map(async C=>{let E=await(await fetch("assets/"+C.id+".json?v=25")).json();l[C.id]={args:[E.min,E.max,E.center].map(gs).join(","),waiters:[]}}));let h=t.rooms.length,f=!1;async function u(C){let E=await new Qr().loadAsync("assets/"+C.id+".hdr");e.fitProbe(E);let k=l[C.id];if(k.map=c.fromEquirectangular(E).texture,k.local=[],k.fixtures={},!a&&s.capabilities.maxTextures>=20)for(let L of t.fixtures.filter(B=>B.room===C.id)){let B=await new Qr().loadAsync("assets/"+C.id+"-"+L.id+".hdr"),O=c.fromEquirectangular(B).texture;o(O),k.fixtures[L.id]=O,B.dispose()}if(!a&&s.capabilities.maxTextures>=20)for(let[L,B]of(C.localProbes??[]).entries()){let O=await new Qr().loadAsync("assets/"+C.id+"-local"+L+".hdr"),D=c.fromEquirectangular(O).texture;o(D),k.local.push({map:D,spec:B}),O.dispose()}if(!f){f=!0;for(let L of t.rooms)o(k.map)}for(let L of k.waiters)L.value=k.map;k.waiters.length=0,E.dispose(),--h||c.dispose()}let p=new ks;p.castShadow=!0,p.shadow.mapSize.setScalar(a?1024:2048);let g=t.shadowRadius??20;p.target.position.fromArray(t.start),Object.assign(p.shadow.camera,{left:-g,right:g,bottom:-g,top:g,near:.1,far:4*g}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.012,i.add(p,p.target);let b=Zn(new ze),m=Zn(new V),d={};for(let C of t.fixtures){let E=new Bi(C.color,0);E.position.fromArray(C.position),i.add(E),d[C.id]={f:C,point:E,power:Zn(0),override:null,bulbs:[]}}let v=[],x=Zn(new ze);async function _(C,E,k){let L=!a&&s.extensions.has("EXT_texture_compression_bptc")&&typeof OffscreenCanvas<"u"?new Worker("./atlas.js?v=25"):null;async function B(he,le){if(L&&le){let de=await new Promise(Ue=>{L.onmessage=te=>Ue(te.data),L.onerror=()=>Ue(null),L.postMessage({url:he})});if(de){let Ue=new Ro(de,de[0].width,de[0].height,Nr);return Ue.needsUpdate=!0,Ue}}return new ki().loadAsync(he)}let O=[],D=new Map;async function z(he){let le=await B("assets/"+C.id+"-"+he+".webp"+(L&&he==="base"?"?v=25":""),he==="base");return D.set(le,he==="day"||he==="base"?he:"light"),le.flipY=!1,le.channel=1,le}let H=u(C),Y=new Map;for(let{f:he}of Object.values(d))(he.room===C.id||C.spill?.[he.id])&&Y.set(he.id,z(he.id));let[re,we,Le]=await Promise.all(["base","pbr","day"].map(z));re.colorSpace=Et;let Se={solar:m,tint:b,reflection:x,pbrMap:Zn(we),dayGI:Zn(Le)},ce=`uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,X=(C.dayGain??1).toFixed(5),U=C.id==="nyc_living_room"?"mix(vec3(1.),vec3(.51,.46,.41),smoothstep(-.68,-.12,worldAt.x))":C.id==="nyc_kitchen_dining"?"vec3(1.13,1.,.82)*(1.+1.9*smoothstep(-10.4,-6.5,worldAt.x))":"vec3(1.)",G=C.id==="nyc_bedroom"?"dayBounce/=1.+max(dayBounce.g-2.,0.)*mix(.44,.04,smoothstep(.07,.38,tint.g));":"",oe="",ee="vec3(0.)",ge="vec3(0.)";for(let he of Object.values(d)){let le=he.f,de=C.spill?.[le.id];if(!de&&le.room!==C.id)continue;let Ue=O.length;O.push(he),Se["mapGI"+Ue]=Zn(await Y.get(le.id)),Se["power"+Ue]=de?Zn(0):he.power,de&&v.push(()=>Se["power"+Ue].value=he.power.value*(n.get(de)?.open??0)),ce+=`uniform sampler2D mapGI${Ue}; uniform float power${Ue};
`,de||a||s.capabilities.maxTextures<20?ee+=`+power${Ue}*decodeGI(mapGI${Ue})`:(ce+=`uniform sampler2D lampProbe${Ue};
`,ge+=`+(power${Ue}>.001?power${Ue}*textureCubeUV(lampProbe${Ue},projected,roughness).rgb:vec3(0.))`),oe+=`+(power${Ue}>.001?power${Ue}*decodeGI(mapGI${Ue}):vec3(0.))`}await H;let Ee=l[C.id];O.forEach(({f:he},le)=>{Ee.fixtures[he.id]&&(Se["lampProbe"+le]=Zn(Ee.fixtures[he.id]))});let F=`vec3 projected=boxRay(reflectVec,${Ee.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);`;for(let[he,le]of t.props.filter(de=>de.rooms?.includes(C.id)).entries()){let de=l[le.rooms.find(te=>te!==C.id)];if(!de||he+O.length+Ee.local.length+Object.keys(Ee.fixtures).length+8>=s.capabilities.maxTextures)continue;let Ue=dv(le.pivot).add(new V(le.leaf[0],0,le.leaf[1]).multiplyScalar(.5));ce+=`uniform sampler2D neighbor${he}; uniform float opened${he};
`,Se["neighbor"+he]=Zn(de.map??l[C.id].map),de.map||de.waiters.push(Se["neighbor"+he]),Se["opened"+he]=Zn(0),v.push(()=>Se["opened"+he].value=n.get(le.id)?.open??0),F+=`if(opened${he}>.001 && distance(worldAt.xz,${gs(Ue.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${he},boxRay(reflectVec,${de.args}),roughness),.5*opened${he}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${gs(Ue.toArray())}.xz))));`}for(let[he,{map:le,spec:de}]of l[C.id].local.entries()){let Ue=gs(de.center),te=de.radius.toFixed(5);ce+=`uniform sampler2D local${he};
`,Se["local"+he]=Zn(le);let A=de.min&&de.max?`boxRay(reflectVec,${gs(de.min)},${gs(de.max)},${Ue})`:"reflectVec";F+=`result=mix(result,textureCubeUV(local${he},${A},roughness),
        1.-smoothstep(.45*${te},${te},distance(worldAt,${Ue})));`}let Q=C.windows.map(he=>`aperture(${gs(he.center)},${gs(he.normal)},vec2(${he.size.map(le=>(le/2).toFixed(6)).join(",")}))`).join("+")||"0.";ce+=`vec3 decodeGI(sampler2D tex);
`;let J=et.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;",F+`return envMapIntensity*(result.rgb*reflection*${X}*mix(.23,1.,smoothstep(.02,.85,dot(decodeGI(dayGI),vec3(.3333)))) + (${ee})*(.22+.28*roughness) + (${ge}));`),se=/^(upholstery_|wool_felt|velvet_nap|cotton_bands|linen_arcs|pillow_)/;if(L&&C.id==="nyc_living_room"){let he=new Map;E.traverse(le=>{let de=le.material?.map;de&&se.test(de.name)&&he.set(de.name,de)});for(let le of k.json.images){let de=le.name,Ue=he.get(de);if(!Ue)continue;let te=await B(new URL("assets/"+le.uri+"?v=25",location.href).href,!0);te.name=de,te.colorSpace=Ue.colorSpace,te.flipY=!1,te.wrapS=Ue.wrapS,te.wrapT=Ue.wrapT,he.set(de,te)}E.traverse(le=>{let de=le.material?.map;de&&he.has(de.name)&&(le.material.map=he.get(de.name))})}let ye=et.lights_fragment_begin.replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint;").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${X}*min(1.,${Q});`);E.traverse(he=>{if(!he.isMesh||he.userData.exterior)return;he.castShadow=he.receiveShadow=!0;let le=he.material,de=le.userData,Ue=de.optical;if(he.userData.room=C.id,Ue==="WindowPane"){if(he.castShadow=he.receiveShadow=!1,he.userData.exterior=!0,t.exterior)he.visible=!1;else{let me=new ze().fromArray(de.radiance);he.material=new tn({side:nn}),v.push(()=>he.material.color.copy(me).multiply(b.value).multiplyScalar(Math.min(1,b.value.g*1.9)))}return}(Ue==="PanelTV"||Ue==="Mirror")&&(he.userData.reflectionPanel=Ue==="PanelTV"?"tv":de.sourceName);let te=he.userData.part||he.parent.userData.part,A={musicDoor:.105,officeDoor:.42}[te]??1,y=Ue==="MuseumGlass",N=Ue==="ClearGlass",W=he.material=new vn;W.name=le.name,W.userData=de,W.ior=de.eta??1.5;let Z=de.coatRough>=0;if(W.clearcoat=Z?1:0,W.clearcoatRoughness=Z?de.coatRough:0,W.specularIntensity=Z?2*de.specLevel:1,de.sheenWeight&&(W.sheen=de.sheenWeight,W.sheenRoughness=de.sheenRoughness,W.sheenColor.setRGB(1,1,1)),de.gain&&le.map){W.map=le.map,W.color.fromArray(de.gain);let me={Parquet:Ue==="SatinFloor"?[1,1,1]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]};if(C.id==="nyc_living_room"){let ue={velvet_nap:[[.7,.89,1.14],[.07,.115,.19],1.28],wool_felt:[[.68,.78,.89],[.31,.4,.5],1.42],upholstery_wool_tweed:[[.64,.74,.83],[.39,.47,.56],1.43],pillow_white_scandi:[[.96,.97,.99],[.55,.55,.55],1.43],pillow_dark_mcm:[[.92,.95,1],[.42,.42,.46],1.43],cotton_bands:[[.95,.98,1],[.56,.55,.51],1.43],linen_arcs:[[.88,.94,1],[.44,.47,.5],1.43],Stripe:[[.81,.88,.98],[.44,.49,.56],1.43]}[W.map.name];ue&&(W.color.multiply(new ze(...ue[0])),W.sheenColor.fromArray(ue[1]),W.ior=ue[2])}let _e=me[W.map.name];_e&&W.color.multiply(new ze(..._e)),de.bumpHeight&&(!a||C.id==="nyc_living_room"&&(se.test(le.map.name)||le.map.name==="Stripe")&&s.capabilities.maxTextures>=20)&&(W.bumpMap=le.map,W.bumpScale=de.bumpHeight)}le.emissive&&(W.emissive.copy(le.emissive),W.emissiveMap=le.emissiveMap,W.emissiveIntensity=le.emissiveIntensity);for(let me of Object.values(W))me?.isTexture&&!D.has(me)&&D.set(me,me.name==="vintage_globe_atlas"?"base":"detail");de.weave&&(W.defines.USE_UV="",W.transparent=!0,W.depthWrite=!1,he.castShadow=!1),y&&(he.userData.glass=!0,he.castShadow=!1,W.transparent=!0,W.depthWrite=!1,W.polygonOffset=!0,W.polygonOffsetFactor=W.polygonOffsetUnits=-1,W.opacity=.048),N&&(he.userData.glass=!0,he.castShadow=!1,W.transmission=de.transmissionWeight,W.thickness=.004);let K=O.find(me=>me.f.emitters.includes(de.sourceName||W.name));K&&(W.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:3.8}[W.name]??K.f.glow??3,K.bulbs.push(W),W.emissive.getHex()||W.emissive.set(K.f.color)),W.side=de.sheet||de.weave||N||y||Ue==="Evergreen"?nn:ln,W.envMap=l[C.id].map,W.envMapIntensity=(C.reflection??1)*(Ue==="SatinFloor"?.36:W.map?.name==="Parquet"?.91:1),W.lightMap=re;let Re=W.map?.name==="Tabriz",pe=C.id==="nyc_living_room"&&W.map?.name==="upholstery_oatmeal_linen";W.customProgramCacheKey=()=>pe+"/"+Re+"/"+C.id+"/"+Ue+"/"+Z+"/"+(de.weave??"")+"/"+!!de.modulated+"/"+A,W.onBeforeCompile=me=>{if(Object.assign(me.uniforms,Se),me.vertexShader=`varying vec3 worldAt;
`+me.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),de.weave){let[_e,ue]=de.weave.map(ve=>ve.toFixed(7));me.fragmentShader=me.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${_e},${ue})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}me.fragmentShader=ce+me.fragmentShader.replace("#include <envmap_physical_pars_fragment>",pv+J).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${pe?"if(vMapUv.y < -15.) discard;":""}
                ${Re?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${de.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${Ue==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",et.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.r;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",et.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",Z?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",ye).replace("#include <lights_fragment_maps>",et.lights_fragment_maps.slice(et.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
               vec3 dayBounce=decodeGI(dayGI);
               ${G}
               vec3 bakedIrradiance=${A.toFixed(4)}*${X}*${U}*tint*dayBounce${oe};
               ${Ue==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`)}}),E.traverse(he=>{he.userData.reflectionPanel&&e.registerPanel(he)}),r(D);for(let he of D.keys())await new Promise(requestAnimationFrame),s.initTexture(he);L?.terminate()}let M=Object.values(d),T,R=wh(t.time,t.day).auto,P=()=>Ve.clamp(R*5,.15,1);function w(C){let E=d[C],k=(E.override??(C==="xmas"?P():R))>=.1;E.override=k?0:R>=.1?null:Sh}function S(C,E){if(C!==T){let k=wh(C,t.day);T=C,R=k.auto,m.value.copy(k.direction),b.value.copy(k.tint),p.position.copy(p.target.position).addScaledVector(k.direction,2*g),p.color.copy(k.sun),p.intensity=k.strength,i.background=k.sky,x.value.copy(k.tint).multiplyScalar(k.reflection),t.exterior?.update?.(C,k.direction,k.sky,k.tint),s.toneMappingExposure=k.exposure,s.shadowMap.needsUpdate=!0}for(let k of M){k.power.value=Ve.damp(k.power.value,k.override??(k.f.id==="xmas"?P():k.f.id==="gallery"?Math.min(.2,R):R),9,E),k.point.intensity=k.power.value*k.f.intensity;for(let L of k.bulbs)L.emissiveIntensity=k.power.value*L.userData.ratedGlow}for(let k of v)k()}return{patch:_,update:S,toggle:w,fixtures:d}}var Th=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],mv=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],gv={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},kM=Th.map(i=>i.name),na=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Ap=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ep(i,e,t,n,s){let r=new Map;for(let g of mv){let b;for(let[m,d,v]of g){r.has(m)||r.set(m,{id:m,x:d,z:v,edges:[]});let x=r.get(m);if(b){let _=gv[b.id+" "+m]||(b.id==="musicDoor"&&m==="music"?"musicDoor":void 0);b.edges.push({node:x,gate:_}),x.edges.push({node:b,gate:_})}b=x}}let o=[],a=0,c=0,l=0;function h(){o=[],a=c=l=0}function f(g){let b=Math.ceil(na(i,g)/.028);for(let m=1;m<=b;m++)if(!e({x:Ve.lerp(i.x,g.x,m/b),z:Ve.lerp(i.z,g.z,m/b)}))return!1;return!0}function u(g){h();let m=Array.from(r.values()).sort((v,x)=>na(i,v)-na(i,x)).find(f);if(!m)return!1;o.push({node:m});let d=g===void 0?[0,1,2,4,3,0]:[g];for(let v of d){let x=r.get(Th[v].at),_=[{node:m,route:[]}],M=new Set([m]);for(let{node:T,route:R}of _){if(T===x){o.push(...R);for(let[P,w,S]of Th[v].views)o.push({yaw:P,pitch:w,time:S});v===2&&o.push({node:r.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:x}),v===4&&o.push({node:r.get("officeTurn")},{node:r.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:r.get("officeTurn")},{node:x}),v===1&&o.push({node:r.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:x}),m=x;break}for(let P of T.edges)M.has(P.node)||(M.add(P.node),_.push({node:P.node,route:[...R,P]}))}}return!0}function p(g,b,m,d){let v=o[0],{node:x,gate:_}=v;if(!x){let S=Ap(v.yaw-b);return b+=Ve.clamp(S*(1-Math.exp(-2.4*g)),-1.65*g,1.65*g),m=Ve.damp(m,v.pitch,3,g),Math.abs(S)<.5&&(c+=g),c>=v.time&&(c=0,o.shift()),[b,m]}let M=na(i,x);if(M<.007)return o.shift(),[b,m];let T=x.x-i.x,R=x.z-i.z,P=Ap(Math.atan2(-T,-R)-b);if(b+=Ve.clamp(P*(1-Math.exp(-4*g)),-2.15*g,2.15*g),m=Ve.damp(m,-.125,3,g),_){let S=t.get(_);if(!S||S.p.rooms.some(C=>!s.has(C)))return[b,m];if(S.target||n(S.p),S.open<.965)return[b,m]}a=Ve.damp(a,Math.max(0,Math.cos(P))*1.32,6,g);let w=Math.min(a*g,M);return d(T/M*w,R/M*w),w>.001&&na(i,x)>M-1e-4?l+=g:l=0,l>.5&&h(),[b,m]}return{start:u,update:p,cancel:h,get active(){return o.length>0}}}function Rp(i,e){return ia(i[0],i[1],e)}function ia(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[c,l]=t[r];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function ci(i,e){for(let t of i.rooms)for(let n of t.walk)if(ia(e.x,e.z,n))return t;for(let t of i.props){if(!t.rooms||!ia(e.x,e.z,t.corridor))continue;let n=t.leaf[0]*(e.z-t.pivot[2])-t.leaf[1]*(e.x-t.pivot[0]),s;for(let a of i.rooms)a.id===t.rooms[1]&&(s=a.probe);let r=s&&t.leaf[0]*(s[2]-t.pivot[2])-t.leaf[1]*(s[0]-t.pivot[0]),o=t.rooms[n*r>0?1:0];for(let a of i.rooms)if(a.id===o)return a}for(let t of i.seats)if(Math.hypot(t.eye[0]-e.x,t.eye[2]-e.z)<.45){for(let n of i.rooms)if(n.id===t.room)return n}}function Cp(i,e,t,n,s,r,o){let a=new V(...t.start),c=new Set,l=t.props.filter(G=>G.leaf),h=t.radius??.16,f=t.yaw??0,u=-.185,p=2,g=0,b=0,m=null,d=null,v=new V,x=new V,_={x:0,z:0,u:0,v:0,distance(G){let{x:oe,z:ee,u:ge,v:Ee}=this,F=Ve.clamp(((G.x-oe)*ge+(G.z-ee)*Ee)/(ge*ge+Ee*Ee),0,1);return Math.hypot(G.x-oe-F*ge,G.z-ee-F*Ee)}};function M(G,oe){let[ee,,ge]=G.pivot,[Ee,F]=G.leaf,Q=G.angle*oe,J=Math.cos(Q),se=Math.sin(Q),ye=Ee*J+F*se,he=F*J-Ee*se;return _.x=ee,_.z=ge,_.u=ye,_.v=he,_}function T(G,oe=!1){let ee=!1;for(let ge of t.rooms){if(!ee&&o.has(ge.id)){for(let Ee of ge.walk)if(ia(G.x,G.z,Ee)){ee=!0;break}}if(ge.walkExclusions){for(let Ee of ge.walkExclusions)if(Math.hypot(G.x-Ee[0],G.z-Ee[1])<Ee[2]+h)return!1}}for(let ge of l)if(!ee&&n.has(ge.id)&&o.has(ge.rooms[0])&&o.has(ge.rooms[1])&&ia(G.x,G.z,ge.corridor)&&(ee=!0),oe){if(Math.hypot(G.x-ge.pivot[0],G.z-ge.pivot[2])<=Math.hypot(...ge.leaf)+h)return!1}else if(M(ge,n.get(ge.id)?.value??0).distance(G)<=h)return!1;return ee}function R(G,oe){return x.set(a.x+G,a.y,a.z+oe),T(x)?(a.copy(x),!0):!1}function P(G,oe){let ee=Math.ceil(Math.hypot(G,oe)/(.4*h));if(ee){G/=ee,oe/=ee;for(let ge=0;ge<ee;ge++)if(!(R(G,oe)||G&&R(G,0)||oe&&R(0,oe)))for(let Ee of l){let F=M(Ee,n.get(Ee.id)?.value??0),{u:Q,v:J}=F,se=(G*Q+oe*J)/(Q*Q+J*J);if(F.distance(a)<h*1.6&&R(Q*se,J*se))break}}}let w="walk",S,C,E,k=!0,L=e.fov;function B(){e.fov=L=Ve.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}B(),addEventListener("resize",B);function O(G){E=null,L=Ve.clamp(L+.035*G,29,85)}let D=Ep(a,T,n,G=>C(G,!0),o);function z(G,oe){(G!==w||G==="tour")&&(c.clear(),D.cancel(),w=G,E=null,w!=="free"&&B(),S=w==="tour"?{index:oe}:null,w!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function H(){E=null,w==="tour"&&z("walk")}function Y(G){if(G&&H(),d||(m&&(G=null),!G&&!m))return;let oe=new V(...(G??m).exitPos);if(!T(oe,!0))throw Error("Seat exit intersects a wall or door sweep");let ee=G??m;r(G?ee.clip:ee.standClip,n.get(ee.id).group,ee),b=0,d={from:a.clone(),to:G?new V(...G.eye):oe,t:0,target:G,yaw:f,pitch:u},m=G??m}let re=1;function we(G,oe,ee=re){if(d)return;(G||oe)&&H(),f-=G*ee;let ge=w==="free"?1.45:1.25;u=Ve.clamp(u-oe*ee,-ge,ge),m&&(f=Ve.clamp(f,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{p=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",G=>{if(document.pointerLockElement!==i)return;if(p>0){p--;return}let{movementX:oe,movementY:ee}=G;!Number.isFinite(oe+ee)||Math.max(Math.abs(oe),Math.abs(ee))>120||we(Ve.clamp(oe,-60,60)*.0018,Ve.clamp(ee,-60,60)*.0018)}),addEventListener("keydown",G=>{G.ctrlKey||G.altKey||G.metaKey||G.code==="Space"&&G.target.matches?.("input,button")||G.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(G.code)&&(G.target.matches?.("input,select,[role=slider]")||(m?(G.preventDefault(),G.repeat||Y(null)):G.code!=="Space"&&w!=="free"&&(G.preventDefault(),c.add(G.code))))}),addEventListener("keyup",G=>c.delete(G.code)),addEventListener("blur",()=>c.clear());function Le(G,oe,ee,ge){let[Ee,F]=G.leaf,Q=Math.hypot(Ee,F);if(G.id==="musicDoor"&&ee>oe&&oe<.01&&a.z>1.05&&a.z<1.71&&a.x>-5.65&&a.x<-4.9)return P(-Math.min(1.18*ge,Math.max(0,a.x+5.67)),Ve.clamp(1.46-a.z,-ge,ge)),!1;if(Math.hypot(a.x-G.pivot[0],a.z-G.pivot[2])>Q+h)return!0;let J=Math.ceil(Math.abs(ee-oe)*Q*Math.abs(G.angle)/.04);for(let se=1;se<=J;se++)if(!(M(G,Ve.lerp(oe,ee,se/J)).distance(a)>h)){if(ee>oe&&!m&&!d){let he=Math.sign(G.angle)*ge*1.08/Q,le=n.get(G.id);le.value=oe;let de=a.x,Ue=a.z;P(F*he,-Ee*he),de===a.x&&Ue===a.z&&P(Ee*Math.abs(he),F*Math.abs(he)),le.value=ee}return!1}return!0}let Se=(G,oe)=>Number(c.has(G)||c.has(oe));function ce(G,oe){let ee=oe.x+Se("KeyD","ArrowRight")-Se("KeyA","ArrowLeft"),ge=oe.z+Se("KeyS","ArrowDown")-Se("KeyW","ArrowUp");if((ee||ge)&&H(),S&&!d&&(m?Y(null):(D.start(S.index)||z("walk"),S=null)),E){let J=E;J.t=Math.min(1,J.t+G/1.65);let se=Ve.smoothstep(J.t,0,1);a.lerpVectors(J.from,J.to,se),f=J.yaw+J.delta*se,u=Ve.lerp(J.pitch,J.endPitch,se),J.t===1&&(E=null)}else if(d){let J=d;J.t=Math.min(1,J.t+G/.65);let se=Ve.smoothstep(J.t,0,1);if(a.lerpVectors(J.from,J.to,se),u=Ve.lerp(J.pitch,-.12,se),J.target){let ye=J.target.yaw-J.yaw;f=J.yaw+Math.atan2(Math.sin(ye),Math.cos(ye))*se}J.t===1&&(m=J.target,m&&(f=m.yaw),d=null)}else if(m)(ee||ge)&&Y(null);else{let J=v.copy(a),se=G*1.28/Math.max(1,Math.hypot(ee,ge));if(D.active){let de=D.update(G,f,u,P);f=de[0],u=de[1],D.active||z("walk")}else w==="walk"&&P((Math.cos(f)*ee+Math.sin(f)*ge)*se,(Math.cos(f)*ge-Math.sin(f)*ee)*se);let ye=J.distanceTo(a),he=G?Math.min(1,ye/(1.28*G)):0;g+=Math.PI*1.85*he*G;let le=ci(t,a);a.y=(le?.floor??0)+t.eye,ye&&s(a,le,ye),b=k?Ve.damp(b,he,11,G):0}let Ee=Math.sin(g)*b;e.position.copy(a),e.position.x+=.005*Ee*Math.cos(f),e.position.z-=.005*Ee*Math.sin(f),e.position.y+=.015*b*Math.sin(2*g);let F=w==="free"&&!E&&!d?1-Math.exp(-12*G):1,Q=f-e.rotation.y;e.rotation.set(Ve.lerp(e.rotation.x,u,F),e.rotation.y+Math.atan2(Math.sin(Q),Math.cos(Q))*F,.0035*Ee,"YXZ"),e.fov!==L&&(e.fov=Ve.damp(e.fov,L,12,G),Math.abs(e.fov-L)<.001&&(e.fov=L),e.updateProjectionMatrix()),e.updateMatrixWorld()}function X({position:G,yaw:oe,pitch:ee}){let ge=new V(...G),Ee=a.distanceTo(ge),F=!m&&Ee<2.6&&ci(t,a)===ci(t,ge);for(let J=.05;F&&J<Ee;J+=.05)F=T(a.clone().lerp(ge,J/Ee));let Q=w;if(!F){U(G,oe,ee),e.rotation.set(ee,oe,0,"YXZ"),Q==="free"&&z("free");return}H(),c.clear(),b=0,E={from:a.clone(),to:ge,yaw:f,pitch:u,endPitch:ee,delta:Math.atan2(Math.sin(oe-f),Math.cos(oe-f)),t:0}}function U(G,oe=0,ee=0){z("walk"),E=null,a.fromArray(G),f=oe,u=ee,m=d=null,b=0,c.clear()}return{keys:c,turn:we,zoom:O,viewpoint:X,get fov(){return L},get bob(){return k},set bob(G){k=G,G||(b=0)},get sensitivity(){return re},get standing(){return d?.target===null},set sensitivity(G){re=G},move:P,allowed:T,clearSwing:Le,sit:Y,update:ce,pos:a,place:U,get mode(){return w},get touring(){return w==="tour"},setMode:z,interrupt:H,onDoor(G){C=G},get pitch(){return u},get yaw(){return f},get seat(){return m},get moving(){return!!d}}}var Ip=new Uint16Array(32);for(let i=0;i<32;i++)for(let e=0;e<5;e++)Ip[i]|=(i>>e&1)<<3*e;var Pp=()=>new Promise(requestAnimationFrame);async function Ah(i,e,t=i.geometry){let n=t.attributes.position,s=t.index;t.boundingBox||t.computeBoundingBox();let r=(s?.count??n.count)/3,o={mesh:i,box:t.boundingBox,ix:s?.array,pos:n,order:null,tree:null,count:r};if(r<96)return o;let a=new V,c=t.boundingBox.getSize(new V),l=t.boundingBox.min,h=new Uint16Array(r),f=new Uint32Array(32768),u=new Uint32Array(r),p=(b,m,d)=>Ip[Math.min(31,Math.max(0,(b/3-m)*32/(d||1)|0))];for(let b=0;b<r;b++){let m=b*3,d=s?s.getX(m):m,v=s?s.getX(m+1):m+1,x=s?s.getX(m+2):m+2,_=p(n.getX(d)+n.getX(v)+n.getX(x),l.x,c.x)|p(n.getY(d)+n.getY(v)+n.getY(x),l.y,c.y)<<1|p(n.getZ(d)+n.getZ(v)+n.getZ(x),l.z,c.z)<<2;h[b]=_,f[_]++,!(b&2047)&&performance.now()>e.until&&(await Pp(),e.until=performance.now()+4)}for(let b=0,m=0;b<f.length;b++){let d=f[b];f[b]=m,m+=d}for(let b=0;b<r;b++)u[f[h[b]]++]=3*b;o.order=u;let g=[];for(let b=0;b<r;b+=32){let m=Math.min(b+32,r),d=new St;for(let v=b;v<m;v++)for(let x=0;x<3;x++){let _=u[v]+x;d.expandByPoint(a.fromBufferAttribute(n,s?s.getX(_):_))}g.push({box:d,start:b,end:m,children:null}),!(b&1023)&&performance.now()>e.until&&(await Pp(),e.until=performance.now()+4)}for(;g.length>1;){let b=[];for(let m=0;m<g.length;m+=8){let d=g.slice(m,m+8),v=new St;for(let x of d)v.union(x.box);b.push({box:v,start:0,end:0,children:d})}g=b}return o.tree=g[0],o}function Dp(i){let e=new pi,t=new Xe,n=new V,s=new V,r=new V,o=new V,a=new V,c={action:null,uv:new je,point:new V,distance:1/0},l,h,f;function u(b,m){let{mesh:d,pos:v,ix:x,order:_,action:M}=h;for(let T=b;T<m;T++){let R=_?_[T]:3*T,P=x?x[R]:R,w=x?x[R+1]:R+1,S=x?x[R+2]:R+2;if(n.fromBufferAttribute(v,P),s.fromBufferAttribute(v,w),r.fromBufferAttribute(v,S),!e.intersectTriangle(n,s,r,d.material.side===ln,o))continue;let C=e.origin.distanceTo(o);if(!(C>=l)){if(f)return!0;if(l=c.distance=C,c.action=M,c.point.copy(o).applyMatrix4(d.matrixWorld),M.kind==="screen"){let E=d.geometry.attributes.uv;fi.getBarycoord(o,n,s,r,a),c.uv.set(E.getX(P)*a.x+E.getX(w)*a.y+E.getX(S)*a.z,E.getY(P)*a.x+E.getY(w)*a.y+E.getY(S)*a.z)}}}return!1}function p(b){if(!e.intersectsBox(b.box))return!1;if(!b.children)return u(b.start,b.end);for(let m=0;m<b.children.length;m++)if(p(b.children[m]))return!0;return!1}function g(b){for(let m=0;m<b.length;m++){h=b[m];let d=h.mesh;if(h.high?.pos===d.geometry.attributes.position&&(h=h.high),!!d.visible&&(h.action&&d.updateWorldMatrix(!0,!1),e.copy(i.ray).applyMatrix4(t.copy(d.matrixWorld).invert()),!!e.intersectsBox(h.box)&&(h.tree?p(h.tree):u(0,h.count))))return!0}return!1}return(b,m)=>{if(l=i.far,c.action=null,f=!1,g(b),!!c.action){f=!0,l-=.001;for(let d=0;d<m.length;d++){let v=m[d];if(i.ray.intersectsBox(v.bounds)&&g(v.fixed))return}return c}}}function Lp(i,e,t,n,s,r,o,a,c,l){let h=new Bs;h.far=n.reach??3;let f=[],u=[],p=Dp(h),g=new je,b=new V,m=new V,d=new V,v=[0,1,0],x=new WeakMap,_=!1,M,T;async function R(D,z){_=!1;let H=[];z.traverse(Se=>{Se.isMesh&&!Se.userData.exterior&&!Se.userData.glass&&H.push(Se)});for(let Se of[...n.props,...n.seats]){if(Se.room!==D)continue;let ce=new wn;ce.position.fromArray(Se.pivot??Se.eye),e.add(ce);let X=[];if(e.traverse(G=>{G.userData.part===Se.id&&X.push(G)}),!X.length)throw Error("Missing part "+Se.id);for(let G of X)ce.attach(G);ce.userData.action=Se;let U=Se.defaultOpen?1:0;U&&(ce.rotation.y=Se.angle),s.set(Se.id,{group:ce,p:Se,value:U,velocity:0,target:U,open:U})}e.updateMatrixWorld();let Y=[],re=new St,we=new St,Le={until:performance.now()+4};for(let Se of H){let ce=Se;for(;ce&&!ce.userData.action;)ce=ce.parent;let X=await Ah(Se,Le);if(x.set(Se,X),ce){let U=X.action=ce.userData.action;if(f.push(X),!U.pickResult){let G=U.rooms?U.id.replace("Door"," door"):U.label?.toLowerCase();Object.defineProperty(U,"pickResult",{value:{...U,openLabel:"Open "+G,closeLabel:"Close "+G}})}}else Y.push(X),re.union(we.copy(X.box).applyMatrix4(Se.matrixWorld));performance.now()>Le.until&&(await new Promise(requestAnimationFrame),Le.until=performance.now()+4)}u.push({fixed:Y,bounds:re}),_=!1}async function P(D,z){let H={until:performance.now()+3};for(let Y=0;Y<D.length;Y++){let re=x.get(D[Y]);if(!re)continue;let we=await Ah(D[Y],H,z[Y]);we.action=re.action,re.high=we}}function w(){_=!1,C=-1/0}function S(D=innerWidth/2,z=innerHeight/2){if(h.setFromCamera(g.set(D/innerWidth*2-1,1-z/innerHeight*2),t),_&&b.equals(h.ray.origin)&&m.equals(h.ray.direction))return M;_=!0,b.copy(h.ray.origin),m.copy(h.ray.direction);let H=p(f,u);if(!H)return M=void 0;let Y=H.action,re=Y.pickResult;if(re.kind==="screen"&&(re.uv=H.uv),re.kind==="piano"&&(re.hit=H.point),re.rooms||re.kind==="cabinet"||re.kind==="drawer"){let we=re.rooms&&(!c.has(re.rooms[0])||!c.has(re.rooms[1]));re.label=we?"Opening soon\u2026":s.get(re.id).target?re.closeLabel:re.openLabel}return M=re}let C=-1/0,E;function k(D,z){let H=performance.now();return H-C>=50&&(C=H,E=S(D,z)),E}function L(D,z=!1){if(!D)return;if(z||o.interrupt(),_=!1,D.kind==="screen")return l.interact(D.id,D.uv);if(D.kind==="piano"){let[Y,re]=D.keyRange,we=60;if(D.hit&&D.hit.y<.79&&D.hit.y>.62){let Le=Ve.clamp((D.hit.z-Y)/(re-Y)*52,0,51.99),Se=Math.floor(Le);if(we=21+12*Math.floor(Se/7)+[0,2,3,5,7,8,10][Se%7],D.hit.y>.694){let ce=Math.round(Le),X=[0,2,3,5,7,8,10][(ce+6)%7];ce>0&&ce<52&&![2,7].includes(X)&&(we=22+12*Math.floor((ce-1)/7)+X)}}T?T(we):a.piano(we,.8);return}let H=s.get(D.id);if(D.eye)return o.sit(D);if(!D.rooms?.some(Y=>!c.has(Y))){if(D.kind==="player")return a.onMusicControl("toggle");D.fixture?r.toggle(D.fixture):H.target=1-H.target,a.onInteract(!H.target&&D.closeClip?D.closeClip:D.clip,H.group,D)}}function B(D){let z=!1;for(let H of s.values()){let{p:Y,group:re}=H;if(Y.eye||Y.kind==="player"&&!Y.speed)continue;Y.kind==="player"&&(H.target=Number(a.musicState().playing));let we=H.value;if(Y.fixture&&(H.target=r.fixtures[Y.fixture].power.value),Y.kind==="motor"||Y.kind==="player")H.velocity=Ve.damp(H.velocity,H.target*Y.speed,H.target?3:1.5,D),Math.abs(H.velocity)<.001&&!H.target&&(H.velocity=0),H.value+=H.velocity*D,Y.kind==="motor"&&a.motor(Y,re,Math.abs(H.velocity/Y.speed));else{let Le=Y.frequency??9,Se=Math.exp(-Le*D),ce=H.value-H.target,X=H.velocity+Le*ce;H.value=Ve.clamp(H.target+(ce+X*D)*Se,0,1),H.velocity=(H.velocity-Le*X*D)*Se,Math.abs(H.value-H.target)+Math.abs(H.velocity)<1e-4&&(H.value=H.target,H.velocity=0),Y.rooms&&!o.clearSwing(Y,we,H.value,D)&&(H.value=we,H.velocity=0,H.target||(H.target=1)),H.open=Math.sin(Math.min(Math.PI/2,Math.abs(H.value*(Y.angle??Math.PI/2))))}Math.abs(we-H.value)<1e-7||(z=!0,Y.rooms&&a.onDoorAngle(Y.id,Y.angle*H.value),Y.displacement?re.position.fromArray(Y.pivot).addScaledVector(d.fromArray(Y.displacement),H.value):re.setRotationFromAxisAngle(d.fromArray(Y.axis??v),H.value*(Y.angle??1)),!H.velocity&&we!==H.target&&a.onInteract(Y.stopClip,re,Y))}return z&&(_=!1),z}o.onDoor(L),i.addEventListener("wheel",D=>{o.mode==="free"&&(D.preventDefault(),o.zoom(D.deltaY))},{passive:!1});let O;return i.addEventListener("pointerdown",D=>{if(!(D.pointerType!=="mouse"||D.button!==0)){if(o.interrupt(),document.pointerLockElement===i)return L(S());O={x:D.clientX,y:D.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(D.pointerId)}}),i.addEventListener("pointermove",D=>{if(!O)return;let z=D.clientX-O.x,H=D.clientY-O.y;!O.moved&&Math.hypot(z,H)<5||(O.moved=!0,o.turn(z-O.dx,H-O.dy,.0028*o.fov/60),O.dx=z,O.dy=H)}),i.addEventListener("pointerup",D=>{if(!O||D.pointerType!=="mouse"||D.button!==0)return;let z=!O.moved&&Math.hypot(D.clientX-O.x,D.clientY-O.y)<5;if(O=null,!z)return;let H=S(D.clientX,D.clientY);H?L(H):o.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{O=null}),i.addEventListener("pointercancel",()=>{O=null}),document.addEventListener("pointerlockchange",()=>{O=null}),{register:R,indexHigh:P,invalidatePick:w,activate:L,pick:S,hover:k,update:B,onPiano(D){T=D}}}function bv(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let s=n.shift(),r=t.get(s);for(let{p:o,open:a}of i.values()){if(!o.rooms?.includes(s))continue;let c=o.rooms.find(u=>u!==s),l=r.hops+1,h=l===1?a:.2*(r.through+a)+.6*r.through*a,f=l===1?.3+.38*a:(.18+.24*h)*.6**(l-2);f>(t.get(c)?.gain??0)&&(t.set(c,{gain:f,through:h,hops:l}),n.push(c))}}return t}function Up(i,e,t){let{clips:n,ir:s,stride:r,player:o,playlist:a}=i.audio,c=i.props.find(j=>j.kind==="piano"),l=i.props.find(j=>j.id==="vinyl"),h={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},f=.8,u=.72,p=1,g=i.audio.ambience?.accents,b=[],m=[],d,v,x,_=0,M=new Map,T=new Map,R=new Set,P=new Map,w=[],S=[],C=new V(...i.start),E,k,L,B,O,D,z,H,Y,re,we=ci(i,C).irSends,Le=0,Se=!1,ce=0,X=i.time,U=i.audio.musicVolume,G=0,oe=!1,ee=0,ge=0,Ee,F;function Q(){for(;Le<(t?2:4)&&w.length;){let{url:j,request:ne,buf:Me,resolve:be,reject:ke}=w.shift();if(M.get(j)!==ne){be();continue}Le++,new Promise((Te,Je)=>E.decodeAudioData(Me.slice(0),Te,Je)).then(be,ke).finally(()=>{Le--,Q()})}}function J(j,ne=!0){if(!M.has(j)){let Me=fetch(j).then(be=>{if(!be.ok)throw Error(be.statusText);return be.arrayBuffer()}).then(be=>new Promise((ke,Te)=>{let Je={url:j,request:Me,buf:be,resolve:ke,reject:Te};ne?w.unshift(Je):w.push(Je),Q()})).catch(be=>{M.get(j)===Me&&(S.push(j+": "+be),M.delete(j))});M.set(j,Me)}return M.get(j)}function se(){!document.hidden&&["suspended","interrupted"].includes(E.state)&&E.resume().catch(()=>{})}function ye(j){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!z&&["touchstart","touchend","click"].includes(j.type))try{z=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),z.setAttribute("playsinline",""),z.play()?.catch(()=>{z=null})}catch{}if(E?.state!=="running")try{let ne=window.AudioContext||window.webkitAudioContext;E??=new ne({latencyHint:"interactive"}),E.resume().catch(()=>{});let Me=E.createBufferSource();if(Me.buffer=E.createBuffer(1,1,E.sampleRate),Me.connect(E.destination),Me.start(),k)return;E.addEventListener("statechange",se),document.addEventListener("visibilitychange",se),k=E.createGain(),k.gain.value=Se?0:u,d=E.createGain(),d.gain.value=p,d.connect(k),L=E.createAnalyser(),k.connect(L).connect(E.destination),B=E.createConvolver(),B.connect(k),O=E.createBiquadFilter(),O.type="lowpass",O.frequency.value=4500,O.connect(B),D=E.createDelay(.1),D.delayTime.value=.018;let be=E.createBiquadFilter();be.type="highshelf",be.frequency.value=3800,be.gain.value=-3,D.connect(be).connect(B),J(s).then(ke=>{ke&&(B.buffer=ke)});for(let[ke,Te]of Object.entries(n))Te.forEach((Je,Ye)=>J(Je,Ye<2&&["wood","tile","rug","hammer"].includes(ke)));A()}catch(ne){S.push(String(ne))}}for(let j of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(j,ye,{capture:!0,passive:!0});let he=new V,le=new V,de=new V;function Ue(j,ne=!1){let{group:Me,anchor:be,pan:ke,lp:Te,hp:Je,level:Ye,foot:ft,key:Mt,send:wt}=j,jt=Me?Me.localToWorld(he.copy(be)):be,Dt=ft?Y:j.room??ci(i,jt)?.id;H??=bv(e,Y);let{gain:Tt,through:Pt,hops:Yt}=H.get(Dt)??{gain:.12,through:0,hops:2},Qt=C.distanceTo(jt),Cn=Ve.clamp((Qt-1)/4.5,0,1),pn=E.currentTime;ke.positionX.value=jt.x,ke.positionY.value=jt.y,ke.positionZ.value=jt.z;let $n=Yt===0?18e3-6e3*Cn:Yt===1?900+3300*Pt:520+1080*Pt,xs=Yt===0?32+38*Cn:Yt===1?65+10*Cn+10*(1-Pt):105+10*Cn+15*(1-Pt),vs=Tt*j.volume;if(j.platter&&($n=Math.min($n,670)),j.window&&($n=Yt?420+240*Pt:1050-300*Cn,j.trim.gain.setTargetAtTime(Mt==="exterior_day"?1-X:X,pn,.15)),j.detail&&(vs*=1-Ve.smoothstep(Qt,.6,2.5)),j.music){let no=Math.min(.56,.34+.18*Math.min(1,Qt/5.5)+.14*(1-Tt));wt.gain.setTargetAtTime(no,pn,.08)}ne&&!j.window&&!j.music&&!j.detail&&(ft||(Te.frequency.value=$n),Je.frequency.value=xs,Ye.gain.value=vs),ft||Te.frequency.setTargetAtTime($n,pn,.08),Je.frequency.setTargetAtTime(xs,pn,.08),Ye.gain.setTargetAtTime(vs,pn,j.window?.15:j.detail?.045:.08)}async function te(j,ne,Me,be={}){if(!k)return;let{loop:ke=!1,foot:Te=!1,volume:Je=.5}=be,Ye=be.music?[a[G].url]:be.piano?n.hammer:n[j];if(!Ye?.length)return;let ft=Math.floor(Math.random()*Ye.length);T.get(j)===ft&&(ft=(ft+1)%Ye.length),T.set(j,ft);let Mt=be.buffer??await J(Ye[ft]);if(!Mt||be.id!=null&&be.id!==ee)return;let wt=E.createBufferSource(),jt=E.createBiquadFilter(),Dt=E.createBiquadFilter(),Tt=E.createPanner(),Pt=E.createGain(),Yt=E.createGain();wt.buffer=Mt,wt.loop=ke,be.platter&&(wt.playbackRate.value=.18,wt.playbackRate.setTargetAtTime(.47,E.currentTime,.18)),Te&&(wt.playbackRate.value=.96+.08*Math.random()),jt.type="lowpass",jt.frequency.value=be.window?1050:Te?j==="rug"?170:j==="tile"?470:220:18e3,jt.Q.value=Te?.6:.707,Dt.type="highpass",Dt.frequency.value=32,Tt.panningModel="HRTF",Tt.distanceModel="inverse",Tt.refDistance=be.detail?.35:1.1,Tt.rolloffFactor=1.3;let Qt=!be.window&&!be.detail&&!be.music&&!be.piano;Yt.gain.value=Qt?we[Te?0:1]:be.detail?.04:be.piano?.29:.34,Pt.gain.value=ke||be.music?0:Je;let Cn=E.createGain();Cn.gain.value=be.window?0:be.music?U/f:1,wt.connect(Cn).connect(Dt).connect(jt).connect(Pt).connect(Tt),Tt.connect(be.window?d:k),be.window||Tt.connect(Yt).connect(Qt?O:be.music?D:B);let pn={...be,contact:Qt,trim:Cn,source:wt,pan:Tt,lp:jt,hp:Dt,level:Pt,group:ne,anchor:Me,foot:Te,volume:Je,key:j,send:Yt,started:E.currentTime};return Ue(pn,!0),R.add(pn),wt.onended=()=>{R.delete(pn),Tt.disconnect(),Yt.disconnect(),Ee===pn&&(Ee=null,Z("next"))},wt.start(0,(be.offset??0)%Mt.duration),pn}async function A(){if(g)for(let ke of n[g.clip])J(ke).then(Te=>{Te&&m.push(Te)});let j=0;for(let ke of i.rooms)for(let Te of ke.windows){let Je=new V(...Te.center),Ye={loop:!0,window:!0,volume:.105,room:ke.id,offset:j++*3.71};te("exterior_day",null,Je,Ye).then(ft=>{ft&&g&&b.push(ft.hp)}),te("exterior_night",null,Je,Ye)}let ne=await J(n.room_tone[0]);if(!ne)return;let Me=E.createGain(),be=E.createBufferSource();Me.gain.value=0,be.buffer=ne,be.loop=!0,be.connect(Me).connect(d),be.start(),Me.gain.setTargetAtTime(.032,E.currentTime,.15)}function y(){return 1-Ve.smoothstep(X,g.fadeStart,g.fadeEnd)}function N(){if(!b.length||!m.length||!y())return;let j=E.currentTime;if(x??=j+9+Math.random()*9,j<x||v)return;x=null;let ne=E.createBufferSource();ne.buffer=m[_++%m.length],v=E.createGain(),v.gain.value=y(),ne.connect(v).connect(b[Math.floor(Math.random()*b.length)]),ne.onended=()=>{v.disconnect(),v=null},ne.start()}function W(j){j&&(R.delete(j),j.platter&&j.source.playbackRate.setTargetAtTime(.1,E.currentTime,.22),j.level.gain.setTargetAtTime(0,E.currentTime,j.platter?.135:.025),j.source.stop(E.currentTime+(j.platter?.81:.15)))}async function Z(j){if(!k||!a.length)return;let ne=++ee;if(j==="toggle"?(oe=!oe,Ee&&(ge=E.currentTime-Ee.started+Ee.offset)):(M.delete(a[G].url),G=Number.isInteger(j)?j:(G+(j==="next"?1:-1)+a.length)%a.length,oe=!0,ge=0),W(Ee),W(F),Ee=F=null,!oe)return;let Me=new V(...o.position),be=await te("music",null,Me,{id:ne,music:!0,offset:ge,volume:.68,room:o.room});if(ee!==ne||(Ee=be,oe=!!be,!oe))return;let ke=l?new V(...l.pivot):Me,Te=await te(o.motor,null,ke,{id:ne,detail:!0,platter:!0,loop:!0,volume:.11,room:o.room});ee===ne&&(F=Te)}function K(j){U=Ve.clamp(j,0,1),Ee?.trim.gain.setTargetAtTime(U/f,E.currentTime,.04)}function Re(j){p=Ve.clamp(j,0,1),d?.gain.setTargetAtTime(p,E.currentTime,.04)}function pe(j){u=Ve.clamp(j,0,1),Se||k?.gain.setTargetAtTime(u,E.currentTime,.025)}function me(){return Se=!Se,k?.gain.setTargetAtTime(Se?0:u,E.currentTime,.025),Se}function _e(j,ne,Me){if(ce+=Me,ce<r||!ne)return;ce%=r;let ke=ne.zones?.find(Te=>Rp([j.x,j.z],Te.polygon))?.surface??ne.surface;te(ke,null,new V(j.x,(ne.floor??0)+.04,j.z),{foot:!0,volume:ke==="rug"?.112:.158})}function ue(j,ne,Me){if(!j)return;let be=Me.eye?[0,-.61,0]:Me.kind==="cabinet"?[.21,.21,0]:[0,0,0];return te(j,ne,new V(...Me.anchor??be),{room:Me.room,volume:h[j]})}let ve=new Map;async function Ne(j,ne=.8){if(!k||!c||!Number.isFinite(j)||!(ne>0))return;j=Ve.clamp(Math.round(j),21,108);let Me=await J(n.hammer[0]);if(!Me)return;let be=ve.get(j);if(!be){let Ye=440*2**((j-69)/12),ft=Ve.clamp(2.65*(261.63/Ye)**.3,.92,3.7);be=E.createBuffer(1,Math.ceil(24e3*ft),24e3);let Mt=Me.getChannelData(0),wt=be.getChannelData(0),jt=Me.sampleRate*Ye/(24e3*466.65);for(let Pt=0;Pt<wt.length&&Pt*jt<Mt.length-1;Pt++){let Yt=Pt*jt,Qt=Math.floor(Yt);wt[Pt]=.76*Ve.lerp(Mt[Qt],Mt[Qt+1],Yt-Qt)*Math.exp(-3*Pt/24e3)}let Dt=j>38?[[1,.71],[1.0014,.35]]:[[1,1]],Tt=[.122,.067,.041,.028,.014,.0085,.003,.0015];for(let[Pt,Yt]of Dt)for(let[Qt,Cn]of Tt.entries()){let pn=Ye*Pt*(Qt+1)*Math.sqrt(1+24e-5*Qt*(Qt+2));if(pn>24e3*.44)break;let $n=Math.exp(-(5.9+Qt*1.15)/wt.length),xs=2*Math.PI*pn/24e3,vs=2*$n*Math.cos(xs),no=$n*$n,io=0,I=-Cn*Yt*Math.sin(xs);for(let $=0;$<wt.length;$++){let ae=vs*io-no*I;wt[$]+=ae*Math.min(1,$/260,(wt.length-$)/900),I=io,io=ae}}ve.size>=24&&ve.delete(ve.keys().next().value),ve.set(j,be)}let ke=[...R].filter(Je=>Je.piano);ke.length>=12&&W(ke[0]);let Te=new V(...c.pivot);return Te.z=Ve.lerp(...c.keyRange,(j-21)/87),te("piano",null,Te,{piano:!0,buffer:be,room:c.room,volume:Math.min(1,ne)**1.3*.76})}function Fe(j,ne,Me){if(!j.loop||!k)return;!P.has(j.id)&&Me>.01&&(P.set(j.id,null),te(j.loop,ne,new V(...j.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:j.room}).then(ke=>P.set(j.id,ke)));let be=P.get(j.id);be&&(be.source.playbackRate.setTargetAtTime(.4+.6*Me,E.currentTime,.07),be.volume=Me*.45,Me===0&&(W(be),P.delete(j.id)))}function Ce(j,ne){H=null}function qe(j){if(X=j,g&&!y()&&(x=null),v){let ne=v.gain;ne.cancelScheduledValues(E.currentTime),ne.setValueAtTime(ne.value,E.currentTime),ne.linearRampToValueAtTime(y(),E.currentTime+.04)}}function q(j){C.copy(j.position);let ne=ci(i,C),Me=ne?.id??Y;if(ne&&Me!==Y){we=ne.irSends;for(let ke of R)ke.contact&&ke.send.gain.setTargetAtTime(we[ke.foot?0:1],E.currentTime,.08)}if((Me!==Y||e.size!==re)&&(Y=Me,re=e.size,H=null),!k)return;g&&N(),j.getWorldDirection(le),de.copy(j.up).applyQuaternion(j.quaternion);let be=E.listener;be.positionX.value=C.x,be.positionY.value=C.y,be.positionZ.value=C.z,be.forwardX.value=le.x,be.forwardY.value=le.y,be.forwardZ.value=le.z,be.upX.value=de.x,be.upY.value=de.y,be.upZ.value=de.z;for(let ke of R)Ue(ke)}let xe;function Ae(){return(!xe||G!==xe.track||oe!==xe.playing||u!==xe.volume||U!==xe.musicVolume||p!==xe.ambienceVolume||Se!==xe.muted)&&(xe={track:G,playing:oe,volume:u,musicVolume:U,ambienceVolume:p,muted:Se}),xe}function De(){let j=new Float32Array(L?.fftSize??1);return L?.getFloatTimeDomainData(j),{...Ae(),musicGain:Ee?.trim.gain.value??0,irLoaded:!!B?.buffer,errors:S,context:E?.state??"inactive",masterGain:k?.gain.value??(Se?0:u),rms:Math.sqrt(j.reduce((ne,Me)=>ne+Me*Me,0)/j.length),voices:[...R].map(ne=>({low:ne.lp.frequency.value,high:ne.hp.frequency.value,position:["X","Y","Z"].map(Me=>ne.pan["position"+Me].value),gain:ne.level.gain.value*(ne.window?ne.trim.gain.value:1),send:ne.window?0:ne.send.gain.value,foot:ne.foot,key:ne.key}))}}return{masterNode:()=>k,getAnalyser:()=>L,onMute:me,onInteract:ue,motor:Fe,onStep:_e,onTimeChange:qe,onDoorAngle:Ce,setVolume:pe,setAmbienceVolume:Re,onMusicVolume:K,onMusicControl:Z,musicState:Ae,update:q,state:De,play:te,piano:Ne}}function Fp(i,e,t,n){let s=i("keysPad"),r=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],o="AWSEDFTGYHUJK",a=[],c=60,l=g=>r[g%12]+(Math.floor(g/12)-1);function h(){s.hidden=!0,document.body.classList.remove("piano")}function f(g){c=Math.max(24,Math.min(96,g)),i("note").value=l(c),a.forEach((b,m)=>b.setAttribute("aria-label",l(c+m)))}function u(g){s.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),s.hidden=!1,f(12*Math.floor(g/12))),i("note").value=l(g),e.piano(g,.8),n.notifyPianoNote(g,.8);let b=a[g-c];b&&(b.classList.add("pressed"),clearTimeout(b.timer),b.timer=setTimeout(()=>b.classList.remove("pressed"),170))}let p=0;for(let[g,b]of[...o].entries()){let m=document.createElement("button");m.innerHTML="<span>"+b+"</span>",r[g%12].includes("\u266F")?(m.className="sharp",m.style.left=100*p/8+"%"):p++,m.onpointerdown=d=>{d.preventDefault(),u(c+g)},m.onclick=d=>{!d.detail&&!d.pointerType&&u(c+g)},i("octave").append(m),a.push(m)}return i("up").onclick=()=>f(c+12),i("down").onclick=()=>f(c-12),i("closePiano").onclick=h,addEventListener("keydown",g=>{if(document.querySelector("dialog[open]")||s.hidden||g.altKey||g.ctrlKey||g.metaKey)return;if(g.code==="Escape")return g.preventDefault(),h();if(!g.code.startsWith("Key"))return;let b=o.indexOf(g.code.slice(3));b<0||(g.preventDefault(),g.repeat||u(c+b))},!0),{play:u,hide:h}}var He=i=>document.getElementById(i),eo=(i,e)=>He(i).setAttribute("aria-pressed",e);function sa(i,e){let t=He(i);t.hidden!==e&&(t.hidden=e)}function Eh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,He(i).append(n),n}var Np;function ra(i){let e=He("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(Np),Np=setTimeout(()=>e.hidden=!0,1500)}function xv(i,e){let t=Array.from(document.querySelectorAll("#time button"),d=>d.title);t.forEach((d,v)=>Eh("moods",d,()=>c(v)));let n=He("scrub"),s=document.querySelectorAll("#moods button,#time button"),r=document.createElement("input");Object.assign(r,{type:"range",min:0,max:1,step:.001,value:i});let o,a;function c(d){e(),a={from:+r.value,to:d/2,elapsed:0}}function l(d){let v=(a?.to??+r.value)*2,x=((d>0?Math.floor(v):Math.ceil(v))+d+3)%3;c(x),ra(t[x])}function h(d){a=null,e(),r.value=d}function f(d){if(a){a.elapsed+=d;let v=Math.min(1,a.elapsed/.65);r.value=a.from+(a.to-a.from)*v*v*(3-2*v),v===1&&(a=null)}m()}let u=He("time"),p=Array.from(u.querySelectorAll("button")),g=null;p.forEach((d,v)=>{d.onclick=x=>{x.detail||c(v)}});let b=d=>{let v=He("rail").getBoundingClientRect();h(Math.max(0,Math.min(1,(d.clientX-v.left)/v.width)))};u.onpointerdown=d=>{if(g||d.button!==0)return;let v=p.indexOf(d.target.closest("button"));g={id:d.pointerId,x:d.clientX,stop:v},u.setPointerCapture(d.pointerId),v<0&&b(d)},u.onpointermove=d=>{g?.id===d.pointerId&&(g.stop>=0&&Math.abs(d.clientX-g.x)<5||(g.stop=-1,b(d)))},u.onpointerup=d=>{g?.id===d.pointerId&&(g.stop>=0?c(g.stop):b(d),g=null)},u.onpointercancel=u.onlostpointercapture=d=>{g?.id===d.pointerId&&(g=null)},n.onkeydown=d=>{let v={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[d.key];v&&(d.preventDefault(),d.stopPropagation(),h(Math.max(0,Math.min(1,+r.value+v))))};function m(){o!==r.value&&(o=r.value,n.setAttribute("aria-valuenow",o),He("thumb").style.setProperty("--position",o*100+"%"),s.forEach((d,v)=>d.setAttribute("aria-pressed",Math.abs(+o-v%3/2)<.01)))}return m(),{slider:r,update:f,step:l,set:h}}function Op(i,e,t,n){let s=e.isTouchDevice;document.body.classList.toggle("touch",s),He("touch").hidden=!s,He("keys").hidden=s;let r=He("settings"),o={},a=xv(i.time,()=>{for(let ce of Object.values(o))ce.override=null}),c=He("playlist"),l=He("musicTrack"),h=t.musicState(),f=[0,0],u,p,g,b;function m(ce){c.inert=!ce,He("playlistToggle").setAttribute("aria-expanded",ce),ce&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}He("playlistToggle").onclick=()=>m(c.inert),document.addEventListener("pointerdown",ce=>{!c.inert&&!ce.target.closest("#nowPlaying")&&m(!1)},!0),i.audio.playlist.forEach(({title:ce},X)=>{l.add(new Option(ce)),Eh("playlist",ce,()=>{t.onMusicControl(X),m(!1),He("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let ce of document.querySelectorAll("[data-music]"))ce.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(ce.dataset.music)+1]);He("playlistToggle").title=s?"":"J / K \xB7 Prev / Next \xB7 N Next",He("quickMute").onclick=()=>t.onMute(),He("flash").onclick=He("light").onclick=()=>{n.visible=!n.visible,eo("flash",n.visible),eo("light",n.visible),ra(n.visible?"Flashlight on":"Flashlight off")},eo("flash",!1),eo("light",!1);function d(ce,X,U,G,oe,ee=1,ge=.01,Ee=0){let F=document.createElement("label");F.className="row",F.htmlFor=X,F.textContent=U;let Q=document.createElement("input");if(Q.id=X,He(ce).append(F),typeof G=="boolean")Q.type="checkbox",Q.checked=G,Q.onchange=()=>oe(Q.checked),F.append(Q);else{let J=document.createElement("output");J.id=X+"Out",F.append(J),Object.assign(Q,{type:"range",min:Ee,max:ee,step:ge,value:G});let se=()=>{J.value=X==="grain"?Number(Q.value).toFixed(3):Math.round(100*Q.value)+"%"};Q.oninput=()=>{se(),oe(+Q.value)},se(),He(ce).append(Q)}}let v=e.settings;d("adjust","exposure","Exposure",v.exposureScale.value,ce=>v.exposureScale.value=ce,2,.01,.45),d("adjust","vignette","Vignette",v.vignette.value,ce=>v.vignette.value=ce),d("adjust","grain","Film Grain",v.grain.value,ce=>v.grain.value=ce,.05,.001),d("adjust","gtao","Contact AO",v.gtao,ce=>v.gtao=ce),d("adjust","bloom","Bloom",v.bloom,ce=>v.bloom=ce),d("adjust","treeLights","Christmas Tree",!1,ce=>o.xmas.override=Number(ce)),d("input","bob","Head Bob",!0,ce=>u.bob=ce),d("input","sensitivity",s?"Look Sensitivity":"Mouse Sensitivity",1,ce=>u.sensitivity=ce,1.65,.05,.35),d("input","volume","Sound Volume",h.volume,t.setVolume),d("input","musicVolume","Music Volume",h.musicVolume,ce=>{He("pillVolume").value=ce,t.onMusicVolume(ce)}),d("input","ambienceVolume","Ambience",h.ambienceVolume,t.setAmbienceVolume),d("input","mute","Mute",h.muted,t.onMute),He("pillVolume").value=h.musicVolume,He("pillVolume").oninput=ce=>{He("musicVolume").value=ce.target.value,He("musicVolume").oninput()},He("quality").onchange=ce=>{e.setQuality(ce.target.value),He("gtao").checked=v.gtao,He("bloom").checked=v.bloom};let x=He("room");function _(){r.close(),He("touch").before(He("quick")),He("menu").setAttribute("aria-expanded",!1),x.focus()}function M(){if(r.open)return _();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),m(!1),b=null,r.prepend(He("quick")),r.showModal(),He("sheet").scrollTop=0,He("menu").setAttribute("aria-expanded",!0)}He("menu").onclick=M,r.oncancel=ce=>{ce.preventDefault(),_()},r.onclick=ce=>{ce.target===r&&_()};let T=["walk","free","tour"],{living:R,gallery:P,kitchen:w,bedroom:S,office:C}=i.qa.views,E={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},k=[R,P,w,E,S,C],L=-1;function B(){return b&&!document.pointerLockElement?g.pick(...b):g.pick()}function O(ce,X,U,G){o=U.fixtures,g=X,u=ce,p=Fp(He,t,u,G),g.onPiano(p.play);function oe(ee){p.hide(),L=-1,u.setMode(ee),_(),ee==="walk"&&!s&&x.requestPointerLock?.()?.catch(()=>{}),ra({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[ee])}for(let ee of T)He(ee).onclick=()=>oe(ee);He("resume").onclick=()=>oe("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((ee,ge)=>{let Ee=Eh("views",ee,()=>{p.hide(),u.setMode("free"),i.prioritize?.(i.rooms[Math.max(0,ge-1)].id),u.viewpoint(k[ge]),L=ge,_()});Ee.disabled=!0}),He("stand").onclick=()=>u.sit(null),He("interact").onclick=()=>g.activate(g.pick()),x.addEventListener("pointermove",ee=>{b=!s&&!ee.buttons&&!document.pointerLockElement?f:null,f[0]=ee.clientX,f[1]=ee.clientY,ee.buttons&&(L=-1)}),x.addEventListener("pointerleave",()=>{b=null}),document.addEventListener("pointerlockchange",()=>{b=null}),addEventListener("keydown",ee=>{if(!(ee.defaultPrevented||ee.repeat||ee.altKey||ee.metaKey||ee.ctrlKey)){if(ee.code==="Escape"){ee.preventDefault(),c.inert?r.open?_():document.pointerLockElement?document.exitPointerLock():u.touring?u.interrupt():M():(m(!1),He("playlistToggle").focus());return}ee.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(ee.code)&&He("flash").click(),!r.open&&(ee.key==="?"&&M(),ee.code==="KeyH"&&document.body.classList.toggle("nohud"),ee.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(ee.code)&&t.onMusicControl("next"),(ee.code==="KeyQ"||ee.code==="KeyE")&&a.step(ee.code==="KeyE"?1:-1),ee.code==="KeyT"&&oe(u.touring?"free":"tour"),/^Digit[1-6]$/.test(ee.code)&&!document.pointerLockElement&&He("views").children[Number(ee.key)-1]?.click(),ee.code==="KeyF"&&(u.seat?u.sit(null):g.activate(B())))}})}let D={},z,H,Y,re,we;function Le(ce){let{track:X,playing:U,muted:G}=ce;X!==D.track&&(He("piece").textContent=i.audio.playlist[X].title,D.track!==void 0&&ra(He("piece").textContent),l.selectedIndex=X,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[X].setAttribute("aria-current","true")),U!==D.playing&&(He("playMusic").textContent=U?"\u275A\u275A":"\u25B6",He("playMusic").setAttribute("aria-label",U?"Pause music":"Play music")),G!==D.muted&&(D.muted!==void 0&&ra(G?"Muted":"Unmuted"),He("mute").checked=G,eo("quickMute",G),He("quickMute").title=G?"Unmute":"Mute",He("quickMute").setAttribute("aria-label",He("quickMute").title)),D=ce;let oe=v.status;if(re!==oe&&(He("qualityStatus").textContent=re=oe,He("gtao").checked=v.gtao,He("bloom").checked=v.bloom),!u)return;!He("keysPad").hidden&&ci(i,u.pos)?.id!==i.rooms[2].id&&p.hide();let ee=i.getLightState().tree;He("treeLights").checked!==ee&&(He("treeLights").checked=ee);let{mode:ge,seat:Ee,moving:F}=u,Q=!!document.pointerLockElement,J=!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(sa("touch",!s||J),sa("keys",s||J||u.touring),ge!==z&&(z=ge,T.forEach(he=>eo(he,ge===he)),He("joystick").hidden=ge!=="walk"),L!==we&&(we=L,Array.from(He("views").children).forEach((he,le)=>he.setAttribute("aria-pressed",le===L))),J){Se(null),sa("reticle",!0);return}let se=!F&&!u.touring&&(s||Q||b)?b&&!Q?g.hover(b[0],b[1]):g.hover():null;Se(Ee&&se?.kind!=="screen"?null:se),sa("reticle",!Q&&!(s&&ge==="walk")),sa("stand",!Ee||F);let ye=Ee?F?u.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(ge==="free"?"Drag to look":Q?"ESC Cursor":"Click room to look"):ge==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":Q?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";ye!==H&&(He("keys").textContent=H=ye)}function Se(ce){let X=b&&ce?"pointer":"";He("room").style.cursor!==X&&(He("room").style.cursor=X);let U=ce?.eye?"Sit on "+ce.label.split(" \xB7 ").at(-1):ce?.label??"",G=He(s?"interact":"action");if(U!==Y&&(Y=U,G.hidden=!U,G.textContent=s?U.split(" \xB7 ")[0]:"Click / F \xB7 "+U),!U||s)return;let oe=b?.[0]??innerWidth/2,ee=b?.[1]??innerHeight/2,ge=G.offsetWidth/2+4;G.style.left=Math.max(ge,Math.min(innerWidth-ge,oe))+"px",G.style.top=ee+(ee>innerHeight-55?-42:18)+"px"}return{connect:O,sync:Le,update:a.update,setTime:a.set,slider:a.slider,clearFocus(){b=null,p.hide(),Se(null),m(!1)}}}function kp(i,e,t,n){let s=document.getElementById("joystick"),r=document.getElementById("nub"),o={x:0,z:0,reset:l};if(n){for(let u of["gesturestart","gesturechange","gestureend"])document.addEventListener(u,p=>p.preventDefault(),{passive:!1});for(let u of document.querySelectorAll("button:not(#playlist button,#octave button)"))u.onpointerup=p=>{p.pointerType==="touch"&&!p.isPrimary&&document.elementFromPoint(p.clientX,p.clientY)?.closest("button")===u&&u.click()}}let a=null,c=null;function l(){a=null,c=null,o.x=o.z=0,s&&(s.classList.remove("active"),s.style.transform=""),r&&(r.style.transform="")}function h(u,p,g,b){!s||!r||(s.classList.add("active"),s.style.transform=`translate3d(${u-s.offsetWidth/2}px,${p-s.offsetHeight/2}px,0)`,r.style.transform=`translate3d(${g}px,${b}px,0)`)}i.addEventListener("pointerdown",u=>{if(u.pointerType!=="touch")return;let p=i.getBoundingClientRect(),g=Math.min(p.width,p.height),b=u.clientX-p.left<p.width*.5;if(b&&e.mode!=="free"&&!a){let m=Math.max(40,Math.min(78,g*.14));a={id:u.pointerId,x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,time:u.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(u.pointerId),s.style.setProperty("--diameter",2*m+"px"),h(a.x,a.y,0,0),u.preventDefault();return}(!b||e.mode==="free")&&!c&&(c={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,g)},i.setPointerCapture(u.pointerId),u.preventDefault())}),i.addEventListener("pointermove",u=>{if(a&&u.pointerId===a.id){let p=u.clientX-a.x,g=u.clientY-a.y,b=Math.hypot(p,g);a.distanceMoved+=Math.hypot(u.clientX-a.startX,u.clientY-a.startY),a.startX=u.clientX,a.startY=u.clientY;let m=Math.min(1,Math.max(0,(b/a.radius-.085)/.915)),d=p/(b||1),v=g/(b||1);o.x=m*d,o.z=m*v,b>a.radius&&(a.x=u.clientX-d*a.radius,a.y=u.clientY-v*a.radius);let x=Math.min(b,a.radius);h(a.x,a.y,d*x,v*x);return}if(c&&u.pointerId===c.id){let p=u.clientX-c.x,g=u.clientY-c.y;c.x=u.clientX,c.y=u.clientY,c.distanceMoved+=Math.hypot(p,g),Math.abs(p)<=160&&Math.abs(g)<=160&&(p||g)&&e.turn(p*c.scale,g*c.scale)}});function f(u){if(a&&u.pointerId===a.id){let p=u.type==="pointerup"&&a.distanceMoved<12&&u.timeStamp-a.time<300;a=null,o.x=o.z=0,s&&(s.classList.remove("active"),s.style.transform=""),r&&(r.style.transform=""),p&&t&&t.activate(t.pick(u.clientX,u.clientY));return}if(c&&u.pointerId===c.id){let p=u.type==="pointerup"&&c.distanceMoved<12&&u.timeStamp-c.time<300;c=null,p&&t&&t.activate(t.pick(u.clientX,u.clientY))}}return i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),i.addEventListener("lostpointercapture",u=>{(a?.id===u.pointerId||c?.id===u.pointerId)&&f(u)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),o}var to=i=>document.getElementById(i);function nr(i){to("progress").textContent="Loading NYC Apartment... "+i+"%",to("bar").style.width=i+"%"}nr(5);var at=await(await fetch("./showcase_manifest.json?v=25")).json(),li=document.querySelector("canvas"),wi=new Is,yt=new Bt(68,1,.1,115),Gt=wp(li,yt,at);li.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});li.addEventListener("webglcontextrestored",()=>location.reload());var er=new Os(16774109,14,14,.46,.65);er.visible=!1;er.target.position.z=-1;yt.add(er,er.target);wi.add(yt);var Ti=new Map,ui=Up(at,Ti,Gt.isTouchDevice);at.audio.ambienceVolume!=null&&ui.setAmbienceVolume(at.audio.ambienceVolume);var tr=Op(at,Gt,ui,er);tr.sync(ui.musicState());nr(15);at.exterior=lp({isTouch:Gt.isTouchDevice});wi.add(at.exterior.group);var Yi=await Tp(wi,Gt,at,Ti),aa=tr.slider,Ph=Yi.fixtures.xmas,Rh={},vv=Object.values(Yi.fixtures);function _v(i){return i.override===0}at.getLightState=()=>(Rh.tree=(Ph.override??Ph.power.value)>=.1,Rh.mode=+aa.value<.25?0:+aa.value<.75?1:vv.every(_v)?3:2,Rh);var $s,oa;function jp(){return{position:yt.position.clone(),rotation:yt.quaternion.clone(),near:yt.near}}var Xi=op({scene:wi,camera:yt,gl:Gt.gl,cfg:at,sound:ui,onTvModeChange:Gt.setTvOn,onFocusChange(i){$s={start:i?jp():oa,near:i?null:yt.near,elapsed:0},bs.keys.clear(),Nh.reset(),tr.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||li.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){Ph.override=t?1:0;return}tr.setTime(e),!n&&e===1&&Object.values(Yi.fixtures).forEach(s=>s.override=0)}});addEventListener("pagehide",i=>{i.persisted||(Xi.dispose(),Gt.disposePanels(),at.exterior.dispose())});var Ih,ji=new Set,Yp=new Map,bs=Cp(li,yt,at,Ti,ui.onStep,ui.onInteract,ji),ir=Lp(li,wi,yt,at,Ti,Yi,bs,ui,ji,Xi);tr.connect(bs,ir,Yi,Xi);var Nh=kp(li,bs,ir,Gt.isTouchDevice);Xc.setURLModifier(i=>i.startsWith("assets/nyc_")&&!i.includes("?")?i+"?v=25":i);var Jn=Nd(at,Ti);at.openDoor=i=>Ti.get(i)?.value>.005;var qi=bp(at,Gt,yt,ir,Jn);async function Kp(i){let{scene:e,parser:t}=await qi.low[at.rooms.indexOf(i)];return qi.low[at.rooms.indexOf(i)]=null,qi.bind(i.id,e),i===ol&&nr(50),await Yi.patch(i,e,t),await Gt.gl.compileAsync(e,yt,wi),e}async function Zp(i){let e=await(al.get(i)??Kp(i));Yp.set(i.id,e),wi.add(e),Xi.bindRoom(i.id,e),await ir.register(i.id,e),i===ol&&(e.traverse(n=>{n.userData.surrounds&&(Ih=n)}),wi.attach(Ih)),ji.add(i.id);let t=at.rooms.indexOf(i);to("views").children[t?t+1:0].disabled=!1,t||(to("views").children[1].disabled=!1),Gt.gl.shadowMap.needsUpdate=!0}var[ol,...Bp]=at.rooms;nr(25);var al=new Map;if(!Gt.isTouchDevice)for(let i of at.rooms)al.set(i,Kp(i));await Zp(ol);al.delete(ol);var yv=qi.entry();nr(90);var zp=!1,Ch=0,Vp;function ca(i){tr.update(i);let e=+aa.value;Vp!==e&&(ui.onTimeChange(e),Vp=e),Yi.update(e,i);let t=ir.update(i);if(Ch+=i,(t!==zp||t&&Ch>=.1)&&(Gt.gl.shadowMap.needsUpdate=!0,Ch=0),zp=t,!Xi.isFocused()&&!document.querySelector("dialog[open]")&&bs.update(i,Nh),Xi.update(i,e),$s?.start){let n=$s.start;$s.elapsed+=i;let s=Ve.smoothstep($s.elapsed,0,.32);yt.position.lerp(n.position,1-s),yt.quaternion.slerp(n.rotation,1-s),yt.near=Ve.lerp(n.near,$s.near??yt.near,s),yt.updateProjectionMatrix(),yt.updateMatrixWorld(),s===1&&($s=null)}Xi.isFocused()&&(oa??=jp(),oa.position.copy(yt.position),oa.rotation.copy(yt.quaternion),oa.near=yt.near),ui.update(yt),tr.sync(ui.musicState())}var sl=location.search==="?qa",Mv=Array.from({length:1<<at.rooms.length},(i,e)=>new Set(at.rooms.filter(t=>e&Jn.bits.get(t.id)).map(t=>t.id))),Dh=Object.values(Yi.fixtures),Hp=new Float64Array(Dh.length),Gp=new Float64Array(Jn.doors.length),Lh=0,Wp,Xp,qp,Uh,Fh;at.reflectionState=0;function Sv(){let i=+aa.value,e=Wp!==er.visible||Xp!==i||qp!==ji.size;Wp=er.visible,Xp=i,qp=ji.size;for(let t=0;t<Dh.length;t++){let n=Math.round(Dh[t].power.value*1e4);Hp[t]!==n&&(e=!0,Hp[t]=n)}for(let t=0;t<Jn.doors.length;t++){let n=Math.round(Ti.get(Jn.doors[t].id).value*1e4);Gp[t]!==n&&(e=!0,Gp[t]=n)}e&&at.reflectionState++}function rl(i,e,t=!0){Ih.visible=t;for(let n=0;n<at.rooms.length;n++){let s=Yp.get(at.rooms[n].id);s&&(s.visible=!!(i&1<<n))}for(let n of Ti.values()){let s=n.p;n.group.visible=!!(i&Jn.bits.get(s.room))||!!(s.rooms&&(t||i&Jn.bits.get(s.rooms[1])))}at.exterior.group.visible=e}function wv(){rl(Lh,Uh,Fh)}at.mirrorLOD=qi;at.reflectRooms=(i,e,t)=>(rl(Jn.mask(i,e,t),!1),wv);function Qs(){let i=bs.seat?.room??ci(at,yt.position)?.id??Jn.closest(yt.position);yt.updateMatrixWorld();let e=Jn.mask(yt,i);qi.select(i,e),at.visibleRooms=Mv[e],Uh=Jn.exterior(e),Fh=Jn.surrounds(e),rl(e,Uh,Fh),Xi.paintVisible(),Lh!==e&&(Gt.gl.shadowMap.needsUpdate=!0),Lh=e,Sv();let t=Gt.gl.toneMappingExposure;Gt.gl.toneMappingExposure=t*Gt.settings.exposureScale.value;try{Gt.render(wi,i)}finally{Gt.gl.toneMappingExposure=t,rl(-1,!0)}}var il=performance.now();function Jp(i){!sl&&ji.size===at.rooms.length&&Gt.monitor(i-il),ca(Math.min(.08,(i-il)/1e3)),il=i,!sl&&!document.hidden&&ji.size===at.rooms.length&&Qs(),requestAnimationFrame(Jp)}Jp(il);sl&&(Qs(),window.entryCheck={cfg:at,player:bs,resident:ji,parts:Ti,actions:ir,update:ca,draw:Qs});for(let[i,e]of Bp.entries())await Zp(e),al.delete(e),nr(90+Math.round(10*(i+1)/Bp.length));await yv;ca(0);Qs();nr(100);to("loader").remove();to("nowPlaying").hidden=!1;at.streamReady=!0;window.demo={lodState:qi.state,lodPasses:qi.passes};qi.stream();sl&&(ca(0),Qs(),window.demo={...window.demo,cfg:at,scene:wi,camera:yt,screens:Xi,view:Gt,resident:ji,player:bs,parts:Ti,lights:Yi,actions:ir,sound:ui,slider:aa,update:ca,draw:Qs,input:Nh,luminance(){Qs();let i=Gt.gl.getContext(),e=new Uint8Array(li.width*li.height*4);i.readPixels(0,0,li.width,li.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
