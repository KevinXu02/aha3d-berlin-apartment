var Mf=0,Yl=1,Sf=2;var Kl=1,$o=2,xi=3,ln=0,un=1,nn=2,on=0,Ar=1,zr=2,Zl=3,Jl=4,Qo=5,Bn=100,wf=101,Tf=102,Af=103,Ef=104,Vr=200,Rf=201,Cf=202,Pf=203,Uo=204,Fo=205,ka=206,If=207,Ba=208,Df=209,Lf=210,Uf=211,Ff=212,Nf=213,Of=214,ec=0,tc=1,nc=2,Er=3,ic=4,rc=5,sc=6,ac=7,$l=0,kf=1,Bf=2,Hi=0,zf=1,Vf=2,Hf=3,Gf=4,Wf=5,oc=6,Xf=7,Nl="attached",qf="detached",Ql=300,Hr=301,Gr=302,cc=303,lc=304,za=306,bn=1e3,qn=1001,_s=1002,Zt=1003,uc=1004;var Wr=1005;var vt=1006,Ls=1007;var hn=1008;var Vn=1009,eu=1010,tu=1011,Us=1012,hc=1013,or=1014,cn=1015,It=1016,fc=1017,dc=1018,cr=1020,nu=35902,iu=35899,ru=1021,su=1022,An=1023,ys=1026,lr=1027,Fs=1028,pc=1029,au=1030,mc=1031;var gc=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,bc=35840,xc=35841,vc=35842,_c=35843,yc=36196,Mc=37492,Sc=37496,wc=37808,Tc=37809,Ac=37810,Ec=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Dc=37816,Lc=37817,Uc=37818,Fc=37819,Nc=37820,Oc=37821,Ns=36492,kc=36494,Bc=36495,zc=36283,Vc=36284,Hc=36285,Gc=36286;var Rr=2300,Cr=2301,Lo=2302,Ol=2400,kl=2401,Bl=2402,jf=2500;var ou=0,Xa=1,Os=2,Yf=3200,Kf=3201;var Wc=0,Zf=1,Gi="",Et="srgb",en="srgb-linear",ma="linear",mt="srgb";var Tr=7680;var zl=519,Jf=512,$f=513,Qf=514,cu=515,ed=516,td=517,nd=518,id=519,No=35044;var lu="300 es",ii=2e3,ga=2001;var Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,da=Math.PI/180,Pr=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function $p(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Qp(i,e,t){return i!==e?(t-i)/(e-i):0}function pa(i,e,t){return(1-t)*i+t*e}function em(i,e,t,n){return pa(i,e,1-Math.exp(-t*n))}function tm(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sm(i,e){return i+Math.random()*(e-i)}function am(i){return i*(.5-Math.random())}function om(i){i!==void 0&&(Oh=i);let e=Oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*da}function lm(i){return i*Pr}function um(i){return(i&i-1)===0&&i!==0}function hm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:da,RAD2DEG:Pr,generateUUID:ri,clamp:st,euclideanModulo:uu,mapLinear:$p,inverseLerp:Qp,lerp:pa,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:rm,randFloat:sm,randFloatSpread:am,seededRandom:om,degToRad:cm,radToDeg:lm,isPowerOfTwo:um,ceilPowerOfTwo:hm,floorPowerOfTwo:fm,setQuaternionFromProperEuler:dm,normalize:dt,denormalize:ni},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],p=s[a+1],g=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(f!==b||c!==u||l!==p||h!==g){let m=1-o,d=c*u+l*p+h*g+f*b,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let S=Math.sqrt(x),A=Math.atan2(S,d*v);m=Math.sin(m*A)/S,o=Math.sin(o*A)/S}let _=o*v;if(c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,f=f*m+b*_,m===1-o){let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-o*p,e[t+2]=l*g+h*p+o*u-c*f,e[t+3]=h*g-o*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),f=o(s/2),u=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-s*f,this.z=r+c*f+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new z,kh=new Wt,nt=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],b=r[0],m=r[3],d=r[6],v=r[1],x=r[4],_=r[7],S=r[2],A=r[5],R=r[8];return s[0]=a*b+o*v+c*S,s[3]=a*m+o*x+c*A,s[6]=a*d+o*_+c*R,s[1]=l*b+h*v+f*S,s[4]=l*m+h*x+f*A,s[7]=l*d+h*_+f*R,s[2]=u*b+p*v+g*S,s[5]=u*m+p*x+g*A,s[8]=u*d+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*s,p=l*s-a*c,g=t*f+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(r*l-h*n)*b,e[2]=(o*n-r*a)*b,e[3]=u*b,e[4]=(h*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new nt;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=Ms("canvas");return i.style.display="block",i}var Bh={};function Ss(i){i in Bh||(Bh[i]=!0,console.warn(i))}function sd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var zh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=vs(r.r),r.g=vs(r.g),r.b=vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var lt=pm();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=Ms("canvas")),ss.width=e.width,ss.height=e.height;let r=ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Li(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,ws=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hl(r[a].image)):s.push(hl(r[a]))}else s=hl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,fl=new z,Jt=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,r=qn,s=vt,a=hn,o=An,c=Vn,l=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ri(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Ql;Jt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],b=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(p+1)/2,S=(d+1)/2,A=(h+u)/4,R=(f+b)/4,C=(g+m)/4;return x>_&&x>S?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=A/n,s=R/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=R/s,r=C/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Jt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ts=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),lo.subVectors(this.max,sa),as.subVectors(e.a,sa),os.subVectors(e.b,sa),cs.subVectors(e.c,sa),Ki.subVectors(os,as),Zi.subVectors(cs,os),yr.subVectors(as,cs);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-yr.z,yr.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,yr.z,0,-yr.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-yr.y,yr.x,0];return!dl(t,as,os,cs,lo)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,as,os,cs,lo))?!1:(uo.crossVectors(Ki,Zi),t=[uo.x,uo.y,uo.z],dl(t,as,os,cs,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new z,new z,new z,new z,new z,new z,new z,new z],Qn=new z,co=new St,as=new z,os=new z,cs=new z,Ki=new z,Zi=new z,yr=new z,sa=new z,lo=new z,uo=new z,Mr=new z;function dl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Mr.fromArray(i,s);let o=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),c=e.dot(Mr),l=t.dot(Mr),h=n.dot(Mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bm=new St,aa=new z,pl=new z,xn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(aa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(pl)),this.expandByPoint(aa.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=new z,ml=new z,ho=new z,Ji=new z,gl=new z,fo=new z,bl=new z,pi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ml.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(ml);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=Ji.dot(this.direction),c=-Ji.dot(ho),l=Ji.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=s*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ml).addScaledVector(ho,u),p}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),r=Ei.dot(Ei)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,r,s){gl.subVectors(t,e),fo.subVectors(n,e),bl.crossVectors(gl,fo);let a=this.direction.dot(bl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,e);let c=o*this.direction.dot(fo.crossVectors(Ji,fo));if(c<0)return null;let l=o*this.direction.dot(gl.cross(Ji));if(l<0||c+l>a)return null;let h=-o*Ji.dot(bl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,r,s,a,o,c,l,h,f,u,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,f,u,p,g,b,m)}set(e,t,n,r,s,a,o,c,l,h,f,u,p,g,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,b=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,b=l*f;t[0]=u+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,b=l*f;t[0]=u-b*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,b=o*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+b,t[1]=c*f,t[5]=b*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+b,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,vm)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),$i.crossVectors(n,On),$i.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),$i.crossVectors(n,On)),$i.normalize(),po.crossVectors(On,$i),r[0]=$i.x,r[4]=po.x,r[8]=On.x,r[1]=$i.y,r[5]=po.y,r[9]=On.y,r[2]=$i.z,r[6]=po.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],b=n[6],m=n[10],d=n[14],v=n[3],x=n[7],_=n[11],S=n[15],A=r[0],R=r[4],C=r[8],w=r[12],M=r[1],I=r[5],T=r[9],V=r[13],U=r[2],O=r[6],k=r[10],D=r[14],B=r[3],H=r[7],Y=r[11],se=r[15];return s[0]=a*A+o*M+c*U+l*B,s[4]=a*R+o*I+c*O+l*H,s[8]=a*C+o*T+c*k+l*Y,s[12]=a*w+o*V+c*D+l*se,s[1]=h*A+f*M+u*U+p*B,s[5]=h*R+f*I+u*O+p*H,s[9]=h*C+f*T+u*k+p*Y,s[13]=h*w+f*V+u*D+p*se,s[2]=g*A+b*M+m*U+d*B,s[6]=g*R+b*I+m*O+d*H,s[10]=g*C+b*T+m*k+d*Y,s[14]=g*w+b*V+m*D+d*se,s[3]=v*A+x*M+_*U+S*B,s[7]=v*R+x*I+_*O+S*H,s[11]=v*C+x*T+_*k+S*Y,s[15]=v*w+x*V+_*D+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],b=e[7],m=e[11],d=e[15];return g*(+s*c*f-r*l*f-s*o*u+n*l*u+r*o*p-n*c*p)+b*(+t*c*p-t*l*u+s*a*u-r*a*p+r*l*h-s*c*h)+m*(+t*l*f-t*o*p-s*a*f+n*a*p+s*o*h-n*l*h)+d*(-r*o*h-t*c*f+t*o*u+r*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],b=e[13],m=e[14],d=e[15],v=f*m*l-b*u*l+b*c*p-o*m*p-f*c*d+o*u*d,x=g*u*l-h*m*l-g*c*p+a*m*p+h*c*d-a*u*d,_=h*b*l-g*f*l+g*o*p-a*b*p-h*o*d+a*f*d,S=g*f*c-h*b*c-g*o*u+a*b*u+h*o*m-a*f*m,A=t*v+n*x+r*_+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=v*R,e[1]=(b*u*s-f*m*s-b*r*p+n*m*p+f*r*d-n*u*d)*R,e[2]=(o*m*s-b*c*s+b*r*l-n*m*l-o*r*d+n*c*d)*R,e[3]=(f*c*s-o*u*s-f*r*l+n*u*l+o*r*p-n*c*p)*R,e[4]=x*R,e[5]=(h*m*s-g*u*s+g*r*p-t*m*p-h*r*d+t*u*d)*R,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*d-t*c*d)*R,e[7]=(a*u*s-h*c*s+h*r*l-t*u*l-a*r*p+t*c*p)*R,e[8]=_*R,e[9]=(g*f*s-h*b*s-g*n*p+t*b*p+h*n*d-t*f*d)*R,e[10]=(a*b*s-g*o*s+g*n*l-t*b*l-a*n*d+t*o*d)*R,e[11]=(h*o*s-a*f*s-h*n*l+t*f*l+a*n*p-t*o*p)*R,e[12]=S*R,e[13]=(h*b*r-g*f*r+g*n*u-t*b*u-h*n*m+t*f*m)*R,e[14]=(g*o*r-a*b*r-g*n*c+t*b*c+a*n*m-t*o*m)*R,e[15]=(a*f*r-h*o*r+h*n*c-t*f*c-a*n*u+t*o*u)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,f=o+o,u=s*l,p=s*h,g=s*f,b=a*h,m=a*f,d=o*f,v=c*l,x=c*h,_=c*f,S=n.x,A=n.y,R=n.z;return r[0]=(1-(b+d))*S,r[1]=(p+_)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(p-_)*A,r[5]=(1-(u+d))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+x)*R,r[9]=(m-v)*R,r[10]=(1-(u+b))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ls.set(r[0],r[1],r[2]).length(),a=ls.set(r[4],r[5],r[6]).length(),o=ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);let l=1/s,h=1/a,f=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,t.setFromRotationMatrix(ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ii,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===ii)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===ga)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ii,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===ii)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===ga)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new z,ei=new We,xm=new z(0,0,0),vm=new z(1,1,1),$i=new z,po=new z,On=new z,Hh=new We,Gh=new Wt,zn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Wh=new z,us=new Wt,Ri=new We,mo=new z,oa=new z,ym=new z,Mm=new Wt,Xh=new z(1,0,0),qh=new z(0,1,0),jh=new z(0,0,1),Yh={type:"added"},Sm={type:"removed"},hs={type:"childadded",child:null},xl={type:"childremoved",child:null},Nt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new zn,n=new Wt,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new nt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(oa,mo,this.up):Ri.lookAt(mo,oa,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),us.setFromRotationMatrix(Ri),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new z(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new z,Ci=new z,vl=new z,Pi=new z,fs=new z,ds=new z,Kh=new z,_l=new z,yl=new z,Ml=new z,Sl=new ht,wl=new ht,Tl=new ht,fi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ti.subVectors(e,t),r.cross(ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ti.subVectors(r,t),Ci.subVectors(n,t),vl.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Ci),c=ti.dot(vl),l=Ci.dot(Ci),h=Ci.dot(vl),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pi.x),c.addScaledVector(a,Pi.y),c.addScaledVector(o,Pi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sl,s.x),a.addScaledVector(wl,s.y),a.addScaledVector(Tl,s.z),a}static isFrontFacing(e,t,n,r){return ti.subVectors(n,t),Ci.subVectors(e,t),ti.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;fs.subVectors(r,n),ds.subVectors(s,n),_l.subVectors(e,n);let c=fs.dot(_l),l=ds.dot(_l);if(c<=0&&l<=0)return t.copy(n);yl.subVectors(e,r);let h=fs.dot(yl),f=ds.dot(yl);if(h>=0&&f<=h)return t.copy(r);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(fs,a);Ml.subVectors(e,s);let p=fs.dot(Ml),g=ds.dot(Ml);if(g>=0&&p<=g)return t.copy(s);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ds,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Kh.subVectors(s,r),o=(f-h)/(f-h+(p-g)),t.copy(r).addScaledVector(Kh,o);let d=1/(m+b+u);return a=b*d,o=u*d,t.copy(n).addScaledVector(fs,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=uu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Al(a,s,e+1/3),this.g=Al(a,s,e),this.b=Al(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return lt.workingToColorSpace(gn.copy(this),e),Math.round(st(gn.r*255,0,255))*65536+Math.round(st(gn.g*255,0,255))*256+Math.round(st(gn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,s=gn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Et){lt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(go);let n=pa(Qi.h,go.h,t),r=pa(Qi.s,go.s,t),s=pa(Qi.l,go.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Be;Be.NAMES=ad;var wm=0,Tn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ar,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Di=Tm();function Tm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Am(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=st(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function Em(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var tr=class{static toHalfFloat(e){return Am(e)}static fromHalfFloat(e){return Em(e)}},Kt=new z,bo=new qe,Rm=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=No,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==No&&(e.usage=this.usage),e}};var xa=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=0,Xn=new We,El=new Nt,ps=new z,kn=new St,ca=new St,an=new z,$t=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?va:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(kn.min,ca.min),kn.expandByPoint(an),an.addVectors(kn.max,ca.max),kn.expandByPoint(an)):(kn.expandByPoint(ca.min),kn.expandByPoint(ca.max))}kn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(an));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)an.fromBufferAttribute(o,l),c&&(ps.fromBufferAttribute(e,l),an.add(ps)),r=Math.max(r,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new z,c[C]=new z;let l=new z,h=new z,f=new z,u=new qe,p=new qe,g=new qe,b=new z,m=new z;function d(C,w,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(b),o[w].add(b),o[M].add(b),c[C].add(m),c[w].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,w=v.length;C<w;++C){let M=v[C],I=M.start,T=M.count;for(let V=I,U=I+T;V<U;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new z,_=new z,S=new z,A=new z;function R(C){S.fromBufferAttribute(r,C),A.copy(S);let w=o[C];x.copy(w),x.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(A,w);let I=_.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,w=v.length;C<w;++C){let M=v[C],I=M.start,T=M.count;for(let V=I,U=I+T;V<U;V+=3)R(e.getX(V+0)),R(e.getX(V+1)),R(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new z,s=new z,a=new z,o=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new Ft(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new We,Sr=new pi,xo=new xn,Jh=new z,vo=new z,_o=new z,yo=new z,Rl=new z,Mo=new z,$h=new z,So=new z,Ct=class extends Nt{constructor(e=new $t,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Mo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],f=s[c];h!==0&&(Rl.fromBufferAttribute(f,e),a?Mo.addScaledVector(Rl,h):Mo.addScaledVector(Rl.sub(t),h))}t.add(Mo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(xo.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(xo,Jh)===null||Sr.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=x;_<S;_+=3){let A=o.getX(_),R=o.getX(_+1),C=o.getX(_+2);r=wo(this,d,e,n,l,h,f,A,R,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let v=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);r=wo(this,a,e,n,l,h,f,v,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=x;_<S;_+=3){let A=_,R=_+1,C=_+2;r=wo(this,d,e,n,l,h,f,A,R,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let v=m,x=m+1,_=m+2;r=wo(this,a,e,n,l,h,f,v,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Pm(i,e,t,n,r,s,a,o){let c;if(e.side===un?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===ln,o),c===null)return null;So.copy(o),So.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:i}}function wo(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,vo),i.getVertexPosition(c,_o),i.getVertexPosition(l,yo);let h=Pm(i,e,t,n,vo,_o,yo,$h);if(h){let f=new z;fi.getBarycoord($h,vo,_o,yo,f),r&&(h.uv=fi.getInterpolatedAttribute(r,o,c,l,f,new qe)),s&&(h.uv1=fi.getInterpolatedAttribute(s,o,c,l,f,new qe)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,c,l,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new z,materialIndex:0};fi.getNormal(vo,_o,yo,u.normal),h.face=u,h.barycoord=f}return h}var nr=class i extends $t{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function g(b,m,d,v,x,_,S,A,R,C,w){let M=_/R,I=S/C,T=_/2,V=S/2,U=A/2,O=R+1,k=C+1,D=0,B=0,H=new z;for(let Y=0;Y<k;Y++){let se=Y*I-V;for(let Se=0;Se<O;Se++){let Pe=Se*M-T;H[b]=Pe*v,H[m]=se*x,H[d]=U,l.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[d]=A>0?1:-1,h.push(H.x,H.y,H.z),f.push(Se/R),f.push(1-Y/C),D+=1}}for(let Y=0;Y<C;Y++)for(let se=0;se<R;se++){let Se=u+se+O*Y,Pe=u+se+O*(Y+1),we=u+(se+1)+O*(Y+1),ue=u+(se+1)+O*Y;c.push(Se,Pe,ue),c.push(Pe,we,ue),B+=6}o.addGroup(p,B,w),p+=B,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=Xr(i[t]);for(let r in n)e[r]=n[r]}return e}function Im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var oi={clone:Xr,merge:_n},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_a=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},er=new z,Qh=new qe,ef=new qe,Bt=class extends _a{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ef),t.subVectors(ef,Qh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,gs=1,Bo=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(ms,gs,e,t);r.layers=this.layers,this.add(r);let s=new Bt(ms,gs,e,t);s.layers=this.layers,this.add(s);let a=new Bt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Bt(ms,gs,e,t);o.layers=this.layers,this.add(o);let c=new Bt(ms,gs,e,t);c.layers=this.layers,this.add(c);let l=new Bt(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ya=class extends Jt{constructor(e=[],t=Hr,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zo=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ya(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:on});s.uniforms.tEquirect.value=t;let a=new Ct(r,s),o=t.minFilter;return t.minFilter===hn&&(t.minFilter=vt),new Bo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},wn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(l,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ir=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=No,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new z,rr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var tf=new z,nf=new ht,rf=new ht,Fm=new z,sf=new We,To=new z,Cl=new xn,af=new We,Pl=new pi,Ma=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new St),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(r),e.ray.intersectsSphere(Cl)!==!1&&(af.copy(r).invert(),Pl.copy(e.ray).applyMatrix4(af),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nf.fromBufferAttribute(r.attributes.skinIndex,e),rf.fromBufferAttribute(r.attributes.skinWeight,e),tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=rf.getComponent(s);if(a!==0){let o=nf.getComponent(s);sf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fm.copy(tf).applyMatrix4(sf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jn=class extends Jt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Zt,h=Zt,f,u){super(null,a,o,c,l,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},of=new We,Nm=new We,Sa=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Nm;of.multiplyMatrices(o,t[s]),of.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jn(t,e,e,An,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Rs),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},sr=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new We,cf=new We,Ao=[],lf=new St,Om=new We,la=new Ct,ua=new xn,Dr=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new St),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),lf.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),ua.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),cf.multiplyMatrices(n,bs),la.matrixWorld=cf,la.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let c=Ao[a];c.instanceId=s,c.object=this,t.push(c)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(r*this.count),r,this.count,Fs,cn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Il=new z,km=new z,Bm=new nt,hi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Il.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),r=this.coplanarPoint(Il).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new xn,zm=new qe(.5,.5),Eo=new z,Yn=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,a=new hi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],p=s[7],g=s[8],b=s[9],m=s[10],d=s[11],v=s[12],x=s[13],_=s[14],S=s[15];if(r[0].setComponents(l-a,p-h,d-g,S-v).normalize(),r[1].setComponents(l+a,p+h,d+g,S+v).normalize(),r[2].setComponents(l+o,p+f,d+b,S+x).normalize(),r[3].setComponents(l-o,p-f,d-b,S-x).normalize(),n)r[4].setComponents(c,u,m,_).normalize(),r[5].setComponents(l-c,p-u,d-m,S-_).normalize();else if(r[4].setComponents(l-c,p-u,d-m,S-_).normalize(),t===ii)r[5].setComponents(l+c,p+u,d+m,S+_).normalize();else if(t===ga)r[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=zm.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Eo.x=r.normal.x>0?e.max.x:e.min.x,Eo.y=r.normal.y>0?e.max.y:e.min.y,Eo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new z,Ho=new z,uf=new We,ha=new pi,Ro=new xn,Dl=new z,hf=new z,Lr=class extends Nt{constructor(e=new $t,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Vo.fromBufferAttribute(t,r-1),Ho.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Vo.distanceTo(Ho);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Ro.radius+=s,e.ray.intersectsSphere(Ro)===!1)return;uf.copy(r).invert(),ha.copy(e.ray).applyMatrix4(uf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=h.getX(b),v=h.getX(b+1),x=Co(this,e,ha,c,d,v,b);x&&t.push(x)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),d=Co(this,e,ha,c,b,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=Co(this,e,ha,c,b,b+1,b);d&&t.push(d)}if(this.isLineLoop){let b=Co(this,e,ha,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Co(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,r),Ho.fromBufferAttribute(o,s),t.distanceSqToSegment(Vo,Ho,Dl,hf)>n)return;Dl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dl);if(!(l<e.near||l>e.far))return{distance:l,point:hf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ff=new z,df=new z,wa=class extends Lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ff.fromBufferAttribute(t,r),df.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ff.distanceTo(df);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends Lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ps=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new We,Vl=new pi,Po=new xn,Io=new z,Aa=class extends Nt{constructor(e=new $t,t=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Po.radius+=s,e.ray.intersectsSphere(Po)===!1)return;pf.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(pf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,b=p;g<b;g++){let m=l.getX(g);Io.fromBufferAttribute(f,m),mf(Io,m,c,r,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,b=p;g<b;g++)Io.fromBufferAttribute(f,g),mf(Io,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function mf(i,e,t,n,r,s,a){let o=Vl.distanceSqToPoint(i);if(o<t){let c=new z;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends Jt{constructor(e,t,n,r,s,a,o,c,l,h,f,u){super(null,a,o,c,l,h,r,s,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ra=class extends Jt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends Jt{constructor(e,t,n=or,r,s,a,o=Zt,c=Zt,l,h=ys,f=1){if(h!==ys&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ar=class i extends $t{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],p=[],g=0,b=[],m=n/2,d=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(p,2));function v(){let _=new z,S=new z,A=0,R=(t-e)/n;for(let C=0;C<=s;C++){let w=[],M=C/s,I=M*(t-e)+e;for(let T=0;T<=r;T++){let V=T/r,U=V*c+o,O=Math.sin(U),k=Math.cos(U);S.x=I*O,S.y=-M*n+m,S.z=I*k,f.push(S.x,S.y,S.z),_.set(O,R,k).normalize(),u.push(_.x,_.y,_.z),p.push(V,1-M),w.push(g++)}b.push(w)}for(let C=0;C<r;C++)for(let w=0;w<s;w++){let M=b[w][C],I=b[w+1][C],T=b[w+1][C+1],V=b[w][C+1];(e>0||w!==0)&&(h.push(M,I,V),A+=3),(t>0||w!==s-1)&&(h.push(I,T,V),A+=3)}l.addGroup(d,A,0),d+=A}function x(_){let S=g,A=new qe,R=new z,C=0,w=_===!0?e:t,M=_===!0?1:-1;for(let T=1;T<=r;T++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let T=0;T<=r;T++){let U=T/r*c+o,O=Math.cos(U),k=Math.sin(U);R.x=w*k,R.y=m*M,R.z=w*O,f.push(R.x,R.y,R.z),u.push(0,M,0),A.x=O*.5+.5,A.y=k*.5*M+.5,p.push(A.x,A.y),g++}for(let T=0;T<r;T++){let V=S+T,U=I+T;_===!0?h.push(U,U+1,V):h.push(U+1,U,V),C+=3}l.addGroup(d,C,_===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class i extends ar{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class i extends $t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,f=e/o,u=t/c,p=[],g=[],b=[],m=[];for(let d=0;d<h;d++){let v=d*u-a;for(let x=0;x<l;x++){let _=x*f-s;g.push(_,-v,0),b.push(0,0,1),m.push(x/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<o;v++){let x=v+l*d,_=v+l*(d+1),S=v+1+l*(d+1),A=v+1+l*d;p.push(x,_,A),p.push(_,S,A)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(b,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends $t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new z,u=new z,p=[],g=[],b=[],m=[];for(let d=0;d<=n;d++){let v=[],x=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let A=S/t;f.x=-e*Math.cos(r+A*s)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(r+A*s)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(A+_,1-x),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let x=h[d][v+1],_=h[d][v],S=h[d+1][v],A=h[d+1][v+1];(d!==0||a>0)&&p.push(x,_,A),(d!==n-1||c<Math.PI)&&p.push(_,S,A)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(b,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ia=class i extends $t{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new z,f=new z,u=new z;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let b=g/r*s,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let b=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,v=(r+1)*p+g;a.push(b,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fr=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends Fr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Da=class extends Tn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Go=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hm(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function gf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function od(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Fi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:s=e,o=2*t-n;break;case Bl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case Bl:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),b=g*g,m=b*g,d=-u*m+2*u*b-u*g,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,x=(-1-p)*m+(1.5+p)*b+.5*g,_=p*m-p*b;for(let S=0;S!==o;++S)s[S]=d*a[h+S]+v*a[l+S]+x*a[c+S]+_*a[f+S];return s}},qo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*f+a[c+u]*h;return s}},jo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Vm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Lo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[u+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Cr;var Ni=class extends In{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Rr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};La.prototype.ValueTypeName="color";var mi=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};mi.prototype.ValueTypeName="number";var Yo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Wt.slerpFlat(s,0,a,l-o,a,l,c);return s}},gi=class extends In{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends In{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Rr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};bi.prototype.ValueTypeName="vector";var Ua=class{constructor(e="",t=-1,n=[],r=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wm(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(In.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=Hm(c);c=gf(c,1,h),l=gf(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new mi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let f=h[1],u=r[f];u||(r[f]=u=[]),u.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,p,g,b){if(p.length!==0){let m=[],d=[];od(p,m,d,g),m.length!==0&&b.push(new f(u,m,d))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let b=0;b<u[g].morphTargets.length;b++)p[u[g].morphTargets[b]]=-1;for(let b in p){let m=[],d=[];for(let v=0;v!==u[g].morphTargets.length;++v){let x=u[g];m.push(x.time),d.push(x.morphTarget===b?1:0)}r.push(new mi(".morphTargetInfluence["+b+"]",m,d))}c=p.length*a}else{let p=".bones["+t[f].name+"]";n(bi,p+".position",u,"pos",r),n(gi,p+".quaternion",u,"rot",r),n(bi,p+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return La;case"quaternion":return gi;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gm(i.type);if(i.times===void 0){let t=[],n=[];od(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ko=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xc=new Ko,ai=class{constructor(e){this.manager=e!==void 0?e:Xc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Hl=class extends Error{constructor(e,t){super(e),this.response=t}},Nr=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=di.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:r});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,b=0,m=new ReadableStream({start(d){v();function v(){f.read().then(({done:x,value:_})=>{if(x)d.close();else{b+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let A=0,R=h.length;A<R;A++){let C=h[A];C.onProgress&&C.onProgress(S)}d.enqueue(_),v()}},x=>{d.error(x)})}}});return new Response(m)}else throw new Hl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{di.add(`file:${e}`,l);let h=Ii[e];delete Ii[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xs=new WeakMap,Zo=class extends ai{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=xs.get(a);f===void 0&&(f=[],xs.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=Ms("img");function c(){h(),t&&t(this);let f=xs.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}xs.delete(this),s.manager.itemEnd(e)}function l(f){h(),r&&r(f),di.remove(`image:${e}`);let u=xs.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}xs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Fa=class extends ai{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new jn,o=new Nr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:qn,a.wrapT=l.wrapT!==void 0?l.wrapT:qn,a.magFilter=l.magFilter!==void 0?l.magFilter:vt,a.minFilter=l.minFilter!==void 0?l.minFilter:vt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=hn),l.mipmapCount===1&&(a.minFilter=vt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,r),a}},ki=class extends ai{constructor(e){super(e)}load(e,t,n,r){let s=new Jt,a=new Zo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ds=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ll=new We,bf=new z,xf=new z,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yn,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gl=class extends Na{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Pr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Or=class extends Ds{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vf=new We,fa=new z,Ul=new z,Wl=class extends Na{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),r.makeTranslation(-fa.x,-fa.y,-fa.z),vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,n.coordinateSystem,n.reversedDepth)}},Bi=class extends Ds{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zi=class extends _a{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Na{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fl=new WeakMap,Oa=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(Fl.has(a)===!0)r&&r(Fl.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Fl.set(c,l),di.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jo=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var du="\\[\\]\\.:\\/",Xm=new RegExp("["+du+"]","g"),pu="[^"+du+"]",qm="[^"+du.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",pu),Ym=/(WCOD+)?/.source.replace("WCOD",qm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Jm=new RegExp("^"+jm+Ym+Km+Zm+"$"),$m=["material","materials","bones","map"],ql=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(e){let t=Jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);$m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=ql;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var _f=new We,Br=class{constructor(e,t,n=0,r=1/0){this.ray=new pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,n=[]){return jl(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)jl(e[r],this,n,t);return n.sort(yf),n}};function yf(i,e){return i.distance-e.distance}function jl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)jl(s[a],e,t,!0)}}function mu(i,e,t,n){let r=Qm(n);switch(t){case ru:return i*e;case Fs:return i*e/r.components*r.byteLength;case pc:return i*e/r.components*r.byteLength;case au:return i*e*2/r.components*r.byteLength;case mc:return i*e*2/r.components*r.byteLength;case su:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case gc:return i*e*4/r.components*r.byteLength;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case _c:return Math.max(i,16)*Math.max(e,8)/4;case bc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ns:case kc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(i){switch(i){case Vn:case eu:return{byteLength:1,components:1};case Us:case tu:case It:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case or:case hc:case cn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Id(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function t0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],b=f[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let b=f[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var n0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
}`,r1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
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
}`,Qe={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:r0,alphamap_pars_fragment:s0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:c0,aomap_pars_fragment:l0,batching_pars_vertex:u0,batching_vertex:h0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:w0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:D0,colorspace_pars_fragment:L0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:N0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Y0,envmap_vertex:k0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:V0,fog_pars_fragment:H0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:j0,lights_toon_fragment:K0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:Q0,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:ug,map_particle_pars_fragment:hg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:bg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Lg,dithering_pars_fragment:Ug,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:kg,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Vg,skinning_pars_vertex:Hg,skinning_vertex:Gg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:jg,tonemapping_pars_fragment:Yg,transmission_fragment:Kg,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:$g,uv_vertex:Qg,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:r1,cube_vert:s1,cube_frag:a1,depth_vert:o1,depth_frag:c1,distanceRGBA_vert:l1,distanceRGBA_frag:u1,equirect_vert:h1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:b1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:A1,meshtoon_vert:E1,meshtoon_frag:R1,points_vert:C1,points_frag:P1,shadow_vert:I1,shadow_frag:D1,sprite_vert:L1,sprite_frag:U1},Ne={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vi={basic:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:_n([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:_n([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:_n([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:_n([Ne.points,Ne.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:_n([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:_n([Ne.common,Ne.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:_n([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:_n([Ne.sprite,Ne.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:_n([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:_n([Ne.lights,Ne.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};vi.physical={uniforms:_n([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var qc={r:0,b:0,g:0},qr=new zn,F1=new We;function N1(i,e,t,n,r,s,a){let o=new Be(0),c=s===!0?0:1,l,h,f=null,u=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function b(x){let _=!1,S=g(x);S===null?d(o,c):S&&S.isColor&&(d(S,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===za)?(h===void 0&&(h=new Ct(new nr(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Xr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),qr.copy(_.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(qr)),h.material.toneMapped=lt.getTransfer(S.colorSpace)!==mt,(f!==S||u!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ct(new si(2,2),new gt({name:"BackgroundMaterial",uniforms:Xr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(qc,fu(i)),n.buffers.color.setClear(qc.r,qc.g,qc.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:b,addToRenderList:m,dispose:v}}function O1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(M,I,T,V,U){let O=!1,k=f(V,T,I);s!==k&&(s=k,l(s.object)),O=p(M,V,T,U),O&&g(M,V,T,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(M,I,T,V),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,T){let V=T.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let O=U[I.id];O===void 0&&(O={},U[I.id]=O);let k=O[V];return k===void 0&&(k=u(c()),O[V]=k),k}function u(M){let I=[],T=[],V=[];for(let U=0;U<t;U++)I[U]=0,T[U]=0,V[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:T,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,I,T,V){let U=s.attributes,O=I.attributes,k=0,D=T.getAttributes();for(let B in D)if(D[B].location>=0){let Y=U[B],se=O[B];if(se===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),Y===void 0||Y.attribute!==se||se&&Y.data!==se.data)return!0;k++}return s.attributesNum!==k||s.index!==V}function g(M,I,T,V){let U={},O=I.attributes,k=0,D=T.getAttributes();for(let B in D)if(D[B].location>=0){let Y=O[B];Y===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));let se={};se.attribute=Y,Y&&Y.data&&(se.data=Y.data),U[B]=se,k++}s.attributes=U,s.attributesNum=k,s.index=V}function b(){let M=s.newAttributes;for(let I=0,T=M.length;I<T;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let T=s.newAttributes,V=s.enabledAttributes,U=s.attributeDivisors;T[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),U[M]!==I&&(i.vertexAttribDivisor(M,I),U[M]=I)}function v(){let M=s.newAttributes,I=s.enabledAttributes;for(let T=0,V=I.length;T<V;T++)I[T]!==M[T]&&(i.disableVertexAttribArray(T),I[T]=0)}function x(M,I,T,V,U,O,k){k===!0?i.vertexAttribIPointer(M,I,T,U,O):i.vertexAttribPointer(M,I,T,V,U,O)}function _(M,I,T,V){b();let U=V.attributes,O=T.getAttributes(),k=I.defaultAttributeValues;for(let D in O){let B=O[D];if(B.location>=0){let H=U[D];if(H===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){let Y=H.normalized,se=H.itemSize,Se=e.get(H);if(Se===void 0)continue;let Pe=Se.buffer,we=Se.type,ue=Se.bytesPerElement,X=we===i.INT||we===i.UNSIGNED_INT||H.gpuType===hc;if(H.isInterleavedBufferAttribute){let L=H.data,G=L.stride,oe=H.offset;if(L.isInstancedInterleavedBuffer){for(let ee=0;ee<B.locationSize;ee++)d(B.location+ee,L.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ee=0;ee<B.locationSize;ee++)x(B.location+ee,se/B.locationSize,we,Y,G*ue,(oe+se/B.locationSize*ee)*ue,X)}else{if(H.isInstancedBufferAttribute){for(let L=0;L<B.locationSize;L++)d(B.location+L,H.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let L=0;L<B.locationSize;L++)m(B.location+L);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let L=0;L<B.locationSize;L++)x(B.location+L,se/B.locationSize,we,Y,se*ue,se/B.locationSize*L*ue,X)}}else if(k!==void 0){let Y=k[D];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(B.location,Y);break;case 3:i.vertexAttrib3fv(B.location,Y);break;case 4:i.vertexAttrib4fv(B.location,Y);break;default:i.vertexAttrib1fv(B.location,Y)}}}}v()}function S(){C();for(let M in n){let I=n[M];for(let T in I){let V=I[T];for(let U in V)h(V[U].object),delete V[U];delete I[T]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let T in I){let V=I[T];for(let U in V)h(V[U].object),delete V[U];delete I[T]}delete n[M.id]}function R(M){for(let I in n){let T=n[I];if(T[M.id]===void 0)continue;let V=T[M.id];for(let U in V)h(V[U].object),delete V[U];delete T[M.id]}}function C(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function k1(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b]*u[b];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function B1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===It&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cn&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:S,maxSamples:A}}function z1(i){let e=this,t=null,n=0,r=!1,s=!1,a=new hi,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:n,x=v*4,_=d.clippingState||null;c.value=_,_=h(g,u,x,p);for(let S=0;S!==x;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let d=p+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==b;++x,_+=4)a.copy(f[x]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function V1(i){let e=new WeakMap;function t(a,o){return o===cc?a.mapping=Hr:o===lc&&(a.mapping=Gr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===cc||o===lc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new zo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Bs=4,cd=[.125,.215,.35,.446,.526,.582],Kr=20,gu=new zi,ld=new Be,bu=null,xu=0,vu=0,_u=!1,Yr=(1+Math.sqrt(5))/2,ks=1/Yr,ud=[new z(-Yr,ks,0),new z(Yr,ks,0),new z(-ks,0,Yr),new z(ks,0,Yr),new z(0,Yr,-ks),new z(0,Yr,ks),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],H1=new z,Vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=H1}=s;bu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,xu,vu),this._renderer.xr.enabled=_u,e.scissorTest=!1,jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:It,format:An,colorSpace:en,depthBuffer:!1},r=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(s)),this._blurMaterial=W1(s,e,t)}return r}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,n,r,s){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(ld),f.toneMapping=Hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let b=new tn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Ct(new nr,b),d=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,d=!0):(b.color.copy(ld),d=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));let S=this._cubeSize;jc(r,_*S,x>2?S:0,S,S),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Hr||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;jc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ud[(r-s-1)%ud.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ct(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Kr-1),b=s/g,m=isFinite(s)?1+Math.floor(h*b):Kr;m>Kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kr}`);let d=[],v=0;for(let R=0;R<Kr;++R){let C=R/b,w=Math.exp(-C*C/2);d.push(w),R===0?v+=w:R<m&&(v+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[r],S=3*_*(r>x-Bs?r-x+Bs:0),A=4*(this._cubeSize-_);jc(t,S,A,3*_,2*_),c.setRenderTarget(t),c.render(f,gu)}};function G1(i){let e=[],t=[],n=[],r=i,s=i-Bs+1+cd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Bs?c=cd[a-i+Bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,b=3,m=2,d=1,v=new Float32Array(b*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,C=A>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(w,b*g*A),x.set(u,m*g*A);let M=[A,A,A,A,A,A];_.set(M,d*g*A)}let S=new $t;S.setAttribute("position",new Ft(v,b)),S.setAttribute("uv",new Ft(x,m)),S.setAttribute("faceIndex",new Ft(_,d)),e.push(S),r>Bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hd(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function W1(i,e,t){let n=new Float32Array(Kr),r=new z(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function fd(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function dd(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function Pu(){return`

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
	`}function X1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===cc||c===lc,h=c===Hr||c===Gr;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Vs(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Vs(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function j1(i,e,t,n){let r={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,g=f.attributes.position,b=0;if(p!==null){let v=p.array;b=p.version;for(let x=0,_=v.length;x<_;x+=3){let S=v[x+0],A=v[x+1],R=v[x+2];u.push(S,A,A,R,R,S)}}else if(g!==void 0){let v=g.array;b=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let S=x+0,A=x+1,R=x+2;u.push(S,A,A,R,R,S)}}else return;let m=new(hu(u)?va:xa)(u,1);m.version=b;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function h(f){let u=s.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Y1(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*a),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(u,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,b,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*b[v];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function K1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Z1(i,e,t){let n=new WeakMap,r=new ht;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let _=o.attributes.position.count*x,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*S*4*f),R=new ba(A,_,S,f);R.type=cn,R.needsUpdate=!0;let C=x*4;for(let M=0;M<f;M++){let I=m[M],T=d[M],V=v[M],U=_*S*4*M;for(let O=0;O<I.count;O++){let k=O*C;p===!0&&(r.fromBufferAttribute(I,O),A[U+k+0]=r.x,A[U+k+1]=r.y,A[U+k+2]=r.z,A[U+k+3]=0),g===!0&&(r.fromBufferAttribute(T,O),A[U+k+4]=r.x,A[U+k+5]=r.y,A[U+k+6]=r.z,A[U+k+7]=0),b===!0&&(r.fromBufferAttribute(V,O),A[U+k+8]=r.x,A[U+k+9]=r.y,A[U+k+10]=r.z,A[U+k+11]=V.itemSize===4?r.w:1)}}u={count:f,texture:R,size:new qe(_,S)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function J1(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Dd=new Jt,pd=new Ur(1,1),Ld=new ba,Ud=new Ts,Fd=new ya,md=[],gd=[],bd=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=md[r];if(s===void 0&&(s=new Float32Array(r),md[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),sn(t,n)}}function ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),sn(t,n)}}function rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),sn(t,n)}}function sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function db(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(pd.compareFunction=cu,s=pd):s=Dd,t.setTexture2D(e||s,r)}function pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ud,r)}function mb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Fd,r)}function gb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ld,r)}function bb(i){switch(i){case 5126:return $1;case 35664:return Q1;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return rb;case 5124:case 35670:return sb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return cb;case 5125:return lb;case 36294:return ub;case 36295:return hb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function xb(i,e){i.uniform1fv(this.addr,e)}function vb(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function _b(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function yb(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Mb(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sb(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wb(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tb(i,e){i.uniform1iv(this.addr,e)}function Ab(i,e){i.uniform2iv(this.addr,e)}function Eb(i,e){i.uniform3iv(this.addr,e)}function Rb(i,e){i.uniform4iv(this.addr,e)}function Cb(i,e){i.uniform1uiv(this.addr,e)}function Pb(i,e){i.uniform2uiv(this.addr,e)}function Ib(i,e){i.uniform3uiv(this.addr,e)}function Db(i,e){i.uniform4uiv(this.addr,e)}function Lb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Dd,s[a])}function Ub(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ud,s[a])}function Fb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Fd,s[a])}function Nb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ld,s[a])}function Ob(i){switch(i){case 5126:return xb;case 35664:return vb;case 35665:return _b;case 35666:return yb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Nb}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ob(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function kb(i,e,t){let n=i.name,r=n.length;for(yu.lastIndex=0;;){let s=yu.exec(n),a=yu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){_d(t,l===void 0?new Mu(o,i,e):new Su(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new wu(o),_d(t,f)),t=f}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);kb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bb=37297,zb=0;function Vb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Md=new nt;function Hb(i){lt._getMatrix(Md,lt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Vb(i.getShaderSource(e),o)}else return s}function Gb(i,e){let t=Hb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wb(i,e){let t;switch(e){case zf:t="Linear";break;case Vf:t="Reinhard";break;case Hf:t="Cineon";break;case Gf:t="ACESFilmic";break;case oc:t="AgX";break;case Xf:t="Neutral";break;case Wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yc=new z;function Xb(){lt.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),e=Yc.y.toFixed(4),t=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function jb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qa(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Kb,Jb)}var Zb=new Map;function Jb(i,e){let t=Qe[e];if(t===void 0){let n=Zb.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace($b,Qb)}function Qb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hr:case Gr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gr&&(e="ENVMAP_MODE_REFRACTION"),e}function ix(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Bf:e="ENVMAP_BLENDING_ADD";break}return e}function rx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ex(t),l=tx(t),h=nx(t),f=ix(t),u=rx(t),p=qb(t),g=jb(s),b=r.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qa).join(`
`),d.length>0&&(d+=`
`)):(m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),d=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Wb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Gb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Tu(a),a=wd(a,t),a=Td(a,t),o=Tu(o),o=wd(o,t),o=Td(o,t),a=Ad(a),o=Ad(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=v+m+a,_=v+d+o,S=yd(r,r.VERTEX_SHADER,x),A=yd(r,r.FRAGMENT_SHADER,_);r.attachShader(b,S),r.attachShader(b,A),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function R(I){if(i.debug.checkShaderErrors){let T=r.getProgramInfoLog(b)||"",V=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(A)||"",O=T.trim(),k=V.trim(),D=U.trim(),B=!0,H=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,S,A);else{let Y=Sd(r,S,"vertex"),se=Sd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+Y+`
`+se)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||D==="")&&(H=!1);H&&(I.diagnostics={runnable:B,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:D,prefix:d}})}r.deleteShader(S),r.deleteShader(A),C=new zs(r,b),w=Yb(r,b)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(b,Bb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=A,this}var ax=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,r,s,a){let o=new As,c=new Au,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,T,V){let U=T.fog,O=V.geometry,k=w.isMeshStandardMaterial?T.environment:null,D=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),B=D&&D.mapping===za?D.image.height:null,H=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=Y!==void 0?Y.length:0,Se=0;O.morphAttributes.position!==void 0&&(Se=1),O.morphAttributes.normal!==void 0&&(Se=2),O.morphAttributes.color!==void 0&&(Se=3);let Pe,we,ue,X;if(H){let Te=vi[H];Pe=Te.vertexShader,we=Te.fragmentShader}else Pe=w.vertexShader,we=w.fragmentShader,c.update(w),ue=c.getVertexShaderID(w),X=c.getFragmentShaderID(w);let L=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),oe=V.isInstancedMesh===!0,ee=V.isBatchedMesh===!0,pe=!!w.map,Re=!!w.matcap,N=!!D,te=!!w.aoMap,J=!!w.lightMap,W=!!w.bumpMap,ae=!!w.normalMap,me=!!w.displacementMap,ce=!!w.emissiveMap,De=!!w.metalnessMap,it=!!w.roughnessMap,re=w.anisotropy>0,E=w.clearcoat>0,y=w.dispersion>0,F=w.iridescence>0,$=w.sheen>0,Z=w.transmission>0,K=re&&!!w.anisotropyMap,Me=E&&!!w.clearcoatMap,fe=E&&!!w.clearcoatNormalMap,be=E&&!!w.clearcoatRoughnessMap,ye=F&&!!w.iridescenceMap,de=F&&!!w.iridescenceThicknessMap,ve=$&&!!w.sheenColorMap,Fe=$&&!!w.sheenRoughnessMap,Ue=!!w.specularMap,Ee=!!w.specularColorMap,Xe=!!w.specularIntensityMap,q=Z&&!!w.transmissionMap,xe=Z&&!!w.thicknessMap,Ae=!!w.gradientMap,Le=!!w.alphaMap,j=w.alphaTest>0,ne=!!w.alphaHash,_e=!!w.extensions,ge=Hi;w.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Oe={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:Pe,fragmentShader:we,defines:w.defines,customVertexShaderID:ue,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:ee,batchingColor:ee&&V._colorsTexture!==null,instancing:oe,instancingColor:oe&&V.instanceColor!==null,instancingMorph:oe&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:en,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:Re,envMap:N,envMapMode:N&&D.mapping,envMapCubeUVHeight:B,aoMap:te,lightMap:J,bumpMap:W,normalMap:ae,displacementMap:u&&me,emissiveMap:ce,normalMapObjectSpace:ae&&w.normalMapType===Zf,normalMapTangentSpace:ae&&w.normalMapType===Wc,metalnessMap:De,roughnessMap:it,anisotropy:re,anisotropyMap:K,clearcoat:E,clearcoatMap:Me,clearcoatNormalMap:fe,clearcoatRoughnessMap:be,dispersion:y,iridescence:F,iridescenceMap:ye,iridescenceThicknessMap:de,sheen:$,sheenColorMap:ve,sheenRoughnessMap:Fe,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:Xe,transmission:Z,transmissionMap:q,thicknessMap:xe,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===Ar&&w.alphaToCoverage===!1,alphaMap:Le,alphaTest:j,alphaHash:ne,combine:w.combine,mapUv:pe&&b(w.map.channel),aoMapUv:te&&b(w.aoMap.channel),lightMapUv:J&&b(w.lightMap.channel),bumpMapUv:W&&b(w.bumpMap.channel),normalMapUv:ae&&b(w.normalMap.channel),displacementMapUv:me&&b(w.displacementMap.channel),emissiveMapUv:ce&&b(w.emissiveMap.channel),metalnessMapUv:De&&b(w.metalnessMap.channel),roughnessMapUv:it&&b(w.roughnessMap.channel),anisotropyMapUv:K&&b(w.anisotropyMap.channel),clearcoatMapUv:Me&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&b(w.sheenRoughnessMap.channel),specularMapUv:Ue&&b(w.specularMap.channel),specularColorMapUv:Ee&&b(w.specularColorMap.channel),specularIntensityMapUv:Xe&&b(w.specularIntensityMap.channel),transmissionMapUv:q&&b(w.transmissionMap.channel),thicknessMapUv:xe&&b(w.thicknessMap.channel),alphaMapUv:Le&&b(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ae||re),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(pe||Le),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:G,skinning:V.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===mt,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_e&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&w.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(v(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let M=g[w.type],I;if(M){let T=vi[M];I=oi.clone(T.uniforms)}else I=w.uniforms;return I}function S(w,M){let I;for(let T=0,V=h.length;T<V;T++){let U=h[T];if(U.cacheKey===M){I=U,++I.usedTimes;break}}return I===void 0&&(I=new sx(i,M,w,s),h.push(I)),I}function A(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function cx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,u,p,g,b,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=b,d.group=m),e++,d}function o(f,u,p,g,b,m){let d=a(f,u,p,g,b,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(f,u,p,g,b,m){let d=a(f,u,p,g,b,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||lx),n.length>1&&n.sort(u||Rd),r.length>1&&r.sort(u||Rd)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function ux(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Cd,i.set(n,[a])):r>=s.length?(a=new Cd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Be};break;case"SpotLight":t={position:new z,direction:new z,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){let e=new hx,t=fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let r=new z,s=new We,a=new We;function o(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,b=0,m=0,d=0,v=0,x=0,_=0,S=0,A=0,R=0;l.sort(px);for(let w=0,M=l.length;w<M;w++){let I=l[w],T=I.color,V=I.intensity,U=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=T.r*V,f+=T.g*V,u+=T.b*V;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],V);R++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=k,p++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(T).multiplyScalar(V),k.distance=U,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[b]=k;let D=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,D.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[b]=D.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.spotShadow[b]=B,n.spotShadowMap[b]=O,_++}b++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(T).multiplyScalar(V),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=k,m++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=k,g++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(V),k.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[d]=k,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,C.directionalLength=p,C.pointLength=g,C.spotLength=b,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=R,n.version=dx++)}function c(l,h){let f=0,u=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let x=l[d];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function Pd(i){let e=new mx(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function gx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Pd(i),e.set(r,[o])):s>=a.length?(o=new Pd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var bx=`void main() {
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
}`;function vx(i,e,t){let n=new Yn,r=new qe,s=new qe,a=new ht,o=new Go({depthPacking:Kf}),c=new Wo,l={},h=t.maxTextureSize,f={[ln]:un,[un]:ln,[nn]:nn},u=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:bx,fragmentShader:xx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ct(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let d=this.type;this.render=function(A,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),T=i.state;T.setBlending(on),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let V=d!==xi&&this.type===xi,U=d===xi&&this.type!==xi;for(let O=0,k=A.length;O<k;O++){let D=A[O],B=D.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let H=B.getFrameExtents();if(r.multiply(H),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/H.x),r.x=s.x*H.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/H.y),r.y=s.y*H.y,B.mapSize.y=s.y)),B.map===null||V===!0||U===!0){let se=this.type!==xi?{minFilter:Zt,magFilter:Zt}:{};B.map!==null&&B.map.dispose(),B.map=new zt(r.x,r.y,se),B.map.texture.name=D.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Y=B.getViewportCount();for(let se=0;se<Y;se++){let Se=B.getViewport(se);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),T.viewport(a),B.updateMatrices(D,se),n=B.getFrustum(),_(R,C,B.camera,D,this.type)}B.isPointLightShadow!==!0&&this.type===xi&&v(B,C),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,I)};function v(A,R){let C=e.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zt(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,C,u,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,C,p,b,null)}function x(A,R,C,w){let M=null,I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let T=M.uuid,V=R.uuid,U=l[T];U===void 0&&(U={},l[T]=U);let O=U[V];O===void 0&&(O=M.clone(),U[V]=O,R.addEventListener("dispose",S)),M=O}if(M.visible=R.visible,M.wireframe=R.wireframe,w===xi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let T=i.properties.get(M);T.light=C}return M}function _(A,R,C,w,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let V=e.update(A),U=A.material;if(Array.isArray(U)){let O=V.groups;for(let k=0,D=O.length;k<D;k++){let B=O[k],H=U[B.materialIndex];if(H&&H.visible){let Y=x(A,H,w,M);A.onBeforeShadow(i,A,R,C,V,Y,B),i.renderBufferDirect(C,null,V,Y,A,B),A.onAfterShadow(i,A,R,C,V,Y,B)}}}else if(U.visible){let O=x(A,U,w,M);A.onBeforeShadow(i,A,R,C,V,O,null),i.renderBufferDirect(C,null,V,O,A,null),A.onAfterShadow(i,A,R,C,V,O,null)}}let T=A.children;for(let V=0,U=T.length;V<U;V++)_(T[V],R,C,w,M)}function S(A){A.target.removeEventListener("dispose",S);for(let C in l){let w=l[C],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var _x={[ec]:tc,[nc]:sc,[ic]:ac,[Er]:rc,[tc]:ec,[sc]:nc,[ac]:ic,[rc]:Er};function yx(i,e){function t(){let q=!1,xe=new ht,Ae=null,Le=new ht(0,0,0,0);return{setMask:function(j){Ae!==j&&!q&&(i.colorMask(j,j,j,j),Ae=j)},setLocked:function(j){q=j},setClear:function(j,ne,_e,ge,Oe){Oe===!0&&(j*=ge,ne*=ge,_e*=ge),xe.set(j,ne,_e,ge),Le.equals(xe)===!1&&(i.clearColor(j,ne,_e,ge),Le.copy(xe))},reset:function(){q=!1,Ae=null,Le.set(-1,0,0,0)}}}function n(){let q=!1,xe=!1,Ae=null,Le=null,j=null;return{setReversed:function(ne){if(xe!==ne){let _e=e.get("EXT_clip_control");ne?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),xe=ne;let ge=j;j=null,this.setClear(ge)}},getReversed:function(){return xe},setTest:function(ne){ne?L(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(ne){Ae!==ne&&!q&&(i.depthMask(ne),Ae=ne)},setFunc:function(ne){if(xe&&(ne=_x[ne]),Le!==ne){switch(ne){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ne}},setLocked:function(ne){q=ne},setClear:function(ne){j!==ne&&(xe&&(ne=1-ne),i.clearDepth(ne),j=ne)},reset:function(){q=!1,Ae=null,Le=null,j=null,xe=!1}}}function r(){let q=!1,xe=null,Ae=null,Le=null,j=null,ne=null,_e=null,ge=null,Oe=null;return{setTest:function(Te){q||(Te?L(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Te){xe!==Te&&!q&&(i.stencilMask(Te),xe=Te)},setFunc:function(Te,Ze,je){(Ae!==Te||Le!==Ze||j!==je)&&(i.stencilFunc(Te,Ze,je),Ae=Te,Le=Ze,j=je)},setOp:function(Te,Ze,je){(ne!==Te||_e!==Ze||ge!==je)&&(i.stencilOp(Te,Ze,je),ne=Te,_e=Ze,ge=je)},setLocked:function(Te){q=Te},setClear:function(Te){Oe!==Te&&(i.clearStencil(Te),Oe=Te)},reset:function(){q=!1,xe=null,Ae=null,Le=null,j=null,ne=null,_e=null,ge=null,Oe=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,b=!1,m=null,d=null,v=null,x=null,_=null,S=null,A=null,R=new Be(0,0,0),C=0,w=!1,M=null,I=null,T=null,V=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,D=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=D>=2);let H=null,Y={},se=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Pe=new ht().fromArray(se),we=new ht().fromArray(Se);function ue(q,xe,Ae,Le){let j=new Uint8Array(4),ne=i.createTexture();i.bindTexture(q,ne),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<Ae;_e++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(xe+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return ne}let X={};X[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),L(i.DEPTH_TEST),a.setFunc(Er),W(!1),ae(Yl),L(i.CULL_FACE),te(on);function L(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function G(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function oe(q,xe){return f[q]!==xe?(i.bindFramebuffer(q,xe),f[q]=xe,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ee(q,xe){let Ae=p,Le=!1;if(q){Ae=u.get(xe),Ae===void 0&&(Ae=[],u.set(xe,Ae));let j=q.textures;if(Ae.length!==j.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,_e=j.length;ne<_e;ne++)Ae[ne]=i.COLOR_ATTACHMENT0+ne;Ae.length=j.length,Le=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ae)}function pe(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let Re={[Bn]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Re[Af]=i.MIN,Re[Ef]=i.MAX;let N={[Vr]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Ba]:i.DST_COLOR,[ka]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function te(q,xe,Ae,Le,j,ne,_e,ge,Oe,Te){if(q===on){b===!0&&(G(i.BLEND),b=!1);return}if(b===!1&&(L(i.BLEND),b=!0),q!==Qo){if(q!==m||Te!==w){if((d!==Bn||_!==Bn)&&(i.blendEquation(i.FUNC_ADD),d=Bn,_=Bn),Te)switch(q){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,x=null,S=null,A=null,R.set(0,0,0),C=0,m=q,w=Te}return}j=j||xe,ne=ne||Ae,_e=_e||Le,(xe!==d||j!==_)&&(i.blendEquationSeparate(Re[xe],Re[j]),d=xe,_=j),(Ae!==v||Le!==x||ne!==S||_e!==A)&&(i.blendFuncSeparate(N[Ae],N[Le],N[ne],N[_e]),v=Ae,x=Le,S=ne,A=_e),(ge.equals(R)===!1||Oe!==C)&&(i.blendColor(ge.r,ge.g,ge.b,Oe),R.copy(ge),C=Oe),m=q,w=!1}function J(q,xe){q.side===nn?G(i.CULL_FACE):L(i.CULL_FACE);let Ae=q.side===un;xe&&(Ae=!Ae),W(Ae),q.blending===Ar&&q.transparent===!1?te(on):te(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),s.setMask(q.colorWrite);let Le=q.stencilWrite;o.setTest(Le),Le&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ce(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(q){M!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),M=q)}function ae(q){q!==Mf?(L(i.CULL_FACE),q!==I&&(q===Yl?i.cullFace(i.BACK):q===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),I=q}function me(q){q!==T&&(k&&i.lineWidth(q),T=q)}function ce(q,xe,Ae){q?(L(i.POLYGON_OFFSET_FILL),(V!==xe||U!==Ae)&&(i.polygonOffset(xe,Ae),V=xe,U=Ae)):G(i.POLYGON_OFFSET_FILL)}function De(q){q?L(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function it(q){q===void 0&&(q=i.TEXTURE0+O-1),H!==q&&(i.activeTexture(q),H=q)}function re(q,xe,Ae){Ae===void 0&&(H===null?Ae=i.TEXTURE0+O-1:Ae=H);let Le=Y[Ae];Le===void 0&&(Le={type:void 0,texture:void 0},Y[Ae]=Le),(Le.type!==q||Le.texture!==xe)&&(H!==Ae&&(i.activeTexture(Ae),H=Ae),i.bindTexture(q,xe||X[q]),Le.type=q,Le.texture=xe)}function E(){let q=Y[H];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Z(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function de(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(q){Pe.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),Pe.copy(q))}function Fe(q){we.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),we.copy(q))}function Ue(q,xe){let Ae=l.get(xe);Ae===void 0&&(Ae=new WeakMap,l.set(xe,Ae));let Le=Ae.get(q);Le===void 0&&(Le=i.getUniformBlockIndex(xe,q.name),Ae.set(q,Le))}function Ee(q,xe){let Le=l.get(xe).get(q);c.get(xe)!==Le&&(i.uniformBlockBinding(xe,Le,q.__bindingPointIndex),c.set(xe,Le))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,Y={},f={},u=new WeakMap,p=[],g=null,b=!1,m=null,d=null,v=null,x=null,_=null,S=null,A=null,R=new Be(0,0,0),C=0,w=!1,M=null,I=null,T=null,V=null,U=null,Pe.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:L,disable:G,bindFramebuffer:oe,drawBuffers:ee,useProgram:pe,setBlending:te,setMaterial:J,setFlipSided:W,setCullFace:ae,setLineWidth:me,setPolygonOffset:ce,setScissorTest:De,activeTexture:it,bindTexture:re,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:ye,texImage3D:de,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:fe,texStorage3D:be,texSubImage2D:$,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:Me,scissor:ve,viewport:Fe,reset:Xe}}function Mx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):Ms("canvas")}function b(E,y,F){let $=1,Z=re(E);if((Z.width>F||Z.height>F)&&($=F/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor($*Z.width),Me=Math.floor($*Z.height);f===void 0&&(f=g(K,Me));let fe=y?g(K,Me):f;return fe.width=K,fe.height=Me,fe.getContext("2d").drawImage(E,0,0,K,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+Me+")."),fe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,y,F,$,Z=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=y;if(y===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),y===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){let Me=Z?ma:lt.getTransfer($);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Me===mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(E,y){let F;return E?y===null||y===or||y===cr?F=i.DEPTH24_STENCIL8:y===cn?F=i.DEPTH32F_STENCIL8:y===Us&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===or||y===cr?F=i.DEPTH_COMPONENT24:y===cn?F=i.DEPTH_COMPONENT32F:y===Us&&(F=i.DEPTH_COMPONENT16),F}function S(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==vt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),C(y),y.isVideoTexture&&h.delete(y)}function R(E){let y=E.target;y.removeEventListener("dispose",R),M(y)}function C(E){let y=n.get(E);if(y.__webglInit===void 0)return;let F=E.source,$=u.get(F);if($){let Z=$[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(E),Object.keys($).length===0&&u.delete(F)}n.remove(E)}function w(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let F=E.source,$=u.get(F);delete $[y.__cacheKey],a.memory.textures--}function M(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Z=0;Z<y.__webglFramebuffer[$].length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[$][Z]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=E.textures;for(let $=0,Z=F.length;$<Z;$++){let K=n.get(F[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(F[$])}n.remove(E)}let I=0;function T(){I=0}function V(){let E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function U(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function O(E,y){let F=n.get(E);if(E.isVideoTexture&&De(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,E,y);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function k(E,y){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){X(F,E,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function D(E,y){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){X(F,E,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function B(E,y){let F=n.get(E);if(E.version>0&&F.__version!==E.version){L(F,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let H={[bn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[_s]:i.MIRRORED_REPEAT},Y={[Zt]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[Ls]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},se={[Jf]:i.NEVER,[id]:i.ALWAYS,[$f]:i.LESS,[cu]:i.LEQUAL,[Qf]:i.EQUAL,[nd]:i.GEQUAL,[ed]:i.GREATER,[td]:i.NOTEQUAL};function Se(E,y){if(y.type===cn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===vt||y.magFilter===Ls||y.magFilter===Wr||y.magFilter===hn||y.minFilter===vt||y.minFilter===Ls||y.minFilter===Wr||y.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,H[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,H[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,H[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Y[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Y[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Zt||y.minFilter!==Wr&&y.minFilter!==hn||y.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Pe(E,y){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let $=y.source,Z=u.get($);Z===void 0&&(Z={},u.set($,Z));let K=U(y);if(K!==E.__cacheKey){Z[K]===void 0&&(Z[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[K].usedTimes++;let Me=Z[E.__cacheKey];Me!==void 0&&(Z[E.__cacheKey].usedTimes--,Me.usedTimes===0&&w(y)),E.__cacheKey=K,E.__webglTexture=Z[K].texture}return F}function we(E,y,F){return Math.floor(Math.floor(E/F)/y)}function ue(E,y,F,$){let K=E.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,$,y.data);else{K.sort((de,ve)=>de.start-ve.start);let Me=0;for(let de=1;de<K.length;de++){let ve=K[Me],Fe=K[de],Ue=ve.start+ve.count,Ee=we(Fe.start,y.width,4),Xe=we(ve.start,y.width,4);Fe.start<=Ue+1&&Ee===Xe&&we(Fe.start+Fe.count-1,y.width,4)===Ee?ve.count=Math.max(ve.count,Fe.start+Fe.count-ve.start):(++Me,K[Me]=Fe)}K.length=Me+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let de=0,ve=K.length;de<ve;de++){let Fe=K[de],Ue=Math.floor(Fe.start/4),Ee=Math.ceil(Fe.count/4),Xe=Ue%y.width,q=Math.floor(Ue/y.width),xe=Ee,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,Xe,q,xe,Ae,F,$,y.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function X(E,y,F){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let Z=Pe(E,y),K=y.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+F);let Me=n.get(K);if(K.version!==Me.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let fe=lt.getPrimaries(lt.workingColorSpace),be=y.colorSpace===Gi?null:lt.getPrimaries(y.colorSpace),ye=y.colorSpace===Gi||fe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let de=b(y.image,!1,r.maxTextureSize);de=it(y,de);let ve=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),Ue=x(y.internalFormat,ve,Fe,y.colorSpace,y.isVideoTexture);Se($,y);let Ee,Xe=y.mipmaps,q=y.isVideoTexture!==!0,xe=Me.__version===void 0||Z===!0,Ae=K.dataReady,Le=S(y,de);if(y.isDepthTexture)Ue=_(y.format===lr,y.type),xe&&(q?t.texStorage2D(i.TEXTURE_2D,1,Ue,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Ue,de.width,de.height,0,ve,Fe,null));else if(y.isDataTexture)if(Xe.length>0){q&&xe&&t.texStorage2D(i.TEXTURE_2D,Le,Ue,Xe[0].width,Xe[0].height);for(let j=0,ne=Xe.length;j<ne;j++)Ee=Xe[j],q?Ae&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,ve,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,j,Ue,Ee.width,Ee.height,0,ve,Fe,Ee.data);y.generateMipmaps=!1}else q?(xe&&t.texStorage2D(i.TEXTURE_2D,Le,Ue,de.width,de.height),Ae&&ue(y,de,ve,Fe)):t.texImage2D(i.TEXTURE_2D,0,Ue,de.width,de.height,0,ve,Fe,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){q&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ue,Xe[0].width,Xe[0].height,de.depth);for(let j=0,ne=Xe.length;j<ne;j++)if(Ee=Xe[j],y.format!==An)if(ve!==null)if(q){if(Ae)if(y.layerUpdates.size>0){let _e=mu(Ee.width,Ee.height,y.format,y.type);for(let ge of y.layerUpdates){let Oe=Ee.data.subarray(ge*_e/Ee.data.BYTES_PER_ELEMENT,(ge+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ge,Ee.width,Ee.height,1,ve,Oe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,de.depth,ve,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ue,Ee.width,Ee.height,de.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,de.depth,ve,Fe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Ue,Ee.width,Ee.height,de.depth,0,ve,Fe,Ee.data)}else{q&&xe&&t.texStorage2D(i.TEXTURE_2D,Le,Ue,Xe[0].width,Xe[0].height);for(let j=0,ne=Xe.length;j<ne;j++)Ee=Xe[j],y.format!==An?ve!==null?q?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,ve,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ae&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,ve,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,j,Ue,Ee.width,Ee.height,0,ve,Fe,Ee.data)}else if(y.isDataArrayTexture)if(q){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ue,de.width,de.height,de.depth),Ae)if(y.layerUpdates.size>0){let j=mu(de.width,de.height,y.format,y.type);for(let ne of y.layerUpdates){let _e=de.data.subarray(ne*j/de.data.BYTES_PER_ELEMENT,(ne+1)*j/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,de.width,de.height,1,ve,Fe,_e)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ve,Fe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,ve,Fe,de.data);else if(y.isData3DTexture)q?(xe&&t.texStorage3D(i.TEXTURE_3D,Le,Ue,de.width,de.height,de.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ve,Fe,de.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,ve,Fe,de.data);else if(y.isFramebufferTexture){if(xe)if(q)t.texStorage2D(i.TEXTURE_2D,Le,Ue,de.width,de.height);else{let j=de.width,ne=de.height;for(let _e=0;_e<Le;_e++)t.texImage2D(i.TEXTURE_2D,_e,Ue,j,ne,0,ve,Fe,null),j>>=1,ne>>=1}}else if(Xe.length>0){if(q&&xe){let j=re(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ue,j.width,j.height)}for(let j=0,ne=Xe.length;j<ne;j++)Ee=Xe[j],q?Ae&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ve,Fe,Ee):t.texImage2D(i.TEXTURE_2D,j,Ue,ve,Fe,Ee);y.generateMipmaps=!1}else if(q){if(xe){let j=re(de);t.texStorage2D(i.TEXTURE_2D,Le,Ue,j.width,j.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Fe,de)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ve,Fe,de);m(y)&&d($),Me.__version=K.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function L(E,y,F){if(y.image.length!==6)return;let $=Pe(E,y),Z=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let K=n.get(Z);if(Z.version!==K.__version||$===!0){t.activeTexture(i.TEXTURE0+F);let Me=lt.getPrimaries(lt.workingColorSpace),fe=y.colorSpace===Gi?null:lt.getPrimaries(y.colorSpace),be=y.colorSpace===Gi||Me===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ye=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!ye&&!de?ve[ne]=b(y.image[ne],!0,r.maxCubemapSize):ve[ne]=de?y.image[ne].image:y.image[ne],ve[ne]=it(y,ve[ne]);let Fe=ve[0],Ue=s.convert(y.format,y.colorSpace),Ee=s.convert(y.type),Xe=x(y.internalFormat,Ue,Ee,y.colorSpace),q=y.isVideoTexture!==!0,xe=K.__version===void 0||$===!0,Ae=Z.dataReady,Le=S(y,Fe);Se(i.TEXTURE_CUBE_MAP,y);let j;if(ye){q&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Xe,Fe.width,Fe.height);for(let ne=0;ne<6;ne++){j=ve[ne].mipmaps;for(let _e=0;_e<j.length;_e++){let ge=j[_e];y.format!==An?Ue!==null?q?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,ge.width,ge.height,Ue,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,Xe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,ge.width,ge.height,Ue,Ee,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,Xe,ge.width,ge.height,0,Ue,Ee,ge.data)}}}else{if(j=y.mipmaps,q&&xe){j.length>0&&Le++;let ne=re(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Xe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(de){q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Ue,Ee,ve[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,ve[ne].width,ve[ne].height,0,Ue,Ee,ve[ne].data);for(let _e=0;_e<j.length;_e++){let Oe=j[_e].image[ne].image;q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,Oe.width,Oe.height,Ue,Ee,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,Xe,Oe.width,Oe.height,0,Ue,Ee,Oe.data)}}else{q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ue,Ee,ve[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,Ue,Ee,ve[ne]);for(let _e=0;_e<j.length;_e++){let ge=j[_e];q?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,Ue,Ee,ge.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,Xe,Ue,Ee,ge.image[ne])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),K.__version=Z.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function G(E,y,F,$,Z,K){let Me=s.convert(F.format,F.colorSpace),fe=s.convert(F.type),be=x(F.internalFormat,Me,fe,F.colorSpace),ye=n.get(y),de=n.get(F);if(de.__renderTarget=y,!ye.__hasExternalTextures){let ve=Math.max(1,y.width>>K),Fe=Math.max(1,y.height>>K);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,K,be,ve,Fe,y.depth,0,Me,fe,null):t.texImage2D(Z,K,be,ve,Fe,0,Me,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ce(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,de.__webglTexture,0,me(y)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,de.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(E,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let $=y.depthTexture,Z=$&&$.isDepthTexture?$.type:null,K=_(y.stencilBuffer,Z),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=me(y);ce(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,E)}else{let $=y.textures;for(let Z=0;Z<$.length;Z++){let K=$[Z],Me=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),be=x(K.internalFormat,Me,fe,K.colorSpace),ye=me(y);F&&ce(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,be,y.width,y.height):ce(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);let Z=$.__webglTexture,K=me(y);if(y.depthTexture.format===ys)ce(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(y.depthTexture.format===lr)ce(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function pe(E){let y=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let $=E.texture.mipmaps;$&&$.length>0?ee(y.__webglFramebuffer[0],E):ee(y.__webglFramebuffer,E)}else if(F){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),oe(y.__webglDepthbuffer[$],E,!1);else{let Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}else{let $=E.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),oe(y.__webglDepthbuffer,E,!1);else{let Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(E,y,F){let $=n.get(E);y!==void 0&&G($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&pe(E)}function N(E){let y=E.texture,F=n.get(E),$=n.get(y);E.addEventListener("dispose",R);let Z=E.textures,K=E.isWebGLCubeRenderTarget===!0,Me=Z.length>1;if(Me||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),K){F.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[fe]=[];for(let be=0;be<y.mipmaps.length;be++)F.__webglFramebuffer[fe][be]=i.createFramebuffer()}else F.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)F.__webglFramebuffer[fe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Me)for(let fe=0,be=Z.length;fe<be;fe++){let ye=n.get(Z[fe]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ce(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let fe=0;fe<Z.length;fe++){let be=Z[fe];F.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[fe]);let ye=s.convert(be.format,be.colorSpace),de=s.convert(be.type),ve=x(be.internalFormat,ye,de,be.colorSpace,E.isXRRenderTarget===!0),Fe=me(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,F.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Se(i.TEXTURE_CUBE_MAP,y);for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)G(F.__webglFramebuffer[fe][be],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be);else G(F.__webglFramebuffer[fe],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let fe=0,be=Z.length;fe<be;fe++){let ye=Z[fe],de=n.get(ye),ve=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,de.__webglTexture),Se(ve,ye),G(F.__webglFramebuffer,E,ye,i.COLOR_ATTACHMENT0+fe,ve,0),m(ye)&&d(ve)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,$.__webglTexture),Se(fe,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)G(F.__webglFramebuffer[be],E,y,i.COLOR_ATTACHMENT0,fe,be);else G(F.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,fe,0);m(y)&&d(fe),t.unbindTexture()}E.depthBuffer&&pe(E)}function te(E){let y=E.textures;for(let F=0,$=y.length;F<$;F++){let Z=y[F];if(m(Z)){let K=v(E),Me=n.get(Z).__webglTexture;t.bindTexture(K,Me),d(K),t.unbindTexture()}}}let J=[],W=[];function ae(E){if(E.samples>0){if(ce(E)===!1){let y=E.textures,F=E.width,$=E.height,Z=i.COLOR_BUFFER_BIT,K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(E),fe=y.length>1;if(fe)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let be=E.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let de=n.get(y[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,F,$,0,0,F,$,Z,i.NEAREST),c===!0&&(J.length=0,W.length=0,J.push(i.COLOR_ATTACHMENT0+ye),E.depthBuffer&&E.resolveDepthBuffer===!1&&(J.push(K),W.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let de=n.get(y[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(E){return Math.min(r.maxSamples,E.samples)}function ce(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function De(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function it(E,y){let F=E.colorSpace,$=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==en&&F!==Gi&&(lt.getTransfer(F)===mt?($!==An||Z!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function re(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=T,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=D,this.setTextureCube=B,this.rebindTextures=Re,this.setupRenderTarget=N,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ce}function Sx(i,e){function t(n,r=Gi){let s,a=lt.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===tu)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===or)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===It)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===su)return i.RGB;if(n===An)return i.RGBA;if(n===ys)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Fs)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===au)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===Va||n===Ha||n===Ga||n===Wa)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===xc||n===vc||n===_c)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yc||n===Mc)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Uc||n===Fc||n===Nc||n===Oc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ns||n===kc||n===Bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ns)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Vc||n===Hc||n===Gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Ui{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new Ru,d={},v=t.getContextAttributes(),x=null,_=null,S=[],A=[],R=new qe,C=null,w=new Bt;w.viewport=new ht;let M=new Bt;M.viewport=new ht;let I=[w,M],T=new Jo,V=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let L=S[X];return L===void 0&&(L=new Es,S[X]=L),L.getTargetRaySpace()},this.getControllerGrip=function(X){let L=S[X];return L===void 0&&(L=new Es,S[X]=L),L.getGripSpace()},this.getHand=function(X){let L=S[X];return L===void 0&&(L=new Es,S[X]=L),L.getHandSpace()};function O(X){let L=A.indexOf(X.inputSource);if(L===-1)return;let G=S[L];G!==void 0&&(G.update(X.inputSource,X.frame,l||a),G.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",D);for(let X=0;X<S.length;X++){let L=A[X];L!==null&&(A[X]=null,S[X].disconnect(L))}V=null,U=null,m.reset();for(let X in d)delete d[X];e.setRenderTarget(x),p=null,u=null,f=null,r=null,_=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",k),r.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,oe=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?lr:ys,oe=v.stencil?cr:or);let pe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(pe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new zt(u.textureWidth,u.textureHeight,{format:An,type:Vn,depthTexture:new Ur(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,G),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new zt(p.framebufferWidth,p.framebufferHeight,{format:An,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(X){for(let L=0;L<X.removed.length;L++){let G=X.removed[L],oe=A.indexOf(G);oe>=0&&(A[oe]=null,S[oe].disconnect(G))}for(let L=0;L<X.added.length;L++){let G=X.added[L],oe=A.indexOf(G);if(oe===-1){for(let pe=0;pe<S.length;pe++)if(pe>=A.length){A.push(G),oe=pe;break}else if(A[pe]===null){A[pe]=G,oe=pe;break}if(oe===-1)break}let ee=S[oe];ee&&ee.connect(G)}}let B=new z,H=new z;function Y(X,L,G){B.setFromMatrixPosition(L.matrixWorld),H.setFromMatrixPosition(G.matrixWorld);let oe=B.distanceTo(H),ee=L.projectionMatrix.elements,pe=G.projectionMatrix.elements,Re=ee[14]/(ee[10]-1),N=ee[14]/(ee[10]+1),te=(ee[9]+1)/ee[5],J=(ee[9]-1)/ee[5],W=(ee[8]-1)/ee[0],ae=(pe[8]+1)/pe[0],me=Re*W,ce=Re*ae,De=oe/(-W+ae),it=De*-W;if(L.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(it),X.translateZ(De),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ee[10]===-1)X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let re=Re+De,E=N+De,y=me-it,F=ce+(oe-it),$=te*N/E*re,Z=J*N/E*re;X.projectionMatrix.makePerspective(y,F,$,Z,re,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,L){L===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(L.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let L=X.near,G=X.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(G=m.depthFar)),T.near=M.near=w.near=L,T.far=M.far=w.far=G,(V!==T.near||U!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),V=T.near,U=T.far),T.layers.mask=X.layers.mask|6,w.layers.mask=T.layers.mask&3,M.layers.mask=T.layers.mask&5;let oe=X.parent,ee=T.cameras;se(T,oe);for(let pe=0;pe<ee.length;pe++)se(ee[pe],oe);ee.length===2?Y(T,w,M):T.projectionMatrix.copy(w.projectionMatrix),Se(X,T,oe)};function Se(X,L,G){G===null?X.matrix.copy(L.matrixWorld):(X.matrix.copy(G.matrixWorld),X.matrix.invert(),X.matrix.multiply(L.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(X){return d[X]};let Pe=null;function we(X,L){if(h=L.getViewerPose(l||a),g=L,h!==null){let G=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let oe=!1;G.length!==T.cameras.length&&(T.cameras.length=0,oe=!0);for(let N=0;N<G.length;N++){let te=G[N],J=null;if(p!==null)J=p.getViewport(te);else{let ae=f.getViewSubImage(u,te);J=ae.viewport,N===0&&(e.setRenderTargetTextures(_,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(_))}let W=I[N];W===void 0&&(W=new Bt,W.layers.enable(N),W.viewport=new ht,I[N]=W),W.matrix.fromArray(te.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(te.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(J.x,J.y,J.width,J.height),N===0&&(T.matrix.copy(W.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),oe===!0&&T.cameras.push(W)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let N=f.getDepthInformation(G[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(ee&&ee.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<G.length;N++){let te=G[N].camera;if(te){let J=d[te];J||(J=new Ca,d[te]=J);let W=f.getCameraImage(te);J.sourceTexture=W}}}}for(let G=0;G<S.length;G++){let oe=A[G],ee=S[G];oe!==null&&ee!==void 0&&ee.update(oe,L,l||a)}Pe&&Pe(X,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),g=null}let ue=new Id;ue.setAnimationLoop(we),this.setAnimationLoop=function(X){Pe=X},this.dispose=function(){}}},jr=new zn,Ax=new We;function Ex(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,fu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),b(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,v,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,jr.copy(_),jr.x*=-1,jr.y*=-1,jr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(jr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Rx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));let S=x.program;n.updateUBOMapping(v,S);let A=e.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function h(v){let x=f();v.__bindingPointIndex=x;let _=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let x=r[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=_.length;A<R;A++){let C=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,M=C.length;w<M;w++){let I=C[w];if(p(I,A,w,S)===!0){let T=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],U=0;for(let O=0;O<V.length;O++){let k=V[O],D=b(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,T+U,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,U),U+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,_,S){let A=v.value,R=x+"_"+_;if(S[R]===void 0)return typeof A=="number"||typeof A=="boolean"?S[R]=A:S[R]=A.clone(),!0;{let C=S[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return S[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(v){let x=v.uniforms,_=0,S=16;for(let R=0,C=x.length;R<C;R++){let w=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,I=w.length;M<I;M++){let T=w[M],V=Array.isArray(T.value)?T.value:[T.value];for(let U=0,O=V.length;U<O;U++){let k=V[U],D=b(k),B=_%S,H=B%D.boundary,Y=B+H;_+=H,Y!==0&&S-Y<D.storage&&(_+=S-Y),T.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=_,_+=D.storage}}}let A=_%S;return A>0&&(_+=S-A),v.__size=_,v.__cache={},this}function b(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(let v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Kc=class{constructor(e={}){let{canvas:t=rd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Et;let A=0,R=0,C=null,w=-1,M=null,I=new ht,T=new ht,V=null,U=new Be(0),O=0,k=t.width,D=t.height,B=1,H=null,Y=null,se=new ht(0,0,k,D),Se=new ht(0,0,k,D),Pe=!1,we=new Yn,ue=!1,X=!1,L=new We,G=new z,oe=new ht,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Re(){return C===null?B:1}let N=n;function te(P,Q){return t.getContext(P,Q)}try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",j,!1),N===null){let Q="webgl2";if(N=te(Q,P),N===null)throw te(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let J,W,ae,me,ce,De,it,re,E,y,F,$,Z,K,Me,fe,be,ye,de,ve,Fe,Ue,Ee,Xe;function q(){J=new q1(N),J.init(),Ue=new Sx(N,J),W=new B1(N,J,e,Ue),ae=new yx(N,J),W.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),me=new K1(N),ce=new cx,De=new Mx(N,J,ae,ce,W,Ue,me),it=new V1(_),re=new X1(_),E=new t0(N),Ee=new O1(N,E),y=new j1(N,E,me,Ee),F=new J1(N,y,E,me),de=new Z1(N,W,De),fe=new z1(ce),$=new ox(_,it,re,J,W,Ee,fe),Z=new Ex(_,ce),K=new ux,Me=new gx(J),ye=new N1(_,it,re,ae,F,p,c),be=new vx(_,F,W),Xe=new Rx(N,me,W,ae),ve=new k1(N,J,me),Fe=new Y1(N,J,me),me.programs=$.programs,_.capabilities=W,_.extensions=J,_.properties=ce,_.renderLists=K,_.shadowMap=be,_.state=ae,_.info=me}q();let xe=new Cu(_,N);this.xr=xe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=J.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=J.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(k,D,!1))},this.getSize=function(P){return P.set(k,D)},this.setSize=function(P,Q,le=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,D=Q,t.width=Math.floor(P*B),t.height=Math.floor(Q*B),le===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(k*B,D*B).floor()},this.setDrawingBufferSize=function(P,Q,le){k=P,D=Q,B=le,t.width=Math.floor(P*le),t.height=Math.floor(Q*le),this.setViewport(0,0,P,Q)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(se)},this.setViewport=function(P,Q,le,he){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,Q,le,he),ae.viewport(I.copy(se).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(Se)},this.setScissor=function(P,Q,le,he){P.isVector4?Se.set(P.x,P.y,P.z,P.w):Se.set(P,Q,le,he),ae.scissor(T.copy(Se).multiplyScalar(B).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(P){ae.setScissorTest(Pe=P)},this.setOpaqueSort=function(P){H=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,le=!0){let he=0;if(P){let ie=!1;if(C!==null){let Ce=C.texture.format;ie=Ce===gc||Ce===mc||Ce===pc}if(ie){let Ce=C.texture.type,ke=Ce===Vn||Ce===or||Ce===Us||Ce===cr||Ce===fc||Ce===dc,Ge=ye.getClearColor(),Ve=ye.getClearAlpha(),Je=Ge.r,$e=Ge.g,Ye=Ge.b;ke?(g[0]=Je,g[1]=$e,g[2]=Ye,g[3]=Ve,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=Je,b[1]=$e,b[2]=Ye,b[3]=Ve,N.clearBufferiv(N.COLOR,0,b))}else he|=N.COLOR_BUFFER_BIT}Q&&(he|=N.DEPTH_BUFFER_BIT),le&&(he|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",j,!1),ye.dispose(),K.dispose(),Me.dispose(),ce.dispose(),it.dispose(),re.dispose(),F.dispose(),Ee.dispose(),Xe.dispose(),$.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",je),xe.removeEventListener("sessionend",ft),Mt.stop()};function Ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=me.autoReset,Q=be.enabled,le=be.autoUpdate,he=be.needsUpdate,ie=be.type;q(),me.autoReset=P,be.enabled=Q,be.autoUpdate=le,be.needsUpdate=he,be.type=ie}function j(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ne(P){let Q=P.target;Q.removeEventListener("dispose",ne),_e(Q)}function _e(P){ge(P),ce.remove(P)}function ge(P){let Q=ce.get(P).programs;Q!==void 0&&(Q.forEach(function(le){$.releaseProgram(le)}),P.isShaderMaterial&&$.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,le,he,ie,Ce){Q===null&&(Q=ee);let ke=ie.isMesh&&ie.matrixWorld.determinant()<0,Ge=pn(P,Q,le,he,ie);ae.setMaterial(he,ke);let Ve=le.index,Je=1;if(he.wireframe===!0){if(Ve=y.getWireframeAttribute(le),Ve===void 0)return;Je=2}let $e=le.drawRange,Ye=le.attributes.position,ct=$e.start*Je,bt=($e.start+$e.count)*Je;Ce!==null&&(ct=Math.max(ct,Ce.start*Je),bt=Math.min(bt,(Ce.start+Ce.count)*Je)),Ve!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Ve.count)):Ye!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,Ye.count));let kt=bt-ct;if(kt<0||kt===1/0)return;Ee.setup(ie,he,Ge,le,Ve);let At,xt=ve;if(Ve!==null&&(At=E.get(Ve),xt=Fe,xt.setIndex(At)),ie.isMesh)he.wireframe===!0?(ae.setLineWidth(he.wireframeLinewidth*Re()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(ie.isLine){let Ke=he.linewidth;Ke===void 0&&(Ke=1),ae.setLineWidth(Ke*Re()),ie.isLineSegments?xt.setMode(N.LINES):ie.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else ie.isPoints?xt.setMode(N.POINTS):ie.isSprite&&xt.setMode(N.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))xt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ke=ie._multiDrawStarts,Lt=ie._multiDrawCounts,ut=ie._multiDrawCount,Fn=Ve?E.get(Ve).bytesPerElement:1,rs=ce.get(he).currentProgram.getUniforms();for(let Nn=0;Nn<ut;Nn++)rs.setValue(N,"_gl_DrawID",Nn),xt.render(Ke[Nn]/Fn,Lt[Nn])}else if(ie.isInstancedMesh)xt.renderInstances(ct,kt,ie.count);else if(le.isInstancedBufferGeometry){let Ke=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Lt=Math.min(le.instanceCount,Ke);xt.renderInstances(ct,kt,Lt)}else xt.render(ct,kt)};function Oe(P,Q,le){P.transparent===!0&&P.side===nn&&P.forceSinglePass===!1?(P.side=un,P.needsUpdate=!0,Yt(P,Q,le),P.side=ln,P.needsUpdate=!0,Yt(P,Q,le),P.side=nn):Yt(P,Q,le)}this.compile=function(P,Q,le=null){le===null&&(le=P),d=Me.get(le),d.init(Q),x.push(d),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Q.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),P!==le&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Q.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),d.setupLights();let he=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ce=ie.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let Ge=Ce[ke];Oe(Ge,le,ie),he.add(Ge)}else Oe(Ce,le,ie),he.add(Ce)}),d=x.pop(),he},this.compileAsync=function(P,Q,le=null){let he=this.compile(P,Q,le);return new Promise(ie=>{function Ce(){if(he.forEach(function(ke){ce.get(ke).currentProgram.isReady()&&he.delete(ke)}),he.size===0){ie(P);return}setTimeout(Ce,10)}J.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Te=null;function Ze(P){Te&&Te(P)}function je(){Mt.stop()}function ft(){Mt.start()}let Mt=new Id;Mt.setAnimationLoop(Ze),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(P){Te=P,xe.setAnimationLoop(P),P===null?Mt.stop():Mt.start()},xe.addEventListener("sessionstart",je),xe.addEventListener("sessionend",ft),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Q),Q=xe.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Q,C),d=Me.get(P,x.length),d.init(Q),x.push(d),L.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),we.setFromProjectionMatrix(L,ii,Q.reversedDepth),X=this.localClippingEnabled,ue=fe.init(this.clippingPlanes,X),m=K.get(P,v.length),m.init(),v.push(m),xe.enabled===!0&&xe.isPresenting===!0){let Ce=_.xr.getDepthSensingMesh();Ce!==null&&wt(Ce,Q,-1/0,_.sortObjects)}wt(P,Q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(H,Y),pe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,pe&&ye.addToRenderList(m,P),this.info.render.frame++,ue===!0&&fe.beginShadows();let le=d.state.shadowsArray;be.render(le,P,Q),ue===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=m.opaque,ie=m.transmissive;if(d.setupLights(),Q.isArrayCamera){let Ce=Q.cameras;if(ie.length>0)for(let ke=0,Ge=Ce.length;ke<Ge;ke++){let Ve=Ce[ke];Dt(he,ie,P,Ve)}pe&&ye.render(P);for(let ke=0,Ge=Ce.length;ke<Ge;ke++){let Ve=Ce[ke];jt(m,P,Ve,Ve.viewport)}}else ie.length>0&&Dt(he,ie,P,Q),pe&&ye.render(P),jt(m,P,Q);C!==null&&R===0&&(De.updateMultisampleRenderTarget(C),De.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(_,P,Q),Ee.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],ue===!0&&fe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function wt(P,Q,le,he){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)le=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||we.intersectsSprite(P)){he&&oe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(L);let ke=F.update(P),Ge=P.material;Ge.visible&&m.push(P,ke,Ge,le,oe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||we.intersectsObject(P))){let ke=F.update(P),Ge=P.material;if(he&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),oe.copy(P.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),oe.copy(ke.boundingSphere.center)),oe.applyMatrix4(P.matrixWorld).applyMatrix4(L)),Array.isArray(Ge)){let Ve=ke.groups;for(let Je=0,$e=Ve.length;Je<$e;Je++){let Ye=Ve[Je],ct=Ge[Ye.materialIndex];ct&&ct.visible&&m.push(P,ke,ct,le,oe.z,Ye)}}else Ge.visible&&m.push(P,ke,Ge,le,oe.z,null)}}let Ce=P.children;for(let ke=0,Ge=Ce.length;ke<Ge;ke++)wt(Ce[ke],Q,le,he)}function jt(P,Q,le,he){let ie=P.opaque,Ce=P.transmissive,ke=P.transparent;d.setupLightsView(le),ue===!0&&fe.setGlobalState(_.clippingPlanes,le),he&&ae.viewport(I.copy(he)),ie.length>0&&Tt(ie,Q,le),Ce.length>0&&Tt(Ce,Q,le),ke.length>0&&Tt(ke,Q,le),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Dt(P,Q,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[he.id]===void 0&&(d.state.transmissionRenderTarget[he.id]=new zt(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?It:Vn,minFilter:hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Ce=d.state.transmissionRenderTarget[he.id],ke=he.viewport||I;Ce.setSize(ke.z*_.transmissionResolutionScale,ke.w*_.transmissionResolutionScale);let Ge=_.getRenderTarget(),Ve=_.getActiveCubeFace(),Je=_.getActiveMipmapLevel();_.setRenderTarget(Ce),_.getClearColor(U),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),pe&&ye.render(le);let $e=_.toneMapping;_.toneMapping=Hi;let Ye=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),d.setupLightsView(he),ue===!0&&fe.setGlobalState(_.clippingPlanes,he),Tt(P,le,he),De.updateMultisampleRenderTarget(Ce),De.updateRenderTargetMipmap(Ce),J.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let bt=0,kt=Q.length;bt<kt;bt++){let At=Q[bt],xt=At.object,Ke=At.geometry,Lt=At.material,ut=At.group;if(Lt.side===nn&&xt.layers.test(he.layers)){let Fn=Lt.side;Lt.side=un,Lt.needsUpdate=!0,Pt(xt,le,he,Ke,Lt,ut),Lt.side=Fn,Lt.needsUpdate=!0,ct=!0}}ct===!0&&(De.updateMultisampleRenderTarget(Ce),De.updateRenderTargetMipmap(Ce))}_.setRenderTarget(Ge,Ve,Je),_.setClearColor(U,O),Ye!==void 0&&(he.viewport=Ye),_.toneMapping=$e}function Tt(P,Q,le){let he=Q.isScene===!0?Q.overrideMaterial:null;for(let ie=0,Ce=P.length;ie<Ce;ie++){let ke=P[ie],Ge=ke.object,Ve=ke.geometry,Je=ke.group,$e=ke.material;$e.allowOverride===!0&&he!==null&&($e=he),Ge.layers.test(le.layers)&&Pt(Ge,Q,le,Ve,$e,Je)}}function Pt(P,Q,le,he,ie,Ce){P.onBeforeRender(_,Q,le,he,ie,Ce),P.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(_,Q,le,he,P,Ce),ie.transparent===!0&&ie.side===nn&&ie.forceSinglePass===!1?(ie.side=un,ie.needsUpdate=!0,_.renderBufferDirect(le,Q,he,ie,P,Ce),ie.side=ln,ie.needsUpdate=!0,_.renderBufferDirect(le,Q,he,ie,P,Ce),ie.side=nn):_.renderBufferDirect(le,Q,he,ie,P,Ce),P.onAfterRender(_,Q,le,he,ie,Ce)}function Yt(P,Q,le){Q.isScene!==!0&&(Q=ee);let he=ce.get(P),ie=d.state.lights,Ce=d.state.shadowsArray,ke=ie.state.version,Ge=$.getParameters(P,ie.state,Ce,Q,le),Ve=$.getProgramCacheKey(Ge),Je=he.programs;he.environment=P.isMeshStandardMaterial?Q.environment:null,he.fog=Q.fog,he.envMap=(P.isMeshStandardMaterial?re:it).get(P.envMap||he.environment),he.envMapRotation=he.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,Je===void 0&&(P.addEventListener("dispose",ne),Je=new Map,he.programs=Je);let $e=Je.get(Ve);if($e!==void 0){if(he.currentProgram===$e&&he.lightsStateVersion===ke)return Cn(P,Ge),$e}else Ge.uniforms=$.getUniforms(P),P.onBeforeCompile(Ge,_),$e=$.acquireProgram(Ge,Ve),Je.set(Ve,$e),he.uniforms=Ge.uniforms;let Ye=he.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),Cn(P,Ge),he.needsLights=xr(P),he.lightsStateVersion=ke,he.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.directionalShadowMap.value=ie.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotShadowMap.value=ie.state.spotShadowMap,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMap.value=ie.state.pointShadowMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),he.currentProgram=$e,he.uniformsList=null,$e}function Qt(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=zs.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Cn(P,Q){let le=ce.get(P);le.outputColorSpace=Q.outputColorSpace,le.batching=Q.batching,le.batchingColor=Q.batchingColor,le.instancing=Q.instancing,le.instancingColor=Q.instancingColor,le.instancingMorph=Q.instancingMorph,le.skinning=Q.skinning,le.morphTargets=Q.morphTargets,le.morphNormals=Q.morphNormals,le.morphColors=Q.morphColors,le.morphTargetsCount=Q.morphTargetsCount,le.numClippingPlanes=Q.numClippingPlanes,le.numIntersection=Q.numClipIntersection,le.vertexAlphas=Q.vertexAlphas,le.vertexTangents=Q.vertexTangents,le.toneMapping=Q.toneMapping}function pn(P,Q,le,he,ie){Q.isScene!==!0&&(Q=ee),De.resetTextureUnits();let Ce=Q.fog,ke=he.isMeshStandardMaterial?Q.environment:null,Ge=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:en,Ve=(he.isMeshStandardMaterial?re:it).get(he.envMap||ke),Je=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,$e=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ye=!!le.morphAttributes.position,ct=!!le.morphAttributes.normal,bt=!!le.morphAttributes.color,kt=Hi;he.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(kt=_.toneMapping);let At=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,xt=At!==void 0?At.length:0,Ke=ce.get(he),Lt=d.state.lights;if(ue===!0&&(X===!0||P!==M)){let Mn=P===M&&he.id===w;fe.setState(he,P,Mn)}let ut=!1;he.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Lt.state.version||Ke.outputColorSpace!==Ge||ie.isBatchedMesh&&Ke.batching===!1||!ie.isBatchedMesh&&Ke.batching===!0||ie.isBatchedMesh&&Ke.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ke.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ke.instancing===!1||!ie.isInstancedMesh&&Ke.instancing===!0||ie.isSkinnedMesh&&Ke.skinning===!1||!ie.isSkinnedMesh&&Ke.skinning===!0||ie.isInstancedMesh&&Ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ke.instancingMorph===!1&&ie.morphTexture!==null||Ke.envMap!==Ve||he.fog===!0&&Ke.fog!==Ce||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==fe.numPlanes||Ke.numIntersection!==fe.numIntersection)||Ke.vertexAlphas!==Je||Ke.vertexTangents!==$e||Ke.morphTargets!==Ye||Ke.morphNormals!==ct||Ke.morphColors!==bt||Ke.toneMapping!==kt||Ke.morphTargetsCount!==xt)&&(ut=!0):(ut=!0,Ke.__version=he.version);let Fn=Ke.currentProgram;ut===!0&&(Fn=Yt(he,Q,ie));let rs=!1,Nn=!1,ra=!1,Ut=Fn.getUniforms(),Gn=Ke.uniforms;if(ae.useProgram(Fn.program)&&(rs=!0,Nn=!0,ra=!0),he.id!==w&&(w=he.id,Nn=!0),rs||M!==P){ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ut.setValue(N,"projectionMatrix",P.projectionMatrix),Ut.setValue(N,"viewMatrix",P.matrixWorldInverse);let Pn=Ut.map.cameraPosition;Pn!==void 0&&Pn.setValue(N,G.setFromMatrixPosition(P.matrixWorld)),W.logarithmicDepthBuffer&&Ut.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Ut.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Nn=!0,ra=!0)}if(ie.isSkinnedMesh){Ut.setOptional(N,ie,"bindMatrix"),Ut.setOptional(N,ie,"bindMatrixInverse");let Mn=ie.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ut.setValue(N,"boneTexture",Mn.boneTexture,De))}ie.isBatchedMesh&&(Ut.setOptional(N,ie,"batchingTexture"),Ut.setValue(N,"batchingTexture",ie._matricesTexture,De),Ut.setOptional(N,ie,"batchingIdTexture"),Ut.setValue(N,"batchingIdTexture",ie._indirectTexture,De),Ut.setOptional(N,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ut.setValue(N,"batchingColorTexture",ie._colorsTexture,De));let Wn=le.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&de.update(ie,le,Fn),(Nn||Ke.receiveShadow!==ie.receiveShadow)&&(Ke.receiveShadow=ie.receiveShadow,Ut.setValue(N,"receiveShadow",ie.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Gn.envMap.value=Ve,Gn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&Q.environment!==null&&(Gn.envMapIntensity.value=Q.environmentIntensity),Nn&&(Ut.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&$n(Gn,ra),Ce&&he.fog===!0&&Z.refreshFogUniforms(Gn,Ce),Z.refreshMaterialUniforms(Gn,he,B,D,d.state.transmissionRenderTarget[P.id]),zs.upload(N,Qt(Ke),Gn,De)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(zs.upload(N,Qt(Ke),Gn,De),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Ut.setValue(N,"center",ie.center),Ut.setValue(N,"modelViewMatrix",ie.modelViewMatrix),Ut.setValue(N,"normalMatrix",ie.normalMatrix),Ut.setValue(N,"modelMatrix",ie.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Mn=he.uniformsGroups;for(let Pn=0,cl=Mn.length;Pn<cl;Pn++){let _r=Mn[Pn];Xe.update(_r,Fn),Xe.bind(_r,Fn)}}return Fn}function $n(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function xr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,Q,le){let he=ce.get(P);he.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),ce.get(P.texture).__webglTexture=Q,ce.get(P.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let le=ce.get(P);le.__webglFramebuffer=Q,le.__useDefaultFramebuffer=Q===void 0};let vr=N.createFramebuffer();this.setRenderTarget=function(P,Q=0,le=0){C=P,A=Q,R=le;let he=!0,ie=null,Ce=!1,ke=!1;if(P){let Ve=ce.get(P);if(Ve.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(N.FRAMEBUFFER,null),he=!1;else if(Ve.__webglFramebuffer===void 0)De.setupRenderTarget(P);else if(Ve.__hasExternalTextures)De.rebindTextures(P,ce.get(P.texture).__webglTexture,ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ye=P.depthTexture;if(Ve.__boundDepthTexture!==Ye){if(Ye!==null&&ce.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(P)}}let Je=P.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ke=!0);let $e=ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[Q])?ie=$e[Q][le]:ie=$e[Q],Ce=!0):P.samples>0&&De.useMultisampledRTT(P)===!1?ie=ce.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?ie=$e[le]:ie=$e,I.copy(P.viewport),T.copy(P.scissor),V=P.scissorTest}else I.copy(se).multiplyScalar(B).floor(),T.copy(Se).multiplyScalar(B).floor(),V=Pe;if(le!==0&&(ie=vr),ae.bindFramebuffer(N.FRAMEBUFFER,ie)&&he&&ae.drawBuffers(P,ie),ae.viewport(I),ae.scissor(T),ae.setScissorTest(V),Ce){let Ve=ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,le)}else if(ke){let Ve=Q;for(let Je=0;Je<P.textures.length;Je++){let $e=ce.get(P.textures[Je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Je,$e.__webglTexture,le,Ve)}}else if(P!==null&&le!==0){let Ve=ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ve.__webglTexture,le)}w=-1},this.readRenderTargetPixels=function(P,Q,le,he,ie,Ce,ke,Ge=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){ae.bindFramebuffer(N.FRAMEBUFFER,Ve);try{let Je=P.textures[Ge],$e=Je.format,Ye=Je.type;if(!W.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-he&&le>=0&&le<=P.height-ie&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ge),N.readPixels(Q,le,he,ie,Ue.convert($e),Ue.convert(Ye),Ce))}finally{let Je=C!==null?ce.get(C).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,Q,le,he,ie,Ce,ke,Ge=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve)if(Q>=0&&Q<=P.width-he&&le>=0&&le<=P.height-ie){ae.bindFramebuffer(N.FRAMEBUFFER,Ve);let Je=P.textures[Ge],$e=Je.format,Ye=Je.type;if(!W.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ge),N.readPixels(Q,le,he,ie,Ue.convert($e),Ue.convert(Ye),0);let bt=C!==null?ce.get(C).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,bt);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sd(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.deleteBuffer(ct),N.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,le=0){let he=Math.pow(2,-le),ie=Math.floor(P.image.width*he),Ce=Math.floor(P.image.height*he),ke=Q!==null?Q.x:0,Ge=Q!==null?Q.y:0;De.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,le,0,0,ke,Ge,ie,Ce),ae.unbindTexture()};let na=N.createFramebuffer(),ia=N.createFramebuffer();this.copyTextureToTexture=function(P,Q,le=null,he=null,ie=0,Ce=null){Ce===null&&(ie!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=ie,ie=0):Ce=0);let ke,Ge,Ve,Je,$e,Ye,ct,bt,kt,At=P.isCompressedTexture?P.mipmaps[Ce]:P.image;if(le!==null)ke=le.max.x-le.min.x,Ge=le.max.y-le.min.y,Ve=le.isBox3?le.max.z-le.min.z:1,Je=le.min.x,$e=le.min.y,Ye=le.isBox3?le.min.z:0;else{let Wn=Math.pow(2,-ie);ke=Math.floor(At.width*Wn),Ge=Math.floor(At.height*Wn),P.isDataArrayTexture?Ve=At.depth:P.isData3DTexture?Ve=Math.floor(At.depth*Wn):Ve=1,Je=0,$e=0,Ye=0}he!==null?(ct=he.x,bt=he.y,kt=he.z):(ct=0,bt=0,kt=0);let xt=Ue.convert(Q.format),Ke=Ue.convert(Q.type),Lt;Q.isData3DTexture?(De.setTexture3D(Q,0),Lt=N.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(De.setTexture2DArray(Q,0),Lt=N.TEXTURE_2D_ARRAY):(De.setTexture2D(Q,0),Lt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Q.unpackAlignment);let ut=N.getParameter(N.UNPACK_ROW_LENGTH),Fn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rs=N.getParameter(N.UNPACK_SKIP_PIXELS),Nn=N.getParameter(N.UNPACK_SKIP_ROWS),ra=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,$e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let Ut=P.isDataArrayTexture||P.isData3DTexture,Gn=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let Wn=ce.get(P),Mn=ce.get(Q),Pn=ce.get(Wn.__renderTarget),cl=ce.get(Mn.__renderTarget);ae.bindFramebuffer(N.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let _r=0;_r<Ve;_r++)Ut&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(P).__webglTexture,ie,Ye+_r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(Q).__webglTexture,Ce,kt+_r)),N.blitFramebuffer(Je,$e,ke,Ge,ct,bt,ke,Ge,N.DEPTH_BUFFER_BIT,N.NEAREST);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||ce.has(P)){let Wn=ce.get(P),Mn=ce.get(Q);ae.bindFramebuffer(N.READ_FRAMEBUFFER,na),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,ia);for(let Pn=0;Pn<Ve;Pn++)Ut?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wn.__webglTexture,ie,Ye+Pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wn.__webglTexture,ie),Gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mn.__webglTexture,Ce,kt+Pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mn.__webglTexture,Ce),ie!==0?N.blitFramebuffer(Je,$e,ke,Ge,ct,bt,ke,Ge,N.COLOR_BUFFER_BIT,N.NEAREST):Gn?N.copyTexSubImage3D(Lt,Ce,ct,bt,kt+Pn,Je,$e,ke,Ge):N.copyTexSubImage2D(Lt,Ce,ct,bt,Je,$e,ke,Ge);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Lt,Ce,ct,bt,kt,ke,Ge,Ve,xt,Ke,At.data):Q.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,Ce,ct,bt,kt,ke,Ge,Ve,xt,At.data):N.texSubImage3D(Lt,Ce,ct,bt,kt,ke,Ge,Ve,xt,Ke,At):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ce,ct,bt,ke,Ge,xt,Ke,At.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,ct,bt,At.width,At.height,xt,At.data):N.texSubImage2D(N.TEXTURE_2D,Ce,ct,bt,ke,Ge,xt,Ke,At);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Fn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ra),Ce===0&&Q.generateMipmaps&&N.generateMipmap(Lt),ae.unbindTexture()},this.initRenderTarget=function(P){ce.get(P).__webglFramebuffer===void 0&&De.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?De.setTextureCube(P,0):P.isData3DTexture?De.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?De.setTexture2DArray(P,0):De.setTexture2D(P,0),ae.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,ae.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Iu=[[-.1095,3.9696,-.091,3.9694],[-.3603,3.9719,-.404,3.9723],[-.2536,4.0147,-.254,3.971],[-.2628,2.9658,-.254,3.971],[-.0896,4.1194,-.0956,4.1195],[.0597,4.0372,.0604,4.118],[-.3603,3.9719,-.254,3.971],[-.1095,3.9696,-.254,3.971],[-.0956,4.1195,-.2526,4.121],[-.404,3.9723,-.4254,1.5285],[-.4254,1.5285,-.4311,.88],[-.2843,.522,-.2628,2.9658],[-.328,.5223,-.2843,.522],[-.328,.5223,-.408,.523],[4.6673,2.9103,4.578,2.911],[4.7261,2.6753,4.728,2.9098],[4.5767,2.7514,4.5748,2.517],[4.6355,2.5165,4.7248,2.5158],[4.6446,.1424,4.5554,.1431],[-.2532,4.0517,-.2536,4.0147],[-.2526,4.121,-.2532,4.0517],[.0597,4.0372,.059,3.968],[4.728,2.9098,4.6673,2.9103],[4.578,2.911,4.5767,2.7514],[4.7248,2.5158,4.7261,2.6753],[4.5748,2.517,4.6355,2.5165],[4.7054,.1419,4.6446,.1424],[-.2945,-.6419,-.2943,-.618],[-.3387,-.6996,-.295,-.7],[-.2943,-.618,-.3864,-.6172],[-.2945,-.6419,-.295,-.7],[4.5536,-.074,4.551,-.393],[4.7028,-.1771,4.7054,.1419],[4.6117,-.3935,4.701,-.3942],[-.3387,-.6996,-.396,-.6991],[-.396,-.6171,-.3864,-.6172],[4.5554,.1431,4.5536,-.074],[4.7028,-.1771,4.701,-.3942],[4.6117,-.3935,4.551,-.393],[-2.66,-2.86,-2.7108,-2.86],[-2.76,-2.96,-2.76,-3.6417],[-2.66,-4.3,-2.66,-3.6183],[-2.76,-4.4,-2.7092,-4.4],[-2.7108,-2.86,-2.76,-2.86],[-2.66,-3.6183,-2.66,-2.86],[-2.76,-3.6417,-2.76,-4.4],[-2.7092,-4.4,-2.66,-4.4],[-1.309,-3.381,-1.309,-3.2673],[-1.386,-3.381,-1.3587,-3.381],[-1.309,-3.2207,-1.309,-3.2661],[-1.41,-2.86,-1.41,-3.1244],[-1.309,-2.86,-1.3603,-2.86],[-1.309,-3.2661,-1.309,-3.2673],[-1.41,-3.381,-1.4094,-3.381],[-1.4094,-3.381,-1.386,-3.381],[-1.3587,-3.381,-1.309,-3.381],[-1.41,-3.1244,-1.41,-3.381],[-1.309,-3.1166,-1.309,-3.2207],[-1.3603,-2.86,-1.41,-2.86],[-1.309,-2.96,-1.309,-3.1166],[-.0896,4.1219,-.0896,4.1194],[-.0082,4.1866,-.089,4.1874],[-.0217,3.9687,.059,3.968],[.0607,4.1491,.0604,4.118],[-.0082,4.1866,.0111,4.1865],[-.089,4.1874,-.0896,4.1219],[.061,4.186,.0607,4.1491],[.0111,4.1865,.061,4.186],[-.091,3.9694,-.0217,3.9687],[4.6039,4.1424,4.535,4.143],[4.6791,3.4789,4.685,4.1417],[4.5299,3.5747,4.524,2.912],[4.5299,3.5747,4.5313,3.7333],[4.5932,2.9114,4.674,2.9107],[4.6157,4.1423,4.6039,4.1424],[4.685,4.1417,4.6157,4.1423],[4.5313,3.7333,4.535,4.143],[4.674,2.9107,4.6791,3.4789],[4.5932,2.9114,4.578,2.9115],[4.4637,-.5423,4.4872,-.5425],[4.4421,-.3921,4.315,-.391],[4.5504,-.462,4.551,-.393],[4.4421,-.3921,4.4726,-.3923],[4.4872,-.5425,4.5497,-.543],[4.5503,-.4737,4.5504,-.462],[4.4726,-.3923,4.551,-.393],[4.5497,-.543,4.5503,-.4737],[-.2102,-1.0092,-.2105,-1.09],[2.2234,-.9481,-.21,-.94],[1.8761,-1.0969,4.3095,-1.105],[4.3097,-1.0358,4.31,-.955],[-.2102,-1.0092,-.21,-.94],[-.2105,-1.09,1.8761,-1.0969],[2.2234,-.9481,4.31,-.955],[4.3095,-1.105,4.3097,-1.0358],[-2.66,-4.4,-1.9748,-4.4],[-1.41,-4.3,-1.9952,-4.3],[-1.31,-4.3492,-1.31,-4.3487],[-1.31,-4.4,-1.31,-4.3492],[-1.9952,-4.3,-2.66,-4.3],[-1.9748,-4.4,-1.31,-4.4],[-1.31,-4.3,-1.31,-4.3487],[-.295,-.7002,-.295,-.7003],[-.2696,-.7003,-.295,-.7],[-.295,-.7002,-.295,-.7],[-.2482,-.7005,-.2696,-.7003],[-.208,-.701,-.2482,-.7005],[-5.5132,.92,-5.6253,.92],[-5.509,.8247,-5.509,.8609],[-5.88,.908,-5.88,.9],[-5.86,.8,-5.6917,.8],[-5.509,.92,-5.5132,.92],[-5.509,.9194,-5.509,.92],[-5.509,.8609,-5.509,.9194],[-5.5132,.8,-5.509,.8],[-5.509,.8,-5.509,.8247],[-5.6253,.92,-5.6973,.92],[-5.6917,.8,-5.5132,.8],[-5.88,.92,-5.88,.908],[-5.6973,.92,-5.88,.92],[-1.961,.8915,-1.961,.8591],[-1.9566,.8,-1.5486,.8],[-1.9566,.92,-1.961,.92],[-1.961,.92,-1.961,.8915],[-1.961,.8591,-1.961,.8007],[-1.961,.8,-1.9566,.8],[-1.961,.8007,-1.961,.8],[-.45,.92,-1.2169,.92],[-1.2169,.92,-1.9566,.92],[-1.5486,.8,-1.1941,.8],[-1.1941,.8,-.45,.8],[-.45,.8895,-.45,.92],[-.45,.88,-.45,.8895],[-5.86,-2.9473,-5.86,-2.96],[-5.86,-2.96,-4.2358,-2.96],[-2.76,-2.86,-4.2842,-2.86],[-4.2842,-2.86,-5.86,-2.86],[-5.86,-2.94,-5.86,-2.9473],[-2.76,-2.96,-4.2358,-2.96],[-1.309,-2.96,-.9227,-2.96],[-.45,-2.86,-.9373,-2.86],[-.9227,-2.96,-.45,-2.96],[-1.309,-2.86,-.9373,-2.86],[-1.333,-4.097,-1.3603,-4.097],[-1.41,-4.0992,-1.41,-4.154],[-1.309,-4.3,-1.309,-4.197],[-1.3095,-4.3,-1.309,-4.3],[-1.41,-4.097,-1.41,-4.0992],[-1.3603,-4.097,-1.41,-4.097],[-1.3093,-4.097,-1.333,-4.097],[-1.309,-4.097,-1.3093,-4.097],[-1.309,-4.0992,-1.309,-4.097],[-1.41,-4.2,-1.41,-4.154],[-1.309,-4.197,-1.309,-4.0992],[-1.41,-4.3,-1.41,-4.2],[-1.3095,-4.3,-1.31,-4.3],[.0619,4.275,.061,4.186],[.6246,4.3306,.0624,4.336],[.4458,4.1823,1.008,4.1769],[1.0085,4.2378,1.0094,4.3269],[3.2797,4.2441,3.2789,4.1551],[4.026,4.2979,3.2803,4.3051],[3.7893,4.1502,4.535,4.143],[4.5356,4.2039,4.5364,4.293],[.0624,4.336,.0619,4.275],[.4458,4.1823,.061,4.186],[1.0094,4.3269,.6246,4.3306],[1.008,4.1769,1.0085,4.2378],[3.2803,4.3051,3.2797,4.2441],[3.2789,4.1551,3.7893,4.1502],[4.5364,4.293,4.026,4.2979],[4.5356,4.2039,4.535,4.143],[4.5531,2.9115,4.578,2.911],[4.578,2.911,4.578,2.9114],[4.5531,2.9115,4.5489,2.9115],[4.5489,2.9115,4.524,2.912],[4.578,2.9115,4.578,2.9114],[4.4627,-.6554,4.4637,-.5423],[4.3127,-.6514,4.31,-.955],[4.3792,-.9556,4.46,-.9563],[4.4623,-.696,4.4627,-.6554],[4.46,-.9563,4.4623,-.696],[4.315,-.391,4.3127,-.6514],[4.3792,-.9556,4.31,-.955],[-.295,-.7003,-.3079,-.7002],[-.3589,-.8101,-.36,-.9387],[-.2091,-.8297,-.208,-.701],[-.2907,-.9393,-.21,-.94],[-.3079,-.7002,-.358,-.6997],[-.358,-.6997,-.3589,-.8101],[-.36,-.9387,-.2907,-.9393],[-.2091,-.8297,-.21,-.94],[-5.9489,.465,-5.9142,.465],[-5.88,.9,-5.9158,.9],[-5.86,.465,-5.86,.6203],[-5.97,.9,-5.97,.6792],[-5.97,.465,-5.9697,.465],[-5.9697,.465,-5.9489,.465],[-5.97,.4677,-5.97,.465],[-5.9142,.465,-5.86,.465],[-5.86,.6203,-5.86,.6225],[-5.97,.6792,-5.97,.4677],[-5.9158,.9,-5.97,.9],[-5.86,.6225,-5.86,.6858],[-5.86,.6858,-5.86,.8],[-5.8811,-.465,-5.9158,-.465],[-5.97,-.4691,-5.97,-1.2499],[-5.97,-.465,-5.97,-.4691],[-5.9158,-.465,-5.97,-.465],[-5.8605,-.465,-5.8811,-.465],[-5.86,-.465,-5.8605,-.465],[-5.86,-.4691,-5.86,-.465],[-5.86,-2.86,-5.86,-1.6837],[-5.97,-2.94,-5.9142,-2.94],[-5.9142,-2.94,-5.9002,-2.94],[-5.86,-1.6837,-5.86,-.4691],[-5.97,-1.2499,-5.97,-1.7213],[-5.97,-1.7213,-5.97,-2.94],[-5.9002,-2.94,-5.86,-2.94],[-.45,.8,-.45,.6937],[-.4409,.513,-.4287,.513],[-.408,.513,-.408,.5165],[-.4311,.88,-.4396,.88],[-.45,.6937,-.45,.513],[-.408,.5165,-.408,.523],[-.45,.513,-.4409,.513],[-.4287,.513,-.4267,.513],[-.4267,.513,-.4257,.513],[-.4257,.513,-.408,.513],[-.4396,.88,-.4417,.88],[-.4417,.88,-.45,.88],[-.4077,-.612,-.4234,-.612],[-.45,-.612,-.45,-1.3114],[-.396,-.6166,-.396,-.612],[-.4459,-.612,-.45,-.612],[-.4234,-.612,-.4459,-.612],[-.396,-.612,-.4077,-.612],[-.396,-2.96,-.396,-1.7682],[-.396,-1.4754,-.396,-1.7682],[-.45,-2.96,-.4226,-2.96],[-.396,-.6171,-.396,-.6166],[-.45,-1.3114,-.45,-1.8038],[-.396,-.6991,-.396,-1.4754],[-.45,-1.8038,-.45,-2.86],[-.4226,-2.96,-.396,-2.96],[-4.721,.8953,-4.721,.8591],[-4.7168,.8,-4.1211,.8],[-2.7534,.92,-3.2859,.92],[-4.7168,.92,-4.721,.92],[-4.721,.92,-4.721,.8953],[-4.721,.8591,-4.721,.8006],[-4.721,.8,-4.7168,.8],[-4.721,.8006,-4.721,.8],[-2.749,.8285,-2.749,.8609],[-2.749,.92,-2.7534,.92],[-2.749,.9193,-2.749,.92],[-2.749,.8609,-2.749,.9193],[-2.749,.8,-2.749,.8285],[-2.7534,.8,-2.749,.8],[-3.7499,.92,-4.7168,.92],[-4.1211,.8,-3.7201,.8],[-3.2859,.92,-3.7499,.92],[-3.7201,.8,-2.7534,.8],[-13.9862,2.0066,-14.0052,2.0066],[-13.9862,2.0067,-13.9862,2.0066],[-14.0783,1.9328,-14.0782,1.8566],[-13.9101,2.0067,-13.9862,2.0067],[-13.8362,1.9305,-13.8362,2.0067],[-14.0782,1.8566,-14.0029,1.8566],[-14.0783,2.0066,-14.0052,2.0066],[-14.0783,1.9328,-14.0783,2.0066],[-13.8362,2.0067,-13.9101,2.0067],[-13.8362,1.8567,-13.8362,1.9305],[-13.9862,1.8566,-14.0029,1.8566],[-13.836,.5945,-13.8362,1.8567],[-13.986,.6368,-13.9861,1.3802],[-13.986,.6368,-13.9857,-.7754],[-13.9119,-.7754,-13.8357,-.7754],[-13.8357,-.8492,-13.8357,-.9254],[-12.7053,-.7751,-13.8357,-.7754],[-12.7391,-.9252,-11.6087,-.9249],[-11.6087,-.8511,-11.6087,-.7749],[-13.9861,1.3802,-13.9862,1.8566],[-13.8357,-.7754,-13.836,.5945],[-13.9857,-.7754,-13.9119,-.7754],[-13.8357,-.7754,-13.8357,-.8492],[-13.8357,-.9254,-12.7391,-.9252],[-12.7053,-.7751,-11.6087,-.7749],[-11.6087,-.9249,-11.6087,-.8511],[-14.1527,4.3815,-14.2288,4.3815],[-14.1527,4.3815,-14.1304,4.3815],[-14.0786,3.2869,-14.0788,4.3816],[-14.2285,3.2121,-14.2283,2.0066],[-14.1544,2.0066,-14.0783,2.0066],[-14.1304,4.3815,-14.0788,4.3816],[-14.0785,3.176,-14.0786,3.2869],[-14.2288,4.3815,-14.2285,3.2121],[-14.0785,3.176,-14.0783,2.0066],[-14.2283,2.0066,-14.1544,2.0066],[-11.5867,4.3279,-11.5867,4.2721],[-11.5867,4.3279,-11.5867,4.3442],[-11.5867,4.3821,-11.5868,4.3821],[-11.5867,4.3442,-11.5868,4.3821],[-11.2957,4.2722,-11.2957,4.2721],[-11.2196,4.4652,-11.2958,4.4651],[-11.1458,4.4446,-11.1458,4.4222],[-11.2218,4.2722,-11.1457,4.2722],[-11.2196,4.4652,-11.1969,4.4652],[-11.2958,4.4651,-11.2958,4.4321],[-11.1458,4.4652,-11.1458,4.4446],[-11.2957,4.2721,-11.2218,4.2722],[-11.1969,4.4652,-11.1458,4.4652],[-11.2958,4.4222,-11.2958,4.4321],[-9.2747,4.4656,-9.3438,4.4656],[-9.1934,2.5829,-9.1938,4.4656],[-9.3434,2.6393,-9.3435,3.202],[-9.3433,1.9397,-9.343,.7566],[-9.2676,4.4656,-9.2747,4.4656],[-9.1938,4.4656,-9.2676,4.4656],[-9.3435,3.202,-9.3438,4.4656],[-9.3434,2.6393,-9.3433,1.9397],[-9.1934,2.5829,-9.1931,.9066],[-5.9921,.7572,-6.04,.7572],[-6.04,.5699,-6.0399,.4822],[-5.89,.6695,-5.89,.7572],[-5.9378,.4822,-5.8899,.4822],[-5.89,.7572,-5.9921,.7572],[-6.04,.5699,-6.04,.7572],[-5.8899,.4822,-5.89,.6695],[-6.0399,.4822,-5.9378,.4822],[-5.992,-.4828,-6.0398,-.4828],[-5.8898,-.5293,-5.8898,-.4828],[-5.9376,-.6288,-5.8898,-.6288],[-6.0398,-.5822,-6.0398,-.6288],[-6.0398,-.4828,-6.0398,-.5822],[-5.8898,-.4828,-5.992,-.4828],[-5.8898,-.6288,-5.8898,-.5293],[-5.9376,-.6288,-6.0047,-.6288],[-11.1996,-1.042,-11.1996,-1.0898],[-11.1996,-1.042,-11.1996,-.9398],[-9.9113,-.9396,-11.1996,-.9398],[-8.449,-1.0893,-7.1606,-1.089],[-11.1996,-1.0898,-8.449,-1.0893],[-7.1607,-.939,-9.9113,-.9396],[-7.1607,-.9869,-7.1607,-.939],[-6.3045,-.9389,-6.3747,-.9389],[-6.3746,-1.041,-6.3746,-1.0889],[-6.1547,-.9867,-6.1547,-.9388],[-6.2248,-1.0888,-6.1546,-1.0888],[-7.1606,-1.089,-7.1607,-.9869],[-6.3747,-.9389,-6.3746,-1.041],[-6.3746,-1.0889,-6.2248,-1.0888],[-6.3045,-.9389,-6.1547,-.9388],[-6.1546,-1.0888,-6.1547,-.9867],[-11.1997,-.6409,-11.1997,-.5648],[-11.4011,-.5648,-11.6087,-.5648],[-11.4073,-.7148,-11.3497,-.7148],[-11.4587,-.7148,-11.4073,-.7148],[-11.1997,-.7148,-11.1997,-.6409],[-11.4011,-.5648,-11.3497,-.5648],[-14.0788,4.4734,-14.0788,4.3816],[-13.8106,4.5316,-14.0788,4.5316],[-13.909,4.3816,-13.6408,4.3817],[-13.6408,4.4398,-13.6408,4.5317],[-12.2358,4.4738,-12.2358,4.382],[-11.8383,4.5321,-12.2358,4.532],[-11.9842,4.382,-11.5868,4.3821],[-11.5868,4.4403,-11.5868,4.5321],[-14.0788,4.5316,-14.0788,4.4734],[-13.6408,4.5317,-13.8106,4.5316],[-13.909,4.3816,-14.0788,4.3816],[-13.6408,4.3817,-13.6408,4.4398],[-12.2358,4.532,-12.2358,4.4738],[-12.2358,4.382,-11.9842,4.382],[-11.5868,4.5321,-11.8383,4.5321],[-11.5868,4.4403,-11.5868,4.3821],[-11.3695,4.2721,-11.2957,4.2722],[-11.1457,4.4222,-11.1458,4.4222],[-11.1457,4.3461,-11.1457,4.4222],[-11.5867,4.4221,-11.5867,4.3944],[-11.3629,4.4221,-11.5867,4.4221],[-11.5867,4.2721,-11.3695,4.2721],[-11.1457,4.3461,-11.1457,4.2722],[-11.5867,4.3821,-11.5867,4.3944],[-11.3629,4.4221,-11.2958,4.4222],[-11.1458,4.5577,-11.1458,4.4652],[-10.9702,4.6153,-11.1458,4.6152],[-10.8608,4.5229,-10.8608,4.6153],[-11.0364,4.4653,-10.8608,4.4653],[-11.1458,4.6152,-11.1458,4.5577],[-11.0364,4.4653,-11.1458,4.4652],[-10.8608,4.6153,-10.9702,4.6153],[-10.8608,4.4653,-10.8608,4.5229],[-9.4029,4.6156,-9.4978,4.6156],[-9.4978,4.558,-9.4978,4.4656],[-9.3438,4.5232,-9.3438,4.6156],[-9.4387,4.4656,-9.3438,4.4656],[-9.4978,4.6156,-9.4978,4.558],[-9.4978,4.4656,-9.4387,4.4656],[-9.3438,4.6156,-9.4029,4.6156],[-9.3438,4.5232,-9.3438,4.4656],[-8.5785,.9067,-9.1931,.9066],[-7.7106,.7569,-9.343,.7566],[-7.7106,.7569,-6.946,.757],[-6.9461,.8592,-6.9461,.907],[-6.167,.805,-6.167,.7572],[-6.1265,.9072,-6.1671,.9072],[-6.04,.8594,-6.04,.9072],[-6.0805,.7572,-6.04,.7572],[-6.9461,.907,-8.5785,.9067],[-6.946,.757,-6.9461,.8592],[-6.1671,.9072,-6.167,.805],[-6.04,.9072,-6.1265,.9072],[-6.04,.8594,-6.04,.7572],[-6.167,.7572,-6.0805,.7572],[-6.1547,-.8399,-6.1547,-.9388],[-6.0047,-.7277,-6.0047,-.6288],[-6.0808,-.9388,-6.0047,-.9388],[-6.0786,-.6288,-6.1547,-.6288],[-6.0047,-.745,-6.0047,-.7277],[-6.0047,-.7861,-6.0047,-.745],[-6.1547,-.7815,-6.1547,-.8399],[-6.0808,-.9388,-6.1547,-.9388],[-6.1547,-.6288,-6.1547,-.7815],[-6.0786,-.6288,-6.0398,-.6288],[-6.0047,-.9388,-6.0047,-.7861],[-11.1997,-.7148,-11.1997,-.7552],[-11.2475,-.9399,-11.1996,-.9398],[-11.2736,-.5648,-11.3497,-.5648],[-11.3497,-.7495,-11.3496,-.9399],[-11.1997,-.7552,-11.1996,-.9398],[-11.2758,-.9399,-11.2475,-.9399],[-11.2736,-.5648,-11.1997,-.5648],[-11.3497,-.7495,-11.3497,-.7148],[-11.3496,-.9399,-11.2758,-.9399],[-11.6087,-.6683,-11.6087,-.7749],[-11.5349,-.7749,-11.4587,-.7749],[-11.4587,-.7749,-11.4587,-.7268],[-11.6087,-.5648,-11.6087,-.6683],[-11.5349,-.7749,-11.6087,-.7749],[-11.4587,-.7148,-11.4587,-.7268],[-7.8763,4.5558,-7.9546,4.5563],[-7.115,4.7282,-7.115,4.637],[-7.8154,2.7773,-7.8046,4.5554],[-6.9338,4.787,-7.115,4.787],[-6.9982,4.637,-6.817,4.637],[-6.817,4.6958,-6.817,4.787],[-7.8763,4.5558,-7.8046,4.5554],[-7.115,4.787,-7.115,4.7282],[-7.9546,4.5563,-7.9645,2.931],[-7.115,4.637,-6.9982,4.637],[-6.817,4.787,-6.9338,4.787],[-6.817,4.637,-6.817,4.6958],[-7.9645,2.931,-7.9752,1.1529],[-7.8713,1.1522,-7.8253,1.152],[-7.8264,1.1173,-7.8269,1.102],[-7.8264,1.1173,-7.8253,1.152],[-7.1194,1.1281,-7.8253,1.152],[-6.2322,1.0481,-5.5264,1.0243],[-7.8269,1.102,-6.2322,1.0481],[-5.5247,1.0742,-7.1194,1.1281],[-7.8154,2.7773,-7.8253,1.152],[-7.9036,1.1524,-7.8713,1.1522],[-7.9752,1.1529,-7.9036,1.1524],[-5.405,4.7282,-5.405,4.637],[-5.2931,4.787,-5.405,4.787],[-5.221,4.6958,-5.221,4.787],[-5.314,4.637,-5.221,4.637],[-5.405,4.787,-5.405,4.7282],[-5.405,4.637,-5.3329,4.637],[-5.221,4.6958,-5.221,4.637],[-5.221,4.787,-5.2931,4.787],[-5.3329,4.637,-5.314,4.637],[-5.5252,1.0589,-5.5247,1.0742],[-5.5264,1.0243,-5.5252,1.0589],[-4.7143,1.0122,-4.7149,.9968],[-4.6647,1.0452,-4.7132,1.0468],[-4.6054,.9931,-4.557,.9915],[-4.5558,1.0261,-4.5553,1.0415],[-4.7132,1.0468,-4.7143,1.0122],[-4.7149,.9968,-4.6054,.9931],[-4.6647,1.0452,-4.5553,1.0415],[-4.557,.9915,-4.5558,1.0261],[-7.1152,4.637,-7.1152,4.6445],[-7.8048,4.6338,-7.8046,4.5554],[-7.4446,4.7061,-7.8049,4.7054],[-7.4753,4.5561,-7.115,4.5568],[-7.8049,4.7054,-7.8048,4.6338],[-7.4753,4.5561,-7.8046,4.5554],[-7.1152,4.6445,-7.1153,4.7068],[-7.1153,4.7068,-7.4446,4.7061],[-5.221,4.5953,-5.221,4.57],[-5.1277,4.57,-5.071,4.57],[-5.071,4.6117,-5.071,4.637],[-5.221,4.5953,-5.221,4.6039],[-5.1643,4.637,-5.221,4.637],[-5.221,3.471,-5.221,3.434],[-5.221,3.471,-5.221,3.5015],[-5.1277,3.434,-5.071,3.434],[-5.071,4.637,-5.1643,4.637],[-5.221,4.57,-5.1277,4.57],[-5.071,4.57,-5.071,4.6117],[-5.221,4.6039,-5.221,4.637],[-5.221,3.434,-5.1277,3.434],[-5.221,3.532,-5.221,3.5015],[-7.1151,4.637,-7.1152,4.637],[-7.115,4.5985,-7.115,4.637],[-7.115,4.637,-7.1151,4.637],[-7.115,4.5985,-7.115,4.5951],[-7.115,4.5951,-7.115,4.5568],[-5.221,3.584,-5.221,3.5482],[-4.8694,3.584,-5.1277,3.584],[-4.5374,3.5056,-4.5374,3.584],[-4.8945,3.434,-4.5374,3.434],[-5.1323,3.584,-5.221,3.584],[-5.1277,3.584,-5.1323,3.584],[-4.8645,3.584,-4.8694,3.584],[-4.8638,3.584,-4.8645,3.584],[-5.221,3.532,-5.221,3.5482],[-4.8945,3.434,-5.071,3.434],[-4.5374,3.584,-4.8638,3.584],[-4.5374,3.434,-4.5374,3.5056],[-4.459,3.4334,-4.5374,3.434],[-4.3874,3.4329,-4.459,3.4334],[-4.3967,2.1829,-4.3874,3.4329],[-4.5498,1.7755,-4.5553,1.0415],[-4.4836,1.0409,-4.4053,1.0403],[-4.5374,3.434,-4.5459,2.2914],[-4.5459,2.2914,-4.5498,1.7755],[-4.3967,2.1829,-4.4053,1.0403],[-4.4836,1.0409,-4.5553,1.0415],[-1.1654,-3.1747,-1.165,-3.2153],[-.3901,-3.0585,-1.1663,-3.0653],[-1.1663,-3.0653,-1.1654,-3.1747],[.9257,-3.1969,-1.165,-3.2153],[.9257,-3.1969,1.7019,-3.1901],[-.3901,-3.0585,1.7006,-3.0401],[1.7009,-3.0807,1.7006,-3.0401],[2.3915,-3.1435,2.3919,-3.1841],[1.7019,-3.1901,1.7009,-3.0807],[2.3905,-3.0341,2.3915,-3.1435],[2.8544,-3.03,2.3905,-3.0341],[4.104,-3.0596,4.1037,-3.019],[3.6412,-3.1731,4.105,-3.169],[2.3919,-3.1841,3.6412,-3.1731],[4.1037,-3.019,2.8544,-3.03],[4.104,-3.0596,4.1042,-3.0762],[4.1911,-3.169,4.105,-3.169],[4.105,-3.2146,4.105,-3.276],[4.255,-3.2304,4.255,-3.169],[4.1689,-3.276,4.255,-3.276],[4.105,-5.18,4.0945,-5.18],[4.105,-5.0697,4.105,-5.18],[4.2,-5.18,4.218,-5.18],[4.1911,-4.787,4.105,-4.787],[4.255,-5.0127,4.255,-4.787],[4.1042,-3.0762,4.105,-3.169],[4.105,-3.2146,4.105,-3.169],[4.105,-3.276,4.1689,-3.276],[4.255,-3.169,4.1911,-3.169],[4.255,-3.276,4.255,-3.2304],[4.0945,-5.18,4.05,-5.18],[4.105,-4.9543,4.105,-5.0697],[4.218,-5.18,4.255,-5.18],[4.255,-4.787,4.1911,-4.787],[4.105,-4.787,4.105,-4.9543],[4.255,-5.18,4.255,-5.0127],[4.2,-5.2846,4.2,-5.18],[4.05,-5.4158,4.05,-5.64],[4.2,-5.4042,4.2,-5.4284],[4.2,-5.4284,4.2,-5.4614],[4.05,-5.64,4.1175,-5.64],[4.2,-5.3864,4.2,-5.2846],[4.2,-5.4614,4.2,-5.64],[4.05,-5.18,4.05,-5.4158],[4.2,-5.398,4.2,-5.3864],[4.2,-5.398,4.2,-5.4042],[4.122,-5.64,4.1175,-5.64],[-.5869,-5.23,-.65,-5.23],[-.51,-5.23,-.5869,-5.23],[-.66,-5.5169,-.66,-5.625],[-.66,-5.5091,-.66,-5.5169],[-.51,-5.4225,-.51,-5.23],[-.5831,-5.625,-.51,-5.625],[-.66,-5.4325,-.66,-5.5091],[-.66,-5.4325,-.66,-5.23],[-.65,-5.625,-.5831,-5.625],[-.51,-5.4225,-.51,-5.625],[-.6502,-7.3604,-.6504,-7.4335],[1.6756,-7.2904,-.65,-7.2835],[-.65,-7.2835,-.6502,-7.3604],[-.6504,-7.4335,1.796,-7.4408],[1.796,-7.4408,4.1216,-7.4477],[1.6756,-7.2904,2.269,-7.2922],[2.269,-7.2922,2.2691,-7.2922],[4.1218,-7.365,4.122,-7.2977],[2.2691,-7.2922,4.122,-7.2977],[4.1218,-7.3708,4.1218,-7.365],[4.1216,-7.4477,4.1218,-7.3708],[-.8,-5.6722,-.8,-5.69],[-.6911,-5.69,-.65,-5.69],[-.7589,-6.28,-.8,-6.28],[-.7589,-5.625,-.8,-5.625],[-.65,-5.6428,-.65,-5.625],[-.8,-5.625,-.8,-5.6722],[-.66,-5.625,-.7589,-5.625],[-.8,-5.69,-.6911,-5.69],[-.65,-5.69,-.65,-5.6428],[-.65,-6.28,-.7589,-6.28],[-.8,-6.4906,-.8,-6.57],[-.65,-6.3594,-.65,-6.28],[-.6911,-6.57,-.65,-6.57],[-.7589,-7.16,-.8,-7.16],[-.8,-7.2497,-.8,-7.2835],[-.65,-7.1938,-.65,-7.16],[-.6911,-7.2835,-.65,-7.2835],[-.8,-6.28,-.8,-6.4906],[-.65,-6.57,-.65,-6.3594],[-.8,-6.57,-.6911,-6.57],[-.65,-7.16,-.7589,-7.16],[-.8,-7.16,-.8,-7.2497],[-.8,-7.2835,-.6911,-7.2835],[-.65,-7.2835,-.65,-7.1938],[-1.0235,-4.275,-1.165,-4.275],[-1.165,-4.3519,-1.165,-4.425],[-.65,-4.3481,-.65,-4.275],[-.901,-4.425,-.8,-4.425],[-1.165,-4.3519,-1.165,-4.275],[-.914,-4.275,-1.0235,-4.275],[-1.165,-4.425,-.901,-4.425],[-.65,-4.425,-.65,-4.3481],[-.65,-4.275,-.914,-4.275],[4.2081,-5.64,4.2,-5.64],[4.272,-5.9679,4.272,-5.64],[4.122,-5.8831,4.122,-6.211],[4.1859,-6.211,4.272,-6.211],[4.2081,-7.174,4.122,-7.174],[4.122,-7.2267,4.122,-7.2977],[4.272,-7.245,4.272,-7.174],[4.1859,-7.2977,4.272,-7.2977],[4.272,-5.64,4.2081,-5.64],[4.122,-5.8831,4.122,-5.6814],[4.272,-6.211,4.272,-5.9679],[4.122,-6.211,4.1859,-6.211],[4.122,-5.6814,4.122,-5.64],[4.122,-7.174,4.122,-7.2267],[4.122,-7.2977,4.1859,-7.2977],[4.272,-7.174,4.2081,-7.174],[4.272,-7.2977,4.272,-7.245],[-.65,-4.425,-.65,-4.7404],[-.7231,-5.23,-.66,-5.23],[-.8,-4.7646,-.8,-5.23],[-.8,-4.7646,-.8,-4.425],[-.65,-4.7404,-.65,-5.23],[-.8,-5.23,-.7231,-5.23],[-1.2738,-3.2153,-1.315,-3.2153],[-1.165,-3.2558,-1.165,-3.2153],[-1.315,-3.3239,-1.315,-3.365],[-1.2062,-3.365,-1.165,-3.365],[-1.2738,-4.107,-1.315,-4.107],[-1.315,-3.2153,-1.315,-3.3239],[-1.2738,-3.2153,-1.165,-3.2153],[-1.165,-3.2564,-1.165,-3.2558],[-1.315,-3.365,-1.2062,-3.365],[-1.165,-3.365,-1.165,-3.2564],[-1.165,-4.107,-1.2738,-4.107],[-1.315,-4.2288,-1.315,-4.275],[-1.165,-4.1532,-1.165,-4.107],[-1.2062,-4.275,-1.165,-4.275],[-1.315,-4.107,-1.315,-4.2288],[-1.165,-4.1532,-1.165,-4.275],[-1.315,-4.275,-1.2062,-4.275],[-4.3465,4.225,-4.419,4.225],[-4.269,4.2975,-4.269,4.225],[-3.919,4.375,-4.269,4.375],[-3.895,4.225,-3.695,4.225],[-4.269,2.7045,-4.269,4.225],[-3.895,4.225,-4.269,4.225],[-4.269,4.375,-4.269,4.2975],[-4.3465,4.225,-4.269,4.225],[-3.919,4.375,-3.695,4.375],[-4.419,4.225,-4.419,2.6005],[-4.419,2.6005,-4.419,1.08],[-4.3415,1.08,-4.269,1.08],[-4.269,2.7045,-4.269,1.08],[-4.419,1.08,-4.3415,1.08],[-.757,4.38,-.757,4.3907],[-.8261,4.283,-.757,4.283],[-.8372,4.433,-.9,4.433],[-.9,4.3555,-.9,4.283],[-.8349,4.433,-.8372,4.433],[-.757,4.3907,-.757,4.433],[-.8309,4.433,-.8349,4.433],[-.9,4.283,-.8261,4.283],[-.757,4.433,-.8309,4.433],[-.9,4.3555,-.9,4.38],[-1.942,1.0478,-1.942,1.0075],[-1.942,.93,-1.834,.93],[-1.54,1.08,-1.7344,1.08],[-1.942,1.08,-1.942,1.0478],[-1.942,1.0075,-1.942,.93],[-1.54,.93,-1.54,1.0025],[-1.7344,1.08,-1.942,1.08],[-1.834,.93,-1.7476,.93],[-1.7476,.93,-1.54,.93],[-1.54,1.0025,-1.54,1.08],[-3.6225,4.38,-3.695,4.38],[-3.6175,4.225,-3.545,4.225],[-3.695,4.38,-3.695,4.377],[-3.6225,4.38,-3.6032,4.38],[-3.545,4.312,-3.545,4.38],[-3.695,4.225,-3.6175,4.225],[-3.545,4.3051,-3.545,4.312],[-3.6032,4.38,-3.545,4.38],[-3.695,4.375,-3.695,4.377],[-3.545,4.225,-3.545,4.3051],[-.7556,4.38,-.757,4.38],[-.75,4.3331,-.75,4.38],[-.75,4.38,-.7556,4.38],[-.75,4.3331,-.75,4.283],[-1.1614,2.242,-1.54,2.242],[-1.54,2.1645,-1.54,2.092],[-.757,2.1695,-.757,2.242],[-1.1356,2.092,-.757,2.092],[-1.54,2.242,-1.54,2.1645],[-1.1356,2.092,-1.39,2.092],[-1.1614,2.242,-.757,2.242],[-.757,2.092,-.757,2.1695],[-3.5325,4.53,-3.545,4.53],[-3.545,4.4653,-3.545,4.38],[-3.523,4.4447,-3.523,4.53],[-3.5355,4.38,-3.523,4.38],[-3.523,4.53,-3.5325,4.53],[-3.545,4.53,-3.545,4.4653],[-3.523,4.38,-3.523,4.4447],[-3.5355,4.38,-3.545,4.38],[-1.067,4.4653,-1.067,4.38],[-.9721,4.53,-1.067,4.53],[-.9949,4.38,-.9,4.38],[-.9,4.4447,-.9,4.53],[-1.067,4.53,-1.067,4.4653],[-1.067,4.38,-.9949,4.38],[-.9,4.53,-.9721,4.53],[-.9,4.4447,-.9,4.433],[-.6845,4.283,-.75,4.283],[-.607,3.2962,-.607,4.283],[-.757,3.2288,-.757,2.242],[-.607,4.283,-.6845,4.283],[-.757,4.283,-.757,3.2288],[-.607,3.2962,-.607,2.242],[-.6795,2.242,-.607,2.242],[-.6795,2.242,-.757,2.242],[-1.39,1.6802,-1.39,2.092],[-1.54,1.08,-1.54,1.6418],[-1.4625,1.08,-1.39,1.08],[-1.39,1.08,-1.39,1.6802],[-1.54,1.6418,-1.54,2.092],[-1.4625,1.08,-1.54,1.08],[-4.269,1.08,-4.269,1.0075],[-4.269,.93,-3.5419,.93],[-2.765,1.08,-3.1692,1.08],[-2.765,.9622,-2.765,1.0025],[-2.765,1.0025,-2.765,1.08],[-2.765,.93,-2.765,.9622],[-4.269,1.0075,-4.269,.93],[-3.4921,1.08,-4.269,1.08],[-3.4921,1.08,-3.1692,1.08],[-3.5419,.93,-2.765,.93]];function Px(i,e,t){let n=e-i.x,r=t-i.z;for(let s=0;s<Iu.length;s++){let a=Iu[s],o=a[2]-a[0],c=a[3]-a[1],l=n*c-r*o;if(Math.abs(l)<1e-8)continue;let h=a[0]-i.x,f=a[1]-i.z,u=(h*c-f*o)/l;if(u<.001||u>.999)continue;let p=(h*r-f*n)/l;if(p>=0&&p<=1)return!1}return!0}function Nd(i,e){let t=new Map(i.rooms.map((p,g)=>[p.id,1<<g])),n=t.get(i.rooms[0].id),r=i.props.filter(p=>p.rooms).map(p=>{let g=new z(...p.pivot),b=g.clone().add(new z(p.leaf[0],2.07,p.leaf[1])),m=new St().setFromPoints([g,b]);return{id:p.id,bit:t.get(p.rooms[1]),a:g,b,opening:m,box:m.clone().expandByScalar(.035)}}),s=i.rooms.flatMap(p=>p.windows.map(g=>{let b=g.normal,m=new z(Math.abs(b[2])*g.size[0]/2,g.size[1]/2,Math.abs(b[0])*g.size[0]/2),d=new z(...g.center);return{bit:t.get(p.id),box:new St(d.clone().sub(m),d.clone().add(m)).expandByScalar(.28)}})),a=new Yn,o=new We;function c(p,g){if(!(e.get(p.id)?.value>.005))return!1;if(p.box.distanceToPoint(g)<.18)return!0;if(!a.intersectsBox(p.box))return!1;let{a:b,b:m}=p;for(let d=0;d<17;d++){let v=(d+.5)/17;if(Px(g,b.x+v*(m.x-b.x),b.z+v*(m.z-b.z)))return!0}return!1}function l(p,g,b){let m=b??p.position;a.setFromProjectionMatrix(o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let d=t.get(g)??n,v=d;if(d!==n)for(let x of r)x.bit===d&&c(x,m)&&(v|=n);if(v&n)for(let x of r)d!==x.bit&&c(x,m)&&(v|=x.bit);return v}function h(p){for(let g of s)if(p&g.bit&&a.intersectsBox(g.box))return!0;return!1}function f(p){if(p&n)return!0;for(let g of r)if(p&g.bit&&a.intersectsBox(g.surround))return!0;return!1}for(let p of r)p.surround=p.box.clone().expandByScalar(.45);function u(p){let g=1/0,b;for(let m of i.rooms)for(let d of m.walk)for(let v=0;v<d.length;v++){let[x,_]=d[v],[S,A]=d[(v+1)%d.length],R=S-x,C=A-_,w=He.clamp(((p.x-x)*R+(p.z-_)*C)/(R*R+C*C||1),0,1),M=(p.x-x-w*R)**2+(p.z-_-w*C)**2;M<g&&(g=M,b=m.id)}return b}return{bits:t,mask:l,exterior:h,doors:r,surrounds:f,closest:u}}var Od={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function kd(i){let e,t,n,r,s=!1,a=()=>i?.musicState?.()??{},o=()=>s||!!(i?.isMuted?.()??a().muted);function c(){if(!e){r=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=r?.context??new AudioContext,t=e.createGain(),t.gain.value=o()?0:.65,t.connect(r??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let p=n.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function h(){if(!e)return;let p=o()?0:.65*(r?1:a().volume??1);p!==l&&t.gain.setTargetAtTime(l=p,e.currentTime,.009)}function f(p,g=.09,b=.12,m="sine",d=0,v=0){if(!e||o()||b<=0)return;let x=e.currentTime+v,_=e.createGain(),S;if(m==="noise"){S=e.createBufferSource(),S.buffer=n;let A=e.createBiquadFilter();A.type=p>3e3?"highpass":"bandpass",A.frequency.value=p,S.connect(A).connect(_)}else S=e.createOscillator(),S.type=m,S.frequency.setValueAtTime(p,x),d&&S.frequency.exponentialRampToValueAtTime(d,x+g*.72),S.connect(_);_.gain.setValueAtTime(1e-5,x),_.gain.linearRampToValueAtTime(b,x+.004),_.gain.exponentialRampToValueAtTime(1e-5,x+g),_.connect(t),S.start(x),S.stop(x+g+.01)}function u(p,g=.12,b=0){let m=440*2**((p-69)/12);f(m,.95,g,"sine",0,b),f(m*2.003,.34,g*.32,"triangle",0,b),f(m*4.01,.11,g*.17,"sine",0,b)}return{unlock:c,play:f,note:u,update:h,muted:o,status:a,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():s=!s,h()},dispose(){t?.disconnect(),r||e?.close()}}}var Vt="#5c7a67",Dn="#f3ede2",Hn="#766353",Ot="#b8563c",Ln="#c6994b",rt="#2b2520",En="#6e4e37",Xt=(i,e,t)=>Math.min(t,Math.max(e,i));function Ie(i,e,t,n,r,s,a=0){if(i.fillStyle=s,!a)return i.fillRect(e,t,n,r);i.beginPath(),i.roundRect(e,t,n,r,a),i.fill()}function tt(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function _t(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[r,s]of e)i.lineTo(r,s);i.stroke()}function et(i,e,t,n,r=22,s=rt,a=500,o="left",c=!1,l=1200){i.font=a+" "+r+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=o,i.fillStyle=s,i.fillText(e,t,n,l)}function yi(i,e,t,n,r=Hn,s="left",a=17){et(i,e,t,n,a,r,600,s,!1)}function Un(i,e,t,n,r){let s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),Ie(i,e-n,t-n,n*2,n*2,s)}function ja(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),Ie(i,0,0,1200,720,n)}function Gs(){return new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"})}function Du(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function yn(i,e,t,n,r,s=rt,a="left",o=1200){i.font="bold "+r+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=a,i.fillStyle=s,i.fillText(e,t,n,o)}function Rn(i,e,t,...n){let r=i.createLinearGradient(0,e,0,e+t);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),r}function Ya(i,e,t,n,r){Ie(i,e,t,n,r,Rn(i,t,r,"#935937","#673824","#925635","#562e1e"));for(let s=0;s<r;s+=2){let a=Math.sin(s*.31);_t(i,Array.from({length:13},(o,c)=>[e+n*c/12,t+s+a*2*Math.sin(c*.72+s/20)]),s%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+a*.67)}}function Bd(i,e,t){ja(i),Ie(i,0,79,1200,1,"#bfae95"),e.forEach((n,r)=>{let s=600+(r-(e.length-1)/2)*206;r===t&&Ie(i,s-80,75,160,5,Ot),et(i,n,s,42,26,r===t?rt:Hn,r===t?700:400,"center")})}function Ka(i,e){Ie(i,0,80,1200,640,"#f3ede2e5"),yn(i,e,600,365,70,rt,"center"),yi(i,"Restart to play again",600,445,Ot,"center",24)}var zd=2*Math.PI;function Dx(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var Ht=Dx(65536);function ur(i,e){let t=Math.floor(i),n=Math.floor(e),r=(n&255)*256,s=(n+1&255)*256,a=t&255,o=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(Ht[r+a]*(1-i)+Ht[r+o]*i)*(1-e)+(Ht[s+a]*(1-i)+Ht[s+o]*i)*e}function Lx(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),r=n.createImageData(e,t),s=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function a(o,c,l,h,f,u,p){o.save(),o.translate(c,l),o.rotate(f);let g=o.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((b,m)=>g.addColorStop(m/5,b)),Ie(o,0,-60,h,120,g,38);for(let b=0;b<360;b++){let m=26+Ht[b+300]*(h-60),d=Ht[b+128]*108-54,v=ur(m*.014,p+d*.061+u*.15)>.58&&b%4===0,x=[[m-14,d],[m,d+4],[m+Ht[b+55]*33,d-2]];v&&Un(o,m,d,29,"#ff480984"),_t(o,x,v?b%3?"#ff5e0a":"#ffcb53":b%2?"#08050994":"#8e39182e",2+Ht[b]*6)}for(let b=0;b<9;b++)o.beginPath(),o.ellipse(19,1,30-b*3,56-b*6,0,0,zd),o.fillStyle=b%2?"#160907":"#2b0b07",o.fill();o.restore()}return(o,c)=>{for(let f=0,u=0;f<t;f++)for(let p=0;p<e;p++){let g=p/e,b=1-f/t,m=ur(6*g,3*b-c*1.7)-.5,d=g*11+m*(b*3+.28),v=3*b-c*3,x=ur(d,v)+.45*ur(2*d,v*2.5),_=ur(d+x,v+.6*m)+.5*ur(2*d+x*2,2*v)+.24*ur(5*d,v*5),S=1-Math.abs(g-.5)*1.64,R=Xt((_*.65+.26*x+S*.39-b*1.04-.135)*Math.min(1,S*2),0,.999)*8,C=R|0;R-=C;for(let w=0;w<3;w++)r.data[u++]=s[C][w]*(1-R)+s[C+1][w]*R;r.data[u++]=255}n.putImageData(r,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),Ie(n,0,t*.8,e,t*.2+1,l),o.drawImage(i,0,0,1200,720),a(o,281,560,797,-.071,c,30),a(o,34,512,704,.221,c,20),a(o,591,645,610,-.286,c,10);for(let f=0;f<360;f++){let u=1200*Ht[2*f],p=652+74*Ht[2*f+1],g=Ht[f+153]*8;tt(o,u,p,g,f%4?"#2b0c06":"#fe4a08"),f%6===0&&Un(o,u,p,25+13*Math.sin(c*4+f),"#ff6609e0")}o.globalCompositeOperation="lighter",o.globalAlpha=.46,o.drawImage(i,0,365,1200,365),o.globalAlpha=1;for(let f=0;f<128;f++){let u=(c*(.17+Ht[f]*.41)+Ht[f+211])%1,p=100+Ht[f+431]*1e3+Math.sin(u*14+f)*25,g=703-710*u;o.globalAlpha=1-u,Un(o,p,g,12,"#ff621a9a"),_t(o,[[p,g],[p+1,g+11*Ht[f+10]]],"#ffb03e",1+3*Ht[f])}o.globalAlpha=1,o.globalCompositeOperation="source-over";let h=o.createRadialGradient(600,420,285,600,420,679);h.addColorStop(0,"transparent"),h.addColorStop(1,"#100205bd"),Ie(o,0,0,1200,720,h)}}function Ux(i,e,t,n,r){ja(i,"#fff1d0","#d8b483"),i.save(),i.translate(886,318),tt(i,0,0,215,"#201917");for(let o=84;o<211;o+=4)i.beginPath(),i.arc(0,0,o,0,zd),i.strokeStyle="#836d5d84",i.lineWidth=1,i.stroke();let s=i.createConicGradient(.3,0,0);[0,.5,1].forEach(o=>{s.addColorStop(o,"#f6c9a057"),o<1&&(s.addColorStop(o+.08,"transparent"),s.addColorStop(o+.44,"transparent"))}),tt(i,0,0,212,s),tt(i,0,0,79,Ot),i.rotate(e*1.1),tt(i,0,0,15,rt),yi(i,"33 \u2153",0,44,rt,"center"),i.restore(),yn(i,"Jazz",54,207,126),et(i,r?"Now playing":"Paused",62,327,28,Ot,600),et(i,n||"",56,392,45,rt,500,"left",!1,548);let a=[];for(let o=0;o<560;o++){let c=t?t[Math.floor(o*t.length/560)]-128:0;a.push([56+o*1.94,610+c*.65])}_t(i,a,Vt,3)}function Fx(i,e){Ie(i,0,0,1200,720,Rn(i,0,720,"#57382c","#cc895c","#f3cb94","#a46540")),Un(i,960,222,155,"#ffe0b4aa"),tt(i,960,222,77,"#fff3d7");for(let t=0;t<3;t++)for(let n=0;n<35;n++){let r=n*52-22*t,s=510+t*72-170*Ht[n+t*51];n===15&&t===0&&(s=247,Ie(i,r+9,s-32,32,38,"#7a5445"),Ie(i,r+22,s-92,5,75,"#7a5445")),Ie(i,r,s,51,720-s,["#7a5445","#4d4239","#2f302b"][t]);for(let a=0;a<29;a++)Ht[n*41+a+t]>.74&&Ie(i,r+7+a%4*10,s+13+17*Math.floor(a/4),4,7,"#ffdc96b3")}for(let t=0;t<235;t++)tt(i,1200*Ht[t]+18*Math.sin(t+e),(Ht[t+570]*720+e*(27+Ht[t+70]*75))%720,1+Ht[t+625]*2.8,"#ffffffad");yn(i,Gs(),60,152,117,Dn),et(i,new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"}),66,252,40,Dn)}function Vd({cfg:i,sound:e,audio:t,onTvModeChange:n}){let r=Lx(),s=0,a,o,c,l=0;function h(){s=(s+1)%4,n?.(!!s)}function f(p,g,b){g.color.set([0,16740910,16748423,16763783][s]),g.intensity=s===1?.34+.14*ur(1,p*11):s?.18:0,s===1&&p>l&&b>0&&(l=p+.03+Math.random()*.12,t.play(380,.44,.06*b,"noise"),t.play(1300+Math.random()*2400,.02+Math.random()*.09,.14*b*Math.random(),"noise"))}function u(p,g){if(s===1&&r(p,g),s===2){let b=e?.getAnalyser?.();b!==a&&(a=b,o=b?new Uint8Array(b.frequencyBinCount):null,c=b?.getByteTimeDomainData?new Uint8Array(b.fftSize):null),c&&b.getByteTimeDomainData(c),b&&b.getByteFrequencyData(o);let m=t.status();Ux(p,g,c,m.title??i.audio?.playlist?.[m.track]?.title,m.playing??!!b)}s===3&&Fx(p,g)}return{cycle:h,draw:u,update:f,get channel(){return s},state:()=>({channel:s,peak:o?.reduce((p,g)=>Math.max(p,g),0)??0,forecast:!1})}}var Wi=Math.PI,Lu=10,Uu=.414,Nx=-.52,Fu=[[159,252],[336,252],[248,349]],Hd=[[93,433,151,550],[403,433,345,550]],Za=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*Wi/48),255-171*Math.sin(t*Wi/48)];Za.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)Za.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;Za.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var Gd=[179,249,319],Wd=[142,354],Xd=["ArrowDown","Space"],qd=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function Kd(i){let e,t,n,r,s,a,o,c,l,h,f,u,p,g,b,m,d,v,x,_,S;function A(){e=503,t=604,n=r=h=0,c=!0,l=!1,u=[!1,!1,!1],f=1}function R(){s=0,a=1,o=!1,b=[Uu,Uu],m=[!1,!1],d=[0,0],p=[0,0,0],g=[0,0],v={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},x=S=0,A()}R();function C(U){if(U==="KeyR")return R();o||(c&&Xd.includes(U)&&(l=!0),qd.forEach((O,k)=>{O.includes(U)&&(d[k]=.075)}))}function w(U){i.play(U,.65,.17),i.play(U*2.74,.24,.047),i.play(950,.038,.16,"noise")}function M(U,O,k,D,B,H,Y=0,se=0){let Se=k-U,Pe=D-O,we=Xt(((e-U)*Se+(t-O)*Pe)/(Se*Se+Pe*Pe||1),0,1),ue=e-U-we*Se,X=t-O-we*Pe,L=Math.hypot(ue,X);if(L>=Lu+B)return!1;let G=ue/(L||1),oe=X/(L||1);e+=G*(Lu+B-L),t+=oe*(Lu+B-L);let ee=G*(n+Y*we*Pe)+oe*(r-Y*we*Se);if(ee>=0)return!1;let pe=-(1+H)*ee+se;return n+=G*pe,r+=oe*pe,ee<-18}function I(U,O){let k=b.map((H,Y)=>{let se=qd[Y].some(Se=>O.has(Se))||d[Y]>0;return d[Y]-=U,se!==m[Y]&&(i.play(se?1300:800,.046,.25,"noise"),i.play(se?242:172,.081,.15,"triangle",69),m[Y]=se),b[Y]=Xt(H+(se?-15:10)*U,Nx,Uu),(b[Y]-H)/U*(Y?-1:1)});if(o)return;if(c){if(!l)return;if(Xd.some(H=>O.has(H))){h=Math.min(1,h+U*1.18),t=604+h*39;return}c=l=!1,x=985+h*440,r=-x,h=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let D=t;r+=850*U;let B=Math.min(1-.085*U,1550/Math.hypot(n,r));n*=B,r*=B,e+=n*U,t+=r*U;for(let H of Za)M(...H,4,.58);if(e>486&&t>604&&r>0){A();return}D<169&&t>=169&&Gd.forEach((H,Y)=>{Math.abs(H-e)>35||u[Y]||(v.rollover++,u[Y]=!0,s+=250*f,w(660+Y*110),u.filter(Boolean).length>=2&&(f=u.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Fu.forEach(([H,Y],se)=>{p[se]-=U,M(H,Y,H,Y,36,.67,0,p[se]<=0?530:0)&&p[se]<=0&&(v.bumper++,p[se]=.19,s+=100*f,w([784,988,1175][se]))}),Hd.forEach((H,Y)=>{g[Y]-=U,M(...H,6,.64,0,g[Y]<=0?390:0)&&g[Y]<=0&&(v.sling++,g[Y]=.15,s+=50*f,i.play(154,.13,.17,"triangle",52))}),Wd.forEach((H,Y)=>{let se=b[Y],Se=Y?-1:1;M(H,609,H+Se*87*Math.cos(se),609+87*Math.sin(se),10,.36,k[Y])&&(v.flipper++,k[Y]*Se<0&&v.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),a===3?o=!0:(a++,A()))}function T(U,O){for(S+=U*360;S>=1;)I(1/360,O),S--}function V(U,O){if(!_){_=document.createElement("canvas"),_.width=1920,_.height=1152;let D=_.getContext("2d");D.scale(1.6,1.6),kx(D)}U.drawImage(_,0,0,1200,720),U.save(),U.translate(330,0),U.lineCap="round",jd(U,109,String(s).padStart(6,"0").slice(-6)),jd(U,449,String(a)),Gd.forEach((D,B)=>qs(U,D,168,u[B],10)),[2,3].forEach((D,B)=>{let H=211+74*B;qs(U,H,485,f>=D,22),et(U,D+"\xD7",H,486,20,f>=D?dn:qt,700,"center")}),Fu.forEach(([D,B],H)=>Ox(U,D,B,H===2?Mi:fr,p[H])),Hd.forEach(([D,B,H,Y],se)=>{g[se]>0&&Un(U,(D+H)/2,490,102,"#ffbd39"),_t(U,[[D,B],[H,Y]],g[se]>0?"#fff5af":fr,10);for(let[Se,Pe]of[[D,B],[H,Y]])Ws(U,Se,Pe)}),Wd.forEach((D,B)=>{U.save(),U.translate(D,609),U.scale(B?-1:1,1),U.rotate(b[B]);for(let[H,Y,se]of[[4,"#43200e70",26],[1,dn,24],[0,fr,22],[-1,qt,15]])_t(U,[[0,H],[87,H]],Y,se);Ws(U,0,0),U.restore()});let k=c?t+11:615;_t(U,[[503,k],[503,692]],dn,7);for(let D=0;D<10;D++)_t(U,[[493,k+(684-k)*D/10],[513,k+(684-k)*(D+.7)/10]],fn,3);Ie(U,489,k,28,10,fr,4);for(let D=0;D<6;D++)qs(U,503,556-28*D,h*6>D||c&&!l&&Math.floor(O*5)%6===D,6);if(o)Ie(U,45,294,406,123,qt,10),yn(U,"Game over",248,337,50,dn,"center"),et(U,"Restart to play again",248,385,22,fr,600,"center");else{tt(U,e+3,t+5,12,"#4220057a");let D=U.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((B,H)=>D.addColorStop(H/5,B)),tt(U,e,t,11,D),tt(U,e-3,t-5,3,"white")}U.restore()}return{key:C,draw:V,update:T,state:()=>({x:e,y:t,vx:n,vy:r,score:s,ball:a,over:o,ready:c,charge:h,launchSpeed:x,mult:f,lights:[...u],angles:[...b],hits:{...v}})}}var qt="#fff0cb",dn="#372219",fr="#a93626",Mi="#30594b",fn="#ca9448";function Xs(i,e,t){_t(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function hr(i,e,t,n,r,s=4){Xs(i,Array.from({length:2*s},(a,o)=>{let c=o*Wi/s,l=o%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),r)}function Ws(i,e,t){tt(i,e,t+1,7,dn),tt(i,e,t,6,Rn(i,t-6,12,qt,fn,"#845026")),_t(i,[[e-3,t+2],[e+3,t-2]],dn,1.3)}function qs(i,e,t,n,r){tt(i,e,t,r+3,fn),tt(i,e,t,r+1,dn),tt(i,e,t,r,Rn(i,t-r,2*r,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Un(i,e,t,r*3.3,"#ffcf45cc"),tt(i,e-r*.25,t-r*.48,r*.19,"#fff8d586")}function jd(i,e,t){Ie(i,e-5,10,t.length*37+7,55,dn,6);for(let n=0;n<t.length;n++){let r=e+n*37;Ie(i,r,14,34,47,Rn(i,14,47,"#a38960",qt,"#fff9de","#e8d3a5","#846340"),3),et(i,t[n],r+17,39,38,dn,700,"center",!0),Ie(i,r,38,34,1,"#31160844")}}function Ox(i,e,t,n,r){let s=r>0;tt(i,e+2,t+6,41,"#45160d60");for(let[a,o]of[[40,dn],[38,fn],[36,qt],[32,n],[26,dn],[24,fn],[21,s?"#fff9ae":qt]])tt(i,e,t,a,o);for(let a=0;a<12;a++)tt(i,e+29*Math.sin(a*Wi/6),t+29*Math.cos(a*Wi/6),1.6,qt);hr(i,e,t,18,n,8),qs(i,e,t,!0,5),s&&Un(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function Yd(i,e,t){i.save(),i.translate(e,0);for(let[r,s]of[[-8,fn],[-5,dn],[-2,qt],[0,Mi]])Ie(i,r,43+r,250-2*r,634-2*r,s,[125-r,125-r,22,22]);i.clip();let n=t?96:151;for(let r=0;r<32;r++){let s=a=>[n+760*Math.cos(a*Wi/16),231+760*Math.sin(a*Wi/16)];Xs(i,[[n,231],s(r),s(r+.49)],"#ffffff0c")}tt(i,n,231,88,fn),tt(i,n,231,84,Mi),tt(i,n,231,79,"#efb851");for(let r=0;r<10;r++)Ie(i,n-79,228+r*8,158,1+r*.55,Mi);for(let[r,s,a]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])hr(i,r,s,a,qt);for(let r=0;r<3;r++)for(let s=0;s<10;s++){let a=s*34-12-r*7,o=330+r*78+Math.sin(s*23+r*4)*51;Ie(i,a,o,34,600-o,["#d3854b","#98452e","#5c3427"][r]),Ie(i,a+6,o-8,22,10,["#d3854b","#98452e","#5c3427"][r]);for(let c=0;c<18;c++)(c*47+s*7)%13<6&&Ie(i,a+5+c%3*9,o+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let r=0;r<2;r++){let s=37+r*128,a=380-145*r,o=31+r*44;for(let c=-1;c<=1;c+=2){let l=[];for(let h=0;h<26;h++){let f=h/25,u=s+c*170*f,p=a+12+(2*f-f*f)*(132+35*r);l.push([u,p]),h%2===0&&Ie(i,u,p,1.8,512-p-u*.27,qt)}_t(i,l,dn,6),_t(i,l,qt,2)}Ie(i,s-o/2,a,o,599-a,"#213e37");for(let c=0;c<3;c++)Ie(i,s-o/2-3,a+6*c,o+6,3,fn);for(let c=-1;c<=1;c+=2){let l=s+o*c*.21;Xs(i,[[l-o*.14,501],[l-o*.14,a+61],[l,a+31],[l+o*.14,a+61],[l+o*.14,501]],"#de8b45")}}_t(i,[[0,510],[250,443]],dn,19),_t(i,[[0,501],[250,434]],fn,4)}else for(let[r,s]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){Ie(i,101-s/2,r,s,588-r,"#213e37"),Ie(i,101-s/2,r,s*.35,588-r,"#497160");for(let a=1;a<s/7;a++)Ie(i,101-s/2+a*7,r+6,1.5,Math.min(50,582-r),fn)}Ie(i,0,576,250,110,Mi);for(let r=0;r<38;r++)Ie(i,r*79%238,580+r*23%75,14+13*Math.cos(r),2,r%3?fn:qt,1);i.restore()}function kx(i){Ya(i,0,0,1200,720),Yd(i,38,!1),Yd(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){Ie(i,e-10,0,20,720,Rn(i,0,720,fn,qt,fn)),Ie(i,e-8,0,16,720,dn);for(let t=0;t<16;t++)qs(i,e,22+t*45,t%3!==1,5)}Ie(i,0,73,540,647,dn,10),Ie(i,6,78,528,635,Rn(i,78,635,"#edcf91",qt,"#f1cf93"),8),et(i,"SCORE",54,39,20,qt,700,"center"),et(i,"BALL",397,39,20,qt,700,"center"),Ws(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*Wi/18),349+223*Math.sin(n*Wi/18)];Xs(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Fu)tt(i,e,t,57,fn),tt(i,e,t,55,qt),hr(i,e,t,52,e===248?fr:Mi,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let r=8*n;_t(i,[[t(124+r),301],[t(83+r),378],[t(18+r),442]],[Mi,fn,fr][n],6)}for(let n=0;n<3;n++)hr(i,t(40+n*24),532+n*13,10,Mi);Xs(i,[[t(155),433],[t(169),510],[t(97),550]],Mi),hr(i,t(142),502,18,qt),Xs(i,[[t(225),567],[t(225),690],[t(52),690]],Mi);for(let n=0;n<3;n++)hr(i,t(189-n*35),627+n*17,10,qt);for(let n=0;n<5;n++)qs(i,t(201),404+25*n,n%2===0,6)}hr(i,248,241,28,fn,8),hr(i,248,241,15,fr),Ie(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)_t(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],qt,4);for(let[e,t]of[[13,"#491a0a50"],[10,dn],[8,fn],[3,"#ffe3a1"]])for(let[n,r,s,a]of Za)_t(i,[[n,r],[s,a]],t,e);for(let e of[68,428])for(let t of[279,343])Ws(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Ws(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Ws(i,e,t)}function Zd(i,e,t,n){for(let[r,s,a]of[[56,"Score",e],[56+n/2,"Best",t]])et(i,s,r,405,23,Hn),yn(i,a,r,464,59,rt,"left",n/2-10);for(let r of[357,521])Ie(i,56,r,n,1,"#bba98b")}var Jd=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],Nu=[-1,0,1,0],Ou=[0,-1,0,1];function $d(i){let e=Du("snake"),t=26,n=20,r,s,a,o,c,l,h,f,u=!0;function p(){let v=[];for(let x=0;x<t*n;x++)r.includes(x)||v.push(x);o=v[Math.floor(Math.random()*v.length)],v.length||(h=!0)}function g(){r=Array.from({length:7},(v,x)=>t*10+12-x),a=[],s=2,l=h=!1,f=c=0,p()}g();function b(v){if(v==="KeyR")return g();if(v==="KeyB"){u=!u;return}if(h)return;let x=Jd.indexOf(v);v==="Space"&&(l=!l),!(x<0)&&(l=!0,(a.at(-1)??s)%2!==x%2&&a.length<2&&a.push(x))}function m(v){if(!l||h)return;f+=v;let x=Math.max(.065,.153-c*55e-5);for(;f>=x&&!h;){f-=x,s=a.shift()??s;let _=r[0]%t+Nu[s],S=Math.floor(r[0]/t)+Ou[s],A=(S+n)%n*t+(_+t)%t;if(!u&&(_<0||_>=t||S<0||S>=n)||r.slice(0,-1).includes(A)){h=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}r.unshift(A),A===o?(c+=10,e(c),p(),i.play(790,.15)):r.pop()}}function d(v,x,_){let S=R=>451+R%t*28,A=R=>134+Math.floor(R/t)*28;v.save(),_?(et(v,"Score   "+c,258,119,26,rt,600),et(v,u?"Wrap edges":"Solid walls",938,119,26,Vt,600,"right"),v.translate(-201,40),v.scale(1,.96)):(yn(v,"Snake",50,225,98),et(v,"Collect the apples.",56,301,27,Hn),Zd(v,c,e(),314),et(v,u?"Wrap edges":"Solid walls",56,615,25,rt,600),Ie(v,295,595,74,40,u?Vt:"#c7b9a2",20),tt(v,u?349:315,615,15,"#fffaf2")),Ie(v,431,113,740,574,u?"#b9b297":En,13),Ie(v,435,117,732,566,"#efe9da",10);for(let R=0;R<t*n;R++)(R%t+Math.floor(R/t))%2&&Ie(v,S(R)-14,A(R)-14,28,28,"#886c4510");if(o!=null){let R=S(o),C=A(o);tt(v,R,C,11+Math.sin(x*5),Ot),tt(v,R-4,C-3,2.5,"#ffcf9f"),_t(v,[[R,C-9],[R+4,C-16]],En,2),v.fillStyle=Vt,v.beginPath(),v.ellipse(R-3,C-13,6,2.7,.55,0,Math.PI*2),v.fill()}r.forEach((R,C)=>{let w=S(R),M=A(R);if(Ie(v,w-13,M-13,26,26,C?"hsl(146 19% "+(34+C/r.length*23)+"%)":"#284b38",C?6:11),!C)for(let I of[-1,1])tt(v,w+Nu[s]*6+I*Ou[s]*6,M+Ou[s]*6+I*Nu[s]*6,2.9,Dn)}),v.restore(),h&&Ka(v,r.length===t*n?"Grid full":"Game over")}return{key:b,draw:d,update:m,tap(v,x){v>262&&v<400&&x>570&&b("KeyB")},state:()=>({head:r[0],dir:s,fruit:o,score:c,best:e(),wrap:u,over:h,running:l})}}function Qd(i){let e=Du("merge"),t,n,r,s,a,o,c;function l(){let p=t.flatMap((g,b)=>g?[]:[b]);a=p[Math.floor(Math.random()*p.length)],t[a]=Math.random()<.9?2:4}function h(){t=Array(16).fill(0),n=c=0,r=!1,s=[],o=1,l(),l()}h();function f(p){if(p==="KeyR")return h();let g=Jd.indexOf(p);if(g<0||r)return;let b=Array(16).fill(0),m=[],d=0;for(let v=0;v<4;v++){let x=A=>{let R=g<2?A:3-A;return g%2?v+R*4:R+v*4},_=[0,1,2,3].map(x).filter(A=>t[A]),S=0;for(;_.length;){let A=_.shift(),R=x(S++);b[R]=t[A],m.push({from:A,to:R,v:t[A]}),t[_[0]]===t[A]&&(m.push({from:_.shift(),to:R,v:t[A]}),b[R]*=2,d+=b[R])}}m.every(v=>v.from===v.to)||(o=0,s=m,t=b,c++,n+=d,e(n),l(),i.play(d?380+Math.log2(d)*55:190,.14,.09,"triangle"),r=t.every((v,x)=>v&&v!==t[x+4]&&(x%4===3||v!==t[x+1])))}function u(p,g,b){p.save(),b?(et(p,"Score   "+n,317,117,26,rt,600),et(p,"Best   "+e(),883,117,26,Vt,600,"right"),p.translate(-250,45),p.scale(1,.96)):(yn(p,"2048",51,211,132,En),et(p,"Slide matching tiles together.",56,301,27,Hn),Zd(p,n,e(),413),et(p,t.some(x=>x>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,Vt,600)),Ie(p,553,108,594,584,"#a18a72",20),Ie(p,553,108,594,579,"#b59e85",20);let m=x=>637+x%4*142,d=x=>184+Math.floor(x/4)*142;function v(x,_,S,A=1){let R=Math.log2(S),C=S?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",Vt,"#355649",En,"#843e25","#633125",rt][R]??rt:"#d3c1a9";Ie(p,x-66*A,_-63*A,132*A,132*A,S?"#72533c99":"#a78d72",12),Ie(p,x-66*A,_-66*A,132*A,132*A,C,12),S&&(Ie(p,x-58*A,_-65*A,116*A,2,"#fff7",1),et(p,S,x,_+4,(S>999?43:S>99?53:66)*A,R>3?"#fff7e7":rt,700,"center"))}for(let x=0;x<16;x++)v(m(x),d(x),0);if(o<.122){let x=1-(1-o/.122)**3;for(let _ of s)v(m(_.from)*(1-x)+m(_.to)*x,d(_.from)*(1-x)+d(_.to)*x,_.v)}else t.forEach((x,_)=>{x&&v(m(_),d(_),x,_===a?Math.min(1,.45+(o-.122)*6):1)});p.restore(),r&&Ka(p,"No moves left")}return{key:f,update(p){o+=p},draw:u,state:()=>({score:n,best:e(),cells:[...t],over:r,moves:c})}}function ep(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});yn(i,"New York",64,209,60),et(i,Gs(),61,330,95,En,500,"left",!0),et(i,e,67,439,31,Hn),Ie(i,67,553,421,3,Ot),Ie(i,605,161,525,481,"#77503320",8),Ie(i,600,154,525,481,Rn(i,154,481,"#fffcf3","#fff9e8"),8),Ie(i,786,137,151,38,"#dfc59299"),yn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let r=344+t*91;Ie(i,650,r+37,427,1,"#cfbea0"),tt(i,667,r,6,[Ot,Vt,Ln][t]),et(i,n,696,r,27,rt)}}var Bx=[Ot,"#ce7950",Ln,Vt,"#39584b"],tp=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],Jc="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),ku=i=>Jc[i%12]+(Math.floor(i/12)-1);function np(i){let e=!1,t=104,n=-1,r=0,s=0,a=[0,0],o=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],h=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function f(m,d=0){m===0&&i.play(156,.37,.55*c,"sine",36,d),m===1&&(i.play(1700,.22,.42*c,"noise",0,d),i.play(196,.12,.24*c,"triangle",125,d)),m===2&&i.play(6400,.083,.21*c,"noise",0,d),m===3&&tp[s%4].forEach(v=>i.note(v,.129*c,d))}function u(m){let[d,v]=a;m==="Space"?(e=!e,r=i.now,n=-1,s=0):m==="Minus"||m==="Equal"?t=Xt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(h[v][d]^=1,h[v][d]&&f(v)):m.startsWith("Arrow")&&(a=[(d+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(v+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],o=!0)}function p(m,d){if(d<204&&m>930)return u("Space");if(d<202&&m>=655&&m<=914)return u(m<775?"Minus":"Equal");d>=340&&d<660&&m>=202&&m<1162&&(a=[Math.floor((m-202)/60),Math.floor((d-340)/80)],u("Enter"),o=!1)}function g(m){if(c=m,!!e)for(r<i.now-.15&&(r=i.now);r<=i.now+.032;)n===15&&s++,n=(n+1)%16,h.forEach((d,v)=>{d[n]&&f(v,Math.max(0,r-i.now))}),r+=15/t}function b(m,d){Ie(m,0,80,1200,640,Rn(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let x=80;x<720;x+=2)Ie(m,0,x,1200,1,x%6?"#ffffff1a":"#3628150d");for(let x of[0,1170])Ya(m,x,80,30,640);for(let x of[53,1147])for(let _ of[106,696])tt(m,x,_,8,Hn),tt(m,x,_-1,6,Dn),_t(m,[[x-4,_+2],[x+4,_-4]],Hn,2);for(let x=0;x<2;x++){let _=196+x*260;Ie(m,_-120,119,240,157,rt,11),Ie(m,_-112,127,224,141,Rn(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let S=(R,C)=>[_+C*Math.sin(R),283-C*Math.cos(R)];for(let R=0;R<=40;R++){let C=(R-20)*.037;_t(m,[S(C,122),S(C,R%5?128:134)],R>30?Ot:rt,2)}et(m,"VU",_,221,20,Hn,700,"center");let A=e?.23+.12*Math.sin(d*18+x)+.57*h[x][Math.max(0,n)]:0;_t(m,[[_,266],S(-.74+1.46*A,126)],Ot,3),Ie(m,_-22,251,44,17,rt,6)}let v=(x,_,S,A)=>{Ie(m,x,129,_,69,rt,9),Ie(m,x+2,131,_-4,60,A,7),Ie(m,x+7,133,_-14,3,"#ffffff80",2),et(m,S,x+_/2,163,27,A===Dn?rt:Dn,700,"center")};v(661,55,"\u2212",Dn),v(858,55,"+",Dn),et(m,t,788,152,42,rt,700,"center",!0),yi(m,"BPM",788,187,Hn,"center"),v(946,180,e?"Stop":"Play",e?Ot:"#425f4f"),et(m,["Cmaj7","Am7","Fmaj7","G7"][s%4],668,251,28,rt,600),et(m,"Bar "+(s+1),1121,251,23,rt,500,"right"),Ie(m,57,295,1086,2,"#72695777"),l.forEach((x,_)=>{let S=346+_*80;tt(m,65,S+34,6,e&&h[_][n]?"#ffb02c":En),et(m,x,81,S+35,24,rt,600),h[_].forEach((A,R)=>{let C=205+R*60;_||(R===n&&Un(m,C+27,321,32,"#ffae23"),yi(m,String(R+1),C+27,321,R===n?Ot:rt,"center",19)),o&&a[0]===R&&a[1]===_&&Ie(m,C-3,S-3,60,74,Ot,10),Ie(m,C,S,54,68,"#42382f",8),Ie(m,C+2,S+1,50,65,A?"#ad5923":"#928571",6);let w=R===n;Ie(m,C+2,S+1,50,59,Rn(m,S,59,...A?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),Ie(m,C+13,S+11,28,6,w?"#fff5c0":A?"#9c461c":"#b6a890",3),w&&Un(m,C+27,S+13,35,"#ffb339e0")})});for(let x=0;x<4;x++)Ie(m,206+x*240,674,232,5,[Ot,Ln,Vt,En][x],2)}return{key:u,tap:p,update:g,draw:b,get animated(){return e},state:()=>({playing:e,bpm:t,step:n,bar:s,pattern:h.map(m=>m.join(""))})}}function ip(i){let e=[],t=[],n=0;function r(u,p=1){if(Number.isFinite(u)&&(u=Xt(Math.round(u),0,127),e=e.filter(g=>g.m!==u),p>0)){let g={m:u,v:Math.min(1,p),t:n};e.push(g),t.push(g),t=t.slice(-14)}}function s(){let u=Array.from(new Set(e.map(p=>p.m%12)));for(let p of u)for(let[g,b]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(u.length===b.length&&b.every(m=>u.includes((p+m)%12)))return Jc[p]+g;return e.map(p=>ku(p.m)).join("  ")}let a=[],o=0;for(let u=48;u<=83;u++){let p=Jc[u%12].length>1;a.push({m:u,black:p,x:54+52*o-(p?16:0),w:p?31:49,h:p?106:172}),p||o++}a.sort((u,p)=>u.black-p.black);function c(u){i.note(u,.32),r(u)}function l(u,p){let g=a.findLast(b=>u>=b.x&&u<b.x+b.w&&p>=495&&p<495+b.h);g&&c(g.m)}function h(u){let p=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(u);p>=0&&tp[p].forEach(g=>c(g+12))}function f(u,p){yn(u,s()||"Piano",51,204,81,rt,"left",730),et(u,e.map(b=>ku(b.m)).slice(-5).join("  "),1148,208,28,Vt,600,"right");for(let b=0;b<5;b++)Ie(u,57,329+22*b,1085,2,"#958670");et(u,"4",72,351,45,Ln,600),et(u,"4",72,396,45,Ln,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(b=>({m:b}))).forEach(({m:b,t:m,v:d},v)=>{let x=163+v*71,_=Math.floor((b-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][b%12],S=Xt(440-_*11,306,462),R=m!=null&&n-m<1.3?Ot:rt;(S>=439||S<=307)&&Ie(u,x-23,S-1,46,2,Hn),Jc[b%12].length>1&&et(u,"\u266F",x-32,S,22,Ln),u.beginPath(),u.ellipse(x,S,14,10,-.4,0,Math.PI*2),u.fillStyle=R,u.fill(),Ie(u,x+(S<370?-13:10),S,3,S<370?52:-52,R)}),Ie(u,48,489,1104,185,En,8);for(let b of a){let m=e.find(d=>d.m===b.m);Ie(u,b.x,495,b.w,b.h,m?b.black?Ot:Ln:b.black?rt:"#fffaf0",6),m&&tt(u,b.x+b.w/2,495+b.h-18,6*m.v,rt),b.m%12===0&&yi(u,ku(b.m),b.x+24,635,rt,"center")}}return{notify:r,key:h,tap:l,draw:f,get animated(){return e.length>0||n-t.at(-1)?.t<1.35},update(u){n+=u,e=e.filter(p=>n-p.t<1.35)},state:()=>({active:e.map(u=>u.m),chord:s(),notes:t.map(u=>u.m)})}}function Bu(i,e=!1){let t,n,r,s,a,o,c,l,h,f,u,p,g,b,m,d,v,x=()=>g>0?244:158;function _(){t=e?600:a,n=e?400:627,r=e?495:203,s=e?177:-391,b=!1,d=[],f=0}function S(){a=e?400:600,o=400,c=null,l=g=v=0,h=e?0:3,m=!1,p=[],u=Array.from({length:e?0:60},(T,V)=>({x:50+V%12*92,y:186+Math.floor(V/12)*43,row:Math.floor(V/12),alive:!0})),_()}S();function A(T){if(T==="KeyR")return S();if(!m){if(T==="Space"){b=!b;return}T.startsWith("Arrow")&&(c=null,a+=(["ArrowLeft","ArrowUp"].includes(T)?-1:1)*21,R())}}function R(){a=e?Xt(a,189,611):Xt(a,39+x()/2,1161-x()/2)}function C(T,V){c=e?V:T}function w(T,V){v+=T;let U=Number(V.has("ArrowRight")||V.has("ArrowDown"))-Number(V.has("ArrowLeft")||V.has("ArrowUp"));if(a+=U?U*T*724:c!=null?Xt(c-a,-1400*T,1400*T):0,g-=T,R(),!b||m){!e&&!m&&(t=a);return}let O=t,k=n;if(t+=r*T,n+=s*T,e){let D=r>0?n+s*Xt((1110-t)/r,0,.28):400;o=Xt(o+Xt(D+Math.sin(v*5)*38-o,-355*T,355*T),189,611),(n<125||n>675)&&(n=Xt(n,125,675),s=-s);let B=r<0,H=B?a:o;(B?O>=90&&t<=90:O<=1110&&t>=1110)&&Math.abs(n-H)<82&&(r=(B?1:-1)*Math.min(940,Math.abs(r)*1.055),s=(n-H)*6.8,i.play(B?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?h++:l++,i.note(t<20?43:70),_(),m=Math.max(l,h)>=5);return}if((t<48||t>1152)&&(r=-r,t=Xt(t,48,1152)),n<175&&(s=Math.abs(s),n=175),s>0&&k<=633&&n>=633&&Math.abs(t-a)<x()/2+8){let D=(t-a)/x()*2.07,B=Math.min(690,Math.hypot(r,s)+10);r=Math.sin(D)*B,s=-Math.cos(D)*B,f=0,i.play(264)}if(n>708){h--,g=0,p=[],_(),m=!h;return}for(let D of u)if(D.alive&&t>D.x-9&&t<D.x+98&&n>D.y-9&&n<D.y+45){if(D.alive=!1,k<=D.y-9||k>=D.y+45?s=-s:r=-r,l+=10*++f,i.note(60+[0,3,5,7,10,12,15,17][(f-1)%8]),!u.some(B=>B.alive)){m=!0,b=!1;return}(l===10||Math.random()<.16)&&p.push({x:D.x+44,y:D.y+38});break}p=p.filter(D=>(D.y+=182*T,D.y>=635&&D.y<665&&Math.abs(D.x-a)<x()/2+13?(g=9,i.note(81),!1):D.y<670))}function M(T,V){for(let U=T;U>0;U-=1/160)w(Math.min(U,1/160),V);b&&(d.push([t,n]),d.length>10&&d.shift())}function I(T,V){T.save();let U=e?110:164;if(Ya(T,31,U-7,1138,710-U),Ie(T,38,U,1124,696-U,e?"#ece2cc":"#e4ceb0",9),e){for(let O=118;O<690;O+=34)Ie(T,598,O,4,17,"#b39f7d");yi(T,"YOU",300,156,Vt,"center",21),yi(T,"CPU",900,156,Ot,"center",21),et(T,l,300,246,106,Vt,600,"center",!0),et(T,h,900,246,106,Ot,600,"center",!0);for(let[O,k,D]of[[62,a,Vt],[1120,o,Ot]])Ie(T,O,k-73,18,146,D,9)}else{et(T,"Score   "+l,48,120,26,rt,600),et(T,"Combo   \xD7"+f,600,120,24,En,600,"center");for(let O=0;O<3;O++)tt(T,1064+O*36,120,10,O<h?Ot:"#c9bca7");for(let O of u)O.alive&&(Ie(T,O.x,O.y,87,35,Bx[O.row],8),Ie(T,O.x+6,O.y+4,75,4,"#ffffff70",3),Ie(T,O.x+3,O.y+28,81,6,"#4824164d",3));for(let O of p)tt(T,O.x,O.y,17,Ln),et(T,"+",O.x,O.y,27,rt,700,"center");Ie(T,a-x()/2,643,x(),18,g>0?Ln:Vt,9),g>0&&Ie(T,a-x()/2,665,x()*g/9,3,Ln)}d.forEach(([O,k],D)=>tt(T,O,k,D*.94,"#7c402018")),tt(T,t,n+3,13,"#5e3b2540"),tt(T,t,n,12,rt),tt(T,t-3,n-4,3,Dn),T.restore(),m?Ka(T,e?l>h?"You win":"CPU wins":h?"Stage clear":"Game over"):b||yi(T,"Tap or press Space",600,538,En,"center",23)}return{key:A,pointer:C,draw:I,update:M,tap(T,V){C(T,V),b||A("Space")},state:()=>({running:b,over:m,x:t,y:n,pad:a,ai:o,score:l,lives:h,combo:f,wide:g>0,bricks:u.filter(T=>T.alive).length})}}var zu=["Daylight","Golden hour","Tree lights","Lights out"];function rp(i,e){let t=0,n=!1,r=!1;function s(c){r||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function a(c=!1){s(t/2),r=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:zu[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function o(c,l,h){s(h),ja(c),et(c,"Lighting",62,87,39,En,600),yn(c,zu[t],54,216,92,rt,"left",655),et(c,Gs(),62,334,51,Vt);for(let f=0;f<3;f++){let u=104+f*87,p=91+f*38;_t(c,[[935-p,u+134],[935,u],[935+p,u+134]],Vt,14)}for(let f=0;f<15;f++){let u=935+Math.sin(f*23)*(f*8),p=125+18*f;n&&Un(c,u,p,41,"#ffb233be"),tt(c,u,p,9,n?Ln:"#587370")}["Room preset","Christmas tree"].forEach((f,u)=>{let p=56+u*553,g=u?n:t===1||t===2;Ie(c,p,476,533,186,"#fffaf0",31),et(c,f,p+38,531,41,rt,600),et(c,u?g?"On":"Off":"Next preset  \u2192",p+38,609,34,En),u&&(Ie(c,p+367,574,124,64,g?Vt:"#d8cdbc",32),tt(c,p+(g?458:400),606,23,Dn))})}return{cycle:a,draw:o,state:()=>({mode:t,preset:zu[t],tree:n})}}var sp=Object.fromEntries(Object.entries(Od).map(([i,e])=>[i,{...e,id:i}])),Zr={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},zx={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},Vx={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},Hx={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},js=i=>new z(...i);function Gx(i,e,t){let n=e;e.traverse(f=>{f.isMesh&&(f.name===i.name||f.name===pt.sanitizeNodeName(i.name))&&(n=f)});let r=document.createElement("canvas");r.width=i.id==="tablet"?960:1536,r.height=Math.round(r.width*i.height/i.width);let s=r.getContext("2d",{alpha:!1});s.scale(r.width/1200,r.height/720);let a=new Ra(r);a.colorSpace=Et,a.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let o=new Ct(new si(i.width,i.height),new tn({map:a,toneMapped:!1}));o.geometry.computeBoundingBox(),o.name="NYC.display."+i.id,o.userData.screenId=i.id,o.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=js(i.right).normalize(),l=c.clone().cross(js(i.up)).normalize(),h=l.clone().cross(c);return o.matrix.makeBasis(c,h,l).setPosition(js(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),o.matrix.premultiply(new We().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),o.matrixAutoUpdate=!1,n.add(o),o.updateWorldMatrix(!0,!1),{b:i,mesh:o,c:s,map:a,roomRoot:e,age:1/0,frames:0}}function Vu(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function ap({scene:i,camera:e,gl:t,cfg:n={},sound:r,onFocusChange:s,onTvModeChange:a,onLightAction:o}){let c=new AbortController,{signal:l}=c,h=kd(r),f=new Map,u=Vd({cfg:n,sound:r,audio:h,bounds:sp,onTvModeChange:a,signal:l}),p=rp(n,o),g={pinball:Kd(h),snake:$d(h),merge:Qd(h),breakout:Bu(h),pong:Bu(h,!0),sequencer:np(h),piano:ip(h)},b=new Bi(16740389,0,1.7,2),m=new Set,d=new Map,v=new Yn,x=new We,_={t:0,timeOfDay:n.time??0},S=document.createElement("link");S.rel="stylesheet",S.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(S);let A=document.createElement("div");A.id="nyc-screen-focus",A.setAttribute("role","dialog"),A.setAttribute("aria-label","Screen controls");let R=new Br,C=new z,w=new Wt,M=null,I=0,T,V,U=!1,O=!1,k=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,D=()=>M?Zr[M][1][I]:null,B=()=>g[D()];function H(){m.clear(),d.clear(),V=null}function Y(){let{mesh:te,b:J}=f.get(M);te.updateWorldMatrix(!0,!1),te.getWorldPosition(C),te.getWorldQuaternion(w),U=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(D());let W={pinball:556,snake:754,merge:648}[D()],ae=innerHeight-(k()?innerHeight<550?116:204:119),me=Xt(ae/innerHeight,.34,.9),ce=Math.min(me,.94*e.aspect*J.height/J.width*(U?1200/W:1)),De=J.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*ce);e.position.set(0,0,De).applyQuaternion(w).add(C),e.quaternion.copy(w),e.near=Math.max(.01,De-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function se(){if(!M)return;Zr[M][2]=I,M=null,H(),A.remove(),e.position.copy(T.position),e.quaternion.copy(T.quaternion),e.near=T.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let te=f.get(T.id);te.age=1/0,te.map.generateMipmaps=!0,te.map.minFilter=hn,s?.(null)}function Se(te){H(),I=te,Y(),ue(),f.get(M).age=1/0}function Pe(te,J){te=te?.userData?.screenId??te?.id??te;let W=f.get(te);return!W||O?!1:(h.unlock(),M&&se(),W.age=1/0,te==="tv"?(u.cycle(),W.mesh.material.visible=!!u.channel,u.channel||(b.intensity=0)):te==="tablet"?(p.cycle(J&&J.x>.5&&J.y<.36),h.play(540)):(T={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:te},M=te,W.map.generateMipmaps=k(),W.map.minFilter=k()?hn:vt,document.pointerLockElement&&document.exitPointerLock(),s?.(te),document.body.append(A),Se(te==="desktop"||te==="right"?1:0)),!0)}function we(te){if(te==="Escape")return se();let J=Zr[M][0].length;if(te==="Tab")return J>1&&Se((I+1)%J);if(te==="KeyM"&&D()!=="pinball"){h.toggle(),ue();return}B()?.key(te)}function ue(){let te=D();A.dataset.app=te,A.replaceChildren();function J(E,y,F="",$="div"){let Z=document.createElement($);return Z.className=y,Z.textContent=F,E.append(Z),Z}let W=(E,y,F,$="")=>{let Z=J(E,$,y,"button");return Z.type="button",F&&(Z.onclick=F,Z.ontouchend=K=>{K.preventDefault(),F()}),Z},ae=J(A,"sf-bar sf-top");W(ae,"\u2039   Back to Room",se,"sf-back"),["pinball","snake","merge","breakout","pong"].includes(te)&&W(ae,"Restart",()=>we("KeyR"));let me=W(ae,"",()=>{h.toggle(),ue()},"sf-mute");me.setAttribute("aria-label",h.muted()?"Unmute":"Mute"),me.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(h.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let ce=J(A,"sf-bar sf-bottom");J(ce,"sf-hint",zx[te]+" \xB7 Esc Exit");let De=J(ce,"sf-pad"),it=J(ce,"sf-pad sf-actions");function re(E,y){E.dataset.key=y,E.onpointerdown=F=>X(F,y)}if(["snake","merge","breakout","pong"].includes(te)){let E=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];te==="breakout"&&(E=[E[0],E[2]]),te==="pong"&&(E=[E[1],E[3]]),E.length===2&&(De.style.gridTemplateColumns="repeat(2,60px)");for(let[y,F]of E){let $=W(De,F);y==="ArrowDown"&&E.length===4&&($.style.gridColumn="2"),re($,y)}}for(let[E,y]of Vx[te]??[])re(W(it,y),E);!De.children.length&&!it.children.length&&k()&&(ce.hidden=!0)}function X(te,J){te.preventDefault(),te.target.setPointerCapture(te.pointerId),d.set(te.pointerId,J),m.add(J),we(J)}A.onlostpointercapture=te=>{let J=d.get(te.pointerId);d.delete(te.pointerId),[...d.values()].includes(J)||m.delete(J)};function L(te){R.setFromCamera({x:te.clientX/innerWidth*2-1,y:1-te.clientY/innerHeight*2},e);let J=R.intersectObject(f.get(M).mesh,!1)[0]?.uv;return J?[1200*J.x,720*(1-J.y)]:null}A.onpointerdown=te=>{if(te.target!==A)return;let J=L(te);if(!J)return;let[W,ae]=J,me=Zr[M][0];if(D()==="pinball")return X(te,W>810&&W<870&&g.pinball.state().ready?"Space":W<578?"ArrowLeft":"ArrowRight");if(ae<=80){let ce=Math.floor((W-600+me.length*103)/206);ce>=0&&ce<me.length&&Se(ce);return}A.setPointerCapture(te.pointerId),V={id:te.pointerId,x:te.clientX,y:te.clientY},B()?.tap?.(W,ae)},A.onpointermove=te=>{if(te.target!==A||!B()?.pointer)return;let J=L(te);J&&J[1]>80&&B().pointer(...J)},A.onpointerup=te=>{if(te.pointerId!==V?.id)return;let J=te.clientX-V.x,W=te.clientY-V.y;["merge","snake"].includes(D())&&Math.max(Math.abs(J),Math.abs(W))>15&&we(Math.abs(J)>Math.abs(W)?J>0?"ArrowRight":"ArrowLeft":W>0?"ArrowDown":"ArrowUp"),V=null};for(let te of["keydown","keyup"])window.addEventListener(te,J=>{if(!M||J.metaKey||J.ctrlKey||J.altKey)return;J.stopImmediatePropagation(),J.preventDefault();let W=Hx[J.code]??J.code;te==="keyup"?m.delete(W):J.repeat||(m.add(W),we(W))},{capture:!0,signal:l});window.addEventListener("blur",H,{signal:l}),window.addEventListener("resize",()=>{M&&(Y(),ue())},{signal:l});function G(te){te.mesh.removeFromParent(),te.map.dispose(),te.mesh.geometry.dispose(),te.mesh.material.dispose(),te.b.id==="tv"&&b.removeFromParent()}function oe(te,J){if(!O){for(let W of Object.values(sp))if(W.room===te){let ae=f.get(W.id);if(ae?.roomRoot===J)continue;ae&&G(ae);let me=Gx(W,J,t);f.set(W.id,me),W.id==="tv"&&(b.position.copy(js(W.center)).addScaledVector(js(W.right).cross(js(W.up)),.31),b.position.y-=.21,J.add(b),me.mesh.material.visible=!!u.channel)}}}function ee(te){let{c:J,b:{id:W}}=te;if(W==="tv")u.draw(J,_.t);else if(W==="tablet")p.draw(J,_.t,_.timeOfDay);else{let[ae,me,ce]=Zr[W],De=W===M?I:ce,it=me[De];ae.length&&Bd(J,ae,De),it==="dashboard"?ep(J,_):g[it].draw(J,_.t,U&&M===W)}te.map.needsUpdate=!0,te.age=0,te.frames++}function pe(te,J=_.timeOfDay){if(!O){_.t+=te,_.timeOfDay=Xt(J,0,1),h.update(),M?Y():e.updateMatrixWorld(),g.piano.update(te),M&&!["piano","sequencer"].includes(D())&&B()?.update(Math.min(te,.1),m);for(let[W,ae]of f){ae.age+=te;let me=ae.mesh;me.material.color.setScalar(1.36-.58*_.timeOfDay),me.getWorldPosition(C);let ce=C.distanceTo(e.position),De=Vu(me)?Xt((5-ce)/3,0,1):0;W==="desktop"&&g.sequencer.update(De),W==="tv"&&u.update(_.t,b,De),W===M&&ee(ae)}}}function Re(){let te=!1;v.setFromProjectionMatrix(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[J,W]of f){if(J===M||!W.mesh.material.visible||!Vu(W.mesh)||!v.intersectsObject(W.mesh))continue;let ae=Zr[J]?.[1][Zr[J][2]];if(ae==="pinball"&&W.age!==1/0)continue;let me=J==="tv"?u.channel===3?1:18:ae==="sequencer"?18:ae==="dashboard"||J==="tablet"?1:6;if(!(W.age<1/me-.001)){if(ae==="sequencer"||ae==="piano"){let ce=g[ae].animated;if(!ce&&!W.moving&&W.age!==1/0)continue;W.moving=ce}if((ae==="dashboard"||J==="tablet")&&W.age!==1/0){if(te)continue;te=!0}ee(W)}}}function N(){return{focus:M,app:D(),muted:h.muted(),tv:u.state(),tablet:p.state(),screens:Object.fromEntries([...f].map(([te,J])=>[te,J.frames])),...Object.fromEntries(Object.entries(g).map(([te,J])=>[te,J.state()]))}}return{bindRoom:oe,paintVisible:Re,interact:Pe,exitFocus:se,isFocused:()=>!!M,update:pe,getState:N,pickables:()=>Array.from(f.values(),te=>te.mesh).filter(Vu),notifyPianoNote(te,J){g.piano.notify(te,J);let W=f.get("laptop");W&&(W.age=1/0)},dispose(){O||(se(),O=!0,c.abort(),S.remove(),u.channel&&a?.(!1),f.forEach(G),f.clear(),h.dispose())}}}var Wx=`
varying vec3 pos, n, paint;
varying vec2 st;
void main(){
  mat4 m = modelMatrix * instanceMatrix;
  pos = (m * vec4(position,1.)).xyz;
  n = normalize(mat3(m) * normal);
  paint = instanceColor;
  st = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
}`,op=`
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
}`,Xx=op+`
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
`+cp,qx=op+`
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
  rgb*=mix(13.8,1.,dusk);
  rgb+=vec3(.24,.28,.34)*(1.-dusk)*(.68+.65*smoothstep(4.,35.,dist));
  rgb=mix(rgb,horizon()*mix(4.8,1.,dusk),aerial*mix(.15,.16,night));
`+cp;function jx(i){let e=new Float32Array(i*i).fill(200);function t(c,l,h){let f=l.x-c.x,u=l.y-c.y,p=h.x-c.x,g=h.y-c.y,b=f*g-u*p;if(Math.abs(b)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,h.x))),d=Math.min(i-1,Math.max(c.x,l.x,h.x)),v=Math.max(0,Math.ceil(Math.min(c.y,l.y,h.y))),x=Math.min(i-1,Math.max(c.y,l.y,h.y));for(let _=v;_<=x;_++)for(let S=m;S<=d;S++){let A=((S-c.x)*g-(_-c.y)*p)/b,R=((_-c.y)*f-(S-c.x)*u)/b;if(A>=0&&R>=0&&A+R<=1){let C=_*i+S;e[C]=Math.min(e[C],c.z+A*(l.z-c.z)+R*(h.z-c.z))}}}let n=Array.from({length:8},()=>new z),r=new z(-1,.76,-1),s=new z;function a(c){for(let l=0;l<8;l++){let h=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),f=h.x+h.z;h.set(((h.x-h.z)/106+.5)*i-.5,(h.y+.38*f+28)/70*i-.5,f)}for(let l=0;l<3;l++){let h=s.setFromMatrixColumn(c,l).dot(r)>0?1<<l:0,f=h|1<<(l+1)%3,u=h|1<<(l+2)%3;t(n[h],n[f],n[u]),t(n[f|u],n[f],n[u])}}let o=new jn(e,i,i,Fs,cn);return o.needsUpdate=!0,{box:a,map:o}}function lp({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new wn;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=(re,E)=>re+(E-re)*r(),a=z,o=new a(0,1,0),c=new ki().setPath(String(i).replace(/\/?$/,"/")),l=new Map,h=jx(e?1024:2048);function f(re){if(!l.has(re)){let E=c.load(re+".webp",y=>{if(!e||re==="plane_tree"||re==="rooms")return;let F=document.createElement("canvas");F.width=F.height=512,F.getContext("2d").drawImage(y.image,0,0,512,512),y.image=F});E.wrapS=E.wrapT=bn,E.anisotropy=e?2:4,/nor_gl|nrm/.test(re)||(E.colorSpace=Et),l.set(re,E)}return l.get(re)}let u=Array.from({length:9},()=>new a),p={sun:{value:new a},sky:{value:new Be},tint:{value:new Be},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:h.map},lampPositions:{value:u}},g=[];function b(re,E,y={},F,$=1){let Z={...p,scale:{value:$}};if(F){let fe=!!y.PBR,be=F==="bark";Z.baseMap={value:f(F+(fe?be?"_col":"_diff":""))},fe&&(Z.relief={value:f(F+(be?"_nrm":"_nor_gl"))})}let K=new gt({name:re,defines:y,uniforms:Z,vertexShader:Wx,fragmentShader:qx,side:y.LEAF?nn:ln}),Me=[];return g.push({name:re,geo:E,material:K,rows:Me}),Me}let m=()=>new nr,d=b("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),v=b("Buff brick",m(),{PBR:1},"yellow_brick",2.3),x=b("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),_=b("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),S=b("Paint and steel",m()),A=b("Road paint",m(),{GROUND:1}),R=b("Sash",m()),C=b("Apartments",new si,{GLASS:1},"rooms"),w=b("Cedar staves",new ar(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),M=b("Slate",new Pa(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),I=b("Pipework",new ar(.5,.5,1,10)),T=b("Tank bands",new Ia(.5,.004,4,e?18:28)),V=b("Platanus",new ar(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),U=b("Canopy",new si,{LEAF:1},"plane_tree"),O=b("Light sources",new Is(.5,10,8),{BULB:1}),k=b("Lamp halos",new si),D=g.at(-1).material;D.uniforms.elapsed={value:0},D.onBeforeRender=()=>{D.uniforms.elapsed.value=performance.now()*.001},Object.assign(D,{transparent:!0,depthWrite:!1,blending:zr,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let B=[.024,.023,.023],H=[.061,.067,.072],Y=[1.49,1.62,1.74],se=[.72,.8,.89],Se=[1.2,.58,.36],Pe=(re,E)=>re.map(y=>y*E),we=new a,ue=new Wt;function X(re,E,y){we.set(re,0,E),ue.setFromAxisAngle(o,y)}function L(re,E,y,F,$,Z,K,Me,fe,be=!0){let ye=new We().compose(new a(E,y,F).applyQuaternion(ue).add(we),fe?ue.clone().multiply(fe):ue,new a($,Z,K));re.push([ye,Me]),be&&(re===S||re===x||re===d||re===v||re===R)&&h.box(ye)}function G(re,E,y,F,$){let Z=y.clone().sub(E),K=E.clone().lerp(y,.5),Me=Z.length();L(re,K.x,K.y,K.z,F,Me,F,$,new Wt().setFromUnitVectors(o,Z.normalize()))}function oe(re,E,y,F){for(let Z of[-1,1]){for(let K of[-1,1])L(S,re+K*F,E+1.32,y+Z*F,.145,2.64,.145,B),G(S,new a(re+F*K,E,y+Z*F),new a(re-F*K,E+2.56,y+Z*F),.068,H),G(S,new a(re+F*K,E,y+Z*F),new a(re+F*K,E+2.56,y-Z*F),.068,H);L(S,re,E+2.62,y+F*Z,3.44*F,.24,.19,B)}L(I,re,E+1.35,y,.31,2.7,.31,H),L(S,re,E+2.79,y,F*3.4,.12,F*3.4,H);let $=E+2.85+F*3.72;L(w,re,$-F*1.86,y,3.2*F,F*3.72,3.2*F,[2.1,1.43,.95]);for(let Z of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])L(T,re,E+2.85+Z*F,y,F*3.23,F*3.23,F*3.23,B,new Wt().setFromAxisAngle(new a(1,0,0),Math.PI/2));L(M,re,$+.89,y,3.66*F,1.78,3.66*F,[.28,.37,.51]),L(I,re,$+1.79,y,.13,.31,.13,B),L(I,re+1.05*F,$-1.7,y+1.35*F,.085,5.1,.085,H)}function ee(re,E,y,F,$){for(let Z=1;Z<F;Z++){let K=E+Z*$;L(S,re,K,.68,y,.13,1.34,B);for(let fe of[.18,.83,1.02])L(S,re,K+fe,1.33,y,.045,.045,B);let Me=Math.ceil(y/.155);for(let fe=0;fe<=Me;fe++)L(S,re-y/2+fe*y/Me,K+.53,1.33,fe%5?.023:.045,1.04,.032,B);for(let fe of[-1,1]){let be=re+fe*y/2;for(let de of[.18,.83,1.02])L(S,be,K+de,.67,.04,.045,1.36,B);for(let de=1;de<8;de++)L(S,be,K+.52,de*.16,.027,1,.027,B);if(G(S,new a(be,K-.89,.01),new a(be,K,1.25),.064,B),Z===1)continue;let ye=fe===1?1.02:.39;if(G(S,new a(re-.91,K-$,ye),new a(re+.91,K,ye),.09,B),fe===1){G(S,new a(re-.91,K-$+.8,ye),new a(re+.91,K+.8,ye),.045,B);for(let de=0;de<=13;de++){let ve=re-.91+de/13*1.82,Fe=K-$+de/13*$;(de%3===0||de===13)&&L(S,ve,Fe+.4,ye,.035,.82,.035,B),de<13&&L(S,ve,Fe,.704,.18,.043,.64,B)}}}}for(let Z=0;Z<2;Z++)L(S,re+.72*Z,E+$-.96,1.41,.05,3.9,.05,B);for(let Z=0;Z<13;Z++)L(S,re+.36,E+$-2.9+.31*Z,1.41,.74,.034,.04,B)}function pe(re,E,y,F,$,Z,K,Me,fe){if(L(C,re,E,-.232,y,F,1,[r(),r(),r()]),!!fe){for(let be of[-1,1])L(R,re+be*(y-.074)/2,E,-.153,.084,F,.16,Z),L(R,re,E+be*(F-.077)/2,-.144,y,.086,.16,Z);if(L(R,re,E+.024,-.134,y,.076,.17,Z),K!==1&&L(R,re,E+(K===0?F*.25:0),-.17,.043,K===0?F*.5:F,.09,Z),K===0&&L(R,re,E+F*.29,-.17,y,.033,.091,Z),L(x,re,E-F/2-.074,.05,y+.29,.148,.4,$),L(x,re,E+F/2+.127,.018,y+.34,.254,.24,$),K===1||Me===1){L(x,re,E+F/2+.29,.046,y+.52,.085,.36,$),L(x,re,E+F/2+.17,.11,.25,.34,.2,Pe($,1.12));for(let be of[-1,1])L(x,re+be*y*.45,E-F/2-.23,.056,.13,.22,.21,$)}if(r()<.16&&Me>0){L(S,re,E-F/2+.192,.114,.75,.41,.68,[.5,.48,.4]),L(S,re-.06,E-F/2+.204,.46,.53,.28,.02,H);for(let be=0;be<6;be++)L(S,re-.06,E-F/2+.09+be*.046,.476,.54,.014,.024,se)}}}function Re(re,E,y,F,$,Z,K,Me,fe,be=12){X(re,E,y);let ye=[3.18,3.36,3.05][K],de=-13.82,ve=de+ye*$,Fe=K===1?v:d,Ue=K===0?[1.18,.95,.85]:K===1?[.84,.77,.65]:[.73,.69,.65],Ee=[Y,[1.37,1.41,1.46],Se][K],Xe=[H,[.46,.426,.341],B][K],q=(F-1.16)/Z,xe=Math.min(q*.62,K===1?1.63:1.38),Ae=ye*.63,Le=Te=>(Te+.5-Z/2)*q;L(Fe,0,(ve+de)/2,-be/2-.27,F,ve-de,be,Ue);for(let Te=0;Te<$;Te++){let Ze=de+Te*ye,je=Ze+ye*.54,ft=Te===0||K===1&&Te===1,Mt=ft?x:Fe,wt=ft?se:Ue,jt=(Dt,Tt)=>L(Mt,0,(Dt+Tt)/2,-.16,F,Tt-Dt,.32,wt);jt(Ze,je-Ae/2),jt(je+Ae/2,Ze+ye);for(let Dt=0;Dt<=Z;Dt++){let Tt=Dt===0?-F/2:Le(Dt-1)+xe/2,Pt=Dt===Z?F/2:Le(Dt)-xe/2;L(Mt,(Tt+Pt)/2,je,-.16,Pt-Tt,Ae,.32,wt),Dt<Z&&pe(Le(Dt),je,xe,Ae,Ee,Xe,K,Te,!e||Te>1)}(Te===0||Te===$-2||K===1&&Te===1)&&(L(x,0,Ze+ye,.02,F+.11,.2,.39,Ee),L(x,0,Ze+ye-.18,.03,F+.07,.073,.3,Ee))}for(let Te of[-1,1]){let Ze=Te*(F/2-.31);if(L(Fe,Ze,(ve+de)/2,.053,.53,ve-de,.145,Ue),K===1)for(let je=0;je<$*4;je++)L(x,Ze,de+(je+.5)*ye/4,.12,je%2?.53:.81,ye/4-.03,.14,Ee)}if(K===0){L(S,0,ve-.43,.033,F+.26,.088,.3,H);for(let Te=.22;Te<F;Te+=.253)L(S,Te-F/2,ve-.34,.217,.104,.149,.108,H)}let j=K===0?[.26,.35,.39]:Ee;for(let[Te,Ze,je]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){L(x,0,ve+Te,je/2-.14,F+je*.67,Ze,je+.28,j);for(let ft of[-1,1])L(x,ft*(F/2-.12+je*.17),ve+Te,-be/2-.28,.24+je*.34,Ze,be,j)}for(let Te=.32;Te<F;Te+=K===2?.39:.57)L(x,Te-F/2,ve-.052,.28,.19,.47,.43,j);L(Fe,0,ve+.47,-.38,F,1,.44,Ue),L(x,0,ve+1,-.38,F+.09,.16,.57,se),L(_,0,ve,-be/2-.25,F,.1,be,se);let ne=Me>0?-F*.23:F*.25;L(Fe,ne,ve+1.27,-4.7,4.4,2.55,4.35,Ue),L(S,ne,ve+2.61,-4.7,4.67,.16,4.57,H),L(S,ne+.4,ve+1,-2.51,1.1,2,.12,B);for(let Te=0;Te<3;Te++){let Ze=(Te-1)*(F/2-.73),je=s(1.6,3.35),ft=-s(1.3,2.1);L(Fe,Ze,ve+je/2,ft,.94,je,.86,Ue),L(x,Ze,ve+je,ft,1.12,.19,1.01,se);for(let Mt of[-.23,.23])L(I,Ze+Mt,ve+je+.27,ft,.28,.42,.28,[.25,.087,.041])}let _e=y===N?Math.sign(re):-Math.sign(E),ge=new a(_e*F/2,0,-be*.5).applyQuaternion(ue).add(we);X(ge.x,ge.z,y+_e*Math.PI/2);for(let Te=0;Te<3;Te++){let Ze=(Te-1)*2.55;for(let je=0;je<$;je++){let ft=de+(je+.53)*ye,Mt=(je*37+Te*7+F)*.618;L(C,Ze,ft,.022,1.12,1.81,1,[Mt%1,Mt*33%1,Mt*3.7%1]),L(R,Ze,ft,.043,1.2,.084,.092,Xe),L(x,Ze,ft-.96,.059,1.38,.136,.235,se),L(x,Ze,ft+.98,.03,1.35,.17,.12,se)}}X(re,E,y);let Oe=Le(Z-2);L(S,Oe,de+1.18,.055,1.94,2.36,.24,B);for(let Te of[-1,1])L(C,Oe+Te*.372,de+1.3,.191,.69,1.81,1,[.24,.44,.32]),L(x,Oe+Te*.99,de+1.16,.205,.24,2.32,.38,Ee),L(S,Oe+Te*.094,de+1.12,.236,.04,.37,.071,[.46,.228,.054]);L(S,Oe,de+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),L(S,Oe,de+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let Te of[-1,1])L(I,Oe+Te*1.21,de+1.22,2.42,.072,2.44,.072,H);for(let Te=0;Te<3;Te++)L(x,Oe,de+.06+Te*.125,.56-.16*Te,2.25,.125,1.37-Te*.32,se);Me&&oe(Me*F*.211,ve,-4,1),fe!==null&&ee((Le(fe)+Le(fe+1))/2,de+.42,q+xe+.62,$,ye)}let N=Math.PI,te=-Math.PI/2;Re(-8.8,24.85,N,16,6,6,0,-1,2),Re(-24.98,26,N,16.24,9,6,1,0,null),Re(-41.85,25.3,N,17.3,8,7,2,1,4),Re(12.8,27.5,N,15,7,6,1,0,null),Re(25.6,11.4,te,17,8,6,2,-1,1),Re(27,-5.47,te,16.6,6,6,1,1,null),Re(24.67,-22.7,te,17.7,7,7,0,0,3),Re(26,-39.64,te,16,9,6,1,0,null);function J(re,E,y,F,$,Z,K){let Me=[d,v,x,d][Z],fe=[[.91,.8,.78],[.77,.8,.86],Y,[.67,.59,.56]][Z],be=-14,ye=F;function de(ve){X(re,E,y);let Fe=ve*3.18;L(Me,0,be+Fe/2,0,ye,Fe,ye,fe,null,!1),L(x,0,be+Fe,0,ye+.45,.38,ye+.45,se,null,!1);for(let Ue of[0,Math.PI/2,-Math.PI/2]){X(re,E,y+Ue);let Ee=Math.floor(ye/2.57),Xe=ye/Ee;for(let q=0;q<Ee;q++){let xe=(q+.5)*Xe-ye/2;(Z===2||q%3===0&&Z===1)&&L(x,xe-Xe*.45,be+Fe/2,ye/2,.42,Fe,.51,Y,null,!1);for(let Ae=0;Ae<ve;Ae++){let Le=be+(Ae+.5)*3.18;if(!(e&&Math.abs(Ue)>0&&Math.abs(re)+Math.abs(E)>93)){if(Le<-3){let j=Math.abs(Math.sin(xe*156.41+Le*21.2+re+E*24.1));L(C,xe,Le,ye/2+.042,1.44,1.91,1,[j,j*21%1,j*9%1]);continue}L(C,xe,Le,ye/2+.035,Z===3?1.82:1.33,1.93,1,[r(),r(),r()]),e||(L(S,xe,Le-.98,ye/2+.064,1.56,.117,.22,se,null,!1),L(R,xe,Le+.04,ye/2+.06,Z===3?1.82:1.33,.073,.084,B,null,!1))}}}}be+=Fe}if(de($),$>=9&&(ye*=.71,de(K?4:2)),X(re,E,y),L(Me,0,be+1,0,ye*.56,2,ye*.56,fe,null,!1),Z===3||Z===1){for(let ve of[0,Math.PI/2,-Math.PI/2]){X(re,E,y+ve),L(S,0,be-.16,ye/2+.08,ye,.116,.18,H,null,!1),L(x,0,be-.32,ye/2+.078,ye,.139,.24,se,null,!1);let Fe=Math.floor(ye/2.57);for(let Ue=0;Ue<=Fe;Ue++)L(Me,ye*(Ue/Fe-.5),be-3.04,ye/2+.12,.38,6.7,.31,fe,null,!1)}X(re,E,y)}if(K){for(let ve=0;ve<5;ve++)L(x,0,be+2+ve*1.23,0,6.3-ve*1.18,1.47,6.3-ve*1.18,Y,null,!1);L(I,0,be+10,0,.21,7,.21,H),L(O,0,be+13.48,0,.34,.34,.34,[1,.023,.006]),L(k,0,be+13.48,0,3.5,3.5,1,Y)}else Z===0&&oe(-ye*.32,be,1,.76)}for(let[re,E,y,F,$,Z]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])J(re,E,re>E&&re>0?te:N,y,F,$,Z);X(0,0,0),L(_,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[re,E,y,F,$]of[[0,21.6,N,-20,53],[21.42,0,te,-50,20]]){X(re,E,y);for(let Z=F;Z<$;Z+=2)L(x,Z+1,-13.937,-2.18,1.982,.195,5,Pe(se,s(.82,1.04))),L(x,Z+1,-13.91,.447,1.985,.24,.26,Y),(Z-F)%6===0&&L(A,Z+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}X(0,0,0);for(let re=0;re<8;re++)L(A,15,-13.984,9.8+re*1.13,3.2,.024,.55,[.68,.65,.58]);let W=0;function ae(re,E){let y=[.039,.061,.053];L(I,re,-10.96,E,.147,5.96,.147,y),L(I,re,-13.46,E,.37,.96,.37,y),L(I,re,-8.08,E,.34,.18,.34,H),L(O,re,-7.72,E,.48,.66,.48,[1,.53,.19]),L(I,re,-7.36,E,.59,.11,.59,y),L(I,re,-7.23,E,.096,.25,.096,y),L(k,re,-7.72,E,6,6,1,Y),u[W++].set(re,-7.72,E)}for(let re of[-35,-19,-4,10])ae(re,20.64);for(let re of[-37,-22,-8,5,17])ae(20.52,re);function me(re,E,y,F,$){let Z=new a(re,-13.94,E),K=new a(re+.31,-13.94+y*.4,E-.27);L(S,re,E>23||re>23?-13.98:-13.814,E,1.42,.055,1.4,B),G(V,Z,K,.64,Y);let Me=$?[1.54,.78,.39]:[.66,.91,.61];for(let fe=0;fe<8;fe++){let be=fe*2.4,ye=F*(fe<5?.73:.41),de=new a(re+ye*Math.cos(be),Z.y+y-(fe<5?s(2.1,4.6):s(.6,1.8)),E+ye*Math.sin(be)),ve=K.clone().lerp(Z,.19*(1+Math.sin(fe*9.25))),Fe=ve.clone().lerp(de,.48);Fe.x+=s(-.56,.56),G(V,ve,Fe,.25,se),G(V,Fe,de,.16,se);for(let Ue=0;Ue<7;Ue++){let Ee=s(0,6.28),Xe=s(-.9,1.28),q=de.clone().add(new a(Math.cos(Ee)*Math.cos(Xe),Math.sin(Xe),Math.sin(Ee)*Math.cos(Xe)).multiplyScalar(F*.48));G(V,Fe.clone().lerp(de,.52),q,.064,se);for(let xe=0;xe<5;xe++){let Ae=s(.46,.79)*F,Le=Ee+xe*2.4,j=s(-1.15,1.15),ne=new Wt().setFromEuler(new zn(j,Le,s(-1.6,1.6),"YXZ")),_e=q.clone().add(new a(0,Ae*.29,0).applyQuaternion(ne)),ge=Pe(Me,s(.4,1.2)*(.36+.51*(_e.y-Z.y)/y+.27*Math.sin(Le)));(!e||xe<3)&&L(U,_e.x,_e.y,_e.z,Ae,Ae,1,ge,ne)}}}}for(let re of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])me(...re);for(let{name:re,geo:E,material:y,rows:F}of g){let $=new Dr(E,y,F.length);$.name=re,$.userData.exterior=!0;let Z=new Be;F.forEach(([K,Me],fe)=>{$.setMatrixAt(fe,K),$.setColorAt(fe,Z.fromArray(Me))}),t.add($),F.length=0}let ce=new Ct(new Is(113,48,24),new gt({uniforms:p,side:un,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:Xx}));ce.userData.exterior=!0,ce.name="Atmosphere",ce.renderOrder=2,t.add(ce);function De(re,E,y,F){let $=He.clamp(re,0,1),Z=He.smoothstep($,0,.5),K=He.smoothstep($,.5,1);p.clockTime.value=$,p.dusk.value=Z,p.night.value=K;let Me=1.85+1.1*$,fe=He.degToRad((32-18*Z)*(1-K)+5*K);E?p.sun.value.copy(E).normalize():p.sun.value.set(Math.sin(Me)*Math.cos(fe),Math.sin(fe),-Math.cos(Me)*Math.cos(fe));let be=(ye,de,ve,Fe,Ue)=>de?ye.value.copy(de):ye.value.setRGB(...ve).lerp(new Be(...Fe),Z).lerp(new Be(...Ue),K);be(p.sky,y,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),be(p.tint,F,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function it(){t.removeFromParent();for(let re of t.children)re.dispose?.(),re.geometry.dispose(),re.material.dispose();t.clear(),h.map.dispose(),l.forEach(re=>re.dispose()),l.clear()}return De(0),{group:t,update:De,dispose:it}}function Hu(i,e){if(e===ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Os||e===Xa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Os)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var $c=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);a=Vi.resolveURL(l,this.path)}else a=Vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Nr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pp){try{a[at.KHR_BINARY_GLTF]=new uh(e)}catch(f){r&&r(f);return}s=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case at.KHR_MATERIALS_UNLIT:a[f]=new ju;break;case at.KHR_DRACO_MESH_COMPRESSION:a[f]=new hh(s,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[f]=new fh;break;case at.KHR_MESH_QUANTIZATION:a[f]=new dh;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Yx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bi(h),l.distance=f;break;case"spot":l=new Or(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ju=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let r=[];e.color=new Be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Et))}return Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(o,o)}return Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Et)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},eh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(o[0],o[1],o[2],en),Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Et)),Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},ah=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},oh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ch=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,f=r.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(p),h,f,u,r.mode,r.filter),p})})}else return null}},lh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Kn.TRIANGLES&&l.mode!==Kn.TRIANGLE_STRIP&&l.mode!==Kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,p=[];for(let g of f){let b=new We,m=new z,d=new Wt,v=new z(1,1,1),x=new Dr(g.geometry,g.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,b.compose(m,d,v));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];x.instanceColor=new sr(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Nt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},pp="glTF",Ja=12,up={JSON:1313821514,BIN:5130562},uh=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ja,s=new DataView(e,Ja),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===up.JSON){let l=new Uint8Array(e,Ja+a,o);this.content=n.decode(l)}else if(c===up.BIN){let l=Ja+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let f=mh[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=mh[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Ys[u.componentType];l[f]=p.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}f(p)},o,l,en,u)})})}},fh=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Qc=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=r-t,f=(n-t)/h,u=f*f,p=u*f,g=e*l,b=g-l,m=-2*p+3*u,d=p-u,v=1-m,x=d-u+f;for(let _=0;_!==o;_++){let S=a[b+_+o],A=a[b+_+c]*h,R=a[g+_+o],C=a[g+_]*h;s[_]=v*S+x*A+m*R+d*C}return s}},Kx=new Wt,ph=class extends Qc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Kx.fromArray(s).normalize().toArray(s),s}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hp={9728:Zt,9729:vt,9984:uc,9985:Ls,9986:Wr,9987:hn},fp={33071:qn,33648:_s,10497:bn},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zx={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ln})),i.DefaultMaterial}function Jr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $x(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(r){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(s){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Qx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ev(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xu(t.attributes):e=i.indices+":"+Xu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Xu(i.targets[n]);return e}function Xu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nv=new We,bh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new ki(this.options.manager):this.textureLoader=new Oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Jr(s,o,r),Si(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Vi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Gu[r.type],o=Ys[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new Ft(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Gu[r.type],l=Ys[r.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,b,m;if(p&&p!==f){let d=Math.floor(u/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,x=t.cache.get(v);x||(b=new l(o,d*p,r.count*p/h),x=new ir(b,p/h),t.cache.add(v,x)),m=new rr(x,c,u%p/h,g)}else o===null?b=new l(r.count*c):b=new l(o,u,r.count*c),m=new Ft(b,c,g);if(r.sparse!==void 0){let d=Gu.SCALAR,v=Ys[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,S=new v(a[1],x,r.sparse.count*d),A=new l(a[2],_,r.sparse.count*c);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,C=S.length;R<C;R++){let w=S[R];if(m.setX(w,A[R*c]),c>=2&&m.setY(w,A[R*c+1]),c>=3&&m.setZ(w,A[R*c+2]),c>=4&&m.setW(w,A[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=hp[u.magFilter]||vt,h.minFilter=hp[u.minFilter]||hn,h.wrapS=fp[u.wrapS]||bn,h.wrapT=fp[u.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==vt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,p){let g=u;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Jt(b);m.needsUpdate=!0,u(m)}),t.load(Vi.resolveURL(f,s.path),g,void 0,p)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),Si(f,a),f.userData.mimeType=a.mimeType||tv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ps,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Cs,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Fr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let f=r[at.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],en),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Et)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=nn);let h=s.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Wu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new qe(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==tn){let f=s.emissiveFactor;o.emissive=new Be().setRGB(f[0],f[1],f[2],en)}return s.emissiveTexture!==void 0&&a!==tn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Et)),Promise.all(l).then(function(){let f=new a(o);return s.name&&(f.name=s.name),Si(f,s),t.associations.set(f,{materials:e}),s.extensions&&Jr(r,f,s),f})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return dp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=ev(l),f=r[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=dp(new $t,l,t),r[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Jx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=a[p],d,v=l[p];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new Ma(b,v):new Ct(b,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?d.geometry=Hu(d.geometry,Xa):m.mode===Kn.TRIANGLE_FAN&&(d.geometry=Hu(d.geometry,Os));else if(m.mode===Kn.LINES)d=new wa(b,v);else if(m.mode===Kn.LINE_STRIP)d=new Lr(b,v);else if(m.mode===Kn.LINE_LOOP)d=new Ta(b,v);else if(m.mode===Kn.POINTS)d=new Aa(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Qx(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Si(d,s),m.extensions&&Jr(r,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return s.extensions&&Jr(r,f[0],s),f[0];let u=new wn;s.extensions&&Jr(r,u,s),t.associations.set(u,{meshes:e});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(He.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new zi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let f=a[l];if(f){o.push(f);let u=new We;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sa(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=r.channels.length;f<u;f++){let p=r.channels[f],g=r.samplers[p.sampler],b=p.target,m=b.node,d=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],p=f[1],g=f[2],b=f[3],m=f[4],d=[];for(let x=0,_=u.length;x<_;x++){let S=u[x],A=p[x],R=g[x],C=b[x],w=m[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let M=n._createAnimationTracks(S,A,R,C,w);if(M)for(let I=0;I<M.length;I++)d.push(M[I])}let v=new Ua(s,void 0,d);return Si(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,nv)});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Rs:l.length>1?h=new wn:l.length===1?h=l[0]:h=new Nt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=a),Si(h,s),s.extensions&&Jr(n,h,s),s.matrix!==void 0){let f=new We;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let f=r.associations.get(h);r.associations.set(h,{...f})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new wn;n.name&&(s.name=r.createUniqueName(n.name)),Si(s,n),n.extensions&&Jr(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++)s.add(c[h]);let l=h=>{let f=new Map;for(let[u,p]of r.associations)(u instanceof Tn||u instanceof Jt)&&f.set(u,p);return h.traverse(u=>{let p=r.associations.get(u);p!=null&&f.set(u,p)}),f};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];dr[s.path]===dr.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(dr[s.path]){case dr.weights:l=mi;break;case dr.rotation:l=gi;break;case dr.translation:case dr.scale:l=bi;break;default:n.itemSize===1?l=mi:l=bi;break}let h=r.interpolation!==void 0?Zx[r.interpolation]:Cr,f=this._getArrayFromAccessor(n);for(let u=0,p=c.length;u<p;u++){let g=new l(c[u]+"."+dr[s.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof gi?ph:Qc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iv(i,e,t){let n=e.attributes,r=new St;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),o.normalized){let h=gh(Ys[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new z,c=new z;for(let l=0,h=s.length;l<h;l++){let f=s[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let b=gh(Ys[u.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new xn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function dp(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=mh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return lt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Si(i,e),iv(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?$x(i,e.targets,t):i})}var xh=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function o(d){for(var v=new Uint8Array(d.length),x=0;x<d.length;++x){var _=d.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var S=0,x=0;x<d.length;++x)v[S++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,S)}function c(d,v,x,_,S,A,R){var C=d.exports.sbrk,w=_+3&-4,M=C(w*S),I=C(A.length),T=new Uint8Array(d.exports.memory.buffer);T.set(A,I);var V=v(M,_,S,I,A.length);if(V==0&&R&&R(M,w,S),x.set(T.subarray(M,M+_*S)),C(M-C(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function p(d){var v={object:new Worker(d),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(d){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),S=f.length;S<d;++S)f[S]=p(_);for(var S=d;S<f.length;++S)f[S].object.postMessage({});f.length=d,URL.revokeObjectURL(_)}function b(d,v,x,_,S){for(var A=f[0],R=1;R<f.length;++R)f[R].pending<A.pending&&(A=f[R]);return new Promise(function(C,w){var M=new Uint8Array(x),I=++u;A.pending+=d,A.requests[I]={resolve:C,reject:w},A.object.postMessage({id:I,count:d,size:v,source:M,mode:_,filter:S},[M.buffer])})}function m(d){var v=d.data;if(!v.id)return self.close();self.ready.then(function(x){try{var _=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],_,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,v,x,_,S){c(s,s.exports.meshopt_decodeVertexBuffer,d,v,x,_,s.exports[l[S]])},decodeIndexBuffer:function(d,v,x,_){c(s,s.exports.meshopt_decodeIndexBuffer,d,v,x,_)},decodeIndexSequence:function(d,v,x,_){c(s,s.exports.meshopt_decodeIndexSequence,d,v,x,_)},decodeGltfBuffer:function(d,v,x,_,S,A){c(s,s.exports[h[S]],d,v,x,_,s.exports[l[A]])},decodeGltfBufferAsync:function(d,v,x,_,S){return f.length>0?b(d,v,x,h[_],l[S]):a.then(function(){var A=new Uint8Array(d*v);return c(s,s.exports[h[_]],A,d,v,x,s.exports[l[S]]),A})}}})();var mp=()=>new Promise(requestAnimationFrame);function rv(i){let e=[];return i.traverse(t=>{t.isMesh&&e.push(t)}),e}var gp=i=>i.reduce((e,t)=>e+t.geometry.index.count/3,0);function bp(i,e,t,n,r){let s=i.rooms.map((O,k)=>({id:O.id,bit:1<<k,activeLod:"hidden",lod0Tris:0,lod1Tris:0})),a=new Map(s.map(O=>[O.id,O])),o=()=>!e.isTouchDevice&&e.settings.mode!=="Low"&&e.settings.tier!=="Low";xh.useWorkers(e.isTouchDevice?1:3);let c=new $c().setMeshoptDecoder(xh),l=new tn,h;function f(O){return h??=new Worker("./lod-worker.js?v=25",{type:"module"}),new Promise((k,D)=>{h.onerror=D,h.onmessage=({data:B})=>{if(B.error){D(Error(B.error));return}k(B.meshes.map(({name:H,index:Y,attributes:se,box:Se,sphere:Pe})=>{let we=new $t;we.setIndex(new Ft(Y,1));for(let[ue,X]of Object.entries(se))we.setAttribute(ue,X.stride?new rr(new ir(X.array,X.stride),X.itemSize,X.offset,X.normalized):new Ft(X.array,X.itemSize,X.normalized));return we.boundingBox=new St().copy(Se),we.boundingSphere=new xn().copy(Pe),{name:H,geometry:we}}))},h.postMessage("assets/"+O.id+".glb?v=25")})}let u=s.map(O=>c.loadAsync("assets/"+O.id+"-lod1.glb")),p=o()?f(s[0]):null,g={mirror:0,shadow:0,ao:0,violations:0},b,m=!1,d=0,v=0;i.prioritize=O=>{b=O;let k=a.get(O);k&&(v|=k.bit)};function x(O,k){let D=a.get(O);D.objects=rv(k),D.low=D.objects.map(B=>B.geometry),D.lod1Tris=gp(D.objects)}let _=new Ir;l.visible=!1;async function S(O){let k=e.gl,D=0;for(let B of O){let H=new Ct(B,l);H.frustumCulled=!1,_.add(H);for(let Se of Object.values(B.attributes))D+=Se.array.byteLength;if(D<4e6&&B!==O.at(-1))continue;await mp();let Y=k.autoClear,se=k.shadowMap.needsUpdate;k.autoClear=!1,k.shadowMap.needsUpdate=!1;try{k.render(_,t)}finally{k.autoClear=Y,k.shadowMap.needsUpdate=se,_.clear()}D=0}}async function A(O,k){let D=await k,B=D.map(H=>H.geometry);if(D.length!==O.objects.length||D.some((H,Y)=>H.name!==O.objects[Y].name))throw Error("Mismatched LOD primitives in "+O.id);await Promise.all([n.indexHigh(O.objects,B),S(B)]),O.lod0Tris=gp(D),O.high=B}function R(O){if(O.id===b)return-2;if(O.bit&d)return-1;let k=r.doors.find(D=>D.bit===O.bit);return k?k.box.distanceToPoint(t.position):0}async function C(){if(!(m||!o())){m=!0;try{for(;o();){let O=s.filter(k=>!k.high&&v&k.bit).sort((k,D)=>R(k)-R(D))[0];if(!O||(await mp(),!o()))return;await A(O,f(O))}}finally{h?.terminate(),h=null,m=!1}}}function w(O){for(let k of s){let D=O&k.bit&&k.high?k.high:k.low;if(!(k.bound===D||!D)){k.bound=D;for(let B=0;B<D.length;B++)k.objects[B].geometry=D[B]}}}function M(O,k){let D=r.bits.get(O)??1;for(let B of r.doors)B.opening.distanceToPoint(t.position)<=1.35&&i.openDoor(B.id)&&(D|=B.bit|1);v|=D&k,d=o()?D&k:0,w(d);for(let B of s){let H=k&B.bit?B.high&&B.bound===B.high?"lod0":"lod1":"hidden";B.activeLod!==H&&n.invalidatePick(),B.activeLod=H}!m&&o()&&s.some(B=>!B.high&&v&B.bit)&&i.streamReady&&C()}function I(O){w(0),g[O]++;for(let k of s)k.low&&k.objects.some((D,B)=>D.geometry!==k.low[B])&&g.violations++}let T=e.gl.shadowMap,V=T.render.bind(T);T.render=(O,k,D)=>{if(!T.needsUpdate||!O.length)return V(O,k,D);I("shadow");try{return V(O,k,D)}finally{w(d)}};function U(){return Object.fromEntries(s.map(O=>[O.id,{lod0Loaded:!!O.high,activeLod:O.activeLod,lod0Tris:O.lod0Tris,lod1Tris:O.lod1Tris}]))}return{low:u,bind:x,entry:async()=>{p&&await A(s[0],p),p=null},stream:C,select:M,state:U,passes:g,mirror:()=>I("mirror"),ao:()=>I("ao"),restore:()=>w(d)}}var el=["Low","Medium","High","Ultra"],xp=[85e4,15e5,21e5,33e5],sv=[1,.85,.72,.62];function vp(i,e,t,n,r){return/swiftshader|llvmpipe/i.test(i)||t<4||n<4?0:e?t>=6&&n>=6?1:0:/RTX|Radeon RX [67]/i.test(i)&&!/Apple|Intel|Iris|UHD/i.test(i)&&t>=8&&n>=8?2:(/Apple M[1-9]/i.test(i)||/Intel|Iris|Vega|UHD/i.test(i)||t<6||r>84e5,1)}function _p(i,e){let t=new Float32Array(1024),n=new Uint16Array(201),r="Auto",s=i,a=0,o=0,c=0,l=0,h=0,f=0,u=0;function p(){n.fill(0),o=c=l=u=h=f=0}function g(){e(r,s,sv[a]),p()}function b(d){r=d,s=d==="Auto"?i:el.indexOf(d),a=0,g()}function m(d){if(r!=="Auto"||d<=0)return;if(d>1200){p();return}let v=Math.min(200,d);if(u+=v,u<400)return;for(h=h?h+(v-h)*(1-Math.exp(-v/1400)):v;c&&(l+v>2e3||c===t.length);){let _=t[o];n[Math.round(_)]--,l-=_,c--,o=(o+1)%t.length}if(t[(o+c)%t.length]=v,c++,l+=v,n[Math.round(v)]++,u>=1200&&h>42&&s>0){s--,a=0,g();return}if(u<2200||l<1500)return;let x=Math.ceil(c*.95);for(f=0;f<200&&(x-=n[f])>0;)f++;if(h>25&&f>30){if(a<3)a++;else if(s>0)s--,a=0;else return;g()}else if(u>=6e3&&h<17&&f<=20){if(a>0)a--;else if(s<i)s++;else return;g()}}return{sample:m,select:b,reset:p}}var vh=i=>new z(...i),Ks=i=>({value:i});function av(i,e,t){let n=vh(i.center),r=vh(i.normal).normalize(),s=vh(i.up??[0,1,0]).cross(r).normalize(),a=r.clone().cross(s),o=new St;for(let x of[-.5,.5])for(let _ of[-.5,.5])o.expandByPoint(n.clone().addScaledVector(s,i.width*x).addScaledVector(a,i.height*_));o.expandByScalar(.009);let c=new Bt;c.quaternion.setFromRotationMatrix(new We().makeBasis(s.clone().negate(),a,r.clone().negate()));let h=(e?384:768)/Math.max(i.width,i.height),f=new zt(Math.round(h*i.width),Math.round(h*i.height),{type:It,samples:0,generateMipmaps:!!i.television,minFilter:i.television?hn:vt}),u=Ks(!1),p=new z,g=new z,b=new Wt,m;function d(x){let _=e?384:[0,384,512,768][x];if(!_)return;let S=_/Math.max(i.width,i.height);f.setSize(Math.round(S*i.width),Math.round(S*i.height)),m=void 0}function v(x,_,S,A,R,C,w,M){let I=(i.maxDistance??(e?5:9))+(u.value?.06:0);if(u.value=!1,R&&R!==i.room||C&&i.television||!A.intersectsBox(o))return;p.subVectors(S,n);let T=p.dot(r);if(T<.012||p.length()>I)return;if(m===M&&g.distanceToSquared(S)<=1e-4)return u.value=!0,!1;c.position.copy(S).addScaledVector(r,-2*T),c.updateMatrixWorld();let V=p.dot(s),U=-p.dot(a);c.near=T+.001,c.far=T+80;let O=c.near/T;c.projectionMatrix.makePerspective((V-i.width/2)*O,(V+i.width/2)*O,(U+i.height/2)*O,(U-i.height/2)*O,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),x.setRenderTarget(f),t.mirrorLOD.mirror();let k=t.reflectRooms(c,i.room,n),D=x.shadowMap.needsUpdate;x.shadowMap.needsUpdate=!1;try{x.render(_,c)}finally{t.mirrorLOD.restore(),k(),x.shadowMap.needsUpdate=D}return g.copy(S),b.copy(w.quaternion),m=M,u.value=!0,!0}return{quality:d,capture:v,target:f,enabled:u,center:n,right:s,up:a,normal:r,spec:i}}function ov(i){let e={},t="",n="";return i.forEach(({center:r,right:s,up:a,normal:o,spec:c,enabled:l,target:h},f)=>{let u=String(f);e["image"+u]=Ks(h.texture),e["activePlane"+u]=l,e["center"+u]=Ks(r),e["right"+u]=Ks(s.clone().divideScalar(c.width)),e["up"+u]=Ks(a.clone().divideScalar(c.height)),e["face"+u]=Ks(o),t+=`uniform sampler2D image${u}; uniform bool activePlane${u};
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
      gl_FragColor=vec4(rgb,1.);}`})}function cv(i,e){let t=!1;for(let n=0,r=i.length-1;n<i.length;r=n++){let[s,a]=i[n],[o,c]=i[r];a>e.z!=c>e.z&&e.x<(o-s)*(e.z-a)/(c-a)+s&&(t=!t)}return t}function yp(i,e,t,n,r){let s=r.mirrors,a=new Map,o=new Yn,c=new We,l=new z,h=!1,f=0;function u(b){let m=s.filter(v=>v.room===b.userData.room&&v.material===b.userData.reflectionPanel);if(!m.length||a.has(b))return;let d=m.map(v=>av(v,t,r));for(let v of d)v.quality(f);a.set(b,{planes:d,material:ov(d),fallback:b.material})}function p(b,m){if(!a.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),m??=r.rooms.find(x=>x.walk?.some(_=>cv(_,l)))?.id,o.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let d=i.getRenderTarget(),v=0;for(let[x,_]of a)x.material=_.fallback;if(!f)return 0;try{for(let[x,_]of a){_.active=!1;let S=x;for(;S&&S.visible&&S!==b;)S=S.parent;if(S===b){x.visible=!1;try{for(let A of _.planes)A.capture(i,b,l,o,m,h,e,r.reflectionState)&&v++,A.enabled.value&&(_.active=!0)}finally{x.visible=!0}}}}finally{i.setRenderTarget(d);for(let[x,_]of a)_.active&&(x.material=_.material)}return v}function g(){for(let[b,m]of a){b.material=m.fallback,m.material.dispose();for(let d of m.planes)d.target.dispose()}a.clear()}return{register:u,render:p,dispose:g,setTvOn:b=>{h=!!b,r.reflectionState++},quality(b){f=b;for(let m of a.values())for(let d of m.planes)d.quality(f)}}}var Zs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lv=new zi(-1,1,1,-1,0,1),_h=class extends $t{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},uv=new _h,pr=class{constructor(e){this._mesh=new Ct(uv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $a={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new qe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new We},cameraProjectionMatrixInverse:{value:new We},cameraWorldMatrix:{value:new We},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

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
		}`},Qa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function Mp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=hv(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new z(Math.cos(c),Math.sin(c),0).normalize();r[a*4]=(l.x*.5+.5)*255,r[a*4+1]=(l.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}let s=new jn(r,e,e);return s.wrapS=bn,s.wrapT=bn,s.needsUpdate=!0,s}function hv(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}var eo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:yh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new qe},cameraProjectionMatrixInverse:{value:new We},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function yh(i,e,t){let n=fv(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function fv(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new z(Math.cos(s),Math.sin(s),a))}return n}var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var nl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),h=(3-Math.sqrt(3))/6,f=(c+l)*h,u=c-f,p=l-f,g=e-u,b=t-p,m,d;g>b?(m=1,d=0):(m=0,d=1);let v=g-m+h,x=b-d+h,_=g-1+2*h,S=b-1+2*h,A=c&255,R=l&255,C=this.perm[A+this.perm[R]]%12,w=this.perm[A+m+this.perm[R+d]]%12,M=this.perm[A+1+this.perm[R+1]]%12,I=.5-g*g-b*b;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[C],g,b));let T=.5-v*v-x*x;T<0?r=0:(T*=T,r=T*T*this._dot(this.grad3[w],v,x));let V=.5-_*_-S*S;return V<0?s=0:(V*=V,s=V*V*this._dot(this.grad3[M],_,S)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),u=Math.floor(n+l),p=1/6,g=(h+f+u)*p,b=h-g,m=f-g,d=u-g,v=e-b,x=t-m,_=n-d,S,A,R,C,w,M;v>=x?x>=_?(S=1,A=0,R=0,C=1,w=1,M=0):v>=_?(S=1,A=0,R=0,C=1,w=0,M=1):(S=0,A=0,R=1,C=1,w=0,M=1):x<_?(S=0,A=0,R=1,C=0,w=1,M=1):v<_?(S=0,A=1,R=0,C=0,w=1,M=1):(S=0,A=1,R=0,C=1,w=1,M=0);let I=v-S+p,T=x-A+p,V=_-R+p,U=v-C+2*p,O=x-w+2*p,k=_-M+2*p,D=v-1+3*p,B=x-1+3*p,H=_-1+3*p,Y=h&255,se=f&255,Se=u&255,Pe=this.perm[Y+this.perm[se+this.perm[Se]]]%12,we=this.perm[Y+S+this.perm[se+A+this.perm[Se+R]]]%12,ue=this.perm[Y+C+this.perm[se+w+this.perm[Se+M]]]%12,X=this.perm[Y+1+this.perm[se+1+this.perm[Se+1]]]%12,L=.6-v*v-x*x-_*_;L<0?r=0:(L*=L,r=L*L*this._dot3(this.grad3[Pe],v,x,_));let G=.6-I*I-T*T-V*V;G<0?s=0:(G*=G,s=G*G*this._dot3(this.grad3[we],I,T,V));let oe=.6-U*U-O*O-k*k;oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[ue],U,O,k));let ee=.6-D*D-B*B-H*H;return ee<0?o=0:(ee*=ee,o=ee*ee*this._dot3(this.grad3[X],D,B,H)),32*(r+s+a+o)}noise4d(e,t,n,r){let s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,u,p,g,b=(e+t+n+r)*c,m=Math.floor(e+b),d=Math.floor(t+b),v=Math.floor(n+b),x=Math.floor(r+b),_=(m+d+v+x)*l,S=m-_,A=d-_,R=v-_,C=x-_,w=e-S,M=t-A,I=n-R,T=r-C,V=w>M?32:0,U=w>I?16:0,O=M>I?8:0,k=w>T?4:0,D=M>T?2:0,B=I>T?1:0,H=V+U+O+k+D+B,Y=a[H][0]>=3?1:0,se=a[H][1]>=3?1:0,Se=a[H][2]>=3?1:0,Pe=a[H][3]>=3?1:0,we=a[H][0]>=2?1:0,ue=a[H][1]>=2?1:0,X=a[H][2]>=2?1:0,L=a[H][3]>=2?1:0,G=a[H][0]>=1?1:0,oe=a[H][1]>=1?1:0,ee=a[H][2]>=1?1:0,pe=a[H][3]>=1?1:0,Re=w-Y+l,N=M-se+l,te=I-Se+l,J=T-Pe+l,W=w-we+2*l,ae=M-ue+2*l,me=I-X+2*l,ce=T-L+2*l,De=w-G+3*l,it=M-oe+3*l,re=I-ee+3*l,E=T-pe+3*l,y=w-1+4*l,F=M-1+4*l,$=I-1+4*l,Z=T-1+4*l,K=m&255,Me=d&255,fe=v&255,be=x&255,ye=o[K+o[Me+o[fe+o[be]]]]%32,de=o[K+Y+o[Me+se+o[fe+Se+o[be+Pe]]]]%32,ve=o[K+we+o[Me+ue+o[fe+X+o[be+L]]]]%32,Fe=o[K+G+o[Me+oe+o[fe+ee+o[be+pe]]]]%32,Ue=o[K+1+o[Me+1+o[fe+1+o[be+1]]]]%32,Ee=.6-w*w-M*M-I*I-T*T;Ee<0?h=0:(Ee*=Ee,h=Ee*Ee*this._dot4(s[ye],w,M,I,T));let Xe=.6-Re*Re-N*N-te*te-J*J;Xe<0?f=0:(Xe*=Xe,f=Xe*Xe*this._dot4(s[de],Re,N,te,J));let q=.6-W*W-ae*ae-me*me-ce*ce;q<0?u=0:(q*=q,u=q*q*this._dot4(s[ve],W,ae,me,ce));let xe=.6-De*De-it*it-re*re-E*E;xe<0?p=0:(xe*=xe,p=xe*xe*this._dot4(s[Fe],De,it,re,E));let Ae=.6-y*y-F*F-$*$-Z*Z;return Ae<0?g=0:(Ae*=Ae,g=Ae*Ae*this._dot4(s[Ue],y,F,$,Z)),27*(h+f+u+p+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var Js=class i extends Zs{constructor(e,t,n=512,r=512,s,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new zt(this.width,this.height,{type:It}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new gt({defines:Object.assign({},$a.defines),uniforms:oi.clone($a.uniforms),vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Da,this.normalMaterial.blending=on,this.pdMaterial=new gt({defines:Object.assign({},eo.defines),uniforms:oi.clone(eo.uniforms),vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new gt({defines:Object.assign({},Qa.defines),uniforms:oi.clone(Qa.uniforms),vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gt({uniforms:oi.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ba,blendDst:Vr,blendEquation:Bn,blendSrcAlpha:ka,blendDstAlpha:Vr,blendEquationAlpha:Bn}),this.blendMaterial=new gt({uniforms:oi.clone(tl.uniforms),vertexShader:tl.vertexShader,fragmentShader:tl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Qo,blendSrc:Ba,blendDst:Vr,blendEquation:Bn,blendSrcAlpha:ka,blendDstAlpha:Vr,blendEquationAlpha:Bn}),this._fsQuad=new pr(null),this._originalClearColor=new Be,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Ur,this.depthTexture.format=lr,this.depthTexture.type=cr,this.normalRenderTarget=new zt(this.width,this.height,{minFilter:Zt,magFilter:Zt,type:It,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new nl,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;r[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new jn(r,e,e,An,Vn);return s.wrapS=bn,s.wrapT=bn,s.needsUpdate=!0,s}};Js.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Sp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $s=class i extends Zs{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(s,a,{type:It}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new zt(s,a,{type:It});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new zt(s,a,{type:It});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}let o=Sp;this.highPassUniforms=oi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new qe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oi.clone(mr.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,blending:zr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new pr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new qe(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};$s.BlurDirectionX=new qe(1,0);$s.BlurDirectionY=new qe(0,1);var Mh=class extends Js{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function wp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=navigator.maxTouchPoints>0||n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),s=new Kc({canvas:i,powerPreference:r?"default":"high-performance"});s.toneMapping=oc,s.shadowMap.enabled=!0,s.shadowMap.type=$o,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let a=s.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES),c=o.includes(2)?2:0,l=new zt(1,1,{samples:c,type:It}),h=new zt(1,1,{type:It,depthBuffer:!1}),f=new $s(new qe(1,1),t.bloom??.012,.4,1.22),u={value:.0039},p={value:0},g={grain:u,vignette:p,gtao:!r,exposureScale:{value:1},bloom:!0},b={value:1},m={value:l.texture},d={value:null},v=fetch("assets/agx.bin?v=25").then(X=>X.arrayBuffer()).then(X=>{let L=new Ts(new Uint16Array(X),64,64,64);L.type=It,L.minFilter=L.magFilter=vt,L.needsUpdate=!0,d.value=L}),x=new pr(new gt({uniforms:{resolutionScale:b,grain:u,vignette:p,frame:m,agx:d},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})),_,S,A,R,C=a.getExtension("WEBGL_debug_renderer_info"),w=a.getParameter(C?C.UNMASKED_RENDERER_WEBGL:a.RENDERER),M=vp(w,r,navigator.hardwareConcurrency||4,navigator.deviceMemory||8,innerWidth*innerHeight*devicePixelRatio**2),I=yp(s,e,r,c,t);function T(){let X=R==="Ultra"&&S===3&&!r?1:2;return[Math.ceil(l.width/X),Math.ceil(l.height/X)]}function V(){let X=innerWidth,L=innerHeight,G=Math.min(xp[S],r?96e4:1/0),oe=Math.min(devicePixelRatio,r?1.5:2,Math.sqrt(G/(X*L)))*A;s.setPixelRatio(oe),s.setSize(X,L,!1),l.setSize(i.width,i.height),h.setSize(l.width,l.height),f.setSize(...T()),_?.setSize(...T()),e.aspect=X/L,e.updateProjectionMatrix(),g.status=(R==="Auto"?"Auto \xB7 ":"")+el[S]+" \xB7 "+i.width+"\xD7"+i.height,g.tier=el[S],g.scale=A}function U(X,L,G){if(S!==L||R!==X){let oe=L?X==="Ultra"&&L>=3&&!r&&o.includes(4)?4:c:0;l.samples!==oe&&(l.dispose(),l.samples=oe),g.gtao=!r&&L>=2,g.bloom=L>0,I.quality(L)}g.mode=X,R=X,S=L,A=G,V()}let O=_p(M,U),k=O.select;k("Auto"),document.addEventListener("visibilitychange",O.reset);function D(X){document.hidden||O.sample(X)}let B;addEventListener("resize",()=>{if(!r)return V();clearTimeout(B),B=setTimeout(V,160)});let H=136e6/t.rooms.length,Y=0,se=0;function Se(X){if(!r)return;let L=X.image;for(;L.width>64&&3*Math.max(L.width/4,112)*L.width*8>4e6;){let G=Math.floor(L.width/2),oe=Math.floor(L.height/2),ee=new L.data.constructor(G*oe*4);for(let pe=0;pe<oe;pe++)for(let Re=0;Re<G;Re++){let N=(pe*L.width+Re)*8,te=(pe*G+Re)*4;for(let J=0;J<4;J++)ee[te+J]=L.data[N+J]}Object.assign(L,{data:ee,width:G,height:oe})}}function Pe(X){Y+=X.image.width*X.image.height*8}function we(X){let L=new Map,G={base:0,day:0,detail:0,light:0};for(let[pe,Re]of X){let{width:N,height:te}=pe.image,J=r?{base:1024,day:1024,detail:1024,light:512}[Re]:s.capabilities.maxTextureSize,W=Math.min(1,J/Math.max(N,te));L.set(pe,W),G[Re]+=N*te*W**2*4*4/3}let oe=H-Y/t.rooms.length,ee=Math.min(1,Math.sqrt((oe-G.day)/(G.base+G.light+G.detail)));for(let[pe,Re]of L){let{width:N,height:te}=pe.image,J=Re*(r&&X.get(pe)!=="day"?ee:1);if(J<1){let W=document.createElement("canvas");W.width=Math.max(1,Math.floor(N*J)),W.height=Math.max(1,Math.floor(te*J));let ae=W.getContext("2d");ae.imageSmoothingQuality="high",ae.drawImage(pe.image,0,0,W.width,W.height),pe.image=W}pe.anisotropy=Math.min(r?4:16,s.capabilities.getMaxAnisotropy()),se+=pe.isCompressedTexture?pe.mipmaps.reduce((W,ae)=>W+ae.data.byteLength,0):pe.image.width*pe.image.height*4*4/3}}function ue(X,L){if(g.reflectionPasses=I.render(X,L),s.setRenderTarget(l),s.render(X,e),g.gtao){if(!_){_=new Mh(X,e,...T()),_.output=Js.OUTPUT.Default,_.blendIntensity=t.gtaoStrength??.16;let oe=r?6:8;_.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:oe}),_.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:oe})}t.mirrorLOD?.ao?.();try{_.render(s,h,l)}finally{t.mirrorLOD?.restore?.()}}let G=g.gtao?h:l;g.bloom&&f.render(s,null,G),m.value=G.texture,s.setRenderTarget(null),x.render(s)}return{gl:s,ready:v,registerPanel:I.register,setTvOn:I.setTvOn,disposePanels:I.dispose,settings:g,setQuality:k,render:ue,fitProbe:Se,countProbe:Pe,fitRoom:we,isTouchDevice:r,isAppleTouch:n,monitor:D,get samples(){return l.samples},textureBytes:()=>Math.ceil(Y+se)}}var Qs=class extends Fa{constructor(e){super(e),this.type=It}parse(e){let a=function(C,w){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},f=function(C,w,M){w=w||1024;let T=C.pos,V=-1,U=0,O="",k=String.fromCharCode.apply(null,new Uint16Array(C.subarray(T,T+128)));for(;0>(V=k.indexOf(`
`))&&U<w&&T<C.byteLength;)O+=k,U+=k.length,T+=128,k+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(T,T+128)));return-1<V?(M!==!1&&(C.pos+=U+V+1),O+k.slice(0,V)):!1},u=function(C){let w=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*FORMAT=(\S+)\s*$/,V=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,k;for((C.pos>=C.byteLength||!(O=f(C)))&&a(1,"no header found"),(k=O.match(w))||a(3,"bad initial token"),U.valid|=1,U.programtype=k[1],U.string+=O+`
`;O=f(C),O!==!1;){if(U.string+=O+`
`,O.charAt(0)==="#"){U.comments+=O+`
`;continue}if((k=O.match(M))&&(U.gamma=parseFloat(k[1])),(k=O.match(I))&&(U.exposure=parseFloat(k[1])),(k=O.match(T))&&(U.valid|=2,U.format=k[1]),(k=O.match(V))&&(U.valid|=4,U.height=parseInt(k[1],10),U.width=parseInt(k[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||a(3,"missing format specifier"),U.valid&4||a(3,"missing image size specifier"),U},p=function(C,w,M){let I=w;if(I<8||I>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);I!==(C[2]<<8|C[3])&&a(3,"wrong scanline width");let T=new Uint8Array(4*w*M);T.length||a(4,"unable to allocate buffer space");let V=0,U=0,O=4*I,k=new Uint8Array(4),D=new Uint8Array(O),B=M;for(;B>0&&U<C.byteLength;){U+4>C.byteLength&&a(1),k[0]=C[U++],k[1]=C[U++],k[2]=C[U++],k[3]=C[U++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=I)&&a(3,"bad rgbe scanline format");let H=0,Y;for(;H<O&&U<C.byteLength;){Y=C[U++];let Se=Y>128;if(Se&&(Y-=128),(Y===0||H+Y>O)&&a(3,"bad scanline data"),Se){let Pe=C[U++];for(let we=0;we<Y;we++)D[H++]=Pe}else D.set(C.subarray(U,U+Y),H),H+=Y,U+=Y}let se=I;for(let Se=0;Se<se;Se++){let Pe=0;T[V]=D[Se+Pe],Pe+=I,T[V+1]=D[Se+Pe],Pe+=I,T[V+2]=D[Se+Pe],Pe+=I,T[V+3]=D[Se+Pe],V+=4}B--}return T},g=function(C,w,M,I){let T=C[w+3],V=Math.pow(2,T-128)/255;M[I+0]=C[w+0]*V,M[I+1]=C[w+1]*V,M[I+2]=C[w+2]*V,M[I+3]=1},b=function(C,w,M,I){let T=C[w+3],V=Math.pow(2,T-128)/255;M[I+0]=tr.toHalfFloat(Math.min(C[w+0]*V,65504)),M[I+1]=tr.toHalfFloat(Math.min(C[w+1]*V,65504)),M[I+2]=tr.toHalfFloat(Math.min(C[w+2]*V,65504)),M[I+3]=tr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let d=u(m),v=d.width,x=d.height,_=p(m.subarray(m.pos),v,x),S,A,R;switch(this.type){case cn:R=_.length/4;let C=new Float32Array(R*4);for(let M=0;M<R;M++)g(_,M*4,C,M*4);S=C,A=cn;break;case It:R=_.length/4;let w=new Uint16Array(R*4);for(let M=0;M<R;M++)b(_,M*4,w,M*4);S=w,A=It;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:x,data:S,header:d.string,gamma:d.gamma,exposure:d.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(a,o){switch(a.type){case cn:case It:a.colorSpace=en,a.minFilter=vt,a.magFilter=vt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,r)}};var Sh=.88;function wh(i,e){let t=He.clamp(i,0,1),n=t<.5?He.lerp(.13,.5,t*2):t,r=He.smoothstep(n,0,.5),s=He.smoothstep(n,.5,1),a=(h,f,u)=>He.lerp(He.lerp(h,f,r),u,s),o=(h,f,u)=>new Be(...h).lerp(new Be(...f),r).lerp(new Be(...u),s),c=e.azimuth+n*e.sweep,l=He.degToRad(a(32,14,5));return{direction:new z(Math.sin(c)*Math.cos(l),Math.sin(l),-Math.cos(c)*Math.cos(l)),sun:o([1,.82,.58],[1,.71,.36],[1,.48,.25]),strength:(e.intensity??1.75)*a(1,3.6,0),sky:o([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:o([1,.995,.93],[.52,.33,.24],[.032,.071,.175]),reflection:a(.72,.78,.35),exposure:a(e.exposure??1,.71,.67),auto:He.smoothstep(n,.2,.5)*He.lerp(.2,Sh,s)}}var dv=i=>new z(...i),gr=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",Zn=i=>({value:i}),pv=`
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
`;async function Tp(i,e,t,n){await e.ready;let{gl:r,fitRoom:s,countProbe:a,isTouchDevice:o}=e,c=new Vs(r),l={};await Promise.all(t.rooms.map(async M=>{let I=await(await fetch("assets/"+M.id+".json?v=25")).json();l[M.id]={args:[I.min,I.max,I.center].map(gr).join(","),waiters:[]}}));let h=t.rooms.length,f=!1;async function u(M){let I=await new Qs().loadAsync("assets/"+M.id+".hdr");e.fitProbe(I);let T=l[M.id];if(T.map=c.fromEquirectangular(I).texture,T.local=[],T.fixtures={},!o&&r.capabilities.maxTextures>=20)for(let V of t.fixtures.filter(U=>U.room===M.id)){let U=await new Qs().loadAsync("assets/"+M.id+"-"+V.id+".hdr"),O=c.fromEquirectangular(U).texture;a(O),T.fixtures[V.id]=O,U.dispose()}if(!o&&r.capabilities.maxTextures>=20)for(let[V,U]of(M.localProbes??[]).entries()){let O=await new Qs().loadAsync("assets/"+M.id+"-local"+V+".hdr"),k=c.fromEquirectangular(O).texture;a(k),T.local.push({map:k,spec:U}),O.dispose()}if(!f){f=!0;for(let V of t.rooms)a(T.map)}for(let V of T.waiters)V.value=T.map;T.waiters.length=0,I.dispose(),--h||c.dispose()}let p=new kr;p.castShadow=!0,p.shadow.mapSize.setScalar(o?1024:2048);let g=t.shadowRadius??20;p.target.position.fromArray(t.start),Object.assign(p.shadow.camera,{left:-g,right:g,bottom:-g,top:g,near:.1,far:4*g}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.012,i.add(p,p.target);let b=Zn(new Be),m=Zn(new z),d={};for(let M of t.fixtures){let I=new Bi(M.color,0);I.position.fromArray(M.position),i.add(I),d[M.id]={f:M,point:I,power:Zn(0),override:null,bulbs:[]}}let v=[],x=Zn(new Be);async function _(M,I,T){let V=!o&&r.extensions.has("EXT_texture_compression_bptc")&&typeof OffscreenCanvas<"u"?new Worker("./atlas.js?v=25"):null;async function U(W,ae){if(V&&ae){let me=await new Promise(ce=>{V.onmessage=De=>ce(De.data),V.onerror=()=>ce(null),V.postMessage({url:W})});if(me){let ce=new Ea(me,me[0].width,me[0].height,Ns);return ce.needsUpdate=!0,ce}}return new ki().loadAsync(W)}let O=[],k=new Map;async function D(W){let ae=await U("assets/"+M.id+"-"+W+".webp"+(V&&W==="base"?"?v=25":""),W==="base");return k.set(ae,W==="day"||W==="base"?W:"light"),ae.flipY=!1,ae.channel=1,ae}let B=u(M),H=new Map;for(let{f:W}of Object.values(d))(W.room===M.id||M.spill?.[W.id])&&H.set(W.id,D(W.id));let[Y,se,Se]=await Promise.all(["base","pbr","day"].map(D));Y.colorSpace=Et;let Pe={solar:m,tint:b,reflection:x,pbrMap:Zn(se),dayGI:Zn(Se)},we=`uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,ue=(M.dayGain??1).toFixed(5),X=M.id==="nyc_living_room"?"mix(vec3(1.),vec3(1.46,1.39,1.10),smoothstep(-.35,2.8,worldAt.x))":M.id==="nyc_kitchen_dining"?"vec3(1.15,1.,.79)":"vec3(1.)",L="",G="vec3(0.)",oe="vec3(0.)";for(let W of Object.values(d)){let ae=W.f,me=M.spill?.[ae.id];if(!me&&ae.room!==M.id)continue;let ce=O.length;O.push(W),Pe["mapGI"+ce]=Zn(await H.get(ae.id)),Pe["power"+ce]=me?Zn(0):W.power,me&&v.push(()=>Pe["power"+ce].value=W.power.value*(n.get(me)?.open??0)),we+=`uniform sampler2D mapGI${ce}; uniform float power${ce};
`,me||o||r.capabilities.maxTextures<20?G+=`+power${ce}*decodeGI(mapGI${ce})`:(we+=`uniform sampler2D lampProbe${ce};
`,oe+=`+(power${ce}>.001?power${ce}*textureCubeUV(lampProbe${ce},projected,roughness).rgb:vec3(0.))`),L+=`+(power${ce}>.001?power${ce}*decodeGI(mapGI${ce}):vec3(0.))`}await B;let ee=l[M.id];O.forEach(({f:W},ae)=>{ee.fixtures[W.id]&&(Pe["lampProbe"+ae]=Zn(ee.fixtures[W.id]))});let pe=`vec3 projected=boxRay(reflectVec,${ee.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);`;for(let[W,ae]of t.props.filter(me=>me.rooms?.includes(M.id)).entries()){let me=l[ae.rooms.find(De=>De!==M.id)];if(!me||W+O.length+ee.local.length+Object.keys(ee.fixtures).length+8>=r.capabilities.maxTextures)continue;let ce=dv(ae.pivot).add(new z(ae.leaf[0],0,ae.leaf[1]).multiplyScalar(.5));we+=`uniform sampler2D neighbor${W}; uniform float opened${W};
`,Pe["neighbor"+W]=Zn(me.map??l[M.id].map),me.map||me.waiters.push(Pe["neighbor"+W]),Pe["opened"+W]=Zn(0),v.push(()=>Pe["opened"+W].value=n.get(ae.id)?.open??0),pe+=`if(opened${W}>.001 && distance(worldAt.xz,${gr(ce.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${W},boxRay(reflectVec,${me.args}),roughness),.5*opened${W}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${gr(ce.toArray())}.xz))));`}for(let[W,{map:ae,spec:me}]of l[M.id].local.entries()){let ce=gr(me.center),De=me.radius.toFixed(5);we+=`uniform sampler2D local${W};
`,Pe["local"+W]=Zn(ae);let it=me.min&&me.max?`boxRay(reflectVec,${gr(me.min)},${gr(me.max)},${ce})`:"reflectVec";pe+=`result=mix(result,textureCubeUV(local${W},${it},roughness),
        1.-smoothstep(.45*${De},${De},distance(worldAt,${ce})));`}let Re=M.windows.map(W=>`aperture(${gr(W.center)},${gr(W.normal)},vec2(${W.size.map(ae=>(ae/2).toFixed(6)).join(",")}))`).join("+")||"0.";we+=`vec3 decodeGI(sampler2D tex);
`;let N=Qe.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;",pe+`return envMapIntensity*(result.rgb*reflection*${ue}*mix(.23,1.,smoothstep(.02,.85,dot(decodeGI(dayGI),vec3(.3333)))) + (${G})*(.22+.28*roughness) + (${oe}));`),te=/^(upholstery_|wool_felt|velvet_nap|cotton_bands|linen_arcs|pillow_)/;if(V&&M.id==="nyc_living_room"){let W=new Map;I.traverse(ae=>{let me=ae.material?.map;me&&te.test(me.name)&&W.set(me.name,me)});for(let ae of T.json.images){let me=ae.name,ce=W.get(me);if(!ce)continue;let De=await U(new URL("assets/"+ae.uri+"?v=25",location.href).href,!0);De.name=me,De.colorSpace=ce.colorSpace,De.flipY=!1,De.wrapS=ce.wrapS,De.wrapT=ce.wrapT,W.set(me,De)}I.traverse(ae=>{let me=ae.material?.map;me&&W.has(me.name)&&(ae.material.map=W.get(me.name))})}let J=Qe.lights_fragment_begin.replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint;").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${ue}*min(1.,${Re});`);I.traverse(W=>{if(!W.isMesh||W.userData.exterior)return;W.castShadow=W.receiveShadow=!0;let ae=W.material,me=ae.userData,ce=me.optical;if(W.userData.room=M.id,ce==="WindowPane"){if(W.castShadow=W.receiveShadow=!1,W.userData.exterior=!0,t.exterior)W.visible=!1;else{let Me=new Be().fromArray(me.radiance);W.material=new tn({side:nn}),v.push(()=>W.material.color.copy(Me).multiply(b.value).multiplyScalar(Math.min(1,b.value.g*1.9)))}return}(ce==="PanelTV"||ce==="Mirror")&&(W.userData.reflectionPanel=ce==="PanelTV"?"tv":me.sourceName);let De=W.userData.part||W.parent.userData.part,it={musicDoor:.105,officeDoor:.42}[De]??1,re=ce==="MuseumGlass",E=ce==="ClearGlass",y=W.material=new vn;y.name=ae.name,y.userData=me,y.ior=me.eta??1.5;let F=me.coatRough>=0;if(y.clearcoat=F?1:0,y.clearcoatRoughness=F?me.coatRough:0,y.specularIntensity=F?2*me.specLevel:1,me.sheenWeight&&(y.sheen=me.sheenWeight,y.sheenRoughness=me.sheenRoughness,y.sheenColor.setRGB(1,1,1)),me.gain&&ae.map){y.map=ae.map,y.color.fromArray(me.gain);let Me={Parquet:ce==="SatinFloor"?[1,1,1]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]};if(M.id==="nyc_living_room"){let be={velvet_nap:[[.7,.89,1.14],[.07,.115,.19],1.28],wool_felt:[[.68,.78,.89],[.31,.4,.5],1.42],upholstery_wool_tweed:[[.64,.74,.83],[.39,.47,.56],1.43],pillow_white_scandi:[[.96,.97,.99],[.55,.55,.55],1.43],pillow_dark_mcm:[[.92,.95,1],[.42,.42,.46],1.43],cotton_bands:[[.95,.98,1],[.56,.55,.51],1.43],linen_arcs:[[.88,.94,1],[.44,.47,.5],1.43],Stripe:[[.81,.88,.98],[.44,.49,.56],1.43]}[y.map.name];be&&(y.color.multiply(new Be(...be[0])),y.sheenColor.fromArray(be[1]),y.ior=be[2])}let fe=Me[y.map.name];fe&&y.color.multiply(new Be(...fe)),me.bumpHeight&&(!o||M.id==="nyc_living_room"&&(te.test(ae.map.name)||ae.map.name==="Stripe")&&r.capabilities.maxTextures>=20)&&(y.bumpMap=ae.map,y.bumpScale=me.bumpHeight)}ae.emissive&&(y.emissive.copy(ae.emissive),y.emissiveMap=ae.emissiveMap,y.emissiveIntensity=ae.emissiveIntensity);for(let Me of Object.values(y))Me?.isTexture&&!k.has(Me)&&k.set(Me,Me.name==="vintage_globe_atlas"?"base":"detail");me.weave&&(y.defines.USE_UV="",y.transparent=!0,y.depthWrite=!1,W.castShadow=!1),re&&(W.userData.glass=!0,W.castShadow=!1,y.transparent=!0,y.depthWrite=!1,y.polygonOffset=!0,y.polygonOffsetFactor=y.polygonOffsetUnits=-1,y.opacity=.048),E&&(W.userData.glass=!0,W.castShadow=!1,y.transmission=me.transmissionWeight,y.thickness=.004);let $=O.find(Me=>Me.f.emitters.includes(me.sourceName||y.name));$&&(y.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:3.8}[y.name]??$.f.glow??3,$.bulbs.push(y),y.emissive.getHex()||y.emissive.set($.f.color)),y.side=me.sheet||me.weave||E||re||ce==="Evergreen"?nn:ln,y.envMap=l[M.id].map,y.envMapIntensity=(M.reflection??1)*(ce==="SatinFloor"?.36:y.map?.name==="Parquet"?.91:1),y.lightMap=Y;let Z=y.map?.name==="Tabriz",K=M.id==="nyc_living_room"&&y.map?.name==="upholstery_oatmeal_linen";y.customProgramCacheKey=()=>K+"/"+Z+"/"+M.id+"/"+ce+"/"+F+"/"+(me.weave??"")+"/"+!!me.modulated+"/"+it,y.onBeforeCompile=Me=>{if(Object.assign(Me.uniforms,Pe),Me.vertexShader=`varying vec3 worldAt;
`+Me.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),me.weave){let[fe,be]=me.weave.map(ye=>ye.toFixed(7));Me.fragmentShader=Me.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${fe},${be})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}Me.fragmentShader=we+Me.fragmentShader.replace("#include <envmap_physical_pars_fragment>",pv+N).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${K?"if(vMapUv.y < -15.) discard;":""}
                ${Z?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${me.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${ce==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",Qe.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.r;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",Qe.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",F?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",J).replace("#include <lights_fragment_maps>",Qe.lights_fragment_maps.slice(Qe.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
vec3 bakedIrradiance=${it.toFixed(4)}*${ue}*${X}*tint*decodeGI(dayGI)${L};
               ${ce==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`)}}),I.traverse(W=>{W.userData.reflectionPanel&&e.registerPanel(W)}),s(k);for(let W of k.keys())await new Promise(requestAnimationFrame),r.initTexture(W);V?.terminate()}let S=Object.values(d),A,R=wh(t.time,t.day).auto;function C(M){let I=d[M],T=(I.override??(M==="xmas"?Math.min(1,R*5):R))>=.1;I.override=T?0:R>=.1?null:Sh}function w(M,I){if(M!==A){let T=wh(M,t.day);A=M,R=T.auto,m.value.copy(T.direction),b.value.copy(T.tint),p.position.copy(p.target.position).addScaledVector(T.direction,2*g),p.color.copy(T.sun),p.intensity=T.strength,i.background=T.sky,x.value.copy(T.tint).multiplyScalar(T.reflection),t.exterior?.update?.(M,T.direction,T.sky,T.tint),r.toneMappingExposure=T.exposure,r.shadowMap.needsUpdate=!0}for(let T of S){T.power.value=He.damp(T.power.value,T.override??(T.f.id==="xmas"?Math.min(1,R*5):T.f.id==="gallery"?Math.min(.16,R):R),9,I),T.point.intensity=T.power.value*T.f.intensity;for(let V of T.bulbs)V.emissiveIntensity=T.power.value*V.userData.ratedGlow}for(let T of v)T()}return{patch:_,update:w,toggle:C,fixtures:d}}var Th=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],mv=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],gv={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},kM=Th.map(i=>i.name),to=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Ap=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ep(i,e,t,n,r){let s=new Map;for(let g of mv){let b;for(let[m,d,v]of g){s.has(m)||s.set(m,{id:m,x:d,z:v,edges:[]});let x=s.get(m);if(b){let _=gv[b.id+" "+m]||(b.id==="musicDoor"&&m==="music"?"musicDoor":void 0);b.edges.push({node:x,gate:_}),x.edges.push({node:b,gate:_})}b=x}}let a=[],o=0,c=0,l=0;function h(){a=[],o=c=l=0}function f(g){let b=Math.ceil(to(i,g)/.028);for(let m=1;m<=b;m++)if(!e({x:He.lerp(i.x,g.x,m/b),z:He.lerp(i.z,g.z,m/b)}))return!1;return!0}function u(g){h();let m=Array.from(s.values()).sort((v,x)=>to(i,v)-to(i,x)).find(f);if(!m)return!1;a.push({node:m});let d=g===void 0?[0,1,2,4,3,0]:[g];for(let v of d){let x=s.get(Th[v].at),_=[{node:m,route:[]}],S=new Set([m]);for(let{node:A,route:R}of _){if(A===x){a.push(...R);for(let[C,w,M]of Th[v].views)a.push({yaw:C,pitch:w,time:M});v===2&&a.push({node:s.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:x}),v===4&&a.push({node:s.get("officeTurn")},{node:s.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:s.get("officeTurn")},{node:x}),v===1&&a.push({node:s.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:x}),m=x;break}for(let C of A.edges)S.has(C.node)||(S.add(C.node),_.push({node:C.node,route:[...R,C]}))}}return!0}function p(g,b,m,d){let v=a[0],{node:x,gate:_}=v;if(!x){let M=Ap(v.yaw-b);return b+=He.clamp(M*(1-Math.exp(-2.4*g)),-1.65*g,1.65*g),m=He.damp(m,v.pitch,3,g),Math.abs(M)<.5&&(c+=g),c>=v.time&&(c=0,a.shift()),[b,m]}let S=to(i,x);if(S<.007)return a.shift(),[b,m];let A=x.x-i.x,R=x.z-i.z,C=Ap(Math.atan2(-A,-R)-b);if(b+=He.clamp(C*(1-Math.exp(-4*g)),-2.15*g,2.15*g),m=He.damp(m,-.125,3,g),_){let M=t.get(_);if(!M||M.p.rooms.some(I=>!r.has(I)))return[b,m];if(M.target||n(M.p),M.open<.965)return[b,m]}o=He.damp(o,Math.max(0,Math.cos(C))*1.32,6,g);let w=Math.min(o*g,S);return d(A/S*w,R/S*w),w>.001&&to(i,x)>S-1e-4?l+=g:l=0,l>.5&&h(),[b,m]}return{start:u,update:p,cancel:h,get active(){return a.length>0}}}function Rp(i,e){return no(i[0],i[1],e)}function no(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let[a,o]=t[r],[c,l]=t[s];o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function ci(i,e){for(let t of i.rooms)for(let n of t.walk)if(no(e.x,e.z,n))return t;for(let t of i.props){if(!t.rooms||!no(e.x,e.z,t.corridor))continue;let n=t.leaf[0]*(e.z-t.pivot[2])-t.leaf[1]*(e.x-t.pivot[0]),r;for(let o of i.rooms)o.id===t.rooms[1]&&(r=o.probe);let s=r&&t.leaf[0]*(r[2]-t.pivot[2])-t.leaf[1]*(r[0]-t.pivot[0]),a=t.rooms[n*s>0?1:0];for(let o of i.rooms)if(o.id===a)return o}for(let t of i.seats)if(Math.hypot(t.eye[0]-e.x,t.eye[2]-e.z)<.45){for(let n of i.rooms)if(n.id===t.room)return n}}function Cp(i,e,t,n,r,s,a){let o=new z(...t.start),c=new Set,l=t.props.filter(G=>G.leaf),h=t.radius??.16,f=t.yaw??0,u=-.185,p=2,g=0,b=0,m=null,d=null,v=new z,x=new z,_={x:0,z:0,u:0,v:0,distance(G){let{x:oe,z:ee,u:pe,v:Re}=this,N=He.clamp(((G.x-oe)*pe+(G.z-ee)*Re)/(pe*pe+Re*Re),0,1);return Math.hypot(G.x-oe-N*pe,G.z-ee-N*Re)}};function S(G,oe){let[ee,,pe]=G.pivot,[Re,N]=G.leaf,te=G.angle*oe,J=Math.cos(te),W=Math.sin(te),ae=Re*J+N*W,me=N*J-Re*W;return _.x=ee,_.z=pe,_.u=ae,_.v=me,_}function A(G,oe=!1){let ee=!1;for(let pe of t.rooms){if(!ee&&a.has(pe.id)){for(let Re of pe.walk)if(no(G.x,G.z,Re)){ee=!0;break}}if(pe.walkExclusions){for(let Re of pe.walkExclusions)if(Math.hypot(G.x-Re[0],G.z-Re[1])<Re[2]+h)return!1}}for(let pe of l)if(!ee&&n.has(pe.id)&&a.has(pe.rooms[0])&&a.has(pe.rooms[1])&&no(G.x,G.z,pe.corridor)&&(ee=!0),oe){if(Math.hypot(G.x-pe.pivot[0],G.z-pe.pivot[2])<=Math.hypot(...pe.leaf)+h)return!1}else if(S(pe,n.get(pe.id)?.value??0).distance(G)<=h)return!1;return ee}function R(G,oe){return x.set(o.x+G,o.y,o.z+oe),A(x)?(o.copy(x),!0):!1}function C(G,oe){let ee=Math.ceil(Math.hypot(G,oe)/(.4*h));if(ee){G/=ee,oe/=ee;for(let pe=0;pe<ee;pe++)if(!(R(G,oe)||G&&R(G,0)||oe&&R(0,oe)))for(let Re of l){let N=S(Re,n.get(Re.id)?.value??0),{u:te,v:J}=N,W=(G*te+oe*J)/(te*te+J*J);if(N.distance(o)<h*1.6&&R(te*W,J*W))break}}}let w="walk",M,I,T,V=!0,U=e.fov;function O(){e.fov=U=He.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}O(),addEventListener("resize",O);function k(G){T=null,U=He.clamp(U+.035*G,29,85)}let D=Ep(o,A,n,G=>I(G,!0),a);function B(G,oe){(G!==w||G==="tour")&&(c.clear(),D.cancel(),w=G,T=null,w!=="free"&&O(),M=w==="tour"?{index:oe}:null,w!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function H(){T=null,w==="tour"&&B("walk")}function Y(G){if(G&&H(),d||(m&&(G=null),!G&&!m))return;let oe=new z(...(G??m).exitPos);if(!A(oe,!0))throw Error("Seat exit intersects a wall or door sweep");let ee=G??m;s(G?ee.clip:ee.standClip,n.get(ee.id).group,ee),b=0,d={from:o.clone(),to:G?new z(...G.eye):oe,t:0,target:G,yaw:f,pitch:u},m=G??m}let se=1;function Se(G,oe,ee=se){if(d)return;(G||oe)&&H(),f-=G*ee;let pe=w==="free"?1.45:1.25;u=He.clamp(u-oe*ee,-pe,pe),m&&(f=He.clamp(f,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{p=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",G=>{if(document.pointerLockElement!==i)return;if(p>0){p--;return}let{movementX:oe,movementY:ee}=G;!Number.isFinite(oe+ee)||Math.max(Math.abs(oe),Math.abs(ee))>120||Se(He.clamp(oe,-60,60)*.0018,He.clamp(ee,-60,60)*.0018)}),addEventListener("keydown",G=>{G.ctrlKey||G.altKey||G.metaKey||G.code==="Space"&&G.target.matches?.("input,button")||G.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(G.code)&&(G.target.matches?.("input,select,[role=slider]")||(m?(G.preventDefault(),G.repeat||Y(null)):G.code!=="Space"&&w!=="free"&&(G.preventDefault(),c.add(G.code))))}),addEventListener("keyup",G=>c.delete(G.code)),addEventListener("blur",()=>c.clear());function Pe(G,oe,ee,pe){let[Re,N]=G.leaf,te=Math.hypot(Re,N);if(G.id==="musicDoor"&&ee>oe&&oe<.01&&o.z>1.05&&o.z<1.71&&o.x>-5.65&&o.x<-4.9)return C(-Math.min(1.18*pe,Math.max(0,o.x+5.67)),He.clamp(1.46-o.z,-pe,pe)),!1;if(Math.hypot(o.x-G.pivot[0],o.z-G.pivot[2])>te+h)return!0;let J=Math.ceil(Math.abs(ee-oe)*te*Math.abs(G.angle)/.04);for(let W=1;W<=J;W++)if(!(S(G,He.lerp(oe,ee,W/J)).distance(o)>h)){if(ee>oe&&!m&&!d){let me=Math.sign(G.angle)*pe*1.08/te,ce=n.get(G.id);ce.value=oe;let De=o.x,it=o.z;C(N*me,-Re*me),De===o.x&&it===o.z&&C(Re*Math.abs(me),N*Math.abs(me)),ce.value=ee}return!1}return!0}let we=(G,oe)=>Number(c.has(G)||c.has(oe));function ue(G,oe){let ee=oe.x+we("KeyD","ArrowRight")-we("KeyA","ArrowLeft"),pe=oe.z+we("KeyS","ArrowDown")-we("KeyW","ArrowUp");if((ee||pe)&&H(),M&&!d&&(m?Y(null):(D.start(M.index)||B("walk"),M=null)),T){let J=T;J.t=Math.min(1,J.t+G/1.65);let W=He.smoothstep(J.t,0,1);o.lerpVectors(J.from,J.to,W),f=J.yaw+J.delta*W,u=He.lerp(J.pitch,J.endPitch,W),J.t===1&&(T=null)}else if(d){let J=d;J.t=Math.min(1,J.t+G/.65);let W=He.smoothstep(J.t,0,1);if(o.lerpVectors(J.from,J.to,W),u=He.lerp(J.pitch,-.12,W),J.target){let ae=J.target.yaw-J.yaw;f=J.yaw+Math.atan2(Math.sin(ae),Math.cos(ae))*W}J.t===1&&(m=J.target,m&&(f=m.yaw),d=null)}else if(m)(ee||pe)&&Y(null);else{let J=v.copy(o),W=G*1.28/Math.max(1,Math.hypot(ee,pe));if(D.active){let De=D.update(G,f,u,C);f=De[0],u=De[1],D.active||B("walk")}else w==="walk"&&C((Math.cos(f)*ee+Math.sin(f)*pe)*W,(Math.cos(f)*pe-Math.sin(f)*ee)*W);let ae=J.distanceTo(o),me=G?Math.min(1,ae/(1.28*G)):0;g+=Math.PI*1.85*me*G;let ce=ci(t,o);o.y=(ce?.floor??0)+t.eye,ae&&r(o,ce,ae),b=V?He.damp(b,me,11,G):0}let Re=Math.sin(g)*b;e.position.copy(o),e.position.x+=.005*Re*Math.cos(f),e.position.z-=.005*Re*Math.sin(f),e.position.y+=.015*b*Math.sin(2*g);let N=w==="free"&&!T&&!d?1-Math.exp(-12*G):1,te=f-e.rotation.y;e.rotation.set(He.lerp(e.rotation.x,u,N),e.rotation.y+Math.atan2(Math.sin(te),Math.cos(te))*N,.0035*Re,"YXZ"),e.fov!==U&&(e.fov=He.damp(e.fov,U,12,G),Math.abs(e.fov-U)<.001&&(e.fov=U),e.updateProjectionMatrix()),e.updateMatrixWorld()}function X({position:G,yaw:oe,pitch:ee}){let pe=new z(...G),Re=o.distanceTo(pe),N=!m&&Re<2.6&&ci(t,o)===ci(t,pe);for(let J=.05;N&&J<Re;J+=.05)N=A(o.clone().lerp(pe,J/Re));let te=w;if(!N){L(G,oe,ee),e.rotation.set(ee,oe,0,"YXZ"),te==="free"&&B("free");return}H(),c.clear(),b=0,T={from:o.clone(),to:pe,yaw:f,pitch:u,endPitch:ee,delta:Math.atan2(Math.sin(oe-f),Math.cos(oe-f)),t:0}}function L(G,oe=0,ee=0){B("walk"),T=null,o.fromArray(G),f=oe,u=ee,m=d=null,b=0,c.clear()}return{keys:c,turn:Se,zoom:k,viewpoint:X,get fov(){return U},get bob(){return V},set bob(G){V=G,G||(b=0)},get sensitivity(){return se},get standing(){return d?.target===null},set sensitivity(G){se=G},move:C,allowed:A,clearSwing:Pe,sit:Y,update:ue,pos:o,place:L,get mode(){return w},get touring(){return w==="tour"},setMode:B,interrupt:H,onDoor(G){I=G},get pitch(){return u},get yaw(){return f},get seat(){return m},get moving(){return!!d}}}var Ip=new Uint16Array(32);for(let i=0;i<32;i++)for(let e=0;e<5;e++)Ip[i]|=(i>>e&1)<<3*e;var Pp=()=>new Promise(requestAnimationFrame);async function Ah(i,e,t=i.geometry){let n=t.attributes.position,r=t.index;t.boundingBox||t.computeBoundingBox();let s=(r?.count??n.count)/3,a={mesh:i,box:t.boundingBox,ix:r?.array,pos:n,order:null,tree:null,count:s};if(s<96)return a;let o=new z,c=t.boundingBox.getSize(new z),l=t.boundingBox.min,h=new Uint16Array(s),f=new Uint32Array(32768),u=new Uint32Array(s),p=(b,m,d)=>Ip[Math.min(31,Math.max(0,(b/3-m)*32/(d||1)|0))];for(let b=0;b<s;b++){let m=b*3,d=r?r.getX(m):m,v=r?r.getX(m+1):m+1,x=r?r.getX(m+2):m+2,_=p(n.getX(d)+n.getX(v)+n.getX(x),l.x,c.x)|p(n.getY(d)+n.getY(v)+n.getY(x),l.y,c.y)<<1|p(n.getZ(d)+n.getZ(v)+n.getZ(x),l.z,c.z)<<2;h[b]=_,f[_]++,!(b&2047)&&performance.now()>e.until&&(await Pp(),e.until=performance.now()+4)}for(let b=0,m=0;b<f.length;b++){let d=f[b];f[b]=m,m+=d}for(let b=0;b<s;b++)u[f[h[b]]++]=3*b;a.order=u;let g=[];for(let b=0;b<s;b+=32){let m=Math.min(b+32,s),d=new St;for(let v=b;v<m;v++)for(let x=0;x<3;x++){let _=u[v]+x;d.expandByPoint(o.fromBufferAttribute(n,r?r.getX(_):_))}g.push({box:d,start:b,end:m,children:null}),!(b&1023)&&performance.now()>e.until&&(await Pp(),e.until=performance.now()+4)}for(;g.length>1;){let b=[];for(let m=0;m<g.length;m+=8){let d=g.slice(m,m+8),v=new St;for(let x of d)v.union(x.box);b.push({box:v,start:0,end:0,children:d})}g=b}return a.tree=g[0],a}function Dp(i){let e=new pi,t=new We,n=new z,r=new z,s=new z,a=new z,o=new z,c={action:null,uv:new qe,point:new z,distance:1/0},l,h,f;function u(b,m){let{mesh:d,pos:v,ix:x,order:_,action:S}=h;for(let A=b;A<m;A++){let R=_?_[A]:3*A,C=x?x[R]:R,w=x?x[R+1]:R+1,M=x?x[R+2]:R+2;if(n.fromBufferAttribute(v,C),r.fromBufferAttribute(v,w),s.fromBufferAttribute(v,M),!e.intersectTriangle(n,r,s,d.material.side===ln,a))continue;let I=e.origin.distanceTo(a);if(!(I>=l)){if(f)return!0;if(l=c.distance=I,c.action=S,c.point.copy(a).applyMatrix4(d.matrixWorld),S.kind==="screen"){let T=d.geometry.attributes.uv;fi.getBarycoord(a,n,r,s,o),c.uv.set(T.getX(C)*o.x+T.getX(w)*o.y+T.getX(M)*o.z,T.getY(C)*o.x+T.getY(w)*o.y+T.getY(M)*o.z)}}}return!1}function p(b){if(!e.intersectsBox(b.box))return!1;if(!b.children)return u(b.start,b.end);for(let m=0;m<b.children.length;m++)if(p(b.children[m]))return!0;return!1}function g(b){for(let m=0;m<b.length;m++){h=b[m];let d=h.mesh;if(h.high?.pos===d.geometry.attributes.position&&(h=h.high),!!d.visible&&(h.action&&d.updateWorldMatrix(!0,!1),e.copy(i.ray).applyMatrix4(t.copy(d.matrixWorld).invert()),!!e.intersectsBox(h.box)&&(h.tree?p(h.tree):u(0,h.count))))return!0}return!1}return(b,m)=>{if(l=i.far,c.action=null,f=!1,g(b),!!c.action){f=!0,l-=.001;for(let d=0;d<m.length;d++){let v=m[d];if(i.ray.intersectsBox(v.bounds)&&g(v.fixed))return}return c}}}function Lp(i,e,t,n,r,s,a,o,c,l){let h=new Br;h.far=n.reach??3;let f=[],u=[],p=Dp(h),g=new qe,b=new z,m=new z,d=new z,v=[0,1,0],x=new WeakMap,_=!1,S,A;async function R(D,B){_=!1;let H=[];B.traverse(we=>{we.isMesh&&!we.userData.exterior&&!we.userData.glass&&H.push(we)});for(let we of[...n.props,...n.seats]){if(we.room!==D)continue;let ue=new wn;ue.position.fromArray(we.pivot??we.eye),e.add(ue);let X=[];if(e.traverse(G=>{G.userData.part===we.id&&X.push(G)}),!X.length)throw Error("Missing part "+we.id);for(let G of X)ue.attach(G);ue.userData.action=we;let L=we.defaultOpen?1:0;L&&(ue.rotation.y=we.angle),r.set(we.id,{group:ue,p:we,value:L,velocity:0,target:L,open:L})}e.updateMatrixWorld();let Y=[],se=new St,Se=new St,Pe={until:performance.now()+4};for(let we of H){let ue=we;for(;ue&&!ue.userData.action;)ue=ue.parent;let X=await Ah(we,Pe);if(x.set(we,X),ue){let L=X.action=ue.userData.action;if(f.push(X),!L.pickResult){let G=L.rooms?L.id.replace("Door"," door"):L.label?.toLowerCase();Object.defineProperty(L,"pickResult",{value:{...L,openLabel:"Open "+G,closeLabel:"Close "+G}})}}else Y.push(X),se.union(Se.copy(X.box).applyMatrix4(we.matrixWorld));performance.now()>Pe.until&&(await new Promise(requestAnimationFrame),Pe.until=performance.now()+4)}u.push({fixed:Y,bounds:se}),_=!1}async function C(D,B){let H={until:performance.now()+3};for(let Y=0;Y<D.length;Y++){let se=x.get(D[Y]);if(!se)continue;let Se=await Ah(D[Y],H,B[Y]);Se.action=se.action,se.high=Se}}function w(){_=!1,I=-1/0}function M(D=innerWidth/2,B=innerHeight/2){if(h.setFromCamera(g.set(D/innerWidth*2-1,1-B/innerHeight*2),t),_&&b.equals(h.ray.origin)&&m.equals(h.ray.direction))return S;_=!0,b.copy(h.ray.origin),m.copy(h.ray.direction);let H=p(f,u);if(!H)return S=void 0;let Y=H.action,se=Y.pickResult;if(se.kind==="screen"&&(se.uv=H.uv),se.kind==="piano"&&(se.hit=H.point),se.rooms||se.kind==="cabinet"||se.kind==="drawer"){let Se=se.rooms&&(!c.has(se.rooms[0])||!c.has(se.rooms[1]));se.label=Se?"Opening soon\u2026":r.get(se.id).target?se.closeLabel:se.openLabel}return S=se}let I=-1/0,T;function V(D,B){let H=performance.now();return H-I>=50&&(I=H,T=M(D,B)),T}function U(D,B=!1){if(!D)return;if(B||a.interrupt(),_=!1,D.kind==="screen")return l.interact(D.id,D.uv);if(D.kind==="piano"){let[Y,se]=D.keyRange,Se=60;if(D.hit&&D.hit.y<.79&&D.hit.y>.62){let Pe=He.clamp((D.hit.z-Y)/(se-Y)*52,0,51.99),we=Math.floor(Pe);if(Se=21+12*Math.floor(we/7)+[0,2,3,5,7,8,10][we%7],D.hit.y>.694){let ue=Math.round(Pe),X=[0,2,3,5,7,8,10][(ue+6)%7];ue>0&&ue<52&&![2,7].includes(X)&&(Se=22+12*Math.floor((ue-1)/7)+X)}}A?A(Se):o.piano(Se,.8);return}let H=r.get(D.id);if(D.eye)return a.sit(D);if(!D.rooms?.some(Y=>!c.has(Y))){if(D.kind==="player")return o.onMusicControl("toggle");D.fixture?s.toggle(D.fixture):H.target=1-H.target,o.onInteract(!H.target&&D.closeClip?D.closeClip:D.clip,H.group,D)}}function O(D){let B=!1;for(let H of r.values()){let{p:Y,group:se}=H;if(Y.eye||Y.kind==="player"&&!Y.speed)continue;Y.kind==="player"&&(H.target=Number(o.musicState().playing));let Se=H.value;if(Y.fixture&&(H.target=s.fixtures[Y.fixture].power.value),Y.kind==="motor"||Y.kind==="player")H.velocity=He.damp(H.velocity,H.target*Y.speed,H.target?3:1.5,D),Math.abs(H.velocity)<.001&&!H.target&&(H.velocity=0),H.value+=H.velocity*D,Y.kind==="motor"&&o.motor(Y,se,Math.abs(H.velocity/Y.speed));else{let Pe=Y.frequency??9,we=Math.exp(-Pe*D),ue=H.value-H.target,X=H.velocity+Pe*ue;H.value=He.clamp(H.target+(ue+X*D)*we,0,1),H.velocity=(H.velocity-Pe*X*D)*we,Math.abs(H.value-H.target)+Math.abs(H.velocity)<1e-4&&(H.value=H.target,H.velocity=0),Y.rooms&&!a.clearSwing(Y,Se,H.value,D)&&(H.value=Se,H.velocity=0,H.target||(H.target=1)),H.open=Math.sin(Math.min(Math.PI/2,Math.abs(H.value*(Y.angle??Math.PI/2))))}Math.abs(Se-H.value)<1e-7||(B=!0,Y.rooms&&o.onDoorAngle(Y.id,Y.angle*H.value),Y.displacement?se.position.fromArray(Y.pivot).addScaledVector(d.fromArray(Y.displacement),H.value):se.setRotationFromAxisAngle(d.fromArray(Y.axis??v),H.value*(Y.angle??1)),!H.velocity&&Se!==H.target&&o.onInteract(Y.stopClip,se,Y))}return B&&(_=!1),B}a.onDoor(U),i.addEventListener("wheel",D=>{a.mode==="free"&&(D.preventDefault(),a.zoom(D.deltaY))},{passive:!1});let k;return i.addEventListener("pointerdown",D=>{if(!(D.pointerType!=="mouse"||D.button!==0)){if(a.interrupt(),document.pointerLockElement===i)return U(M());k={x:D.clientX,y:D.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(D.pointerId)}}),i.addEventListener("pointermove",D=>{if(!k)return;let B=D.clientX-k.x,H=D.clientY-k.y;!k.moved&&Math.hypot(B,H)<5||(k.moved=!0,a.turn(B-k.dx,H-k.dy,.0028*a.fov/60),k.dx=B,k.dy=H)}),i.addEventListener("pointerup",D=>{if(!k||D.pointerType!=="mouse"||D.button!==0)return;let B=!k.moved&&Math.hypot(D.clientX-k.x,D.clientY-k.y)<5;if(k=null,!B)return;let H=M(D.clientX,D.clientY);H?U(H):a.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{k=null}),i.addEventListener("pointercancel",()=>{k=null}),document.addEventListener("pointerlockchange",()=>{k=null}),{register:R,indexHigh:C,invalidatePick:w,activate:U,pick:M,hover:V,update:O,onPiano(D){A=D}}}function bv(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let r=n.shift(),s=t.get(r);for(let{p:a,open:o}of i.values()){if(!a.rooms?.includes(r))continue;let c=a.rooms.find(u=>u!==r),l=s.hops+1,h=l===1?o:.2*(s.through+o)+.6*s.through*o,f=l===1?.3+.38*o:(.18+.24*h)*.6**(l-2);f>(t.get(c)?.gain??0)&&(t.set(c,{gain:f,through:h,hops:l}),n.push(c))}}return t}function Up(i,e,t){let{clips:n,ir:r,stride:s,player:a,playlist:o}=i.audio,c=i.props.find(j=>j.kind==="piano"),l=i.props.find(j=>j.id==="vinyl"),h={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},f=.8,u=.72,p=1,g=i.audio.ambience?.accents,b=[],m=[],d,v,x,_=0,S=new Map,A=new Map,R=new Set,C=new Map,w=[],M=[],I=new z(...i.start),T,V,U,O,k,D,B,H,Y,se,Se=ci(i,I).irSends,Pe=0,we=!1,ue=0,X=i.time,L=i.audio.musicVolume,G=0,oe=!1,ee=0,pe=0,Re,N;function te(){for(;Pe<(t?2:4)&&w.length;){let{url:j,request:ne,buf:_e,resolve:ge,reject:Oe}=w.shift();if(S.get(j)!==ne){ge();continue}Pe++,new Promise((Te,Ze)=>T.decodeAudioData(_e.slice(0),Te,Ze)).then(ge,Oe).finally(()=>{Pe--,te()})}}function J(j,ne=!0){if(!S.has(j)){let _e=fetch(j).then(ge=>{if(!ge.ok)throw Error(ge.statusText);return ge.arrayBuffer()}).then(ge=>new Promise((Oe,Te)=>{let Ze={url:j,request:_e,buf:ge,resolve:Oe,reject:Te};ne?w.unshift(Ze):w.push(Ze),te()})).catch(ge=>{S.get(j)===_e&&(M.push(j+": "+ge),S.delete(j))});S.set(j,_e)}return S.get(j)}function W(){!document.hidden&&["suspended","interrupted"].includes(T.state)&&T.resume().catch(()=>{})}function ae(j){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!B&&["touchstart","touchend","click"].includes(j.type))try{B=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),B.setAttribute("playsinline",""),B.play()?.catch(()=>{B=null})}catch{}if(T?.state!=="running")try{let ne=window.AudioContext||window.webkitAudioContext;T??=new ne({latencyHint:"interactive"}),T.resume().catch(()=>{});let _e=T.createBufferSource();if(_e.buffer=T.createBuffer(1,1,T.sampleRate),_e.connect(T.destination),_e.start(),V)return;T.addEventListener("statechange",W),document.addEventListener("visibilitychange",W),V=T.createGain(),V.gain.value=we?0:u,d=T.createGain(),d.gain.value=p,d.connect(V),U=T.createAnalyser(),V.connect(U).connect(T.destination),O=T.createConvolver(),O.connect(V),k=T.createBiquadFilter(),k.type="lowpass",k.frequency.value=4500,k.connect(O),D=T.createDelay(.1),D.delayTime.value=.018;let ge=T.createBiquadFilter();ge.type="highshelf",ge.frequency.value=3800,ge.gain.value=-3,D.connect(ge).connect(O),J(r).then(Oe=>{Oe&&(O.buffer=Oe)});for(let[Oe,Te]of Object.entries(n))Te.forEach((Ze,je)=>J(Ze,je<2&&["wood","tile","rug","hammer"].includes(Oe)));E()}catch(ne){M.push(String(ne))}}for(let j of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(j,ae,{capture:!0,passive:!0});let me=new z,ce=new z,De=new z;function it(j,ne=!1){let{group:_e,anchor:ge,pan:Oe,lp:Te,hp:Ze,level:je,foot:ft,key:Mt,send:wt}=j,jt=_e?_e.localToWorld(me.copy(ge)):ge,Dt=ft?Y:j.room??ci(i,jt)?.id;H??=bv(e,Y);let{gain:Tt,through:Pt,hops:Yt}=H.get(Dt)??{gain:.12,through:0,hops:2},Qt=I.distanceTo(jt),Cn=He.clamp((Qt-1)/4.5,0,1),pn=T.currentTime;Oe.positionX.value=jt.x,Oe.positionY.value=jt.y,Oe.positionZ.value=jt.z;let $n=Yt===0?18e3-6e3*Cn:Yt===1?900+3300*Pt:520+1080*Pt,xr=Yt===0?32+38*Cn:Yt===1?65+10*Cn+10*(1-Pt):105+10*Cn+15*(1-Pt),vr=Tt*j.volume;if(j.platter&&($n=Math.min($n,670)),j.window&&($n=Yt?420+240*Pt:1050-300*Cn,j.trim.gain.setTargetAtTime(Mt==="exterior_day"?1-X:X,pn,.15)),j.detail&&(vr*=1-He.smoothstep(Qt,.6,2.5)),j.music){let na=Math.min(.56,.34+.18*Math.min(1,Qt/5.5)+.14*(1-Tt));wt.gain.setTargetAtTime(na,pn,.08)}ne&&!j.window&&!j.music&&!j.detail&&(ft||(Te.frequency.value=$n),Ze.frequency.value=xr,je.gain.value=vr),ft||Te.frequency.setTargetAtTime($n,pn,.08),Ze.frequency.setTargetAtTime(xr,pn,.08),je.gain.setTargetAtTime(vr,pn,j.window?.15:j.detail?.045:.08)}async function re(j,ne,_e,ge={}){if(!V)return;let{loop:Oe=!1,foot:Te=!1,volume:Ze=.5}=ge,je=ge.music?[o[G].url]:ge.piano?n.hammer:n[j];if(!je?.length)return;let ft=Math.floor(Math.random()*je.length);A.get(j)===ft&&(ft=(ft+1)%je.length),A.set(j,ft);let Mt=ge.buffer??await J(je[ft]);if(!Mt||ge.id!=null&&ge.id!==ee)return;let wt=T.createBufferSource(),jt=T.createBiquadFilter(),Dt=T.createBiquadFilter(),Tt=T.createPanner(),Pt=T.createGain(),Yt=T.createGain();wt.buffer=Mt,wt.loop=Oe,ge.platter&&(wt.playbackRate.value=.18,wt.playbackRate.setTargetAtTime(.47,T.currentTime,.18)),Te&&(wt.playbackRate.value=.96+.08*Math.random()),jt.type="lowpass",jt.frequency.value=ge.window?1050:Te?j==="rug"?170:j==="tile"?470:220:18e3,jt.Q.value=Te?.6:.707,Dt.type="highpass",Dt.frequency.value=32,Tt.panningModel="HRTF",Tt.distanceModel="inverse",Tt.refDistance=ge.detail?.35:1.1,Tt.rolloffFactor=1.3;let Qt=!ge.window&&!ge.detail&&!ge.music&&!ge.piano;Yt.gain.value=Qt?Se[Te?0:1]:ge.detail?.04:ge.piano?.29:.34,Pt.gain.value=Oe||ge.music?0:Ze;let Cn=T.createGain();Cn.gain.value=ge.window?0:ge.music?L/f:1,wt.connect(Cn).connect(Dt).connect(jt).connect(Pt).connect(Tt),Tt.connect(ge.window?d:V),ge.window||Tt.connect(Yt).connect(Qt?k:ge.music?D:O);let pn={...ge,contact:Qt,trim:Cn,source:wt,pan:Tt,lp:jt,hp:Dt,level:Pt,group:ne,anchor:_e,foot:Te,volume:Ze,key:j,send:Yt,started:T.currentTime};return it(pn,!0),R.add(pn),wt.onended=()=>{R.delete(pn),Tt.disconnect(),Yt.disconnect(),Re===pn&&(Re=null,Z("next"))},wt.start(0,(ge.offset??0)%Mt.duration),pn}async function E(){if(g)for(let Oe of n[g.clip])J(Oe).then(Te=>{Te&&m.push(Te)});let j=0;for(let Oe of i.rooms)for(let Te of Oe.windows){let Ze=new z(...Te.center),je={loop:!0,window:!0,volume:.105,room:Oe.id,offset:j++*3.71};re("exterior_day",null,Ze,je).then(ft=>{ft&&g&&b.push(ft.hp)}),re("exterior_night",null,Ze,je)}let ne=await J(n.room_tone[0]);if(!ne)return;let _e=T.createGain(),ge=T.createBufferSource();_e.gain.value=0,ge.buffer=ne,ge.loop=!0,ge.connect(_e).connect(d),ge.start(),_e.gain.setTargetAtTime(.032,T.currentTime,.15)}function y(){return 1-He.smoothstep(X,g.fadeStart,g.fadeEnd)}function F(){if(!b.length||!m.length||!y())return;let j=T.currentTime;if(x??=j+9+Math.random()*9,j<x||v)return;x=null;let ne=T.createBufferSource();ne.buffer=m[_++%m.length],v=T.createGain(),v.gain.value=y(),ne.connect(v).connect(b[Math.floor(Math.random()*b.length)]),ne.onended=()=>{v.disconnect(),v=null},ne.start()}function $(j){j&&(R.delete(j),j.platter&&j.source.playbackRate.setTargetAtTime(.1,T.currentTime,.22),j.level.gain.setTargetAtTime(0,T.currentTime,j.platter?.135:.025),j.source.stop(T.currentTime+(j.platter?.81:.15)))}async function Z(j){if(!V||!o.length)return;let ne=++ee;if(j==="toggle"?(oe=!oe,Re&&(pe=T.currentTime-Re.started+Re.offset)):(S.delete(o[G].url),G=Number.isInteger(j)?j:(G+(j==="next"?1:-1)+o.length)%o.length,oe=!0,pe=0),$(Re),$(N),Re=N=null,!oe)return;let _e=new z(...a.position),ge=await re("music",null,_e,{id:ne,music:!0,offset:pe,volume:.68,room:a.room});if(ee!==ne||(Re=ge,oe=!!ge,!oe))return;let Oe=l?new z(...l.pivot):_e,Te=await re(a.motor,null,Oe,{id:ne,detail:!0,platter:!0,loop:!0,volume:.11,room:a.room});ee===ne&&(N=Te)}function K(j){L=He.clamp(j,0,1),Re?.trim.gain.setTargetAtTime(L/f,T.currentTime,.04)}function Me(j){p=He.clamp(j,0,1),d?.gain.setTargetAtTime(p,T.currentTime,.04)}function fe(j){u=He.clamp(j,0,1),we||V?.gain.setTargetAtTime(u,T.currentTime,.025)}function be(){return we=!we,V?.gain.setTargetAtTime(we?0:u,T.currentTime,.025),we}function ye(j,ne,_e){if(ue+=_e,ue<s||!ne)return;ue%=s;let Oe=ne.zones?.find(Te=>Rp([j.x,j.z],Te.polygon))?.surface??ne.surface;re(Oe,null,new z(j.x,(ne.floor??0)+.04,j.z),{foot:!0,volume:Oe==="rug"?.112:.158})}function de(j,ne,_e){if(!j)return;let ge=_e.eye?[0,-.61,0]:_e.kind==="cabinet"?[.21,.21,0]:[0,0,0];return re(j,ne,new z(..._e.anchor??ge),{room:_e.room,volume:h[j]})}let ve=new Map;async function Fe(j,ne=.8){if(!V||!c||!Number.isFinite(j)||!(ne>0))return;j=He.clamp(Math.round(j),21,108);let _e=await J(n.hammer[0]);if(!_e)return;let ge=ve.get(j);if(!ge){let je=440*2**((j-69)/12),ft=He.clamp(2.65*(261.63/je)**.3,.92,3.7);ge=T.createBuffer(1,Math.ceil(24e3*ft),24e3);let Mt=_e.getChannelData(0),wt=ge.getChannelData(0),jt=_e.sampleRate*je/(24e3*466.65);for(let Pt=0;Pt<wt.length&&Pt*jt<Mt.length-1;Pt++){let Yt=Pt*jt,Qt=Math.floor(Yt);wt[Pt]=.76*He.lerp(Mt[Qt],Mt[Qt+1],Yt-Qt)*Math.exp(-3*Pt/24e3)}let Dt=j>38?[[1,.71],[1.0014,.35]]:[[1,1]],Tt=[.122,.067,.041,.028,.014,.0085,.003,.0015];for(let[Pt,Yt]of Dt)for(let[Qt,Cn]of Tt.entries()){let pn=je*Pt*(Qt+1)*Math.sqrt(1+24e-5*Qt*(Qt+2));if(pn>24e3*.44)break;let $n=Math.exp(-(5.9+Qt*1.15)/wt.length),xr=2*Math.PI*pn/24e3,vr=2*$n*Math.cos(xr),na=$n*$n,ia=0,P=-Cn*Yt*Math.sin(xr);for(let Q=0;Q<wt.length;Q++){let le=vr*ia-na*P;wt[Q]+=le*Math.min(1,Q/260,(wt.length-Q)/900),P=ia,ia=le}}ve.size>=24&&ve.delete(ve.keys().next().value),ve.set(j,ge)}let Oe=[...R].filter(Ze=>Ze.piano);Oe.length>=12&&$(Oe[0]);let Te=new z(...c.pivot);return Te.z=He.lerp(...c.keyRange,(j-21)/87),re("piano",null,Te,{piano:!0,buffer:ge,room:c.room,volume:Math.min(1,ne)**1.3*.76})}function Ue(j,ne,_e){if(!j.loop||!V)return;!C.has(j.id)&&_e>.01&&(C.set(j.id,null),re(j.loop,ne,new z(...j.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:j.room}).then(Oe=>C.set(j.id,Oe)));let ge=C.get(j.id);ge&&(ge.source.playbackRate.setTargetAtTime(.4+.6*_e,T.currentTime,.07),ge.volume=_e*.45,_e===0&&($(ge),C.delete(j.id)))}function Ee(j,ne){H=null}function Xe(j){if(X=j,g&&!y()&&(x=null),v){let ne=v.gain;ne.cancelScheduledValues(T.currentTime),ne.setValueAtTime(ne.value,T.currentTime),ne.linearRampToValueAtTime(y(),T.currentTime+.04)}}function q(j){I.copy(j.position);let ne=ci(i,I),_e=ne?.id??Y;if(ne&&_e!==Y){Se=ne.irSends;for(let Oe of R)Oe.contact&&Oe.send.gain.setTargetAtTime(Se[Oe.foot?0:1],T.currentTime,.08)}if((_e!==Y||e.size!==se)&&(Y=_e,se=e.size,H=null),!V)return;g&&F(),j.getWorldDirection(ce),De.copy(j.up).applyQuaternion(j.quaternion);let ge=T.listener;ge.positionX.value=I.x,ge.positionY.value=I.y,ge.positionZ.value=I.z,ge.forwardX.value=ce.x,ge.forwardY.value=ce.y,ge.forwardZ.value=ce.z,ge.upX.value=De.x,ge.upY.value=De.y,ge.upZ.value=De.z;for(let Oe of R)it(Oe)}let xe;function Ae(){return(!xe||G!==xe.track||oe!==xe.playing||u!==xe.volume||L!==xe.musicVolume||p!==xe.ambienceVolume||we!==xe.muted)&&(xe={track:G,playing:oe,volume:u,musicVolume:L,ambienceVolume:p,muted:we}),xe}function Le(){let j=new Float32Array(U?.fftSize??1);return U?.getFloatTimeDomainData(j),{...Ae(),musicGain:Re?.trim.gain.value??0,irLoaded:!!O?.buffer,errors:M,context:T?.state??"inactive",masterGain:V?.gain.value??(we?0:u),rms:Math.sqrt(j.reduce((ne,_e)=>ne+_e*_e,0)/j.length),voices:[...R].map(ne=>({low:ne.lp.frequency.value,high:ne.hp.frequency.value,position:["X","Y","Z"].map(_e=>ne.pan["position"+_e].value),gain:ne.level.gain.value*(ne.window?ne.trim.gain.value:1),send:ne.window?0:ne.send.gain.value,foot:ne.foot,key:ne.key}))}}return{masterNode:()=>V,getAnalyser:()=>U,onMute:be,onInteract:de,motor:Ue,onStep:ye,onTimeChange:Xe,onDoorAngle:Ee,setVolume:fe,setAmbienceVolume:Me,onMusicVolume:K,onMusicControl:Z,musicState:Ae,update:q,state:Le,play:re,piano:Fe}}function Fp(i,e,t,n){let r=i("keysPad"),s=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],a="AWSEDFTGYHUJK",o=[],c=60,l=g=>s[g%12]+(Math.floor(g/12)-1);function h(){r.hidden=!0,document.body.classList.remove("piano")}function f(g){c=Math.max(24,Math.min(96,g)),i("note").value=l(c),o.forEach((b,m)=>b.setAttribute("aria-label",l(c+m)))}function u(g){r.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),r.hidden=!1,f(12*Math.floor(g/12))),i("note").value=l(g),e.piano(g,.8),n.notifyPianoNote(g,.8);let b=o[g-c];b&&(b.classList.add("pressed"),clearTimeout(b.timer),b.timer=setTimeout(()=>b.classList.remove("pressed"),170))}let p=0;for(let[g,b]of[...a].entries()){let m=document.createElement("button");m.innerHTML="<span>"+b+"</span>",s[g%12].includes("\u266F")?(m.className="sharp",m.style.left=100*p/8+"%"):p++,m.onpointerdown=d=>{d.preventDefault(),u(c+g)},m.onclick=d=>{!d.detail&&!d.pointerType&&u(c+g)},i("octave").append(m),o.push(m)}return i("up").onclick=()=>f(c+12),i("down").onclick=()=>f(c-12),i("closePiano").onclick=h,addEventListener("keydown",g=>{if(document.querySelector("dialog[open]")||r.hidden||g.altKey||g.ctrlKey||g.metaKey)return;if(g.code==="Escape")return g.preventDefault(),h();if(!g.code.startsWith("Key"))return;let b=a.indexOf(g.code.slice(3));b<0||(g.preventDefault(),g.repeat||u(c+b))},!0),{play:u,hide:h}}var ze=i=>document.getElementById(i),ea=(i,e)=>ze(i).setAttribute("aria-pressed",e);function io(i,e){let t=ze(i);t.hidden!==e&&(t.hidden=e)}function Eh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,ze(i).append(n),n}var Np;function ro(i){let e=ze("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(Np),Np=setTimeout(()=>e.hidden=!0,1500)}function xv(i,e){let t=Array.from(document.querySelectorAll("#time button"),d=>d.title);t.forEach((d,v)=>Eh("moods",d,()=>c(v)));let n=ze("scrub"),r=document.querySelectorAll("#moods button,#time button"),s=document.createElement("input");Object.assign(s,{type:"range",min:0,max:1,step:.001,value:i});let a,o;function c(d){e(),o={from:+s.value,to:d/2,elapsed:0}}function l(d){let v=(o?.to??+s.value)*2,x=((d>0?Math.floor(v):Math.ceil(v))+d+3)%3;c(x),ro(t[x])}function h(d){o=null,e(),s.value=d}function f(d){if(o){o.elapsed+=d;let v=Math.min(1,o.elapsed/.65);s.value=o.from+(o.to-o.from)*v*v*(3-2*v),v===1&&(o=null)}m()}let u=ze("time"),p=Array.from(u.querySelectorAll("button")),g=null;p.forEach((d,v)=>{d.onclick=x=>{x.detail||c(v)}});let b=d=>{let v=ze("rail").getBoundingClientRect();h(Math.max(0,Math.min(1,(d.clientX-v.left)/v.width)))};u.onpointerdown=d=>{if(g||d.button!==0)return;let v=p.indexOf(d.target.closest("button"));g={id:d.pointerId,x:d.clientX,stop:v},u.setPointerCapture(d.pointerId),v<0&&b(d)},u.onpointermove=d=>{g?.id===d.pointerId&&(g.stop>=0&&Math.abs(d.clientX-g.x)<5||(g.stop=-1,b(d)))},u.onpointerup=d=>{g?.id===d.pointerId&&(g.stop>=0?c(g.stop):b(d),g=null)},u.onpointercancel=u.onlostpointercapture=d=>{g?.id===d.pointerId&&(g=null)},n.onkeydown=d=>{let v={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[d.key];v&&(d.preventDefault(),d.stopPropagation(),h(Math.max(0,Math.min(1,+s.value+v))))};function m(){a!==s.value&&(a=s.value,n.setAttribute("aria-valuenow",a),ze("thumb").style.setProperty("--position",a*100+"%"),r.forEach((d,v)=>d.setAttribute("aria-pressed",Math.abs(+a-v%3/2)<.01)))}return m(),{slider:s,update:f,step:l,set:h}}function Op(i,e,t,n){let r=e.isTouchDevice;document.body.classList.toggle("touch",r),ze("touch").hidden=!r,ze("keys").hidden=r;let s=ze("settings"),a={},o=xv(i.time,()=>{for(let ue of Object.values(a))ue.override=null}),c=ze("playlist"),l=ze("musicTrack"),h=t.musicState(),f=[0,0],u,p,g,b;function m(ue){c.inert=!ue,ze("playlistToggle").setAttribute("aria-expanded",ue),ue&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}ze("playlistToggle").onclick=()=>m(c.inert),document.addEventListener("pointerdown",ue=>{!c.inert&&!ue.target.closest("#nowPlaying")&&m(!1)},!0),i.audio.playlist.forEach(({title:ue},X)=>{l.add(new Option(ue)),Eh("playlist",ue,()=>{t.onMusicControl(X),m(!1),ze("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let ue of document.querySelectorAll("[data-music]"))ue.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(ue.dataset.music)+1]);ze("playlistToggle").title=r?"":"J / K \xB7 Prev / Next \xB7 N Next",ze("quickMute").onclick=()=>t.onMute(),ze("flash").onclick=ze("light").onclick=()=>{n.visible=!n.visible,ea("flash",n.visible),ea("light",n.visible),ro(n.visible?"Flashlight on":"Flashlight off")},ea("flash",!1),ea("light",!1);function d(ue,X,L,G,oe,ee=1,pe=.01,Re=0){let N=document.createElement("label");N.className="row",N.htmlFor=X,N.textContent=L;let te=document.createElement("input");if(te.id=X,ze(ue).append(N),typeof G=="boolean")te.type="checkbox",te.checked=G,te.onchange=()=>oe(te.checked),N.append(te);else{let J=document.createElement("output");J.id=X+"Out",N.append(J),Object.assign(te,{type:"range",min:Re,max:ee,step:pe,value:G});let W=()=>{J.value=X==="grain"?Number(te.value).toFixed(3):Math.round(100*te.value)+"%"};te.oninput=()=>{W(),oe(+te.value)},W(),ze(ue).append(te)}}let v=e.settings;d("adjust","exposure","Exposure",v.exposureScale.value,ue=>v.exposureScale.value=ue,2,.01,.45),d("adjust","vignette","Vignette",v.vignette.value,ue=>v.vignette.value=ue),d("adjust","grain","Film Grain",v.grain.value,ue=>v.grain.value=ue,.05,.001),d("adjust","gtao","Contact AO",v.gtao,ue=>v.gtao=ue),d("adjust","bloom","Bloom",v.bloom,ue=>v.bloom=ue),d("adjust","treeLights","Christmas Tree",!1,ue=>a.xmas.override=Number(ue)),d("input","bob","Head Bob",!0,ue=>u.bob=ue),d("input","sensitivity",r?"Look Sensitivity":"Mouse Sensitivity",1,ue=>u.sensitivity=ue,1.65,.05,.35),d("input","volume","Sound Volume",h.volume,t.setVolume),d("input","musicVolume","Music Volume",h.musicVolume,ue=>{ze("pillVolume").value=ue,t.onMusicVolume(ue)}),d("input","ambienceVolume","Ambience",h.ambienceVolume,t.setAmbienceVolume),d("input","mute","Mute",h.muted,t.onMute),ze("pillVolume").value=h.musicVolume,ze("pillVolume").oninput=ue=>{ze("musicVolume").value=ue.target.value,ze("musicVolume").oninput()},ze("quality").onchange=ue=>{e.setQuality(ue.target.value),ze("gtao").checked=v.gtao,ze("bloom").checked=v.bloom};let x=ze("room");function _(){s.close(),ze("touch").before(ze("quick")),ze("menu").setAttribute("aria-expanded",!1),x.focus()}function S(){if(s.open)return _();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),m(!1),b=null,s.prepend(ze("quick")),s.showModal(),ze("sheet").scrollTop=0,ze("menu").setAttribute("aria-expanded",!0)}ze("menu").onclick=S,s.oncancel=ue=>{ue.preventDefault(),_()},s.onclick=ue=>{ue.target===s&&_()};let A=["walk","free","tour"],{living:R,gallery:C,kitchen:w,bedroom:M,office:I}=i.qa.views,T={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},V=[R,C,w,T,M,I],U=-1;function O(){return b&&!document.pointerLockElement?g.pick(...b):g.pick()}function k(ue,X,L,G){a=L.fixtures,g=X,u=ue,p=Fp(ze,t,u,G),g.onPiano(p.play);function oe(ee){p.hide(),U=-1,u.setMode(ee),_(),ee==="walk"&&!r&&x.requestPointerLock?.()?.catch(()=>{}),ro({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[ee])}for(let ee of A)ze(ee).onclick=()=>oe(ee);ze("resume").onclick=()=>oe("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((ee,pe)=>{let Re=Eh("views",ee,()=>{p.hide(),u.setMode("free"),i.prioritize?.(i.rooms[Math.max(0,pe-1)].id),u.viewpoint(V[pe]),U=pe,_()});Re.disabled=!0}),ze("stand").onclick=()=>u.sit(null),ze("interact").onclick=()=>g.activate(g.pick()),x.addEventListener("pointermove",ee=>{b=!r&&!ee.buttons&&!document.pointerLockElement?f:null,f[0]=ee.clientX,f[1]=ee.clientY,ee.buttons&&(U=-1)}),x.addEventListener("pointerleave",()=>{b=null}),document.addEventListener("pointerlockchange",()=>{b=null}),addEventListener("keydown",ee=>{if(!(ee.defaultPrevented||ee.repeat||ee.altKey||ee.metaKey||ee.ctrlKey)){if(ee.code==="Escape"){ee.preventDefault(),c.inert?s.open?_():document.pointerLockElement?document.exitPointerLock():u.touring?u.interrupt():S():(m(!1),ze("playlistToggle").focus());return}ee.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(ee.code)&&ze("flash").click(),!s.open&&(ee.key==="?"&&S(),ee.code==="KeyH"&&document.body.classList.toggle("nohud"),ee.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(ee.code)&&t.onMusicControl("next"),(ee.code==="KeyQ"||ee.code==="KeyE")&&o.step(ee.code==="KeyE"?1:-1),ee.code==="KeyT"&&oe(u.touring?"free":"tour"),/^Digit[1-6]$/.test(ee.code)&&!document.pointerLockElement&&ze("views").children[Number(ee.key)-1]?.click(),ee.code==="KeyF"&&(u.seat?u.sit(null):g.activate(O())))}})}let D={},B,H,Y,se,Se;function Pe(ue){let{track:X,playing:L,muted:G}=ue;X!==D.track&&(ze("piece").textContent=i.audio.playlist[X].title,D.track!==void 0&&ro(ze("piece").textContent),l.selectedIndex=X,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[X].setAttribute("aria-current","true")),L!==D.playing&&(ze("playMusic").textContent=L?"\u275A\u275A":"\u25B6",ze("playMusic").setAttribute("aria-label",L?"Pause music":"Play music")),G!==D.muted&&(D.muted!==void 0&&ro(G?"Muted":"Unmuted"),ze("mute").checked=G,ea("quickMute",G),ze("quickMute").title=G?"Unmute":"Mute",ze("quickMute").setAttribute("aria-label",ze("quickMute").title)),D=ue;let oe=v.status;if(se!==oe&&(ze("qualityStatus").textContent=se=oe,ze("gtao").checked=v.gtao,ze("bloom").checked=v.bloom),!u)return;!ze("keysPad").hidden&&ci(i,u.pos)?.id!==i.rooms[2].id&&p.hide();let ee=i.getLightState().tree;ze("treeLights").checked!==ee&&(ze("treeLights").checked=ee);let{mode:pe,seat:Re,moving:N}=u,te=!!document.pointerLockElement,J=!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(io("touch",!r||J),io("keys",r||J||u.touring),pe!==B&&(B=pe,A.forEach(me=>ea(me,pe===me)),ze("joystick").hidden=pe!=="walk"),U!==Se&&(Se=U,Array.from(ze("views").children).forEach((me,ce)=>me.setAttribute("aria-pressed",ce===U))),J){we(null),io("reticle",!0);return}let W=!N&&!u.touring&&(r||te||b)?b&&!te?g.hover(b[0],b[1]):g.hover():null;we(Re&&W?.kind!=="screen"?null:W),io("reticle",!te&&!(r&&pe==="walk")),io("stand",!Re||N);let ae=Re?N?u.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(pe==="free"?"Drag to look":te?"ESC Cursor":"Click room to look"):pe==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":te?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";ae!==H&&(ze("keys").textContent=H=ae)}function we(ue){let X=b&&ue?"pointer":"";ze("room").style.cursor!==X&&(ze("room").style.cursor=X);let L=ue?.eye?"Sit on "+ue.label.split(" \xB7 ").at(-1):ue?.label??"",G=ze(r?"interact":"action");if(L!==Y&&(Y=L,G.hidden=!L,G.textContent=r?L.split(" \xB7 ")[0]:"Click / F \xB7 "+L),!L||r)return;let oe=b?.[0]??innerWidth/2,ee=b?.[1]??innerHeight/2,pe=G.offsetWidth/2+4;G.style.left=Math.max(pe,Math.min(innerWidth-pe,oe))+"px",G.style.top=ee+(ee>innerHeight-55?-42:18)+"px"}return{connect:k,sync:Pe,update:o.update,setTime:o.set,slider:o.slider,clearFocus(){b=null,p.hide(),we(null),m(!1)}}}function kp(i,e,t,n){let r=document.getElementById("joystick"),s=document.getElementById("nub"),a={x:0,z:0,reset:l};if(n){for(let u of["gesturestart","gesturechange","gestureend"])document.addEventListener(u,p=>p.preventDefault(),{passive:!1});for(let u of document.querySelectorAll("button:not(#playlist button,#octave button)"))u.onpointerup=p=>{p.pointerType==="touch"&&!p.isPrimary&&document.elementFromPoint(p.clientX,p.clientY)?.closest("button")===u&&u.click()}}let o=null,c=null;function l(){o=null,c=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform="")}function h(u,p,g,b){!r||!s||(r.classList.add("active"),r.style.transform=`translate3d(${u-r.offsetWidth/2}px,${p-r.offsetHeight/2}px,0)`,s.style.transform=`translate3d(${g}px,${b}px,0)`)}i.addEventListener("pointerdown",u=>{if(u.pointerType!=="touch")return;let p=i.getBoundingClientRect(),g=Math.min(p.width,p.height),b=u.clientX-p.left<p.width*.5;if(b&&e.mode!=="free"&&!o){let m=Math.max(40,Math.min(78,g*.14));o={id:u.pointerId,x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,time:u.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(u.pointerId),r.style.setProperty("--diameter",2*m+"px"),h(o.x,o.y,0,0),u.preventDefault();return}(!b||e.mode==="free")&&!c&&(c={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,g)},i.setPointerCapture(u.pointerId),u.preventDefault())}),i.addEventListener("pointermove",u=>{if(o&&u.pointerId===o.id){let p=u.clientX-o.x,g=u.clientY-o.y,b=Math.hypot(p,g);o.distanceMoved+=Math.hypot(u.clientX-o.startX,u.clientY-o.startY),o.startX=u.clientX,o.startY=u.clientY;let m=Math.min(1,Math.max(0,(b/o.radius-.085)/.915)),d=p/(b||1),v=g/(b||1);a.x=m*d,a.z=m*v,b>o.radius&&(o.x=u.clientX-d*o.radius,o.y=u.clientY-v*o.radius);let x=Math.min(b,o.radius);h(o.x,o.y,d*x,v*x);return}if(c&&u.pointerId===c.id){let p=u.clientX-c.x,g=u.clientY-c.y;c.x=u.clientX,c.y=u.clientY,c.distanceMoved+=Math.hypot(p,g),Math.abs(p)<=160&&Math.abs(g)<=160&&(p||g)&&e.turn(p*c.scale,g*c.scale)}});function f(u){if(o&&u.pointerId===o.id){let p=u.type==="pointerup"&&o.distanceMoved<12&&u.timeStamp-o.time<300;o=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform=""),p&&t&&t.activate(t.pick(u.clientX,u.clientY));return}if(c&&u.pointerId===c.id){let p=u.type==="pointerup"&&c.distanceMoved<12&&u.timeStamp-c.time<300;c=null,p&&t&&t.activate(t.pick(u.clientX,u.clientY))}}return i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),i.addEventListener("lostpointercapture",u=>{(o?.id===u.pointerId||c?.id===u.pointerId)&&f(u)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),a}var ta=i=>document.getElementById(i);function ns(i){ta("progress").textContent="Loading NYC Apartment... "+i+"%",ta("bar").style.width=i+"%"}ns(5);var ot=await(await fetch("./showcase_manifest.json?v=25")).json(),li=document.querySelector("canvas"),wi=new Ir,yt=new Bt(68,1,.1,115),Gt=wp(li,yt,ot);li.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});li.addEventListener("webglcontextrestored",()=>location.reload());var es=new Or(16774109,14,14,.46,.65);es.visible=!1;es.target.position.z=-1;yt.add(es,es.target);wi.add(yt);var Ti=new Map,ui=Up(ot,Ti,Gt.isTouchDevice);ot.audio.ambienceVolume!=null&&ui.setAmbienceVolume(ot.audio.ambienceVolume);var ts=Op(ot,Gt,ui,es);ts.sync(ui.musicState());ns(15);ot.exterior=lp({isTouch:Gt.isTouchDevice});wi.add(ot.exterior.group);var Yi=await Tp(wi,Gt,ot,Ti),ao=ts.slider,Ph=Yi.fixtures.xmas,Rh={},vv=Object.values(Yi.fixtures);function _v(i){return i.override===0}ot.getLightState=()=>(Rh.tree=(Ph.override??Ph.power.value)>=.1,Rh.mode=+ao.value<.25?0:+ao.value<.75?1:vv.every(_v)?3:2,Rh);var $r,so;function jp(){return{position:yt.position.clone(),rotation:yt.quaternion.clone(),near:yt.near}}var Xi=ap({scene:wi,camera:yt,gl:Gt.gl,cfg:ot,sound:ui,onTvModeChange:Gt.setTvOn,onFocusChange(i){$r={start:i?jp():so,near:i?null:yt.near,elapsed:0},br.keys.clear(),Nh.reset(),ts.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||li.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){Ph.override=t?1:0;return}ts.setTime(e),!n&&e===1&&Object.values(Yi.fixtures).forEach(r=>r.override=0)}});addEventListener("pagehide",i=>{i.persisted||(Xi.dispose(),Gt.disposePanels(),ot.exterior.dispose())});var Ih,ji=new Set,Yp=new Map,br=Cp(li,yt,ot,Ti,ui.onStep,ui.onInteract,ji),is=Lp(li,wi,yt,ot,Ti,Yi,br,ui,ji,Xi);ts.connect(br,is,Yi,Xi);var Nh=kp(li,br,is,Gt.isTouchDevice);Xc.setURLModifier(i=>i.startsWith("assets/nyc_")&&!i.includes("?")?i+"?v=25":i);var Jn=Nd(ot,Ti);ot.openDoor=i=>Ti.get(i)?.value>.005;var qi=bp(ot,Gt,yt,is,Jn);async function Kp(i){let{scene:e,parser:t}=await qi.low[ot.rooms.indexOf(i)];return qi.low[ot.rooms.indexOf(i)]=null,qi.bind(i.id,e),i===al&&ns(50),await Yi.patch(i,e,t),await Gt.gl.compileAsync(e,yt,wi),e}async function Zp(i){let e=await(ol.get(i)??Kp(i));Yp.set(i.id,e),wi.add(e),Xi.bindRoom(i.id,e),await is.register(i.id,e),i===al&&(e.traverse(n=>{n.userData.surrounds&&(Ih=n)}),wi.attach(Ih)),ji.add(i.id);let t=ot.rooms.indexOf(i);ta("views").children[t?t+1:0].disabled=!1,t||(ta("views").children[1].disabled=!1),Gt.gl.shadowMap.needsUpdate=!0}var[al,...Bp]=ot.rooms;ns(25);var ol=new Map;if(!Gt.isTouchDevice)for(let i of ot.rooms)ol.set(i,Kp(i));await Zp(al);ol.delete(al);var yv=qi.entry();ns(90);var zp=!1,Ch=0,Vp;function oo(i){ts.update(i);let e=+ao.value;Vp!==e&&(ui.onTimeChange(e),Vp=e),Yi.update(e,i);let t=is.update(i);if(Ch+=i,(t!==zp||t&&Ch>=.1)&&(Gt.gl.shadowMap.needsUpdate=!0,Ch=0),zp=t,!Xi.isFocused()&&!document.querySelector("dialog[open]")&&br.update(i,Nh),Xi.update(i,e),$r?.start){let n=$r.start;$r.elapsed+=i;let r=He.smoothstep($r.elapsed,0,.32);yt.position.lerp(n.position,1-r),yt.quaternion.slerp(n.rotation,1-r),yt.near=He.lerp(n.near,$r.near??yt.near,r),yt.updateProjectionMatrix(),yt.updateMatrixWorld(),r===1&&($r=null)}Xi.isFocused()&&(so??=jp(),so.position.copy(yt.position),so.rotation.copy(yt.quaternion),so.near=yt.near),ui.update(yt),ts.sync(ui.musicState())}var rl=location.search==="?qa",Mv=Array.from({length:1<<ot.rooms.length},(i,e)=>new Set(ot.rooms.filter(t=>e&Jn.bits.get(t.id)).map(t=>t.id))),Dh=Object.values(Yi.fixtures),Hp=new Float64Array(Dh.length),Gp=new Float64Array(Jn.doors.length),Lh=0,Wp,Xp,qp,Uh,Fh;ot.reflectionState=0;function Sv(){let i=+ao.value,e=Wp!==es.visible||Xp!==i||qp!==ji.size;Wp=es.visible,Xp=i,qp=ji.size;for(let t=0;t<Dh.length;t++){let n=Math.round(Dh[t].power.value*1e4);Hp[t]!==n&&(e=!0,Hp[t]=n)}for(let t=0;t<Jn.doors.length;t++){let n=Math.round(Ti.get(Jn.doors[t].id).value*1e4);Gp[t]!==n&&(e=!0,Gp[t]=n)}e&&ot.reflectionState++}function sl(i,e,t=!0){Ih.visible=t;for(let n=0;n<ot.rooms.length;n++){let r=Yp.get(ot.rooms[n].id);r&&(r.visible=!!(i&1<<n))}for(let n of Ti.values()){let r=n.p;n.group.visible=!!(i&Jn.bits.get(r.room))||!!(r.rooms&&(t||i&Jn.bits.get(r.rooms[1])))}ot.exterior.group.visible=e}function wv(){sl(Lh,Uh,Fh)}ot.mirrorLOD=qi;ot.reflectRooms=(i,e,t)=>(sl(Jn.mask(i,e,t),!1),wv);function Qr(){let i=br.seat?.room??ci(ot,yt.position)?.id??Jn.closest(yt.position);yt.updateMatrixWorld();let e=Jn.mask(yt,i);qi.select(i,e),ot.visibleRooms=Mv[e],Uh=Jn.exterior(e),Fh=Jn.surrounds(e),sl(e,Uh,Fh),Xi.paintVisible(),Lh!==e&&(Gt.gl.shadowMap.needsUpdate=!0),Lh=e,Sv();let t=Gt.gl.toneMappingExposure;Gt.gl.toneMappingExposure=t*Gt.settings.exposureScale.value;try{Gt.render(wi,i)}finally{Gt.gl.toneMappingExposure=t,sl(-1,!0)}}var il=performance.now();function Jp(i){!rl&&ji.size===ot.rooms.length&&Gt.monitor(i-il),oo(Math.min(.08,(i-il)/1e3)),il=i,!rl&&!document.hidden&&ji.size===ot.rooms.length&&Qr(),requestAnimationFrame(Jp)}Jp(il);rl&&(Qr(),window.entryCheck={cfg:ot,player:br,resident:ji,parts:Ti,actions:is,update:oo,draw:Qr});for(let[i,e]of Bp.entries())await Zp(e),ol.delete(e),ns(90+Math.round(10*(i+1)/Bp.length));await yv;oo(0);Qr();ns(100);ta("loader").remove();ta("nowPlaying").hidden=!1;ot.streamReady=!0;window.demo={lodState:qi.state,lodPasses:qi.passes};qi.stream();rl&&(oo(0),Qr(),window.demo={...window.demo,cfg:ot,scene:wi,camera:yt,screens:Xi,view:Gt,resident:ji,player:br,parts:Ti,lights:Yi,actions:is,sound:ui,slider:ao,update:oo,draw:Qr,input:Nh,luminance(){Qr();let i=Gt.gl.getContext(),e=new Uint8Array(li.width*li.height*4);i.readPixels(0,0,li.width,li.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
