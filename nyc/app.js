var Df=0,su=1,Lf=2;var au=1,ic=2,Ri=3,mn=0,gn=1,Nt=2,fn=0,Lr=1,qr=2,ou=3,cu=4,rc=5,jn=100,Ff=101,Uf=102,Nf=103,kf=104,Xr=200,Of=201,Bf=202,zf=203,zo=204,Vo=205,Ga=206,Vf=207,Ha=208,Gf=209,Hf=210,Wf=211,qf=212,Xf=213,jf=214,sc=0,ac=1,oc=2,Fr=3,cc=4,lc=5,uc=6,hc=7,lu=0,Yf=1,Kf=2,Zi=0,Jf=1,Zf=2,$f=3,Qf=4,ed=5,fc=6,td=7,jl="attached",nd="detached",uu=300,jr=301,Yr=302,dc=303,pc=304,Wa=306,Mn=1e3,ni=1001,Ts=1002,en=1003,mc=1004;var Kr=1005;var St=1006,Bs=1007;var jt=1008;var Yn=1009,hu=1010,fu=1011,zs=1012,gc=1013,pr=1014,dn=1015,Xt=1016,bc=1017,vc=1018,mr=1020,du=35902,pu=35899,mu=1021,gu=1022,Fn=1023,As=1026,gr=1027,br=1028,xc=1029,qa=1030,yc=1031;var _c=1033,Xa=33776,ja=33777,Ya=33778,Ka=33779,Mc=35840,Sc=35841,wc=35842,Tc=35843,Ac=36196,Ec=37492,Rc=37496,Cc=37808,Pc=37809,Ic=37810,Dc=37811,Lc=37812,Fc=37813,Uc=37814,Nc=37815,kc=37816,Oc=37817,Bc=37818,zc=37819,Vc=37820,Gc=37821,Vs=36492,Hc=36494,Wc=36495,qc=36283,Xc=36284,jc=36285,Yc=36286;var Ur=2300,Nr=2301,Bo=2302,Yl=2400,Kl=2401,Jl=2402,id=2500;var bu=0,Ja=1,Gs=2,rd=3200,sd=3201;var Kc=0,ad=1,$i="",Ft="srgb",on="srgb-linear",va="linear",wt="srgb";var Dr=7680;var Zl=519,od=512,cd=513,ld=514,vu=515,ud=516,hd=517,fd=518,dd=519,Go=35044;var xu="300 es",hi=2e3,xa=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,ga=Math.PI/180,kr=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function Am(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Em(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function Rm(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function Cm(i,e=1){return e-Math.abs(yu(i,e*2)-e)}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lm(i,e){return i+Math.random()*(e-i)}function Fm(i){return i*(.5-Math.random())}function Um(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(i){return i*ga}function km(i){return i*kr}function Om(i){return(i&i-1)===0&&i!==0}function Bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),h=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ue={DEG2RAD:ga,RAD2DEG:kr,generateUUID:fi,clamp:ot,euclideanModulo:yu,mapLinear:Am,inverseLerp:Em,lerp:ba,damp:Rm,pingpong:Cm,smoothstep:Pm,smootherstep:Im,randInt:Dm,randFloat:Lm,randFloatSpread:Fm,seededRandom:Um,degToRad:Nm,radToDeg:km,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:zm,setQuaternionFromProperEuler:Vm,normalize:Mt,denormalize:ui},et=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[a+0],d=s[a+1],g=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(f!==b||c!==h||l!==d||u!==g){let m=1-o,p=c*h+l*d+u*g+f*b,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),P=Math.atan2(w,p*x);m=Math.sin(m*P)/w,o=Math.sin(o*P)/w}let y=o*x;if(c=c*m+h*y,l=l*m+d*y,u=u*m+g*y,f=f*m+b*y,m===1-o){let w=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=w,l*=w,u*=w,f*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a],h=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-o*d,e[t+2]=l*g+u*d+o*h-c*f,e[t+3]=u*g-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),f=o(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=r+c*f+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new H,Yh=new It,st=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],b=r[0],m=r[3],p=r[6],x=r[1],v=r[4],y=r[7],w=r[2],P=r[5],_=r[8];return s[0]=a*b+o*x+c*w,s[3]=a*m+o*v+c*P,s[6]=a*p+o*y+c*_,s[1]=l*b+u*x+f*w,s[4]=l*m+u*v+f*P,s[7]=l*p+u*y+f*_,s[2]=h*b+d*x+g*w,s[5]=h*m+d*v+g*P,s[8]=h*p+d*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*s,d=l*s-a*c,g=t*f+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(r*l-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=h*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new st;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=Es("canvas");return i.style.display="block",i}var Kh={};function Rs(i){i in Kh||(Kh[i]=!0,console.warn(i))}function md(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Jh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=ws(r.r),r.g=ws(r.g),r.b=ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?va:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:va,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ft=Gm();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Es("canvas")),us.width=e.width,us.height=e.height;let r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,Cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ml(r[a].image)):s.push(Ml(r[a]))}else s=Ml(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,Sl=new H,tn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,r=ni,s=St,a=jt,o=Fn,c=Yn,l=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=fi(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=uu;tn.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,w=(p+1)/2,P=(u+h)/4,_=(f+b)/4,R=(g+m)/4;return v>y&&v>w?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=P/n,s=_/n):y>w?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=P/r,s=R/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=_/s,r=R/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-b)/x,this.z=(h-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new tn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ps=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),go.subVectors(this.max,ca),hs.subVectors(e.a,ca),fs.subVectors(e.b,ca),ds.subVectors(e.c,ca),ir.subVectors(fs,hs),rr.subVectors(ds,fs),Rr.subVectors(hs,ds);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Rr.z,Rr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Rr.z,0,-Rr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Rr.y,Rr.x,0];return!wl(t,hs,fs,ds,go)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,hs,fs,ds,go))?!1:(bo.crossVectors(ir,rr),t=[bo.x,bo.y,bo.z],wl(t,hs,fs,ds,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new H,new H,new H,new H,new H,new H,new H,new H],oi=new H,mo=new dt,hs=new H,fs=new H,ds=new H,ir=new H,rr=new H,Rr=new H,ca=new H,go=new H,bo=new H,Cr=new H;function wl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Cr.fromArray(i,s);let o=r.x*Math.abs(Cr.x)+r.y*Math.abs(Cr.y)+r.z*Math.abs(Cr.z),c=e.dot(Cr),l=t.dot(Cr),u=n.dot(Cr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var qm=new dt,la=new H,Tl=new H,Sn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(la,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Tl)),this.expandByPoint(la.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new H,Al=new H,vo=new H,sr=new H,El=new H,xo=new H,Rl=new H,wi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Al.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(Al);let s=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=sr.dot(this.direction),c=-sr.dot(vo),l=sr.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*c-o,h=a*o-c,g=s*u,f>=0)if(h>=-g)if(h<=g){let b=1/u;f*=b,h*=b,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Al).addScaledVector(vo,h),d}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),r=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,r,s){El.subVectors(t,e),xo.subVectors(n,e),Rl.crossVectors(El,xo);let a=this.direction.dot(Rl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sr.subVectors(this.origin,e);let c=o*this.direction.dot(xo.crossVectors(sr,xo));if(c<0)return null;let l=o*this.direction.dot(El.cross(sr));if(l<0||c+l>a)return null;let u=-o*sr.dot(Rl);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,r,s,a,o,c,l,u,f,h,d,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,f,h,d,g,b,m)}set(e,t,n,r,s,a,o,c,l,u,f,h,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,b=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,g=l*u,b=l*f;t[0]=h+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,g=l*u,b=l*f;t[0]=h-b*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,b=o*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+b,t[1]=c*f,t[5]=b*l+h,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-b*f}else if(e.order==="XZY"){let h=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+b,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,jm)}lookAt(e,t,n){let r=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ar.crossVectors(n,qn),ar.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ar.crossVectors(n,qn)),ar.normalize(),yo.crossVectors(qn,ar),r[0]=ar.x,r[4]=yo.x,r[8]=qn.x,r[1]=ar.y,r[5]=yo.y,r[9]=qn.y,r[2]=ar.z,r[6]=yo.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],v=n[7],y=n[11],w=n[15],P=r[0],_=r[4],R=r[8],S=r[12],T=r[1],E=r[5],I=r[9],F=r[13],C=r[2],j=r[6],G=r[10],L=r[14],D=r[3],O=r[7],B=r[11],q=r[15];return s[0]=a*P+o*T+c*C+l*D,s[4]=a*_+o*E+c*j+l*O,s[8]=a*R+o*I+c*G+l*B,s[12]=a*S+o*F+c*L+l*q,s[1]=u*P+f*T+h*C+d*D,s[5]=u*_+f*E+h*j+d*O,s[9]=u*R+f*I+h*G+d*B,s[13]=u*S+f*F+h*L+d*q,s[2]=g*P+b*T+m*C+p*D,s[6]=g*_+b*E+m*j+p*O,s[10]=g*R+b*I+m*G+p*B,s[14]=g*S+b*F+m*L+p*q,s[3]=x*P+v*T+y*C+w*D,s[7]=x*_+v*E+y*j+w*O,s[11]=x*R+v*I+y*G+w*B,s[15]=x*S+v*F+y*L+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*o*h+n*l*h+r*o*d-n*c*d)+b*(+t*c*d-t*l*h+s*a*h-r*a*d+r*l*u-s*c*u)+m*(+t*l*f-t*o*d-s*a*f+n*a*d+s*o*u-n*l*u)+p*(-r*o*u-t*c*f+t*o*h+r*a*f-n*a*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=f*m*l-b*h*l+b*c*d-o*m*d-f*c*p+o*h*p,v=g*h*l-u*m*l-g*c*d+a*m*d+u*c*p-a*h*p,y=u*b*l-g*f*l+g*o*d-a*b*d-u*o*p+a*f*p,w=g*f*c-u*b*c-g*o*h+a*b*h+u*o*m-a*f*m,P=t*x+n*v+r*y+s*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/P;return e[0]=x*_,e[1]=(b*h*s-f*m*s-b*r*d+n*m*d+f*r*p-n*h*p)*_,e[2]=(o*m*s-b*c*s+b*r*l-n*m*l-o*r*p+n*c*p)*_,e[3]=(f*c*s-o*h*s-f*r*l+n*h*l+o*r*d-n*c*d)*_,e[4]=v*_,e[5]=(u*m*s-g*h*s+g*r*d-t*m*d-u*r*p+t*h*p)*_,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*_,e[7]=(a*h*s-u*c*s+u*r*l-t*h*l-a*r*d+t*c*d)*_,e[8]=y*_,e[9]=(g*f*s-u*b*s-g*n*d+t*b*d+u*n*p-t*f*p)*_,e[10]=(a*b*s-g*o*s+g*n*l-t*b*l-a*n*p+t*o*p)*_,e[11]=(u*o*s-a*f*s-u*n*l+t*f*l+a*n*d-t*o*d)*_,e[12]=w*_,e[13]=(u*b*r-g*f*r+g*n*h-t*b*h-u*n*m+t*f*m)*_,e[14]=(g*o*r-a*b*r-g*n*c+t*b*c+a*n*m-t*o*m)*_,e[15]=(a*f*r-u*o*r+u*n*c-t*f*c-a*n*h+t*o*h)*_,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,f=o+o,h=s*l,d=s*u,g=s*f,b=a*u,m=a*f,p=o*f,x=c*l,v=c*u,y=c*f,w=n.x,P=n.y,_=n.z;return r[0]=(1-(b+p))*w,r[1]=(d+y)*w,r[2]=(g-v)*w,r[3]=0,r[4]=(d-y)*P,r[5]=(1-(h+p))*P,r[6]=(m+x)*P,r[7]=0,r[8]=(g+v)*_,r[9]=(m-x)*_,r[10]=(1-(h+b))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ps.set(r[0],r[1],r[2]).length(),a=ps.set(r[4],r[5],r[6]).length(),o=ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let l=1/s,u=1/a,f=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,t.setFromRotationMatrix(ci),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=hi,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===hi)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===xa)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=hi,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===hi)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===xa)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new H,ci=new Ye,Xm=new H(0,0,0),jm=new H(1,1,1),ar=new H,yo=new H,qn=new H,$h=new Ye,Qh=new It,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,ef=new H,ms=new It,Ni=new Ye,_o=new H,ua=new H,Km=new H,Jm=new It,tf=new H(1,0,0),nf=new H(0,1,0),rf=new H(0,0,1),sf={type:"added"},Zm={type:"removed"},gs={type:"childadded",child:null},Cl={type:"childremoved",child:null},zt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new wn,n=new It,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new st}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_o.copy(e):_o.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ua,_o,this.up):Ni.lookAt(_o,ua,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Ni),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};zt.DEFAULT_UP=new H(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new H,ki=new H,Pl=new H,Oi=new H,bs=new H,vs=new H,af=new H,Il=new H,Dl=new H,Ll=new H,Fl=new vt,Ul=new vt,Nl=new vt,Mi=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){li.subVectors(r,t),ki.subVectors(n,t),Pl.subVectors(e,t);let a=li.dot(li),o=li.dot(ki),c=li.dot(Pl),l=ki.dot(ki),u=ki.dot(Pl),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Fl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Fl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Ul,s.y),a.addScaledVector(Nl,s.z),a}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),ki.subVectors(e,t),li.cross(ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;bs.subVectors(r,n),vs.subVectors(s,n),Il.subVectors(e,n);let c=bs.dot(Il),l=vs.dot(Il);if(c<=0&&l<=0)return t.copy(n);Dl.subVectors(e,r);let u=bs.dot(Dl),f=vs.dot(Dl);if(u>=0&&f<=u)return t.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(bs,a);Ll.subVectors(e,s);let d=bs.dot(Ll),g=vs.dot(Ll);if(g>=0&&d<=g)return t.copy(s);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(vs,o);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return af.subVectors(s,r),o=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(af,o);let p=1/(m+b+h);return a=b*p,o=h*p,t.copy(n).addScaledVector(bs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=yu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=kl(a,s,e+1/3),this.g=kl(a,s,e),this.b=kl(a,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ft.workingToColorSpace(_n.copy(this),e),Math.round(ot(_n.r*255,0,255))*65536+Math.round(ot(_n.g*255,0,255))*256+Math.round(ot(_n.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Ft){ft.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(Mo);let n=ba(or.h,Mo.h,t),r=ba(or.s,Mo.s,t),s=ba(or.l,Mo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ze;ze.NAMES=gd;var $m=0,Ln=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Lr,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zi=Qm();function Qm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function e0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),zi.floatView[0]=i;let e=zi.uint32View[0],t=e>>23&511;return zi.baseTable[t]+((e&8388607)>>zi.shiftTable[t])}function t0(i){let e=i>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[e]+(i&1023)]+zi.exponentTable[e],zi.floatView[0]}var lr=class{static toHalfFloat(e){return e0(e)}static fromHalfFloat(e){return t0(e)}},Qt=new H,So=new et,n0=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Go&&(e.usage=this.usage),e}};var _a=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},i0=0,ei=new Ye,Ol=new zt,xs=new H,Xn=new dt,ha=new dt,hn=new H,qt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Ma:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Xn.min,ha.min),Xn.expandByPoint(hn),hn.addVectors(Xn.max,ha.max),Xn.expandByPoint(hn)):(Xn.expandByPoint(ha.min),Xn.expandByPoint(ha.max))}Xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)hn.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(e,l),hn.add(xs)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new H,c[R]=new H;let l=new H,u=new H,f=new H,h=new et,d=new et,g=new et,b=new H,m=new H;function p(R,S,T){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,T),h.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,T),u.sub(l),f.sub(l),d.sub(h),g.sub(h);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),o[R].add(b),o[S].add(b),o[T].add(b),c[R].add(m),c[S].add(m),c[T].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,S=x.length;R<S;++R){let T=x[R],E=T.start,I=T.count;for(let F=E,C=E+I;F<C;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new H,y=new H,w=new H,P=new H;function _(R){w.fromBufferAttribute(r,R),P.copy(w);let S=o[R];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(P,S);let E=y.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,E)}for(let R=0,S=x.length;R<S;++R){let T=x[R],E=T.start,I=T.count;for(let F=E,C=E+I;F<C;F+=3)_(e.getX(F+0)),_(e.getX(F+1)),_(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new H,s=new H,a=new H,o=new H,c=new H,l=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new At(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new Ye,Pr=new wi,wo=new Sn,cf=new H,To=new H,Ao=new H,Eo=new H,Bl=new H,Ro=new H,lf=new H,Co=new H,gt=class extends zt{constructor(e=new qt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],f=s[c];u!==0&&(Bl.fromBufferAttribute(f,e),a?Ro.addScaledVector(Bl,u):Ro.addScaledVector(Bl.sub(t),u))}t.add(Ro)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(wo.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(wo,cf)===null||Pr.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(of.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=v;y<w;y+=3){let P=o.getX(y),_=o.getX(y+1),R=o.getX(y+2);r=Po(this,p,e,n,l,u,f,P,_,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);r=Po(this,a,e,n,l,u,f,x,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=v;y<w;y+=3){let P=y,_=y+1,R=y+2;r=Po(this,p,e,n,l,u,f,P,_,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=m,v=m+1,y=m+2;r=Po(this,a,e,n,l,u,f,x,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function r0(i,e,t,n,r,s,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===mn,o),c===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Co);return l<t.near||l>t.far?null:{distance:l,point:Co.clone(),object:i}}function Po(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,To),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Eo);let u=r0(i,e,t,n,To,Ao,Eo,lf);if(u){let f=new H;Mi.getBarycoord(lf,To,Ao,Eo,f),r&&(u.uv=Mi.getInterpolatedAttribute(r,o,c,l,f,new et)),s&&(u.uv1=Mi.getInterpolatedAttribute(s,o,c,l,f,new et)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,c,l,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new H,materialIndex:0};Mi.getNormal(To,Ao,Eo,h.normal),u.face=h,u.barycoord=f}return u}var di=class i extends qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(f,2));function g(b,m,p,x,v,y,w,P,_,R,S){let T=y/_,E=w/R,I=y/2,F=w/2,C=P/2,j=_+1,G=R+1,L=0,D=0,O=new H;for(let B=0;B<G;B++){let q=B*E-F;for(let fe=0;fe<j;fe++){let Ae=fe*T-I;O[b]=Ae*x,O[m]=q*v,O[p]=C,l.push(O.x,O.y,O.z),O[b]=0,O[m]=0,O[p]=P>0?1:-1,u.push(O.x,O.y,O.z),f.push(fe/_),f.push(1-B/R),L+=1}}for(let B=0;B<R;B++)for(let q=0;q<_;q++){let fe=h+q+j*B,Ae=h+q+j*(B+1),Pe=h+(q+1)+j*(B+1),de=h+(q+1)+j*B;c.push(fe,Ae,de),c.push(Ae,Pe,de),D+=6}o.addGroup(d,D,S),d+=D,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Jr(i[t]);for(let r in n)e[r]=n[r]}return e}function s0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var vr={clone:Jr,merge:En},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new H,uf=new et,hf=new et,Wt=class extends Sa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,uf,hf),t.subVectors(hf,uf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,_s=1,qo=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(ys,_s,e,t);r.layers=this.layers,this.add(r);let s=new Wt(ys,_s,e,t);s.layers=this.layers,this.add(s);let a=new Wt(ys,_s,e,t);a.layers=this.layers,this.add(a);let o=new Wt(ys,_s,e,t);o.layers=this.layers,this.add(o);let c=new Wt(ys,_s,e,t);c.layers=this.layers,this.add(c);let l=new Wt(ys,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wa=class extends tn{constructor(e=[],t=jr,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new di(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:fn});s.uniforms.tEquirect.value=t;let a=new gt(r,s),o=t.minFilter;return t.minFilter===jt&&(t.minFilter=St),new qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},pn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Or=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Go,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new H,hr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ff=new H,df=new vt,pf=new vt,l0=new H,mf=new Ye,Io=new H,zl=new Sn,gf=new Ye,Vl=new wi,Ta=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jl,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(r),e.ray.intersectsSphere(zl)!==!1&&(gf.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&Vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;df.fromBufferAttribute(r.attributes.skinIndex,e),pf.fromBufferAttribute(r.attributes.skinWeight,e),ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=pf.getComponent(s);if(a!==0){let o=df.getComponent(s);mf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(l0.copy(ff).applyMatrix4(mf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends tn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=en,u=en,f,h){super(null,a,o,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new Ye,u0=new Ye,Aa=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:u0;bf.multiplyMatrices(o,t[s]),bf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kn(t,e,e,Fn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Ls),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},fr=class extends At{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new Ye,vf=new Ye,Do=[],xf=new dt,h0=new Ye,fa=new gt,da=new Sn,Hi=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,h0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),xf.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),da.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),e.ray.intersectsSphere(da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),vf.multiplyMatrices(n,Ms),fa.matrixWorld=vf,fa.raycast(e,Do);for(let a=0,o=Do.length;a<o;a++){let c=Do[a];c.instanceId=s,c.object=this,t.push(c)}Do.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(r*this.count),r,this.count,br,dn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new H,f0=new H,d0=new st,ti=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gl.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),r=this.coplanarPoint(Gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ir=new Sn,p0=new et(.5,.5),Lo=new H,On=class{constructor(e=new ti,t=new ti,n=new ti,r=new ti,s=new ti,a=new ti){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],b=s[9],m=s[10],p=s[11],x=s[12],v=s[13],y=s[14],w=s[15];if(r[0].setComponents(l-a,d-u,p-g,w-x).normalize(),r[1].setComponents(l+a,d+u,p+g,w+x).normalize(),r[2].setComponents(l+o,d+f,p+b,w+v).normalize(),r[3].setComponents(l-o,d-f,p-b,w-v).normalize(),n)r[4].setComponents(c,h,m,y).normalize(),r[5].setComponents(l-c,d-h,p-m,w-y).normalize();else if(r[4].setComponents(l-c,d-h,p-m,w-y).normalize(),t===hi)r[5].setComponents(l+c,d+h,p+m,w+y).normalize();else if(t===xa)r[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){Ir.center.set(0,0,0);let t=p0.distanceTo(e.center);return Ir.radius=.7071067811865476+t,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Lo.x=r.normal.x>0?e.max.x:e.min.x,Lo.y=r.normal.y>0?e.max.y:e.min.y,Lo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jo=new H,Yo=new H,yf=new Ye,pa=new wi,Fo=new Sn,Hl=new H,_f=new H,Br=class extends zt{constructor(e=new qt,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)jo.fromBufferAttribute(t,r-1),Yo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=jo.distanceTo(Yo);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Fo.radius+=s,e.ray.intersectsSphere(Fo)===!1)return;yf.copy(r).invert(),pa.copy(e.ray).applyMatrix4(yf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=u.getX(b),x=u.getX(b+1),v=Uo(this,e,pa,c,p,x,b);v&&t.push(v)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(d),p=Uo(this,e,pa,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=Uo(this,e,pa,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Uo(this,e,pa,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Uo(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(jo.fromBufferAttribute(o,r),Yo.fromBufferAttribute(o,s),t.distanceSqToSegment(jo,Yo,Hl,_f)>n)return;Hl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:_f.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new H,Sf=new H,Ea=class extends Br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mf.fromBufferAttribute(t,r),Sf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Br{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new Ye,$l=new wi,No=new Sn,ko=new H,Ca=class extends zt{constructor(e=new qt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;wf.copy(r).invert(),$l.copy(e.ray).applyMatrix4(wf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=h,b=d;g<b;g++){let m=l.getX(g);ko.fromBufferAttribute(f,m),Tf(ko,m,c,r,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,b=d;g<b;g++)ko.fromBufferAttribute(f,g),Tf(ko,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Tf(i,e,t,n,r,s,a){let o=$l.distanceSqToPoint(i);if(o<t){let c=new H;$l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends tn{constructor(e,t,n,r,s,a,o,c,l,u,f,h){super(null,a,o,c,l,u,r,s,f,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ia=class extends tn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends tn{constructor(e,t,n=pr,r,s,a,o=en,c=en,l,u=As,f=1){if(u!==As&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Da=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var dr=class i extends qt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],g=0,b=[],m=n/2,p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2));function x(){let y=new H,w=new H,P=0,_=(t-e)/n;for(let R=0;R<=s;R++){let S=[],T=R/s,E=T*(t-e)+e;for(let I=0;I<=r;I++){let F=I/r,C=F*c+o,j=Math.sin(C),G=Math.cos(C);w.x=E*j,w.y=-T*n+m,w.z=E*G,f.push(w.x,w.y,w.z),y.set(j,_,G).normalize(),h.push(y.x,y.y,y.z),d.push(F,1-T),S.push(g++)}b.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){let T=b[S][R],E=b[S+1][R],I=b[S+1][R+1],F=b[S][R+1];(e>0||S!==0)&&(u.push(T,E,F),P+=3),(t>0||S!==s-1)&&(u.push(E,I,F),P+=3)}l.addGroup(p,P,0),p+=P}function v(y){let w=g,P=new et,_=new H,R=0,S=y===!0?e:t,T=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),g++;let E=g;for(let I=0;I<=r;I++){let C=I/r*c+o,j=Math.cos(C),G=Math.sin(C);_.x=S*G,_.y=m*T,_.z=S*j,f.push(_.x,_.y,_.z),h.push(0,T,0),P.x=j*.5+.5,P.y=G*.5*T+.5,d.push(P.x,P.y),g++}for(let I=0;I<r;I++){let F=w+I,C=E+I;y===!0?u.push(C,C+1,F):u.push(C+1,C,F),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},La=class i extends dr{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class i extends qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,f=e/o,h=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){let x=p*h-a;for(let v=0;v<l;v++){let y=v*f-s;g.push(y,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let v=x+l*p,y=x+l*(p+1),w=x+1+l*(p+1),P=x+1+l*p;d.push(v,y,P),d.push(y,w,P)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ns=class i extends qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new H,h=new H,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],v=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let P=w/t;f.x=-e*Math.cos(r+P*s)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(r+P*s)*Math.sin(a+v*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),m.push(P+y,1-v),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let v=u[p][x+1],y=u[p][x],w=u[p+1][x],P=u[p+1][x+1];(p!==0||a>0)&&d.push(v,y,P),(p!==n-1||c<Math.PI)&&d.push(y,w,P)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fa=class i extends qt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],u=new H,f=new H,h=new H;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let b=g/r*s,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let b=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,x=(r+1)*d+g;a.push(b,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pi=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ua=class extends Ln{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Ko=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function g0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Af(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function bd(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Wi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends Wi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:s=e,o=2*t-n;break;case Jl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,c=2*n-t;break;case Jl:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),b=g*g,m=b*g,p=-h*m+2*h*b-h*g,x=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*g+1,v=(-1-d)*m+(1.5+d)*b+.5*g,y=d*m-d*b;for(let w=0;w!==o;++w)s[w]=p*a[u+w]+x*a[l+w]+v*a[c+w]+y*a[f+w];return s}},$o=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*f+a[c+h]*u;return s}},Qo=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Nr:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&m0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[h+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Nr;var qi=class extends Bn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ur;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Na.prototype.ValueTypeName="color";var Ti=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Ti.prototype.ValueTypeName="number";var ec=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)It.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ai=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ur;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Ei.prototype.ValueTypeName="vector";var ka=class{constructor(e="",t=-1,n=[],r=id){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(v0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Bn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=g0(c);c=Af(c,1,u),l=Af(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Ti(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let f=u[1],h=r[f];h||(r[f]=h=[]),h.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,d,g,b){if(d.length!==0){let m=[],p=[];bd(d,m,p,g),m.length!==0&&b.push(new f(h,m,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let b=0;b<h[g].morphTargets.length;b++)d[h[g].morphTargets[b]]=-1;for(let b in d){let m=[],p=[];for(let x=0;x!==h[g].morphTargets.length;++x){let v=h[g];m.push(v.time),p.push(v.morphTarget===b?1:0)}r.push(new Ti(".morphTargetInfluence["+b+"]",m,p))}c=d.length*a}else{let d=".bones["+t[f].name+"]";n(Ei,d+".position",h,"pos",r),n(Ai,d+".quaternion",h,"rot",r),n(Ei,d+".scale",h,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return Na;case"quaternion":return Ai;case"bool":case"boolean":return qi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=b0(i.type);if(i.times===void 0){let t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tc=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jc=new tc,mi=class{constructor(e){this.manager=e!==void 0?e:Jc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Ql=class extends Error{constructor(e,t){super(e),this.response=t}},Vr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Si.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:r});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Bi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,b=0,m=new ReadableStream({start(p){x();function x(){f.read().then(({done:v,value:y})=>{if(v)p.close();else{b+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let P=0,_=u.length;P<_;P++){let R=u[P];R.onProgress&&R.onProgress(w)}p.enqueue(y),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Ql(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Si.add(`file:${e}`,l);let u=Bi[e];delete Bi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Bi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,ks=class extends mi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Ss.get(a);f===void 0&&(f=[],Ss.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=Es("img");function c(){u(),t&&t(this);let f=Ss.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Ss.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),Si.remove(`image:${e}`);let h=Ss.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}Ss.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Oa=class extends mi{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new kn,o=new Vr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:ni,a.wrapT=l.wrapT!==void 0?l.wrapT:ni,a.magFilter=l.magFilter!==void 0?l.magFilter:St,a.minFilter=l.minFilter!==void 0?l.minFilter:St,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=jt),l.mipmapCount===1&&(a.minFilter=St),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,r),a}},ji=class extends mi{constructor(e){super(e)}load(e,t,n,r){let s=new tn,a=new ks(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Os=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Wl=new Ye,Ef=new H,Rf=new H,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=class extends Ba{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=kr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Gr=class extends Os{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cf=new Ye,ma=new H,ql=new H,tu=class extends Ba{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ma.setFromMatrixPosition(e.matrixWorld),n.position.copy(ma),ql.copy(n.position),ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ql),n.updateMatrixWorld(),r.makeTranslation(-ma.x,-ma.y,-ma.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,n.coordinateSystem,n.reversedDepth)}},Yi=class extends Os{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ki=class extends Sa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Ba{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},za=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xl=new WeakMap,Va=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(Xl.has(a)===!0)r&&r(Xl.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Xl.set(c,l),Si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Su="\\[\\]\\.:\\/",x0=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",y0="[^"+Su.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",wu),M0=/(WCOD+)?/.source.replace("WCOD",y0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),T0=new RegExp("^"+_0+M0+S0+w0+"$"),A0=["material","materials","bones","map"],iu=class{constructor(e,t,n){let r=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(e){let t=T0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);A0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=iu;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var Pf=new Ye,Wr=class{constructor(e,t,n=0,r=1/0){this.ray=new wi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,n=[]){return ru(e,this,n,t),n.sort(If),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ru(e[r],this,n,t);return n.sort(If),n}};function If(i,e){return i.distance-e.distance}function ru(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)ru(s[a],e,t,!0)}}function Tu(i,e,t,n){let r=E0(n);switch(t){case mu:return i*e;case br:return i*e/r.components*r.byteLength;case xc:return i*e/r.components*r.byteLength;case qa:return i*e*2/r.components*r.byteLength;case yc:return i*e*2/r.components*r.byteLength;case gu:return i*e*3/r.components*r.byteLength;case Fn:return i*e*4/r.components*r.byteLength;case _c:return i*e*4/r.components*r.byteLength;case Xa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(i,8)*Math.max(e,8)/2;case Ac:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vs:case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E0(i){switch(i){case Yn:case hu:return{byteLength:1,components:1};case zs:case fu:case Xt:return{byteLength:2,components:1};case bc:case vc:return{byteLength:2,components:4};case pr:case gc:case dn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function C0(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++h,f[h]=b)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let b=f[d];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
\t
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Rg=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,N1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,tb=`#define TOON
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
}`,nb=`#define TOON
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
}`,ib=`uniform float size;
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
}`,rb=`uniform vec3 diffuse;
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
}`,sb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:D0,alphamap_pars_fragment:L0,alphatest_fragment:F0,alphatest_pars_fragment:U0,aomap_fragment:N0,aomap_pars_fragment:k0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:V0,bsdfs:G0,iridescence_fragment:H0,bumpmap_pars_fragment:W0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Y0,color_fragment:K0,color_pars_fragment:J0,color_pars_vertex:Z0,color_vertex:$0,common:Q0,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:rg,emissivemap_pars_fragment:sg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:ug,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:vg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:yg,lights_pars_begin:_g,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:kg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Gg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:qg,morphtarget_vertex:Xg,normal_fragment_begin:jg,normal_fragment_maps:Yg,normal_pars_fragment:Kg,normal_pars_vertex:Jg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:r1,premultiplied_alpha_fragment:s1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:c1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:f1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:b1,skinnormal_vertex:v1,specularmap_fragment:x1,specularmap_pars_fragment:y1,tonemapping_fragment:_1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:E1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:D1,cube_vert:L1,cube_frag:F1,depth_vert:U1,depth_frag:N1,distanceRGBA_vert:k1,distanceRGBA_frag:O1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:V1,linedashed_frag:G1,meshbasic_vert:H1,meshbasic_frag:W1,meshlambert_vert:q1,meshlambert_frag:X1,meshmatcap_vert:j1,meshmatcap_frag:Y1,meshnormal_vert:K1,meshnormal_frag:J1,meshphong_vert:Z1,meshphong_frag:$1,meshphysical_vert:Q1,meshphysical_frag:eb,meshtoon_vert:tb,meshtoon_frag:nb,points_vert:ib,points_frag:rb,shadow_vert:sb,shadow_frag:ab,sprite_vert:ob,sprite_frag:cb},Ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:En([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:En([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:En([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:En([Ve.points,Ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:En([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:En([Ve.common,Ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:En([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:En([Ve.sprite,Ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:En([Ve.common,Ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:En([Ve.lights,Ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Zc={r:0,b:0,g:0},Zr=new wn,lb=new Ye;function ub(i,e,t,n,r,s,a){let o=new ze(0),c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function b(v){let y=!1,w=g(v);w===null?p(o,c):w&&w.isColor&&(p(w,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Wa)?(u===void 0&&(u=new gt(new di(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Jr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,_,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zr.copy(y.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(Zr)),u.material.toneMapped=ft.getTransfer(w.colorSpace)!==wt,(f!==w||h!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new gt(new Tn(2,2),new yt({name:"BackgroundMaterial",uniforms:Jr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(w.colorSpace)!==wt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||h!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Zc,Mu(i)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,y,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:b,addToRenderList:m,dispose:x}}function hb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(T,E,I,F,C){let j=!1,G=f(F,I,E);s!==G&&(s=G,l(s.object)),j=d(T,F,I,C),j&&g(T,F,I,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(T,E,I,F),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,E,I){let F=I.wireframe===!0,C=n[T.id];C===void 0&&(C={},n[T.id]=C);let j=C[E.id];j===void 0&&(j={},C[E.id]=j);let G=j[F];return G===void 0&&(G=h(c()),j[F]=G),G}function h(T){let E=[],I=[],F=[];for(let C=0;C<t;C++)E[C]=0,I[C]=0,F[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:F,object:T,attributes:{},index:null}}function d(T,E,I,F){let C=s.attributes,j=E.attributes,G=0,L=I.getAttributes();for(let D in L)if(L[D].location>=0){let B=C[D],q=j[D];if(q===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(T,E,I,F){let C={},j=E.attributes,G=0,L=I.getAttributes();for(let D in L)if(L[D].location>=0){let B=j[D];B===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(B=T.instanceColor));let q={};q.attribute=B,B&&B.data&&(q.data=B.data),C[D]=q,G++}s.attributes=C,s.attributesNum=G,s.index=F}function b(){let T=s.newAttributes;for(let E=0,I=T.length;E<I;E++)T[E]=0}function m(T){p(T,0)}function p(T,E){let I=s.newAttributes,F=s.enabledAttributes,C=s.attributeDivisors;I[T]=1,F[T]===0&&(i.enableVertexAttribArray(T),F[T]=1),C[T]!==E&&(i.vertexAttribDivisor(T,E),C[T]=E)}function x(){let T=s.newAttributes,E=s.enabledAttributes;for(let I=0,F=E.length;I<F;I++)E[I]!==T[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function v(T,E,I,F,C,j,G){G===!0?i.vertexAttribIPointer(T,E,I,C,j):i.vertexAttribPointer(T,E,I,F,C,j)}function y(T,E,I,F){b();let C=F.attributes,j=I.getAttributes(),G=E.defaultAttributeValues;for(let L in j){let D=j[L];if(D.location>=0){let O=C[L];if(O===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let B=O.normalized,q=O.itemSize,fe=e.get(O);if(fe===void 0)continue;let Ae=fe.buffer,Pe=fe.type,de=fe.bytesPerElement,Q=Pe===i.INT||Pe===i.UNSIGNED_INT||O.gpuType===gc;if(O.isInterleavedBufferAttribute){let V=O.data,Y=V.stride,le=O.offset;if(V.isInstancedInterleavedBuffer){for(let ee=0;ee<D.locationSize;ee++)p(D.location+ee,V.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ee=0;ee<D.locationSize;ee++)m(D.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let ee=0;ee<D.locationSize;ee++)v(D.location+ee,q/D.locationSize,Pe,B,Y*de,(le+q/D.locationSize*ee)*de,Q)}else{if(O.isInstancedBufferAttribute){for(let V=0;V<D.locationSize;V++)p(D.location+V,O.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let V=0;V<D.locationSize;V++)m(D.location+V);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let V=0;V<D.locationSize;V++)v(D.location+V,q/D.locationSize,Pe,B,q*de,q/D.locationSize*V*de,Q)}}else if(G!==void 0){let B=G[L];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(D.location,B);break;case 3:i.vertexAttrib3fv(D.location,B);break;case 4:i.vertexAttrib4fv(D.location,B);break;default:i.vertexAttrib1fv(D.location,B)}}}}x()}function w(){R();for(let T in n){let E=n[T];for(let I in E){let F=E[I];for(let C in F)u(F[C].object),delete F[C];delete E[I]}delete n[T]}}function P(T){if(n[T.id]===void 0)return;let E=n[T.id];for(let I in E){let F=E[I];for(let C in F)u(F[C].object),delete F[C];delete E[I]}delete n[T.id]}function _(T){for(let E in n){let I=n[E];if(I[T.id]===void 0)continue;let F=I[T.id];for(let C in F)u(F[C].object),delete F[C];delete I[T.id]}}function R(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:P,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function fb(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let b=0;b<f;b++)g+=u[b]*h[b];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function db(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Fn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let R=_===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==dn&&!R)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:P}}function pb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ti,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let x=s?0:n,v=x*4,y=p.clippingState||null;c.value=y,y=u(g,h,v,d);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==b;++v,y+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function mb(i){let e=new WeakMap;function t(a,o){return o===dc?a.mapping=jr:o===pc&&(a.mapping=Yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dc||o===pc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ws=4,vd=[.125,.215,.35,.446,.526,.582],es=20,Au=new Ki,xd=new ze,Eu=null,Ru=0,Cu=0,Pu=!1,Qr=(1+Math.sqrt(5))/2,Hs=1/Qr,yd=[new H(-Qr,Hs,0),new H(Qr,Hs,0),new H(-Hs,0,Qr),new H(Hs,0,Qr),new H(0,Qr,-Hs),new H(0,Qr,Hs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],gb=new H,Xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=gb}=s;Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eu,Ru,Cu),this._renderer.xr.enabled=Pu,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:Xt,format:Fn,colorSpace:on,depthBuffer:!1},r=_d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bb(s)),this._blurMaterial=vb(s,e,t)}return r}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,r,s){let c=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(xd),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let b=new rn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new gt(new di,b),p=!1,x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,p=!0):(b.color.copy(xd),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let w=this._cubeSize;$c(r,y*w,v>2?w:0,w,w),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===jr||e.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;$c(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yd[(r-s-1)%yd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new gt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*es-1),b=s/g,m=isFinite(s)?1+Math.floor(u*b):es;m>es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],x=0;for(let _=0;_<es;++_){let R=_/b,S=Math.exp(-R*R/2);p.push(S),_===0?x+=S:_<m&&(x+=2*S)}for(let _=0;_<p.length;_++)p[_]=p[_]/x;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let y=this._sizeLods[r],w=3*y*(r>v-Ws?r-v+Ws:0),P=4*(this._cubeSize-y);$c(t,w,P,3*y,2*y),c.setRenderTarget(t),c.render(f,Au)}};function bb(i){let e=[],t=[],n=[],r=i,s=i-Ws+1+vd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Ws?c=vd[a-i+Ws-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,b=3,m=2,p=1,x=new Float32Array(b*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let P=0;P<d;P++){let _=P%3*2/3-1,R=P>2?0:-1,S=[_,R,0,_+2/3,R,0,_+2/3,R+1,0,_,R,0,_+2/3,R+1,0,_,R+1,0];x.set(S,b*g*P),v.set(h,m*g*P);let T=[P,P,P,P,P,P];y.set(T,p*g*P)}let w=new qt;w.setAttribute("position",new At(x,b)),w.setAttribute("uv",new At(v,m)),w.setAttribute("faceIndex",new At(y,p)),e.push(w),r>Ws&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _d(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $c(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function vb(i,e,t){let n=new Float32Array(es),r=new H(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zu(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Md(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Sd(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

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
	`}function xb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===dc||c===pc,u=c===jr||c===Yr;if(l||u){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Xs(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Xs(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function yb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function _b(i,e,t,n){let r={},s=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){let h=[],d=f.index,g=f.attributes.position,b=0;if(d!==null){let x=d.array;b=d.version;for(let v=0,y=x.length;v<y;v+=3){let w=x[v+0],P=x[v+1],_=x[v+2];h.push(w,P,P,_,_,w)}}else if(g!==void 0){let x=g.array;b=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let w=v+0,P=v+1,_=v+2;h.push(w,P,P,_,_,w)}}else return;let m=new(_u(h)?Ma:_a)(h,1);m.version=b;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let h=s.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Mb(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*a,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,b,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*b[x];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Sb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function wb(i,e,t){let n=new WeakMap,r=new vt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let S=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let P=new Float32Array(y*w*4*f),_=new ya(P,y,w,f);_.type=dn,_.needsUpdate=!0;let R=v*4;for(let T=0;T<f;T++){let E=m[T],I=p[T],F=x[T],C=y*w*4*T;for(let j=0;j<E.count;j++){let G=j*R;d===!0&&(r.fromBufferAttribute(E,j),P[C+G+0]=r.x,P[C+G+1]=r.y,P[C+G+2]=r.z,P[C+G+3]=0),g===!0&&(r.fromBufferAttribute(I,j),P[C+G+4]=r.x,P[C+G+5]=r.y,P[C+G+6]=r.z,P[C+G+7]=0),b===!0&&(r.fromBufferAttribute(F,j),P[C+G+8]=r.x,P[C+G+9]=r.y,P[C+G+10]=r.z,P[C+G+11]=F.itemSize===4?r.w:1)}}h={count:f,texture:_,size:new et(y,w)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Tb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Gd=new tn,wd=new zr(1,1),Hd=new ya,Wd=new Ps,qd=new wa,Td=[],Ad=[],Ed=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tl(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),ln(t,n)}}function Ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),ln(t,n)}}function Db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),ln(t,n)}}function Lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function kb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Vb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=vu,s=wd):s=Gd,t.setTexture2D(e||s,r)}function Gb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wd,r)}function Hb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qd,r)}function Wb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hd,r)}function qb(i){switch(i){case 5126:return Ab;case 35664:return Eb;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return Ib;case 35676:return Db;case 5124:case 35670:return Lb;case 35667:case 35671:return Fb;case 35668:case 35672:return Ub;case 35669:case 35673:return Nb;case 5125:return kb;case 36294:return Ob;case 36295:return Bb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Wb}}function Xb(i,e){i.uniform1fv(this.addr,e)}function jb(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Yb(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Kb(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Jb(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zb(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $b(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qb(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function rv(i,e){i.uniform2uiv(this.addr,e)}function sv(i,e){i.uniform3uiv(this.addr,e)}function av(i,e){i.uniform4uiv(this.addr,e)}function ov(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Gd,s[a])}function cv(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Wd,s[a])}function lv(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qd,s[a])}function uv(i,e,t){let n=this.cache,r=e.length,s=tl(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Hd,s[a])}function hv(i){switch(i){case 5126:return Xb;case 35664:return jb;case 35665:return Yb;case 35666:return Kb;case 35674:return Jb;case 35675:return Zb;case 35676:return $b;case 5124:case 35670:return Qb;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return rv;case 36295:return sv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return uv}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qb(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function fv(i,e,t){let n=i.name,r=n.length;for(Iu.lastIndex=0;;){let s=Iu.exec(n),a=Iu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Pd(t,l===void 0?new Du(o,i,e):new Lu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Fu(o),Pd(t,f)),t=f}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);fv(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dv=37297,pv=0;function mv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dd=new st;function gv(i){ft._getMatrix(Dd,ft.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+mv(i.getShaderSource(e),o)}else return s}function bv(i,e){let t=gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vv(i,e){let t;switch(e){case Jf:t="Linear";break;case Zf:t="Reinhard";break;case $f:t="Cineon";break;case Qf:t="ACESFilmic";break;case fc:t="AgX";break;case td:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new H;function xv(){ft.getLuminanceCoefficients(Qc);let i=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function _v(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Za(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(Sv,Tv)}var wv=new Map;function Tv(i,e){let t=Ze[e];if(t===void 0){let n=wv.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(Av,Ev)}function Ev(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case Yr:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yr&&(e="ENVMAP_MODE_REFRACTION"),e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lu:e="ENVMAP_BLENDING_MULTIPLY";break;case Yf:e="ENVMAP_BLENDING_MIX";break;case Kf:e="ENVMAP_BLENDING_ADD";break}return e}function Dv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Rv(t),l=Cv(t),u=Pv(t),f=Iv(t),h=Dv(t),d=yv(t),g=_v(s),b=r.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Za).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(m=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Zi?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),a=Uu(a),a=Fd(a,t),a=Ud(a,t),o=Uu(o),o=Fd(o,t),o=Ud(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+a,y=x+p+o,w=Id(r,r.VERTEX_SHADER,v),P=Id(r,r.FRAGMENT_SHADER,y);r.attachShader(b,w),r.attachShader(b,P),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function _(E){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(b)||"",F=r.getShaderInfoLog(w)||"",C=r.getShaderInfoLog(P)||"",j=I.trim(),G=F.trim(),L=C.trim(),D=!0,O=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,w,P);else{let B=Ld(r,w,"vertex"),q=Ld(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+j+`
`+B+`
`+q)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(G===""||L==="")&&(O=!1);O&&(E.diagnostics={runnable:D,programLog:j,vertexShader:{log:G,prefix:m},fragmentShader:{log:L,prefix:p}})}r.deleteShader(w),r.deleteShader(P),R=new qs(r,b),S=Mv(r,b)}let R;this.getUniforms=function(){return R===void 0&&_(this),R};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(b,dv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=P,this}var Fv=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ku(e),t.set(e,n)),n}},ku=class{constructor(e){this.id=Fv++,this.code=e,this.usedTimes=0}};function Uv(i,e,t,n,r,s,a){let o=new Is,c=new Nu,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,T,E,I,F){let C=I.fog,j=F.geometry,G=S.isMeshStandardMaterial?I.environment:null,L=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),D=L&&L.mapping===Wa?L.image.height:null,O=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let B=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,q=B!==void 0?B.length:0,fe=0;j.morphAttributes.position!==void 0&&(fe=1),j.morphAttributes.normal!==void 0&&(fe=2),j.morphAttributes.color!==void 0&&(fe=3);let Ae,Pe,de,Q;if(O){let De=Ci[O];Ae=De.vertexShader,Pe=De.fragmentShader}else Ae=S.vertexShader,Pe=S.fragmentShader,c.update(S),de=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);let V=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),le=F.isInstancedMesh===!0,ee=F.isBatchedMesh===!0,Se=!!S.map,Be=!!S.matcap,N=!!L,Me=!!S.aoMap,$=!!S.lightMap,ne=!!S.bumpMap,oe=!!S.normalMap,Le=!!S.displacementMap,Ee=!!S.emissiveMap,ke=!!S.metalnessMap,He=!!S.roughnessMap,ue=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,k=S.iridescence>0,X=S.sheen>0,te=S.transmission>0,W=ue&&!!S.anisotropyMap,we=A&&!!S.clearcoatMap,K=A&&!!S.clearcoatNormalMap,J=A&&!!S.clearcoatRoughnessMap,he=k&&!!S.iridescenceMap,Z=k&&!!S.iridescenceThicknessMap,ge=X&&!!S.sheenColorMap,pe=X&&!!S.sheenRoughnessMap,ye=!!S.specularMap,me=!!S.specularColorMap,Ie=!!S.specularIntensityMap,z=te&&!!S.transmissionMap,ae=te&&!!S.thicknessMap,be=!!S.gradientMap,Re=!!S.alphaMap,_e=S.alphaTest>0,ce=!!S.alphaHash,Fe=!!S.extensions,ie=Zi;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Te={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:Ae,fragmentShader:Pe,defines:S.defines,customVertexShaderID:de,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ee,batchingColor:ee&&F._colorsTexture!==null,instancing:le,instancingColor:le&&F.instanceColor!==null,instancingMorph:le&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:on,alphaToCoverage:!!S.alphaToCoverage,map:Se,matcap:Be,envMap:N,envMapMode:N&&L.mapping,envMapCubeUVHeight:D,aoMap:Me,lightMap:$,bumpMap:ne,normalMap:oe,displacementMap:h&&Le,emissiveMap:Ee,normalMapObjectSpace:oe&&S.normalMapType===ad,normalMapTangentSpace:oe&&S.normalMapType===Kc,metalnessMap:ke,roughnessMap:He,anisotropy:ue,anisotropyMap:W,clearcoat:A,clearcoatMap:we,clearcoatNormalMap:K,clearcoatRoughnessMap:J,dispersion:M,iridescence:k,iridescenceMap:he,iridescenceThicknessMap:Z,sheen:X,sheenColorMap:ge,sheenRoughnessMap:pe,specularMap:ye,specularColorMap:me,specularIntensityMap:Ie,transmission:te,transmissionMap:z,thicknessMap:ae,gradientMap:be,opaque:S.transparent===!1&&S.blending===Lr&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:_e,alphaHash:ce,combine:S.combine,mapUv:Se&&b(S.map.channel),aoMapUv:Me&&b(S.aoMap.channel),lightMapUv:$&&b(S.lightMap.channel),bumpMapUv:ne&&b(S.bumpMap.channel),normalMapUv:oe&&b(S.normalMap.channel),displacementMapUv:Le&&b(S.displacementMap.channel),emissiveMapUv:Ee&&b(S.emissiveMap.channel),metalnessMapUv:ke&&b(S.metalnessMap.channel),roughnessMapUv:He&&b(S.roughnessMap.channel),anisotropyMapUv:W&&b(S.anisotropyMap.channel),clearcoatMapUv:we&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:K&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:pe&&b(S.sheenRoughnessMap.channel),specularMapUv:ye&&b(S.specularMap.channel),specularColorMapUv:me&&b(S.specularColorMap.channel),specularIntensityMapUv:Ie&&b(S.specularIntensityMap.channel),transmissionMapUv:z&&b(S.transmissionMap.channel),thicknessMapUv:ae&&b(S.thicknessMap.channel),alphaMapUv:Re&&b(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(oe||ue),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(Se||Re),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:fe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Se&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Nt,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)T.push(E),T.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(x(T,S),v(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function x(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let T=g[S.type],E;if(T){let I=Ci[T];E=vr.clone(I.uniforms)}else E=S.uniforms;return E}function w(S,T){let E;for(let I=0,F=u.length;I<F;I++){let C=u[I];if(C.cacheKey===T){E=C,++E.usedTimes;break}}return E===void 0&&(E=new Lv(i,T,S,s),u.push(E)),E}function P(S){if(--S.usedTimes===0){let T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),S.destroy()}}function _(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:P,releaseShaderCache:_,programs:u,dispose:R}}function Nv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,h,d,g,b,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=b,p.group=m),e++,p}function o(f,h,d,g,b,m){let p=a(f,h,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(f,h,d,g,b,m){let p=a(f,h,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||kv),n.length>1&&n.sort(h||Od),r.length>1&&r.sort(h||Od)}function u(){for(let f=e,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function Ov(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Bd,i.set(n,[a])):r>=s.length?(a=new Bd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ze};break;case"SpotLight":t={position:new H,direction:new H,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hv(i){let e=new Bv,t=zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let r=new H,s=new Ye,a=new Ye;function o(l){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,v=0,y=0,w=0,P=0,_=0;l.sort(Gv);for(let S=0,T=l.length;S<T;S++){let E=l[S],I=E.color,F=E.intensity,C=E.distance,j=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=I.r*F,f+=I.g*F,h+=I.b*F;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],F);_++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,D=t.get(E);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize=L.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=G,d++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(I).multiplyScalar(F),G.distance=C,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[b]=G;let L=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,L.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[b]=L.matrix,E.castShadow){let D=t.get(E);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize=L.mapSize,n.spotShadow[b]=D,n.spotShadowMap[b]=j,y++}b++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(I).multiplyScalar(F),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=G,m++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let L=E.shadow,D=t.get(E);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize=L.mapSize,D.shadowCameraNear=L.camera.near,D.shadowCameraFar=L.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=E.shadow.matrix,v++}n.point[g]=G,g++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(F),G.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=_,R.directionalLength=d,R.pointLength=g,R.spotLength=b,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=_,n.version=Vv++)}function c(l,u){let f=0,h=0,d=0,g=0,b=0,m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function zd(i){let e=new Hv(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Wv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new zd(i),e.set(r,[o])):s>=a.length?(o=new zd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function jv(i,e,t){let n=new On,r=new et,s=new et,a=new vt,o=new Ko({depthPacking:sd}),c=new Jo,l={},u=t.maxTextureSize,f={[mn]:gn,[gn]:mn,[Nt]:Nt},h=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:qv,fragmentShader:Xv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(P,_,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(fn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==Ri&&this.type===Ri,C=p===Ri&&this.type!==Ri;for(let j=0,G=P.length;j<G;j++){let L=P[j],D=L.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let O=D.getFrameExtents();if(r.multiply(O),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/O.x),r.x=s.x*O.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/O.y),r.y=s.y*O.y,D.mapSize.y=s.y)),D.map===null||F===!0||C===!0){let q=this.type!==Ri?{minFilter:en,magFilter:en}:{};D.map!==null&&D.map.dispose(),D.map=new nn(r.x,r.y,q),D.map.texture.name=L.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let B=D.getViewportCount();for(let q=0;q<B;q++){let fe=D.getViewport(q);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),I.viewport(a),D.updateMatrices(L,q),n=D.getFrustum(),y(_,R,D.camera,L,this.type)}D.isPointLightShadow!==!0&&this.type===Ri&&x(D,R),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,T,E)};function x(P,_){let R=e.update(b);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new nn(r.x,r.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(_,null,R,h,b,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(_,null,R,d,b,null)}function v(P,_,R,S){let T=null,E=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(E!==void 0)T=E;else if(T=R.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=T.uuid,F=_.uuid,C=l[I];C===void 0&&(C={},l[I]=C);let j=C[F];j===void 0&&(j=T.clone(),C[F]=j,_.addEventListener("dispose",w)),T=j}if(T.visible=_.visible,T.wireframe=_.wireframe,S===Ri?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=R}return T}function y(P,_,R,S,T){if(P.visible===!1)return;if(P.layers.test(_.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&T===Ri)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let F=e.update(P),C=P.material;if(Array.isArray(C)){let j=F.groups;for(let G=0,L=j.length;G<L;G++){let D=j[G],O=C[D.materialIndex];if(O&&O.visible){let B=v(P,O,S,T);P.onBeforeShadow(i,P,_,R,F,B,D),i.renderBufferDirect(R,null,F,B,P,D),P.onAfterShadow(i,P,_,R,F,B,D)}}}else if(C.visible){let j=v(P,C,S,T);P.onBeforeShadow(i,P,_,R,F,j,null),i.renderBufferDirect(R,null,F,j,P,null),P.onAfterShadow(i,P,_,R,F,j,null)}}let I=P.children;for(let F=0,C=I.length;F<C;F++)y(I[F],_,R,S,T)}function w(P){P.target.removeEventListener("dispose",w);for(let R in l){let S=l[R],T=P.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var Yv={[sc]:ac,[oc]:uc,[cc]:hc,[Fr]:lc,[ac]:sc,[uc]:oc,[hc]:cc,[lc]:Fr};function Kv(i,e){function t(){let z=!1,ae=new vt,be=null,Re=new vt(0,0,0,0);return{setMask:function(_e){be!==_e&&!z&&(i.colorMask(_e,_e,_e,_e),be=_e)},setLocked:function(_e){z=_e},setClear:function(_e,ce,Fe,ie,Te){Te===!0&&(_e*=ie,ce*=ie,Fe*=ie),ae.set(_e,ce,Fe,ie),Re.equals(ae)===!1&&(i.clearColor(_e,ce,Fe,ie),Re.copy(ae))},reset:function(){z=!1,be=null,Re.set(-1,0,0,0)}}}function n(){let z=!1,ae=!1,be=null,Re=null,_e=null;return{setReversed:function(ce){if(ae!==ce){let Fe=e.get("EXT_clip_control");ce?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ae=ce;let ie=_e;_e=null,this.setClear(ie)}},getReversed:function(){return ae},setTest:function(ce){ce?V(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(ce){be!==ce&&!z&&(i.depthMask(ce),be=ce)},setFunc:function(ce){if(ae&&(ce=Yv[ce]),Re!==ce){switch(ce){case sc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ce}},setLocked:function(ce){z=ce},setClear:function(ce){_e!==ce&&(ae&&(ce=1-ce),i.clearDepth(ce),_e=ce)},reset:function(){z=!1,be=null,Re=null,_e=null,ae=!1}}}function r(){let z=!1,ae=null,be=null,Re=null,_e=null,ce=null,Fe=null,ie=null,Te=null;return{setTest:function(De){z||(De?V(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(De){ae!==De&&!z&&(i.stencilMask(De),ae=De)},setFunc:function(De,Ce,We){(be!==De||Re!==Ce||_e!==We)&&(i.stencilFunc(De,Ce,We),be=De,Re=Ce,_e=We)},setOp:function(De,Ce,We){(ce!==De||Fe!==Ce||ie!==We)&&(i.stencilOp(De,Ce,We),ce=De,Fe=Ce,ie=We)},setLocked:function(De){z=De},setClear:function(De){Te!==De&&(i.clearStencil(De),Te=De)},reset:function(){z=!1,ae=null,be=null,Re=null,_e=null,ce=null,Fe=null,ie=null,Te=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,y=null,w=null,P=null,_=new ze(0,0,0),R=0,S=!1,T=null,E=null,I=null,F=null,C=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,L=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=L>=1):D.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=L>=2);let O=null,B={},q=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Ae=new vt().fromArray(q),Pe=new vt().fromArray(fe);function de(z,ae,be,Re){let _e=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<be;Fe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ae+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ce}let Q={};Q[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(i.DEPTH_TEST),a.setFunc(Fr),ne(!1),oe(su),V(i.CULL_FACE),Me(fn);function V(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Y(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function le(z,ae){return f[z]!==ae?(i.bindFramebuffer(z,ae),f[z]=ae,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ee(z,ae){let be=d,Re=!1;if(z){be=h.get(ae),be===void 0&&(be=[],h.set(ae,be));let _e=z.textures;if(be.length!==_e.length||be[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Fe=_e.length;ce<Fe;ce++)be[ce]=i.COLOR_ATTACHMENT0+ce;be.length=_e.length,Re=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Re=!0);Re&&i.drawBuffers(be)}function Se(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Be={[jn]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};Be[Nf]=i.MIN,Be[kf]=i.MAX;let N={[Xr]:i.ZERO,[Of]:i.ONE,[Bf]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Ha]:i.DST_COLOR,[Ga]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(z,ae,be,Re,_e,ce,Fe,ie,Te,De){if(z===fn){b===!0&&(Y(i.BLEND),b=!1);return}if(b===!1&&(V(i.BLEND),b=!0),z!==rc){if(z!==m||De!==S){if((p!==jn||y!==jn)&&(i.blendEquation(i.FUNC_ADD),p=jn,y=jn),De)switch(z){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qr:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,v=null,w=null,P=null,_.set(0,0,0),R=0,m=z,S=De}return}_e=_e||ae,ce=ce||be,Fe=Fe||Re,(ae!==p||_e!==y)&&(i.blendEquationSeparate(Be[ae],Be[_e]),p=ae,y=_e),(be!==x||Re!==v||ce!==w||Fe!==P)&&(i.blendFuncSeparate(N[be],N[Re],N[ce],N[Fe]),x=be,v=Re,w=ce,P=Fe),(ie.equals(_)===!1||Te!==R)&&(i.blendColor(ie.r,ie.g,ie.b,Te),_.copy(ie),R=Te),m=z,S=!1}function $(z,ae){z.side===Nt?Y(i.CULL_FACE):V(i.CULL_FACE);let be=z.side===gn;ae&&(be=!be),ne(be),z.blending===Lr&&z.transparent===!1?Me(fn):Me(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Re=z.stencilWrite;o.setTest(Re),Re&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ee(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function oe(z){z!==Df?(V(i.CULL_FACE),z!==E&&(z===su?i.cullFace(i.BACK):z===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),E=z}function Le(z){z!==I&&(G&&i.lineWidth(z),I=z)}function Ee(z,ae,be){z?(V(i.POLYGON_OFFSET_FILL),(F!==ae||C!==be)&&(i.polygonOffset(ae,be),F=ae,C=be)):Y(i.POLYGON_OFFSET_FILL)}function ke(z){z?V(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function He(z){z===void 0&&(z=i.TEXTURE0+j-1),O!==z&&(i.activeTexture(z),O=z)}function ue(z,ae,be){be===void 0&&(O===null?be=i.TEXTURE0+j-1:be=O);let Re=B[be];Re===void 0&&(Re={type:void 0,texture:void 0},B[be]=Re),(Re.type!==z||Re.texture!==ae)&&(O!==be&&(i.activeTexture(be),O=be),i.bindTexture(z,ae||Q[z]),Re.type=z,Re.texture=ae)}function A(){let z=B[O];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(z){Ae.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ae.copy(z))}function pe(z){Pe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Pe.copy(z))}function ye(z,ae){let be=l.get(ae);be===void 0&&(be=new WeakMap,l.set(ae,be));let Re=be.get(z);Re===void 0&&(Re=i.getUniformBlockIndex(ae,z.name),be.set(z,Re))}function me(z,ae){let Re=l.get(ae).get(z);c.get(ae)!==Re&&(i.uniformBlockBinding(ae,Re,z.__bindingPointIndex),c.set(ae,Re))}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,B={},f={},h=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,y=null,w=null,P=null,_=new ze(0,0,0),R=0,S=!1,T=null,E=null,I=null,F=null,C=null,Ae.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:V,disable:Y,bindFramebuffer:le,drawBuffers:ee,useProgram:Se,setBlending:Me,setMaterial:$,setFlipSided:ne,setCullFace:oe,setLineWidth:Le,setPolygonOffset:Ee,setScissorTest:ke,activeTexture:He,bindTexture:ue,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:he,texImage3D:Z,updateUBOMapping:ye,uniformBlockBinding:me,texStorage2D:K,texStorage3D:J,texSubImage2D:X,texSubImage3D:te,compressedTexSubImage2D:W,compressedTexSubImage3D:we,scissor:ge,viewport:pe,reset:Ie}}function Jv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):Es("canvas")}function b(A,M,k){let X=1,te=ue(A);if((te.width>k||te.height>k)&&(X=k/Math.max(te.width,te.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(X*te.width),we=Math.floor(X*te.height);f===void 0&&(f=g(W,we));let K=M?g(W,we):f;return K.width=W,K.height=we,K.getContext("2d").drawImage(A,0,0,W,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+W+"x"+we+")."),K}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,M,k,X,te=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=M;if(M===i.RED&&(k===i.FLOAT&&(W=i.R32F),k===i.HALF_FLOAT&&(W=i.R16F),k===i.UNSIGNED_BYTE&&(W=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.R8UI),k===i.UNSIGNED_SHORT&&(W=i.R16UI),k===i.UNSIGNED_INT&&(W=i.R32UI),k===i.BYTE&&(W=i.R8I),k===i.SHORT&&(W=i.R16I),k===i.INT&&(W=i.R32I)),M===i.RG&&(k===i.FLOAT&&(W=i.RG32F),k===i.HALF_FLOAT&&(W=i.RG16F),k===i.UNSIGNED_BYTE&&(W=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RG8UI),k===i.UNSIGNED_SHORT&&(W=i.RG16UI),k===i.UNSIGNED_INT&&(W=i.RG32UI),k===i.BYTE&&(W=i.RG8I),k===i.SHORT&&(W=i.RG16I),k===i.INT&&(W=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RGB8UI),k===i.UNSIGNED_SHORT&&(W=i.RGB16UI),k===i.UNSIGNED_INT&&(W=i.RGB32UI),k===i.BYTE&&(W=i.RGB8I),k===i.SHORT&&(W=i.RGB16I),k===i.INT&&(W=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),k===i.UNSIGNED_INT&&(W=i.RGBA32UI),k===i.BYTE&&(W=i.RGBA8I),k===i.SHORT&&(W=i.RGBA16I),k===i.INT&&(W=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),M===i.RGBA){let we=te?va:ft.getTransfer(X);k===i.FLOAT&&(W=i.RGBA32F),k===i.HALF_FLOAT&&(W=i.RGBA16F),k===i.UNSIGNED_BYTE&&(W=we===wt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(A,M){let k;return A?M===null||M===pr||M===mr?k=i.DEPTH24_STENCIL8:M===dn?k=i.DEPTH32F_STENCIL8:M===zs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pr||M===mr?k=i.DEPTH_COMPONENT24:M===dn?k=i.DEPTH_COMPONENT32F:M===zs&&(k=i.DEPTH_COMPONENT16),k}function w(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==St?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=A.target;M.removeEventListener("dispose",P),R(M),M.isVideoTexture&&u.delete(M)}function _(A){let M=A.target;M.removeEventListener("dispose",_),T(M)}function R(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,X=h.get(k);if(X){let te=X[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(A),Object.keys(X).length===0&&h.delete(k)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let k=A.source,X=h.get(k);delete X[M.__cacheKey],a.memory.textures--}function T(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let te=0;te<M.__webglFramebuffer[X].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[X][te]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=A.textures;for(let X=0,te=k.length;X<te;X++){let W=n.get(k[X]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(k[X])}n.remove(A)}let E=0;function I(){E=0}function F(){let A=E;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),E+=1,A}function C(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function j(A,M){let k=n.get(A);if(A.isVideoTexture&&ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function G(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Q(k,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function L(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Q(k,A,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function D(A,M){let k=n.get(A);if(A.version>0&&k.__version!==A.version){V(k,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let O={[Mn]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},B={[en]:i.NEAREST,[mc]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Bs]:i.LINEAR_MIPMAP_NEAREST,[jt]:i.LINEAR_MIPMAP_LINEAR},q={[od]:i.NEVER,[dd]:i.ALWAYS,[cd]:i.LESS,[vu]:i.LEQUAL,[ld]:i.EQUAL,[fd]:i.GEQUAL,[ud]:i.GREATER,[hd]:i.NOTEQUAL};function fe(A,M){if(M.type===dn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===St||M.magFilter===Bs||M.magFilter===Kr||M.magFilter===jt||M.minFilter===St||M.minFilter===Bs||M.minFilter===Kr||M.minFilter===jt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,O[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,O[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,O[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,B[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,B[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,q[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Kr&&M.minFilter!==jt||M.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ae(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",P));let X=M.source,te=h.get(X);te===void 0&&(te={},h.set(X,te));let W=C(M);if(W!==A.__cacheKey){te[W]===void 0&&(te[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[W].usedTimes++;let we=te[A.__cacheKey];we!==void 0&&(te[A.__cacheKey].usedTimes--,we.usedTimes===0&&S(M)),A.__cacheKey=W,A.__webglTexture=te[W].texture}return k}function Pe(A,M,k){return Math.floor(Math.floor(A/k)/M)}function de(A,M,k,X){let W=A.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,X,M.data);else{W.sort((Z,ge)=>Z.start-ge.start);let we=0;for(let Z=1;Z<W.length;Z++){let ge=W[we],pe=W[Z],ye=ge.start+ge.count,me=Pe(pe.start,M.width,4),Ie=Pe(ge.start,M.width,4);pe.start<=ye+1&&me===Ie&&Pe(pe.start+pe.count-1,M.width,4)===me?ge.count=Math.max(ge.count,pe.start+pe.count-ge.start):(++we,W[we]=pe)}W.length=we+1;let K=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),he=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Z=0,ge=W.length;Z<ge;Z++){let pe=W[Z],ye=Math.floor(pe.start/4),me=Math.ceil(pe.count/4),Ie=ye%M.width,z=Math.floor(ye/M.width),ae=me,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ie,z,ae,be,k,X,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,K),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Q(A,M,k){let X=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=i.TEXTURE_3D);let te=Ae(A,M),W=M.source;t.bindTexture(X,A.__webglTexture,i.TEXTURE0+k);let we=n.get(W);if(W.version!==we.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let K=ft.getPrimaries(ft.workingColorSpace),J=M.colorSpace===$i?null:ft.getPrimaries(M.colorSpace),he=M.colorSpace===$i||K===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Z=b(M.image,!1,r.maxTextureSize);Z=He(M,Z);let ge=s.convert(M.format,M.colorSpace),pe=s.convert(M.type),ye=v(M.internalFormat,ge,pe,M.colorSpace,M.isVideoTexture);fe(X,M);let me,Ie=M.mipmaps,z=M.isVideoTexture!==!0,ae=we.__version===void 0||te===!0,be=W.dataReady,Re=w(M,Z);if(M.isDepthTexture)ye=y(M.format===gr,M.type),ae&&(z?t.texStorage2D(i.TEXTURE_2D,1,ye,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,ye,Z.width,Z.height,0,ge,pe,null));else if(M.isDataTexture)if(Ie.length>0){z&&ae&&t.texStorage2D(i.TEXTURE_2D,Re,ye,Ie[0].width,Ie[0].height);for(let _e=0,ce=Ie.length;_e<ce;_e++)me=Ie[_e],z?be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,me.width,me.height,ge,pe,me.data):t.texImage2D(i.TEXTURE_2D,_e,ye,me.width,me.height,0,ge,pe,me.data);M.generateMipmaps=!1}else z?(ae&&t.texStorage2D(i.TEXTURE_2D,Re,ye,Z.width,Z.height),be&&de(M,Z,ge,pe)):t.texImage2D(i.TEXTURE_2D,0,ye,Z.width,Z.height,0,ge,pe,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,ye,Ie[0].width,Ie[0].height,Z.depth);for(let _e=0,ce=Ie.length;_e<ce;_e++)if(me=Ie[_e],M.format!==Fn)if(ge!==null)if(z){if(be)if(M.layerUpdates.size>0){let Fe=Tu(me.width,me.height,M.format,M.type);for(let ie of M.layerUpdates){let Te=me.data.subarray(ie*Fe/me.data.BYTES_PER_ELEMENT,(ie+1)*Fe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,ie,me.width,me.height,1,ge,Te)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,me.width,me.height,Z.depth,ge,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ye,me.width,me.height,Z.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,me.width,me.height,Z.depth,ge,pe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ye,me.width,me.height,Z.depth,0,ge,pe,me.data)}else{z&&ae&&t.texStorage2D(i.TEXTURE_2D,Re,ye,Ie[0].width,Ie[0].height);for(let _e=0,ce=Ie.length;_e<ce;_e++)me=Ie[_e],M.format!==Fn?ge!==null?z?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ye,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,me.width,me.height,ge,pe,me.data):t.texImage2D(i.TEXTURE_2D,_e,ye,me.width,me.height,0,ge,pe,me.data)}else if(M.isDataArrayTexture)if(z){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,ye,Z.width,Z.height,Z.depth),be)if(M.layerUpdates.size>0){let _e=Tu(Z.width,Z.height,M.format,M.type);for(let ce of M.layerUpdates){let Fe=Z.data.subarray(ce*_e/Z.data.BYTES_PER_ELEMENT,(ce+1)*_e/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,Z.width,Z.height,1,ge,pe,Fe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ge,pe,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Z.width,Z.height,Z.depth,0,ge,pe,Z.data);else if(M.isData3DTexture)z?(ae&&t.texStorage3D(i.TEXTURE_3D,Re,ye,Z.width,Z.height,Z.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ge,pe,Z.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Z.width,Z.height,Z.depth,0,ge,pe,Z.data);else if(M.isFramebufferTexture){if(ae)if(z)t.texStorage2D(i.TEXTURE_2D,Re,ye,Z.width,Z.height);else{let _e=Z.width,ce=Z.height;for(let Fe=0;Fe<Re;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ye,_e,ce,0,ge,pe,null),_e>>=1,ce>>=1}}else if(Ie.length>0){if(z&&ae){let _e=ue(Ie[0]);t.texStorage2D(i.TEXTURE_2D,Re,ye,_e.width,_e.height)}for(let _e=0,ce=Ie.length;_e<ce;_e++)me=Ie[_e],z?be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ge,pe,me):t.texImage2D(i.TEXTURE_2D,_e,ye,ge,pe,me);M.generateMipmaps=!1}else if(z){if(ae){let _e=ue(Z);t.texStorage2D(i.TEXTURE_2D,Re,ye,_e.width,_e.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,pe,Z)}else t.texImage2D(i.TEXTURE_2D,0,ye,ge,pe,Z);m(M)&&p(X),we.__version=W.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function V(A,M,k){if(M.image.length!==6)return;let X=Ae(A,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let W=n.get(te);if(te.version!==W.__version||X===!0){t.activeTexture(i.TEXTURE0+k);let we=ft.getPrimaries(ft.workingColorSpace),K=M.colorSpace===$i?null:ft.getPrimaries(M.colorSpace),J=M.colorSpace===$i||we===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,Z=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let ce=0;ce<6;ce++)!he&&!Z?ge[ce]=b(M.image[ce],!0,r.maxCubemapSize):ge[ce]=Z?M.image[ce].image:M.image[ce],ge[ce]=He(M,ge[ce]);let pe=ge[0],ye=s.convert(M.format,M.colorSpace),me=s.convert(M.type),Ie=v(M.internalFormat,ye,me,M.colorSpace),z=M.isVideoTexture!==!0,ae=W.__version===void 0||X===!0,be=te.dataReady,Re=w(M,pe);fe(i.TEXTURE_CUBE_MAP,M);let _e;if(he){z&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ie,pe.width,pe.height);for(let ce=0;ce<6;ce++){_e=ge[ce].mipmaps;for(let Fe=0;Fe<_e.length;Fe++){let ie=_e[Fe];M.format!==Fn?ye!==null?z?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,0,0,ie.width,ie.height,ye,ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,Ie,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,0,0,ie.width,ie.height,ye,me,ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,Ie,ie.width,ie.height,0,ye,me,ie.data)}}}else{if(_e=M.mipmaps,z&&ae){_e.length>0&&Re++;let ce=ue(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ie,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Z){z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ge[ce].width,ge[ce].height,ye,me,ge[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ie,ge[ce].width,ge[ce].height,0,ye,me,ge[ce].data);for(let Fe=0;Fe<_e.length;Fe++){let Te=_e[Fe].image[ce].image;z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,0,0,Te.width,Te.height,ye,me,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,Ie,Te.width,Te.height,0,ye,me,Te.data)}}else{z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ye,me,ge[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ie,ye,me,ge[ce]);for(let Fe=0;Fe<_e.length;Fe++){let ie=_e[Fe];z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,0,0,ye,me,ie.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,Ie,ye,me,ie.image[ce])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),W.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Y(A,M,k,X,te,W){let we=s.convert(k.format,k.colorSpace),K=s.convert(k.type),J=v(k.internalFormat,we,K,k.colorSpace),he=n.get(M),Z=n.get(k);if(Z.__renderTarget=M,!he.__hasExternalTextures){let ge=Math.max(1,M.width>>W),pe=Math.max(1,M.height>>W);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,W,J,ge,pe,M.depth,0,we,K,null):t.texImage2D(te,W,J,ge,pe,0,we,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ee(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,te,Z.__webglTexture,0,Le(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,te,Z.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let X=M.depthTexture,te=X&&X.isDepthTexture?X.type:null,W=y(M.stencilBuffer,te),we=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=Le(M);Ee(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,W,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,W,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,W,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,A)}else{let X=M.textures;for(let te=0;te<X.length;te++){let W=X[te],we=s.convert(W.format,W.colorSpace),K=s.convert(W.type),J=v(W.internalFormat,we,K,W.colorSpace),he=Le(M);k&&Ee(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,J,M.width,M.height):Ee(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let te=X.__webglTexture,W=Le(M);if(M.depthTexture.format===As)Ee(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===gr)Ee(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Se(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",te)};X.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=X}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let X=A.texture.mipmaps;X&&X.length>0?ee(M.__webglFramebuffer[0],A):ee(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=i.createRenderbuffer(),le(M.__webglDepthbuffer[X],A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,W)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),le(M.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(A,M,k){let X=n.get(A);M!==void 0&&Y(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Se(A)}function N(A){let M=A.texture,k=n.get(A),X=n.get(M);A.addEventListener("dispose",_);let te=A.textures,W=A.isWebGLCubeRenderTarget===!0,we=te.length>1;if(we||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=M.version,a.memory.textures++),W){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[K][J]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(we)for(let K=0,J=te.length;K<J;K++){let he=n.get(te[K]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Ee(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let J=te[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let he=s.convert(J.format,J.colorSpace),Z=s.convert(J.type),ge=v(J.internalFormat,he,Z,J.colorSpace,A.isXRRenderTarget===!0),pe=Le(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),le(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),fe(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Y(k.__webglFramebuffer[K][J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Y(k.__webglFramebuffer[K],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let K=0,J=te.length;K<J;K++){let he=te[K],Z=n.get(he),ge=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Z.__webglTexture),fe(ge,he),Y(k.__webglFramebuffer,A,he,i.COLOR_ATTACHMENT0+K,ge,0),m(he)&&p(ge)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,X.__webglTexture),fe(K,M),M.mipmaps&&M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Y(k.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,K,J);else Y(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,K,0);m(M)&&p(K),t.unbindTexture()}A.depthBuffer&&Se(A)}function Me(A){let M=A.textures;for(let k=0,X=M.length;k<X;k++){let te=M[k];if(m(te)){let W=x(A),we=n.get(te).__webglTexture;t.bindTexture(W,we),p(W),t.unbindTexture()}}}let $=[],ne=[];function oe(A){if(A.samples>0){if(Ee(A)===!1){let M=A.textures,k=A.width,X=A.height,te=i.COLOR_BUFFER_BIT,W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(A),K=M.length>1;if(K)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let J=A.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let he=0;he<M.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[he]);let Z=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,k,X,0,0,k,X,te,i.NEAREST),c===!0&&($.length=0,ne.length=0,$.push(i.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.resolveDepthBuffer===!1&&($.push(W),ne.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,we.__webglColorRenderbuffer[he]);let Z=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Le(A){return Math.min(r.maxSamples,A.samples)}function Ee(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(A){let M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function He(A,M){let k=A.colorSpace,X=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==on&&k!==$i&&(ft.getTransfer(k)===wt?(X!==Fn||te!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=L,this.setTextureCube=D,this.rebindTextures=Be,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Ee}function Zv(i,e){function t(n,r=$i){let s,a=ft.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hu)return i.BYTE;if(n===fu)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===pr)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===Fn)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===br)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===qa)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Xa||n===ja||n===Ya||n===Ka)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===wc||n===Tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Ec||n===Rc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ac||n===Ec)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Fc||n===Uc||n===Nc||n===kc||n===Oc||n===Bc||n===zc||n===Vc||n===Gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Cc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vs||n===Hc||n===Wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vs)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Xc||n===jc||n===Yc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:$v,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Gi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Ou,p={},x=t.getContextAttributes(),v=null,y=null,w=[],P=[],_=new et,R=null,S=new Wt;S.viewport=new vt;let T=new Wt;T.viewport=new vt;let E=[S,T],I=new nc,F=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let V=w[Q];return V===void 0&&(V=new Ds,w[Q]=V),V.getTargetRaySpace()},this.getControllerGrip=function(Q){let V=w[Q];return V===void 0&&(V=new Ds,w[Q]=V),V.getGripSpace()},this.getHand=function(Q){let V=w[Q];return V===void 0&&(V=new Ds,w[Q]=V),V.getHandSpace()};function j(Q){let V=P.indexOf(Q.inputSource);if(V===-1)return;let Y=w[V];Y!==void 0&&(Y.update(Q.inputSource,Q.frame,l||a),Y.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",L);for(let Q=0;Q<w.length;Q++){let V=P[Q];V!==null&&(P[Q]=null,w[Q].disconnect(V))}F=null,C=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(v),d=null,h=null,f=null,r=null,y=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",G),r.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,le=null,ee=null;x.depth&&(ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=x.stencil?gr:As,le=x.stencil?mr:pr);let Se={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Se),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new nn(h.textureWidth,h.textureHeight,{format:Fn,type:Yn,depthTexture:new zr(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new nn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(Q){for(let V=0;V<Q.removed.length;V++){let Y=Q.removed[V],le=P.indexOf(Y);le>=0&&(P[le]=null,w[le].disconnect(Y))}for(let V=0;V<Q.added.length;V++){let Y=Q.added[V],le=P.indexOf(Y);if(le===-1){for(let Se=0;Se<w.length;Se++)if(Se>=P.length){P.push(Y),le=Se;break}else if(P[Se]===null){P[Se]=Y,le=Se;break}if(le===-1)break}let ee=w[le];ee&&ee.connect(Y)}}let D=new H,O=new H;function B(Q,V,Y){D.setFromMatrixPosition(V.matrixWorld),O.setFromMatrixPosition(Y.matrixWorld);let le=D.distanceTo(O),ee=V.projectionMatrix.elements,Se=Y.projectionMatrix.elements,Be=ee[14]/(ee[10]-1),N=ee[14]/(ee[10]+1),Me=(ee[9]+1)/ee[5],$=(ee[9]-1)/ee[5],ne=(ee[8]-1)/ee[0],oe=(Se[8]+1)/Se[0],Le=Be*ne,Ee=Be*oe,ke=le/(-ne+oe),He=ke*-ne;if(V.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(He),Q.translateZ(ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ee[10]===-1)Q.projectionMatrix.copy(V.projectionMatrix),Q.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let ue=Be+ke,A=N+ke,M=Le-He,k=Ee+(le-He),X=Me*N/A*ue,te=$*N/A*ue;Q.projectionMatrix.makePerspective(M,k,X,te,ue,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function q(Q,V){V===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(V.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let V=Q.near,Y=Q.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),I.near=T.near=S.near=V,I.far=T.far=S.far=Y,(F!==I.near||C!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,C=I.far),I.layers.mask=Q.layers.mask|6,S.layers.mask=I.layers.mask&3,T.layers.mask=I.layers.mask&5;let le=Q.parent,ee=I.cameras;q(I,le);for(let Se=0;Se<ee.length;Se++)q(ee[Se],le);ee.length===2?B(I,S,T):I.projectionMatrix.copy(S.projectionMatrix),fe(Q,I,le)};function fe(Q,V,Y){Y===null?Q.matrix.copy(V.matrixWorld):(Q.matrix.copy(Y.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(V.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(V.projectionMatrix),Q.projectionMatrixInverse.copy(V.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=kr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Q){c=Q,h!==null&&(h.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Q){return p[Q]};let Ae=null;function Pe(Q,V){if(u=V.getViewerPose(l||a),g=V,u!==null){let Y=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let le=!1;Y.length!==I.cameras.length&&(I.cameras.length=0,le=!0);for(let N=0;N<Y.length;N++){let Me=Y[N],$=null;if(d!==null)$=d.getViewport(Me);else{let oe=f.getViewSubImage(h,Me);$=oe.viewport,N===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let ne=E[N];ne===void 0&&(ne=new Wt,ne.layers.enable(N),ne.viewport=new vt,E[N]=ne),ne.matrix.fromArray(Me.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Me.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set($.x,$.y,$.width,$.height),N===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),le===!0&&I.cameras.push(ne)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let N=f.getDepthInformation(Y[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(ee&&ee.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<Y.length;N++){let Me=Y[N].camera;if(Me){let $=p[Me];$||($=new Da,p[Me]=$);let ne=f.getCameraImage(Me);$.sourceTexture=ne}}}}for(let Y=0;Y<w.length;Y++){let le=P[Y],ee=w[Y];le!==null&&ee!==void 0&&ee.update(le,V,l||a)}Ae&&Ae(Q,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let de=new Vd;de.setAnimationLoop(Pe),this.setAnimationLoop=function(Q){Ae=Q},this.dispose=function(){}}},$r=new wn,ex=new Ye;function tx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,$r.copy(y),$r.x*=-1,$r.y*=-1,$r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler($r)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function nx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function l(x,v){let y=r[x.id];y===void 0&&(g(x),y=u(x),r[x.id]=y,x.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(x,w);let P=e.render.frame;s[x.id]!==P&&(h(x),s[x.id]=P)}function u(x){let v=f();x.__bindingPointIndex=v;let y=i.createBuffer(),w=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let v=r[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let P=0,_=y.length;P<_;P++){let R=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,T=R.length;S<T;S++){let E=R[S];if(d(E,P,S,w)===!0){let I=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],C=0;for(let j=0;j<F.length;j++){let G=F[j],L=b(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+C,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,C),C+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,y,w){let P=x.value,_=v+"_"+y;if(w[_]===void 0)return typeof P=="number"||typeof P=="boolean"?w[_]=P:w[_]=P.clone(),!0;{let R=w[_];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return w[_]=P,!0}else if(R.equals(P)===!1)return R.copy(P),!0}return!1}function g(x){let v=x.uniforms,y=0,w=16;for(let _=0,R=v.length;_<R;_++){let S=Array.isArray(v[_])?v[_]:[v[_]];for(let T=0,E=S.length;T<E;T++){let I=S[T],F=Array.isArray(I.value)?I.value:[I.value];for(let C=0,j=F.length;C<j;C++){let G=F[C],L=b(G),D=y%w,O=D%L.boundary,B=D+O;y+=O,B!==0&&w-B<L.storage&&(y+=w-B),I.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=L.storage}}}let P=y%w;return P>0&&(y+=w-P),x.__size=y,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var el=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ft;let P=0,_=0,R=null,S=-1,T=null,E=new vt,I=new vt,F=null,C=new ze(0),j=0,G=t.width,L=t.height,D=1,O=null,B=null,q=new vt(0,0,G,L),fe=new vt(0,0,G,L),Ae=!1,Pe=new On,de=!1,Q=!1,V=new Ye,Y=new H,le=new vt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Be(){return R===null?D:1}let N=n;function Me(U,re){return t.getContext(U,re)}try{let U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let re="webgl2";if(N=Me(re,U),N===null)throw Me(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let $,ne,oe,Le,Ee,ke,He,ue,A,M,k,X,te,W,we,K,J,he,Z,ge,pe,ye,me,Ie;function z(){$=new yb(N),$.init(),ye=new Zv(N,$),ne=new db(N,$,e,ye),oe=new Kv(N,$),ne.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),Le=new Sb(N),Ee=new Nv,ke=new Jv(N,$,oe,Ee,ne,ye,Le),He=new mb(y),ue=new xb(y),A=new C0(N),me=new hb(N,A),M=new _b(N,A,Le,me),k=new Tb(N,M,A,Le),Z=new wb(N,ne,ke),K=new pb(Ee),X=new Uv(y,He,ue,$,ne,me,K),te=new tx(y,Ee),W=new Ov,we=new Wv($),he=new ub(y,He,ue,oe,k,d,c),J=new jv(y,k,ne),Ie=new nx(N,Le,ne,oe),ge=new fb(N,$,Le),pe=new Mb(N,$,Le),Le.programs=X.programs,y.capabilities=ne,y.extensions=$,y.properties=Ee,y.renderLists=W,y.shadowMap=J,y.state=oe,y.info=Le}z();let ae=new Bu(y,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let U=$.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=$.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(U){U!==void 0&&(D=U,this.setSize(G,L,!1))},this.getSize=function(U){return U.set(G,L)},this.setSize=function(U,re,ve=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=U,L=re,t.width=Math.floor(U*D),t.height=Math.floor(re*D),ve===!0&&(t.style.width=U+"px",t.style.height=re+"px"),this.setViewport(0,0,U,re)},this.getDrawingBufferSize=function(U){return U.set(G*D,L*D).floor()},this.setDrawingBufferSize=function(U,re,ve){G=U,L=re,D=ve,t.width=Math.floor(U*ve),t.height=Math.floor(re*ve),this.setViewport(0,0,U,re)},this.getCurrentViewport=function(U){return U.copy(E)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,re,ve,xe){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,re,ve,xe),oe.viewport(E.copy(q).multiplyScalar(D).round())},this.getScissor=function(U){return U.copy(fe)},this.setScissor=function(U,re,ve,xe){U.isVector4?fe.set(U.x,U.y,U.z,U.w):fe.set(U,re,ve,xe),oe.scissor(I.copy(fe).multiplyScalar(D).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(U){oe.setScissorTest(Ae=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){B=U},this.getClearColor=function(U){return U.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(U=!0,re=!0,ve=!0){let xe=0;if(U){let se=!1;if(R!==null){let Ne=R.texture.format;se=Ne===_c||Ne===yc||Ne===xc}if(se){let Ne=R.texture.type,Ge=Ne===Yn||Ne===pr||Ne===zs||Ne===mr||Ne===bc||Ne===vc,Ke=he.getClearColor(),je=he.getClearAlpha(),Qe=Ke.r,tt=Ke.g,Je=Ke.b;Ge?(g[0]=Qe,g[1]=tt,g[2]=Je,g[3]=je,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=Qe,b[1]=tt,b[2]=Je,b[3]=je,N.clearBufferiv(N.COLOR,0,b))}else xe|=N.COLOR_BUFFER_BIT}re&&(xe|=N.DEPTH_BUFFER_BIT),ve&&(xe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),he.dispose(),W.dispose(),we.dispose(),Ee.dispose(),He.dispose(),ue.dispose(),k.dispose(),me.dispose(),Ie.dispose(),X.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",We),ae.removeEventListener("sessionend",rt),ut.stop()};function be(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let U=Le.autoReset,re=J.enabled,ve=J.autoUpdate,xe=J.needsUpdate,se=J.type;z(),Le.autoReset=U,J.enabled=re,J.autoUpdate=ve,J.needsUpdate=xe,J.type=se}function _e(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ce(U){let re=U.target;re.removeEventListener("dispose",ce),Fe(re)}function Fe(U){ie(U),Ee.remove(U)}function ie(U){let re=Ee.get(U).programs;re!==void 0&&(re.forEach(function(ve){X.releaseProgram(ve)}),U.isShaderMaterial&&X.releaseShaderCache(U))}this.renderBufferDirect=function(U,re,ve,xe,se,Ne){re===null&&(re=ee);let Ge=se.isMesh&&se.matrixWorld.determinant()<0,Ke=un(U,re,ve,xe,se);oe.setMaterial(xe,Ge);let je=ve.index,Qe=1;if(xe.wireframe===!0){if(je=M.getWireframeAttribute(ve),je===void 0)return;Qe=2}let tt=ve.drawRange,Je=ve.attributes.position,ht=tt.start*Qe,Tt=(tt.start+tt.count)*Qe;Ne!==null&&(ht=Math.max(ht,Ne.start*Qe),Tt=Math.min(Tt,(Ne.start+Ne.count)*Qe)),je!==null?(ht=Math.max(ht,0),Tt=Math.min(Tt,je.count)):Je!=null&&(ht=Math.max(ht,0),Tt=Math.min(Tt,Je.count));let Ht=Tt-ht;if(Ht<0||Ht===1/0)return;me.setup(se,xe,Ke,ve,je);let Lt,Ct=ge;if(je!==null&&(Lt=A.get(je),Ct=pe,Ct.setIndex(Lt)),se.isMesh)xe.wireframe===!0?(oe.setLineWidth(xe.wireframeLinewidth*Be()),Ct.setMode(N.LINES)):Ct.setMode(N.TRIANGLES);else if(se.isLine){let $e=xe.linewidth;$e===void 0&&($e=1),oe.setLineWidth($e*Be()),se.isLineSegments?Ct.setMode(N.LINES):se.isLineLoop?Ct.setMode(N.LINE_LOOP):Ct.setMode(N.LINE_STRIP)}else se.isPoints?Ct.setMode(N.POINTS):se.isSprite&&Ct.setMode(N.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Ct.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let $e=se._multiDrawStarts,Ot=se._multiDrawCounts,bt=se._multiDrawCount,Hn=je?A.get(je).bytesPerElement:1,ls=Ee.get(xe).currentProgram.getUniforms();for(let Wn=0;Wn<bt;Wn++)ls.setValue(N,"_gl_DrawID",Wn),Ct.render($e[Wn]/Hn,Ot[Wn])}else if(se.isInstancedMesh)Ct.renderInstances(ht,Ht,se.count);else if(ve.isInstancedBufferGeometry){let $e=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Ot=Math.min(ve.instanceCount,$e);Ct.renderInstances(ht,Ht,Ot)}else Ct.render(ht,Ht)};function Te(U,re,ve){U.transparent===!0&&U.side===Nt&&U.forceSinglePass===!1?(U.side=gn,U.needsUpdate=!0,ct(U,re,ve),U.side=mn,U.needsUpdate=!0,ct(U,re,ve),U.side=Nt):ct(U,re,ve)}this.compile=function(U,re,ve=null){ve===null&&(ve=U),p=we.get(ve),p.init(re),v.push(p),ve.traverseVisible(function(se){se.isLight&&se.layers.test(re.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),U!==ve&&U.traverseVisible(function(se){se.isLight&&se.layers.test(re.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),p.setupLights();let xe=new Set;return U.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let Ke=Ne[Ge];Te(Ke,ve,se),xe.add(Ke)}else Te(Ne,ve,se),xe.add(Ne)}),p=v.pop(),xe},this.compileAsync=function(U,re,ve=null){let xe=this.compile(U,re,ve);return new Promise(se=>{function Ne(){if(xe.forEach(function(Ge){Ee.get(Ge).currentProgram.isReady()&&xe.delete(Ge)}),xe.size===0){se(U);return}setTimeout(Ne,10)}$.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let De=null;function Ce(U){De&&De(U)}function We(){ut.stop()}function rt(){ut.start()}let ut=new Vd;ut.setAnimationLoop(Ce),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(U){De=U,ae.setAnimationLoop(U),U===null?ut.stop():ut.start()},ae.addEventListener("sessionstart",We),ae.addEventListener("sessionend",rt),this.render=function(U,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(re),re=ae.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,re,R),p=we.get(U,v.length),p.init(re),v.push(p),V.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Pe.setFromProjectionMatrix(V,hi,re.reversedDepth),Q=this.localClippingEnabled,de=K.init(this.clippingPlanes,Q),m=W.get(U,x.length),m.init(),x.push(m),ae.enabled===!0&&ae.isPresenting===!0){let Ne=y.xr.getDepthSensingMesh();Ne!==null&&Rt(Ne,re,-1/0,y.sortObjects)}Rt(U,re,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(O,B),Se=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Se&&he.addToRenderList(m,U),this.info.render.frame++,de===!0&&K.beginShadows();let ve=p.state.shadowsArray;J.render(ve,U,re),de===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=m.opaque,se=m.transmissive;if(p.setupLights(),re.isArrayCamera){let Ne=re.cameras;if(se.length>0)for(let Ge=0,Ke=Ne.length;Ge<Ke;Ge++){let je=Ne[Ge];sn(xe,se,U,je)}Se&&he.render(U);for(let Ge=0,Ke=Ne.length;Ge<Ke;Ge++){let je=Ne[Ge];kt(m,U,je,je.viewport)}}else se.length>0&&sn(xe,se,U,re),Se&&he.render(U),kt(m,U,re);R!==null&&_===0&&(ke.updateMultisampleRenderTarget(R),ke.updateRenderTargetMipmap(R)),U.isScene===!0&&U.onAfterRender(y,U,re),me.resetDefaultState(),S=-1,T=null,v.pop(),v.length>0?(p=v[v.length-1],de===!0&&K.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Rt(U,re,ve,xe){if(U.visible===!1)return;if(U.layers.test(re.layers)){if(U.isGroup)ve=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(re);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Pe.intersectsSprite(U)){xe&&le.setFromMatrixPosition(U.matrixWorld).applyMatrix4(V);let Ge=k.update(U),Ke=U.material;Ke.visible&&m.push(U,Ge,Ke,ve,le.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Pe.intersectsObject(U))){let Ge=k.update(U),Ke=U.material;if(xe&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),le.copy(U.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),le.copy(Ge.boundingSphere.center)),le.applyMatrix4(U.matrixWorld).applyMatrix4(V)),Array.isArray(Ke)){let je=Ge.groups;for(let Qe=0,tt=je.length;Qe<tt;Qe++){let Je=je[Qe],ht=Ke[Je.materialIndex];ht&&ht.visible&&m.push(U,Ge,ht,ve,le.z,Je)}}else Ke.visible&&m.push(U,Ge,Ke,ve,le.z,null)}}let Ne=U.children;for(let Ge=0,Ke=Ne.length;Ge<Ke;Ge++)Rt(Ne[Ge],re,ve,xe)}function kt(U,re,ve,xe){let se=U.opaque,Ne=U.transmissive,Ge=U.transparent;p.setupLightsView(ve),de===!0&&K.setGlobalState(y.clippingPlanes,ve),xe&&oe.viewport(E.copy(xe)),se.length>0&&Xe(se,re,ve),Ne.length>0&&Xe(Ne,re,ve),Ge.length>0&&Xe(Ge,re,ve),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function sn(U,re,ve,xe){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[xe.id]===void 0&&(p.state.transmissionRenderTarget[xe.id]=new nn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Xt:Yn,minFilter:jt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Ne=p.state.transmissionRenderTarget[xe.id],Ge=xe.viewport||E;Ne.setSize(Ge.z*y.transmissionResolutionScale,Ge.w*y.transmissionResolutionScale);let Ke=y.getRenderTarget(),je=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Ne),y.getClearColor(C),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Se&&he.render(ve);let tt=y.toneMapping;y.toneMapping=Zi;let Je=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),p.setupLightsView(xe),de===!0&&K.setGlobalState(y.clippingPlanes,xe),Xe(U,ve,xe),ke.updateMultisampleRenderTarget(Ne),ke.updateRenderTargetMipmap(Ne),$.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Tt=0,Ht=re.length;Tt<Ht;Tt++){let Lt=re[Tt],Ct=Lt.object,$e=Lt.geometry,Ot=Lt.material,bt=Lt.group;if(Ot.side===Nt&&Ct.layers.test(xe.layers)){let Hn=Ot.side;Ot.side=gn,Ot.needsUpdate=!0,mt(Ct,ve,xe,$e,Ot,bt),Ot.side=Hn,Ot.needsUpdate=!0,ht=!0}}ht===!0&&(ke.updateMultisampleRenderTarget(Ne),ke.updateRenderTargetMipmap(Ne))}y.setRenderTarget(Ke,je,Qe),y.setClearColor(C,j),Je!==void 0&&(xe.viewport=Je),y.toneMapping=tt}function Xe(U,re,ve){let xe=re.isScene===!0?re.overrideMaterial:null;for(let se=0,Ne=U.length;se<Ne;se++){let Ge=U[se],Ke=Ge.object,je=Ge.geometry,Qe=Ge.group,tt=Ge.material;tt.allowOverride===!0&&xe!==null&&(tt=xe),Ke.layers.test(ve.layers)&&mt(Ke,re,ve,je,tt,Qe)}}function mt(U,re,ve,xe,se,Ne){U.onBeforeRender(y,re,ve,xe,se,Ne),U.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),se.onBeforeRender(y,re,ve,xe,U,Ne),se.transparent===!0&&se.side===Nt&&se.forceSinglePass===!1?(se.side=gn,se.needsUpdate=!0,y.renderBufferDirect(ve,re,xe,se,U,Ne),se.side=mn,se.needsUpdate=!0,y.renderBufferDirect(ve,re,xe,se,U,Ne),se.side=Nt):y.renderBufferDirect(ve,re,xe,se,U,Ne),U.onAfterRender(y,re,ve,xe,se,Ne)}function ct(U,re,ve){re.isScene!==!0&&(re=ee);let xe=Ee.get(U),se=p.state.lights,Ne=p.state.shadowsArray,Ge=se.state.version,Ke=X.getParameters(U,se.state,Ne,re,ve),je=X.getProgramCacheKey(Ke),Qe=xe.programs;xe.environment=U.isMeshStandardMaterial?re.environment:null,xe.fog=re.fog,xe.envMap=(U.isMeshStandardMaterial?ue:He).get(U.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&U.envMap===null?re.environmentRotation:U.envMapRotation,Qe===void 0&&(U.addEventListener("dispose",ce),Qe=new Map,xe.programs=Qe);let tt=Qe.get(je);if(tt!==void 0){if(xe.currentProgram===tt&&xe.lightsStateVersion===Ge)return Gt(U,Ke),tt}else Ke.uniforms=X.getUniforms(U),U.onBeforeCompile(Ke,y),tt=X.acquireProgram(Ke,je),Qe.set(je,tt),xe.uniforms=Ke.uniforms;let Je=xe.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Je.clippingPlanes=K.uniform),Gt(U,Ke),xe.needsLights=Pt(U),xe.lightsStateVersion=Ge,xe.needsLights&&(Je.ambientLightColor.value=se.state.ambient,Je.lightProbe.value=se.state.probe,Je.directionalLights.value=se.state.directional,Je.directionalLightShadows.value=se.state.directionalShadow,Je.spotLights.value=se.state.spot,Je.spotLightShadows.value=se.state.spotShadow,Je.rectAreaLights.value=se.state.rectArea,Je.ltc_1.value=se.state.rectAreaLTC1,Je.ltc_2.value=se.state.rectAreaLTC2,Je.pointLights.value=se.state.point,Je.pointLightShadows.value=se.state.pointShadow,Je.hemisphereLights.value=se.state.hemi,Je.directionalShadowMap.value=se.state.directionalShadowMap,Je.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Je.spotShadowMap.value=se.state.spotShadowMap,Je.spotLightMatrix.value=se.state.spotLightMatrix,Je.spotLightMap.value=se.state.spotLightMap,Je.pointShadowMap.value=se.state.pointShadowMap,Je.pointShadowMatrix.value=se.state.pointShadowMatrix),xe.currentProgram=tt,xe.uniformsList=null,tt}function _t(U){if(U.uniformsList===null){let re=U.currentProgram.getUniforms();U.uniformsList=qs.seqWithValue(re.seq,U.uniforms)}return U.uniformsList}function Gt(U,re){let ve=Ee.get(U);ve.outputColorSpace=re.outputColorSpace,ve.batching=re.batching,ve.batchingColor=re.batchingColor,ve.instancing=re.instancing,ve.instancingColor=re.instancingColor,ve.instancingMorph=re.instancingMorph,ve.skinning=re.skinning,ve.morphTargets=re.morphTargets,ve.morphNormals=re.morphNormals,ve.morphColors=re.morphColors,ve.morphTargetsCount=re.morphTargetsCount,ve.numClippingPlanes=re.numClippingPlanes,ve.numIntersection=re.numClipIntersection,ve.vertexAlphas=re.vertexAlphas,ve.vertexTangents=re.vertexTangents,ve.toneMapping=re.toneMapping}function un(U,re,ve,xe,se){re.isScene!==!0&&(re=ee),ke.resetTextureUnits();let Ne=re.fog,Ge=xe.isMeshStandardMaterial?re.environment:null,Ke=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:on,je=(xe.isMeshStandardMaterial?ue:He).get(xe.envMap||Ge),Qe=xe.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,tt=!!ve.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Je=!!ve.morphAttributes.position,ht=!!ve.morphAttributes.normal,Tt=!!ve.morphAttributes.color,Ht=Zi;xe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Lt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Ct=Lt!==void 0?Lt.length:0,$e=Ee.get(xe),Ot=p.state.lights;if(de===!0&&(Q===!0||U!==T)){let In=U===T&&xe.id===S;K.setState(xe,U,In)}let bt=!1;xe.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Ot.state.version||$e.outputColorSpace!==Ke||se.isBatchedMesh&&$e.batching===!1||!se.isBatchedMesh&&$e.batching===!0||se.isBatchedMesh&&$e.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&$e.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&$e.instancing===!1||!se.isInstancedMesh&&$e.instancing===!0||se.isSkinnedMesh&&$e.skinning===!1||!se.isSkinnedMesh&&$e.skinning===!0||se.isInstancedMesh&&$e.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&$e.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&$e.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&$e.instancingMorph===!1&&se.morphTexture!==null||$e.envMap!==je||xe.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==K.numPlanes||$e.numIntersection!==K.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==tt||$e.morphTargets!==Je||$e.morphNormals!==ht||$e.morphColors!==Tt||$e.toneMapping!==Ht||$e.morphTargetsCount!==Ct)&&(bt=!0):(bt=!0,$e.__version=xe.version);let Hn=$e.currentProgram;bt===!0&&(Hn=ct(xe,re,se));let ls=!1,Wn=!1,oa=!1,Bt=Hn.getUniforms(),$n=$e.uniforms;if(oe.useProgram(Hn.program)&&(ls=!0,Wn=!0,oa=!0),xe.id!==S&&(S=xe.id,Wn=!0),ls||T!==U){oe.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Bt.setValue(N,"projectionMatrix",U.projectionMatrix),Bt.setValue(N,"viewMatrix",U.matrixWorldInverse);let Nn=Bt.map.cameraPosition;Nn!==void 0&&Nn.setValue(N,Y.setFromMatrixPosition(U.matrixWorld)),ne.logarithmicDepthBuffer&&Bt.setValue(N,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&Bt.setValue(N,"isOrthographic",U.isOrthographicCamera===!0),T!==U&&(T=U,Wn=!0,oa=!0)}if(se.isSkinnedMesh){Bt.setOptional(N,se,"bindMatrix"),Bt.setOptional(N,se,"bindMatrixInverse");let In=se.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Bt.setValue(N,"boneTexture",In.boneTexture,ke))}se.isBatchedMesh&&(Bt.setOptional(N,se,"batchingTexture"),Bt.setValue(N,"batchingTexture",se._matricesTexture,ke),Bt.setOptional(N,se,"batchingIdTexture"),Bt.setValue(N,"batchingIdTexture",se._indirectTexture,ke),Bt.setOptional(N,se,"batchingColorTexture"),se._colorsTexture!==null&&Bt.setValue(N,"batchingColorTexture",se._colorsTexture,ke));let Qn=ve.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Z.update(se,ve,Hn),(Wn||$e.receiveShadow!==se.receiveShadow)&&($e.receiveShadow=se.receiveShadow,Bt.setValue(N,"receiveShadow",se.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&($n.envMap.value=je,$n.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&re.environment!==null&&($n.envMapIntensity.value=re.environmentIntensity),Wn&&(Bt.setValue(N,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&ai($n,oa),Ne&&xe.fog===!0&&te.refreshFogUniforms($n,Ne),te.refreshMaterialUniforms($n,xe,D,L,p.state.transmissionRenderTarget[U.id]),qs.upload(N,_t($e),$n,ke)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(qs.upload(N,_t($e),$n,ke),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&Bt.setValue(N,"center",se.center),Bt.setValue(N,"modelViewMatrix",se.modelViewMatrix),Bt.setValue(N,"normalMatrix",se.normalMatrix),Bt.setValue(N,"modelMatrix",se.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let In=xe.uniformsGroups;for(let Nn=0,xl=In.length;Nn<xl;Nn++){let Er=In[Nn];Ie.update(Er,Hn),Ie.bind(Er,Hn)}}return Hn}function ai(U,re){U.ambientLightColor.needsUpdate=re,U.lightProbe.needsUpdate=re,U.directionalLights.needsUpdate=re,U.directionalLightShadows.needsUpdate=re,U.pointLights.needsUpdate=re,U.pointLightShadows.needsUpdate=re,U.spotLights.needsUpdate=re,U.spotLightShadows.needsUpdate=re,U.rectAreaLights.needsUpdate=re,U.hemisphereLights.needsUpdate=re}function Pt(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(U,re,ve){let xe=Ee.get(U);xe.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),Ee.get(U.texture).__webglTexture=re,Ee.get(U.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:ve,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,re){let ve=Ee.get(U);ve.__webglFramebuffer=re,ve.__useDefaultFramebuffer=re===void 0};let an=N.createFramebuffer();this.setRenderTarget=function(U,re=0,ve=0){R=U,P=re,_=ve;let xe=!0,se=null,Ne=!1,Ge=!1;if(U){let je=Ee.get(U);if(je.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(N.FRAMEBUFFER,null),xe=!1;else if(je.__webglFramebuffer===void 0)ke.setupRenderTarget(U);else if(je.__hasExternalTextures)ke.rebindTextures(U,Ee.get(U.texture).__webglTexture,Ee.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Je=U.depthTexture;if(je.__boundDepthTexture!==Je){if(Je!==null&&Ee.has(Je)&&(U.width!==Je.image.width||U.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(U)}}let Qe=U.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ge=!0);let tt=Ee.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(tt[re])?se=tt[re][ve]:se=tt[re],Ne=!0):U.samples>0&&ke.useMultisampledRTT(U)===!1?se=Ee.get(U).__webglMultisampledFramebuffer:Array.isArray(tt)?se=tt[ve]:se=tt,E.copy(U.viewport),I.copy(U.scissor),F=U.scissorTest}else E.copy(q).multiplyScalar(D).floor(),I.copy(fe).multiplyScalar(D).floor(),F=Ae;if(ve!==0&&(se=an),oe.bindFramebuffer(N.FRAMEBUFFER,se)&&xe&&oe.drawBuffers(U,se),oe.viewport(E),oe.scissor(I),oe.setScissorTest(F),Ne){let je=Ee.get(U.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+re,je.__webglTexture,ve)}else if(Ge){let je=re;for(let Qe=0;Qe<U.textures.length;Qe++){let tt=Ee.get(U.textures[Qe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,ve,je)}}else if(U!==null&&ve!==0){let je=Ee.get(U.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,ve)}S=-1},this.readRenderTargetPixels=function(U,re,ve,xe,se,Ne,Ge,Ke=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je){oe.bindFramebuffer(N.FRAMEBUFFER,je);try{let Qe=U.textures[Ke],tt=Qe.format,Je=Qe.type;if(!ne.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=U.width-xe&&ve>=0&&ve<=U.height-se&&(U.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ke),N.readPixels(re,ve,xe,se,ye.convert(tt),ye.convert(Je),Ne))}finally{let Qe=R!==null?Ee.get(R).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(U,re,ve,xe,se,Ne,Ge,Ke=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je)if(re>=0&&re<=U.width-xe&&ve>=0&&ve<=U.height-se){oe.bindFramebuffer(N.FRAMEBUFFER,je);let Qe=U.textures[Ke],tt=Qe.format,Je=Qe.type;if(!ne.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.bufferData(N.PIXEL_PACK_BUFFER,Ne.byteLength,N.STREAM_READ),U.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ke),N.readPixels(re,ve,xe,se,ye.convert(tt),ye.convert(Je),0);let Tt=R!==null?Ee.get(R).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Tt);let Ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await md(N,Ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ne),N.deleteBuffer(ht),N.deleteSync(Ht),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,re=null,ve=0){let xe=Math.pow(2,-ve),se=Math.floor(U.image.width*xe),Ne=Math.floor(U.image.height*xe),Ge=re!==null?re.x:0,Ke=re!==null?re.y:0;ke.setTexture2D(U,0),N.copyTexSubImage2D(N.TEXTURE_2D,ve,0,0,Ge,Ke,se,Ne),oe.unbindTexture()};let $t=N.createFramebuffer(),cs=N.createFramebuffer();this.copyTextureToTexture=function(U,re,ve=null,xe=null,se=0,Ne=null){Ne===null&&(se!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=se,se=0):Ne=0);let Ge,Ke,je,Qe,tt,Je,ht,Tt,Ht,Lt=U.isCompressedTexture?U.mipmaps[Ne]:U.image;if(ve!==null)Ge=ve.max.x-ve.min.x,Ke=ve.max.y-ve.min.y,je=ve.isBox3?ve.max.z-ve.min.z:1,Qe=ve.min.x,tt=ve.min.y,Je=ve.isBox3?ve.min.z:0;else{let Qn=Math.pow(2,-se);Ge=Math.floor(Lt.width*Qn),Ke=Math.floor(Lt.height*Qn),U.isDataArrayTexture?je=Lt.depth:U.isData3DTexture?je=Math.floor(Lt.depth*Qn):je=1,Qe=0,tt=0,Je=0}xe!==null?(ht=xe.x,Tt=xe.y,Ht=xe.z):(ht=0,Tt=0,Ht=0);let Ct=ye.convert(re.format),$e=ye.convert(re.type),Ot;re.isData3DTexture?(ke.setTexture3D(re,0),Ot=N.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(ke.setTexture2DArray(re,0),Ot=N.TEXTURE_2D_ARRAY):(ke.setTexture2D(re,0),Ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,re.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,re.unpackAlignment);let bt=N.getParameter(N.UNPACK_ROW_LENGTH),Hn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=N.getParameter(N.UNPACK_SKIP_PIXELS),Wn=N.getParameter(N.UNPACK_SKIP_ROWS),oa=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,tt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let Bt=U.isDataArrayTexture||U.isData3DTexture,$n=re.isDataArrayTexture||re.isData3DTexture;if(U.isDepthTexture){let Qn=Ee.get(U),In=Ee.get(re),Nn=Ee.get(Qn.__renderTarget),xl=Ee.get(In.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,Nn.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,xl.__webglFramebuffer);for(let Er=0;Er<je;Er++)Bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,se,Je+Er),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(re).__webglTexture,Ne,Ht+Er)),N.blitFramebuffer(Qe,tt,Ge,Ke,ht,Tt,Ge,Ke,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(se!==0||U.isRenderTargetTexture||Ee.has(U)){let Qn=Ee.get(U),In=Ee.get(re);oe.bindFramebuffer(N.READ_FRAMEBUFFER,$t),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,cs);for(let Nn=0;Nn<je;Nn++)Bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qn.__webglTexture,se,Je+Nn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qn.__webglTexture,se),$n?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,In.__webglTexture,Ne,Ht+Nn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,In.__webglTexture,Ne),se!==0?N.blitFramebuffer(Qe,tt,Ge,Ke,ht,Tt,Ge,Ke,N.COLOR_BUFFER_BIT,N.NEAREST):$n?N.copyTexSubImage3D(Ot,Ne,ht,Tt,Ht+Nn,Qe,tt,Ge,Ke):N.copyTexSubImage2D(Ot,Ne,ht,Tt,Qe,tt,Ge,Ke);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $n?U.isDataTexture||U.isData3DTexture?N.texSubImage3D(Ot,Ne,ht,Tt,Ht,Ge,Ke,je,Ct,$e,Lt.data):re.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,Ne,ht,Tt,Ht,Ge,Ke,je,Ct,Lt.data):N.texSubImage3D(Ot,Ne,ht,Tt,Ht,Ge,Ke,je,Ct,$e,Lt):U.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ne,ht,Tt,Ge,Ke,Ct,$e,Lt.data):U.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ne,ht,Tt,Lt.width,Lt.height,Ct,Lt.data):N.texSubImage2D(N.TEXTURE_2D,Ne,ht,Tt,Ge,Ke,Ct,$e,Lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,bt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Hn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oa),Ne===0&&re.generateMipmaps&&N.generateMipmap(Ot),oe.unbindTexture()},this.initRenderTarget=function(U){Ee.get(U).__webglFramebuffer===void 0&&ke.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ke.setTextureCube(U,0):U.isData3DTexture?ke.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ke.setTexture2DArray(U,0):ke.setTexture2D(U,0),oe.unbindTexture()},this.resetState=function(){P=0,_=0,R=null,oe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function $a(i){let e=new Set;return i.traverse(t=>{if(t.isMesh)for(let n of[].concat(t.material))e.add(n)}),[...e]}function Xd({toast:i,sound:e,changed:t,shadows:n,random:r=Math.random}={}){let s=[],a=new It,o=!1,c=!1;function l(d,{floatXZ:g,ceilingY:b,radius:m,surface:p="wood",room:x}){let v=d.position.clone(),y=d.quaternion.clone(),w=b-m-.08-v.y;if(!(w>0))return;let P=r()*2*Math.PI,_=new H(Math.cos(P),0,Math.sin(P)).normalize(),R=[];d.traverse(T=>{T.isMesh&&T.castShadow&&R.push(T)});let S={node:d,home:v,rest:y,axis:_,phase:P,top:w,dx:g?g[0]-v.x:0,dz:g?g[1]-v.z:0,room:x,surface:p,casters:R,lift:$a(d).map(T=>T.uDynamicLift).filter(Boolean),speed:.35+r()*.65,angle:0,y:0,v:0,t:0,contact:!1,delay:r()*.6,landed:!1,done:!o};s.push(S),o&&(c=!0,u(S,!1),n?.())}function u(d,g){for(let b of d.casters)b.castShadow=g}function f(d){if(o!==d){o=d,c=!!s.length;for(let g of s)g.delay=r()*(d?.6:.32),g.done=g.contact=g.landed=!1,g.v=0,g.startY=g.y,g.startAngle=Math.atan2(Math.sin(g.angle),Math.cos(g.angle)),u(g,!1);n?.(),t?.(d),i?.(d?"Gravity Inverted \xB7 Touch the blue box again to restore":"Gravity Restored"),e?.(d?"antigrav_on":"antigrav_off",null,.14)}}function h(d){if(!c)return!1;let g=!1;for(let b=0;b<s.length;b++){let m=s[b],p=m.node;if(m.done||(g=!0,p.userData.inspecting))continue;let x=d;if(m.delay>0){if(m.delay-=x,m.delay>0)continue;x=-m.delay}m.t+=x;let v=m.phase+m.t*.81;if(o&&m.contact){let _=Math.max(0,m.top-.026-.015*Math.sin(v*2));m.v+=((_-m.y)*45-m.v*9)*x,m.y=Ue.clamp(m.y+m.v*x,0,m.top)}else{let _=o?1.85:-4.6;if(m.y+=(m.v+.5*_*x)*x,m.v+=_*x,o&&m.y>=m.top)m.y=m.top,m.v*=-.17,m.contact=!0;else if(!o&&m.y<=0&&(m.y=0,!m.landed&&m.startY>.04&&e?.({fabric:"rug",ceramic:"tile"}[m.surface]??"wood",p,.044,m.room),m.landed=!0,m.v*=.13,m.v<.11)){m.done=!0,p.position.copy(m.home),p.quaternion.copy(m.rest),m.angle=0;for(let R of m.lift)R.value=0;continue}}let y=Math.min(1,m.y/.65);o?m.angle=Math.PI*Ue.smoothstep(m.y/m.top,0,.94):m.angle=m.startY?m.startAngle*Ue.smoothstep(m.y,0,m.startY):0;let w=Ue.smoothstep(m.y,0,Math.min(1.3,m.top));p.position.set(m.home.x+w*m.dx+.04*y*Math.sin(v),m.home.y+m.y,m.home.z+w*m.dz+.035*y*Math.cos(.83*v)),p.quaternion.copy(m.rest).multiply(a.setFromAxisAngle(m.axis,m.angle)),p.rotateY(y*(.47*Math.sin(v)+.68*Math.sin(m.t*m.speed)));let P=Ue.smoothstep(Math.hypot(m.y,p.position.x-m.home.x,p.position.z-m.home.z),0,.25);for(let _=0;_<m.lift.length;_++)m.lift[_].value=P}if(!g){c=!1;for(let b of s)u(b,!0);n?.()}return!0}return{register:l,update:h,set:f,toggle:()=>f(!o),get inverted(){return o},get active(){return c}}}function jd({camera:i,onActive:e,shadows:t}){let n=new H,r=new H,s=new H,a=new It,o=new It,c=new wn,l,u,f,h,d,g,b,m,p,x,v=new Map,y=(E,I)=>{f+=E*.009,h=Ue.clamp(h+I*.009,-Math.PI/2,Math.PI/2)},w=E=>{d=Ue.clamp(d*E,.62,1.65)};function P(E,I){if(typeof document>"u")return;let F=u=document.createElement("div");F.setAttribute("role","dialog"),F.setAttribute("aria-modal","true"),F.setAttribute("aria-label",E),F.tabIndex=-1,F.style.cssText="position:fixed;inset:0;z-index:9999;touch-action:none;user-select:none;cursor:grab;outline:none;background:radial-gradient(ellipse,transparent 30%,#05050770);display:flex;align-items:flex-end;justify-content:center";let C=document.createElement("div");C.style.cssText="margin:0 14px max(6vh,env(safe-area-inset-bottom));padding:12px 26px;border:1px solid #ffffff30;border-radius:36px;background:#121214cf;backdrop-filter:blur(16px);color:white;text-align:center;font:500 14px/1.5 system-ui;pointer-events:none",C.textContent=[E,I].filter(Boolean).join(" \xB7 ");let j=document.createElement("div");j.style.cssText="font-size:12px;color:#fffc;font-weight:400",j.textContent="Drag to rotate \xB7 ESC or Click to put back",C.append(j),F.append(C),document.body.append(F),document.exitPointerLock?.(),F.focus({preventScroll:!0}),window.addEventListener("keydown",_,!0);let G=0;function L(){let[D,O]=v.values();return Math.max(1,Math.hypot(D.clientX-O.clientX,D.clientY-O.clientY))}F.onpointerdown=D=>{F.setPointerCapture(D.pointerId),v.set(D.pointerId,D),G=v.size>1?1/0:0,F.style.cursor="grabbing"},F.onpointermove=D=>{let O=v.get(D.pointerId);if(!O)return;let B=v.size===2&&L();if(v.set(D.pointerId,D),B)return w(L()/B);let q=D.clientX-O.clientX,fe=D.clientY-O.clientY;G+=Math.hypot(q,fe),y(q,fe)},F.onpointercancel=F.onpointerup=D=>{v.delete(D.pointerId)&&(v.size||(F.style.cursor="grab"),D.type==="pointerup"&&G<5&&S())},F.onwheel=D=>{D.preventDefault(),w(Math.exp(-D.deltaY*.0015))}}function _(E){E.stopImmediatePropagation(),E.code==="Escape"&&(E.preventDefault(),S())}function R(E,{title:I=E?.name,subtitle:F,scale:C=1,rotation:j=[0,0,0]}={}){if(l||!E)return!1;E.updateWorldMatrix(!0,!0);let G=new dt().setFromObject(E,!0);if(G.isEmpty())return!1;G.getCenter(n);let L=G.getSize(s).length()*.5;E.worldToLocal(n);let D=[];E.traverse(B=>{B.isMesh&&B.castShadow&&(D.push(B),B.castShadow=!1)});let O=$a(E).map(B=>[B,B.uDynamicLift?.value??0]);return l={node:E,mats:O,casters:D,scale:C,radius:L,position:E.position.clone(),q:E.quaternion.clone(),s:E.scale.clone(),closing:!1,orient:new It().setFromEuler(new wn(...j))},E.userData.inspecting=!0,p=x=g=b=f=h=0,d=m=1,e?.(!0),t?.(),P(I,F),!0}function S(){l&&(l.closing=!0)}function T(E){if(!l)return;let{node:I,q:F,s:C,position:j,radius:G,mats:L,closing:D,orient:O}=l,B=D?0:1,q=17,fe=x+q*(p-B),Ae=Math.exp(-q*E);if(p=B+(p-B+fe*E)*Ae,x=(x-q*fe*E)*Ae,D&&p<5e-4){I.position.copy(j),I.quaternion.copy(F),I.scale.copy(C);for(let[Y,le]of L)Y.uDynamicLift&&(Y.uDynamicLift.value=le),Y.uInspect&&(Y.uInspect.value=0);for(let Y of l.casters)Y.castShadow=!0;delete I.userData.inspecting,l=null,v.clear(),u&&(window.removeEventListener("keydown",_,!0),u.remove(),u=null),t?.(),e?.(!1);return}g=Ue.damp(g,h,18,E),b=Ue.damp(b,f,18,E),m=Ue.damp(m,d,16,E);let Pe=.66,de=Pe*Math.tan(i.getEffectiveFOV()*Math.PI/360)*Math.min(1,i.aspect),Q=Math.min(Pe*.74,de*.7*l.scale*m)/Math.max(G,1e-4);i.localToWorld(r.set(0,0,-Pe)),i.getWorldQuaternion(o),I.parent&&(I.parent.worldToLocal(r),o.premultiply(I.parent.getWorldQuaternion(a).invert())),o.multiply(a.setFromEuler(c.set(g,b,0,"YXZ"))).multiply(O),I.scale.copy(C).multiplyScalar(Ue.lerp(1,Q,p)),I.quaternion.copy(F).slerp(o,p),s.copy(n).multiply(C).applyQuaternion(F).add(j),I.position.lerpVectors(s,r,p).sub(s.copy(n).multiply(I.scale).applyQuaternion(I.quaternion));let V=Ue.smoothstep(I.position.distanceTo(j),0,.25);for(let[Y,le]of L)Y.uDynamicLift&&(Y.uDynamicLift.value=Math.max(le,V)),Y.uInspect&&(Y.uInspect.value=p)}return{open:R,close:S,update:T,rotate:y,magnify:w,get active(){return!!l}}}function Yd(i,e,t){let n=new dt().setFromObject(i),r=new yt({uniforms:{t,center:{value:n.getCenter(new H)},span:{value:n.getSize(new H).x}},transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0,vertexShader:`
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
      }`});i.traverse(s=>{s.isMesh&&(s.material=r,s.castShadow=!1,s.userData.glass=!0)})}function Kd(i,e,t){let n=new za,r=new Tn(1,1);n.index=r.index,n.attributes=r.attributes,n.instanceCount=12;let s=new yt({uniforms:{t},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`)},i.needsUpdate=!0}function Zd(i,e){let t=i?.masterNode?.();if(!t||!e)return;let n=t.context,r=n.currentTime,s=n.createGain(),a=n.createPanner(),o=e.getWorldPosition(new H);a.positionX.value=o.x,a.positionY.value=o.y,a.positionZ.value=o.z,s.connect(a).connect(t),s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(.022,r+.65),s.gain.exponentialRampToValueAtTime(1e-5,r+7.9);for(let c of[50,57,61,64,69])for(let l of[-4,4]){let u=n.createOscillator();u.frequency.value=440*2**((c-69)/12),u.detune.value=l,u.connect(s),u.start(r),u.stop(r+8)}}function $d(i){let e=i.onBeforeCompile,t=i.customProgramCacheKey(),n=i.metalness>.7;if(i.userData.cavity==="bunny"&&i.name.endsWith("_obsidian")){i.envMapIntensity=1.1,i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=.16;`)},i.customProgramCacheKey=()=>t+"/onyx";return}i.customProgramCacheKey=()=>t+"/studio/"+n,i.onBeforeCompile=function(r,s){if(e.call(this,r,s),r.uniforms.uInspect=i.uInspect,n){r.fragmentShader=`uniform float uInspect;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        vec3 ray=reflect(-geometryViewDir,geometryNormal);
        vec2 panel=abs((ray.xy-vec2(-.51,.74))*vec2(1.,1.45));
        float key=(1.-smoothstep(.18,.32,max(panel.x,panel.y)))*smoothstep(.02,.35,ray.z);
        float strip=dot(ray,normalize(vec3(.92,.25,-.32)));
        vec3 probe=reflectedLight.indirectSpecular;
        float strength=dot(probe,vec3(.30,.60,.10));
        reflectedLight.indirectSpecular=probe*mix(.135,.94,smoothstep(.32,1.66,strength))*vec3(1.13,1.,.84);
        reflectedLight.directSpecular*=.22;
        reflectedLight.directDiffuse*=.10;
        reflectedLight.indirectDiffuse*=.19;
        reflectedLight.indirectSpecular+=material.specularColor*
          (key*vec3(11.,10.,9.)+smoothstep(.95,.995,strip)*vec3(4.6,4.8,5.))*(.78+.22*uInspect);`).replace("#include <aomap_fragment>",Ze.aomap_fragment.replace("computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness )","pow(ambientOcclusion,1.4)"));return}r.fragmentShader=`uniform float uInspect;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float keyLight=max(0.,dot(geometryNormal,normalize(vec3(-.57,.74,.8))));
        float rim=pow(1.-saturate(dot(geometryNormal,geometryViewDir)),3.);
        reflectedLight.indirectDiffuse+=uInspect*material.diffuseColor*(vec3(.14)+vec3(.48,.43,.37)*keyLight);
        reflectedLight.indirectSpecular+=uInspect*material.specularColor*
          (vec3(.58,.71,.88)*rim+vec3(.38,.35,.30)*pow(keyLight,8.));`)}}var ix="water_tap fridge_chime microwave_hum microwave_ding toaster_pop simmer_loop fan_hum printer_step shredder antigrav_on antigrav_off globe_spin gift_chime vinyl_drop tardis_warp";function tp(i,e="audio/"){for(let t of ix.split(" "))i.audio.clips[t]=[e+t+".wav"]}var Qd={hallEasterBunny:["Golden Collectible Bunny","A gift from the Hall"],officeGlobeSpin:["Vintage World Globe","23.5\xB0 axial tilt"],printerPostcard:["Greetings from New York","Apartment postcard"],zerog_kitchen_enamel_pot:["Enamel Dutch Oven","Kitchen"],zerog_living_pillow_geo:["Mid-Century Pillow","Mid-century textile"],zerog_living_plush_bear:["Plush Bear","Living room"],zerog_music_piano_bowl:["Turned Piano Bowl","Music room"],zerog_office_binoculars:["Vintage Binoculars","Manhattan"],zerog_office_bull:["Desk Bull","Office"]},Ys={faucetHandle:"Turn On Faucet",fridgeDoor:"Open Fridge",microwaveDoor:"Open Microwave",microwaveStart:"Run Microwave \xB7 10s",toasterLever:"Pop Toast",stoveBurner:"Simmer Pot",potLid:"Lift Lid",xmas_tree_fairy_lights:"Cycle Tree Lights",hallGiftLid:"Open Gift Box",hallCredenzaL:"Open Credenza",hallCredenzaR:"Open Credenza",pianoDemo:"Play Satie Demo",tardisPoster:"Touch the Blue Box",daw:"Play Studio Loop",bedroomFanBlades:"Cycle Fan Speed",printer:"Print NYC Postcard",closetDoorL:"Open Closet",closetDoorR:"Open Closet",bedroomShadeL:"Roll Shade",bedroomShadeR:"Roll Shade",officeFanBlades:"Toggle Desk Fan",officeGlobeSpin:"Spin Globe \xB7 F Inspect",shredderPaper:"Shred Memo",zerog_office_binoculars:"Telephoto \xB7 F Inspect"},ep={deskFanPick:"officeFanBlades",fanHub:"bedroomFanBlades",treePick:"xmas_tree_fairy_lights",potPick:"stoveBurner",tapPick:"faucetHandle",hallGiftBase:"hallGiftLid",zerog_kitchen_toaster_body:"toasterLever",toasterToast:"toasterLever",potSimmer:"stoveBurner",studioMidi:"daw",studioMonitor:"daw",printerSlot:"printer",xmas_tree_star:"xmas_tree_fairy_lights"},rx={nyc_office:[["deskFanPick","officeFanBlades",[-2.051,.79,4.361],[.23,.23,.21]]],nyc_living_room:[["treePick","xmas_tree_fairy_lights",[-5.13,1.19,-2.12],[.59,1.49,.62]]],nyc_music_bedroom:[["tardisPoster","tardisGlow",[-7.757,2.012,3.553],[.008,.817,.545]],["pianoDemo","pianoKeyGlow",[-4.899,.902,2.649],[.035,.069,1.36]]],nyc_kitchen_dining:[["potPick","potLid",[-13.33,.997,.368],[.235,.116,.235]],["tapPick","faucetHandle",[-13.08,1.014,1.806],[.11,.18,.09]],["microwaveStart","microwaveDoor",[-13.464,1.598,.242],[.032,.37,.138]]],nyc_bedroom:[["fanHub","bedroomFanBlades",[1.78,2.537,-5.284],[.29,.27,.29]],["printer","printerPostcard",[3.678,.621,-4.014],[.345,.397,.423]]]},sx=["Warm Classic","Starlight Twinkle","Cozy Candle Flicker","Off"],ax={nyc_living_room:3.09764,nyc_office:2.7685,nyc_bedroom:2.78964,nyc_music_bedroom:2.99453,nyc_kitchen_dining:2.9046},np=[0,1,0],ox=new H(...np),Vu=2*Math.PI,Ks=(i,e=0,t=1)=>Ue.smoothstep(i,e,t),xr=[];for(let i=0;i<10;i++){let e=i*3,t=i%2===0;xr.push([e,t?43:38,.41]),(t?[59,62,66]:[57,61,66]).forEach((r,s)=>xr.push([e+1+s*.019,r,.32+s*.038]))}[78,81,79,78,73,71,73,74,69].forEach((i,e)=>xr.push([13+e,i,.59-.014*e]));xr.sort((i,e)=>i[0]-e[0]);function cx(i,e,t){let n=new di(1,1,1),r=new Hi(n,new rn({color:16760169,transparent:!0,opacity:.76,depthWrite:!1}),16);r.userData.glass=r.userData.eggDynamic=!0,r.frustumCulled=!1,r.visible=!1,i.add(r);let s=new Ye,a=new Map,[o,c]=e;return{play(l){a.set(l,0)},update(l){if(!a.size)return;let u=0;for(let[f,h]of a){if(h>.57){a.delete(f);continue}a.set(f,h+l);let d=f-21,g=d%12,b=Math.floor(d/12)*7+[0,.5,1,2,2.5,3,3.5,4,5,5.5,6,6.5][g],m=b%1!==0,p=o+(b+.5)*(c-o)/52,x=(m?.092:.135)*(1-Ks(h,.26,.57)),v=t?.[f-21];if(v?(s.makeScale(...v.size).setPosition(...v.center),s.elements[0]*=1-Ks(h,.26,.57)):(s.makeScale(x,.001,m?.012:.019),s.setPosition(-5.028+(p-o)*.021+(m?.021:0),m?.711:.693,p)),r.setMatrixAt(u++,s),u===16)break}r.count=u,r.visible=u>0,r.instanceMatrix.needsUpdate=!0}}}function ip({camera:i,audio:e,lights:t,screens:n,player:r,input:s,toast:a,shadows:o,invalidate:c,manifest:l=[],piano:u,keyPositions:f,setFov:h,random:d}={}){let g=new Map,b=new Map,m=new Map,p={value:0},x={value:0},v={tree:0,fan:0,deskFan:!1,microwave:0,toaster:0,printed:!1,demo:!1,zoom:!1,water:!1,simmer:!1,gift:!1,fridge:!1},y=0,w,P,_,R,S,T,E=0,I=0,F=0,C=0,j=0,G=!1,L=0,D=0,O=0,B=0,q=ue=>g.get(ue),fe=ue=>q(ue)?.node;function Ae(ue,A,M=.12,k,X=!1){let te=typeof A=="string"?fe(A):A;if(!(!te&&!i))return e?.play?.(ue,te??i,new H,{room:k,volume:M,loop:X})}function Pe(ue,A,M,k=.075,X=1){let te=b.get(ue);if(te)M?(te.rate=X,te.voice?.source.playbackRate.setTargetAtTime(X,te.voice.source.context.currentTime,.2)):(b.delete(ue),te.voice&&de(te.voice));else if(M){let W={rate:X};b.set(ue,W),Promise.resolve(Ae(A,ue,k,q(ue)?.room,!0)).then(we=>{if(we){if(b.get(ue)!==W)return de(we);W.voice=we,we.source.playbackRate.value=W.rate}})}}function de(ue){ue.volume=0,ue.source.stop(ue.source.context.currentTime+.4)}let Q=Xd({toast:a,sound:Ae,shadows:o,random:d,changed:ue=>{R&&(R.checked=ue)}}),V=jd({camera:i,shadows:o,onActive:ue=>{ue&&(r?.interrupt(),r?.keys.clear(),s?.reset()),c?.()}});function Y(ue,A){A.updateWorldMatrix(!0,!0);let M=new Map,k=new Map,X=[],te=[];A.traverse(W=>{if(W.parent?.name.startsWith("zerog_")&&!W.userData.part)return;W.name&&M.set(W.name,W);let we=W.material?.name;we==="Xmas Fairy Glow"&&M.set("xmas_tree_fairy_lights",W),we==="Xmas Star Glow"&&M.set("xmas_tree_star",W),(we==="Evergreen"||we==="Evergreen.001")&&X.push(W);let K=W.userData.egg??W.name;K==="pianoKeyGlow"&&(W.visible=!1,W.userData.glass=!0,g.set(K,{node:W})),(Ys[K]||Qd[K]||ep[K]||W.userData.inspectable||W.userData.zerog||K.startsWith("zerog_")||/^(faucetWater|faucetRipple|fridgeInterior|fridgeLight|microwaveLight|microwavePlate|toasterCoils|toasterToast|xmas_tree_star|turntableArm|turntableLed|tardisGlow)$/.test(K))&&k.set(K,{id:K,node:W.name,...W.userData})});for(let W of["xmas_tree_fairy_lights","xmas_tree_star"])M.has(W)&&!k.has(W)&&k.set(W,{id:W});for(let[W,we,K,J]of rx[ue]??[]){if(!M.has(we)||M.has(W))continue;let he=new gt(new di(...J),new rn({visible:!1}));he.name=W,he.position.fromArray(K),A.add(he),M.set(W,he),k.set(W,{id:W})}for(let W of l){if(W.room&&W.room!==ue)continue;let we=W.id??W.node;we!==W.node&&k.delete(W.node),k.set(we,{...k.get(we),...W,id:we})}for(let[W,we]of k){let K=M.get(we.node??W)??M.get(xt.sanitizeNodeName(we.node??W));if(!K||g.has(W)||W==="pianoKeyGlow")continue;let J=new dt().setFromObject(K);if(J.isEmpty())continue;let he=J.getCenter(new H),Z=new pn;A.add(Z),Z.position.copy(he),we.pivot||we.restCenter?Z.position.fromArray(we.pivot??we.restCenter):K.userData.part===W&&K.position.lengthSq()&&Z.position.copy(K.position),Z.attach(K);let ge=we.zerog??W.startsWith("zerog_"),pe=$a(Z),[ye,me]=Qd[W]??[],Ie=we.inspectable??!!ye,z=Ie?{title:ye??we.label??W,subtitle:me,...Ie===!0?we:Ie}:null;if(z||ge||we.travel||we.displacement)for(let ce of pe)ce.uDynamicLift={value:0},ce.uInspect={value:0},z&&!ce.lightMap&&ce.isMeshStandardMaterial&&$d(ce);W==="printerPostcard"&&(z.scale=1.38),(W==="zerog_living_pillow_geo"||W==="zerog_living_plush_bear")&&(z.rotation=[0,-1.42,0]),W==="hallEasterBunny"&&(z.rotation=[.4,-.25,0]),W==="officeGlobeSpin"&&(z.scale=1.67),W==="hallEasterBunny"&&(z.title="Golden Bunny");let ae=we.action??ep[W]??W,be=Ys[ae]??(z?"Inspect \xB7 "+z.title:null);be&&(Z.userData.action={kind:"egg",id:W,room:ue,label:be});let Re=we.axis??(W==="officeGlobeSpin"?[.39875,.91706,0]:W==="officeFanBlades"?[0,0,1]:np),_e={...we,id:W,node:Z,room:ue,mats:pe,info:z,action:ae,axis:new H(...Re).normalize(),home:Z.position.clone(),value:0,angle:0};if(g.set(W,_e),Z.traverse(ce=>{ce.isMesh&&(ce.userData.eggDynamic=!0,ce.userData.glass=!be)}),ge){let ce=we.radius??J.getSize(new H).length()*.5,Fe=we.surface??(/bear|pillow|throw|towel|plush/.test(W)?"fabric":/mug|pot|plate|glass/.test(W)?"ceramic":"wood"),ie=we.ceilingY??(W.startsWith("zerog_hall_")?2.90461:ax[ue]);te.push({n:Z,room:ue,radius:ce,ceilingY:ie,surface:Fe,carry:we.carry,floatXZ:we.floatXZ})}if((W==="faucetWater"||W==="faucetRipple")&&(Yd(Z,W==="faucetRipple",p),Z.visible=v.water),W==="xmas_tree_fairy_lights"){let ce=pe.filter(Fe=>/fairy glow/i.test(Fe.name));for(let Fe of ce.length?ce:pe)Jd(Fe,p,x)}if(W==="stoveBurner"){let ce=we.steamOrigin?new H(...we.steamOrigin):he.clone().addScaledVector(ox,.17);P=Kd(A,ce,p)}if(["fridgeLight","microwaveLight","toasterCoils","stoveBurner","turntableLed","tardisGlow"].includes(W)&&ee(W,0),W==="microwaveDoor"){let ce=new gt(new Tn(.42,.21),new pi({color:3221798,roughness:.23,transparent:!0,opacity:1,side:Nt,forceSinglePass:!0}));ce.rotation.y=Math.PI/2,ce.position.set(.006,-.021,-.3055),ce.userData.glass=ce.userData.eggDynamic=!0,Z.add(ce),_e.pane=ce.material;for(let Fe of pe){if(Fe.name==="MetalChrome")continue;let ie=Fe.customProgramCacheKey(),Te=Fe.onBeforeCompile;Fe.customProgramCacheKey=()=>ie+"/microwaveWindow",Fe.onBeforeCompile=(De,Ce)=>{Te.call(Fe,De,Ce),De.vertexShader=`varying vec3 atDoor;
`+De.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
atDoor=position;`),De.fragmentShader=`varying vec3 atDoor;
`+De.fragmentShader.replace("void main() {",`void main() {
              if(abs(atDoor.z-.617)<.209&&abs(atDoor.y-1.579)<.104)discard;`)}}}if(W==="toasterCoils"&&(Z.position.y+=.006,Z.visible=!1),W==="tardisGlow"){let ce=new gt(new Tn(.59,.87),new yt({uniforms:{strength:{value:0}},transparent:!0,depthWrite:!1,blending:qr,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float strength;
          void main(){vec2 d=(.5-abs(v-.5))*vec2(.59,.87);
          float edge=min(d.x,d.y);
          gl_FragColor=vec4(.02,.59,1.,strength*smoothstep(0.,.026,edge)*(.09+.9*exp(-32.*abs(edge-.03))));}`}));ce.rotation.y=Math.PI/2+.006,ce.position.set(.009,0,0),ce.userData.glass=!0,Z.add(ce),w=ce.material.uniforms.strength,Z.visible=!1,K.visible=!0;for(let Fe of pe)Fe.opacity=.82,Fe.depthWrite=!1,Fe.transparent=!0}W==="hallEasterBunny"&&le(W,!0),W==="turntableLed"&&Z.scale.setScalar(1.45),["fridgeInterior","fridgeLight","hallCredenzaInterior","microwavePlate","printerPostcard"].includes(W)&&(Z.visible=!1)}for(let W of te){if(W.carry)for(let we of W.carry){let K=q(we);K&&(W.n.attach(K.node),K.home.copy(K.node.position))}Q.register(W.n,W)}if(fe("xmas_tree_fairy_lights"))for(let W of X)W.userData.action=fe("xmas_tree_fairy_lights").userData.action;u?.room===ue&&!_&&(_=cx(A,u.keyRange,f))}function le(ue,A){fe(ue)?.traverse(M=>{M.isMesh&&(M.visible=!A)}),c?.()}function ee(ue,A,M=16755288){let k=q(ue);if(k)for(let X of k.mats)X.emissive&&(X.emissive.set(M),X.emissiveIntensity=A)}function Se(ue,A){!ue||ue.node.userData.inspecting||(ue.angle=A%Vu,ue.node.quaternion.setFromAxisAngle(ue.axis,ue.angle))}function Be(ue,A,M=0,k=0){let X=q(ue);if(!X||X.node.userData.inspecting)return;X.value=A;let te=X.displacement??X.travel??k;if(X.scaleY!=null){X.node.scale.y=Ue.lerp(1,X.scaleY,A);return}Array.isArray(te)?X.node.position.copy(X.home).addScaledVector(X.delta??=new H(...te),A):te&&X.node.position.copy(X.home).addScaledVector(X.axis,te*A);let W=X.openAngle??M;W&&Se(X,W*A);let we=X.node.position.distanceTo(X.home);if((we||te)&&!(Q.active&&X.node.parent===fe("zerog_kitchen_toaster_body")))for(let K of X.mats)K.uDynamicLift&&(K.uDynamicLift.value=Ks(we,0,.25))}function N(ue,A,M,k=0){let X=q(ue);X&&m.set(ue,{from:X.value,to:Number(A),angle:M,travel:k,t:0})}function Me(ue){v.microwave=ue,q("microwaveDoor").pane.opacity=ue?.26:1,fe("microwavePlate").visible=!!ue||v.door,Pe("microwaveDoor","microwave_hum",ue>0,.054)}function $(){v.zoom=!v.zoom,v.zoom&&(T=r?.fov??i?.fov??68);let ue=v.zoom?24:T;h?h(ue):i&&(i.fov=ue,i.updateProjectionMatrix()),!(typeof document>"u")&&(S||(S=document.createElement("div"),S.style.cssText="position:fixed;inset:0;pointer-events:none;background:#020207ca;mask:radial-gradient(circle at 37% 50%,transparent 30vmin,black 48vmin),radial-gradient(circle at 63% 50%,transparent 30vmin,black 48vmin);mask-composite:intersect;transition:opacity .24s;opacity:0",document.body.append(S)),S.style.opacity=v.zoom?"1":"0",v.zoom&&a?.("Telephoto \xB7 ESC to exit"))}function ne(ue,A=!1){let M=q(ue);if(!M||V.active||(y++,ue==="hallEasterBunny"&&!v.gift))return!1;if(ue==="printerPostcard"&&!v.printed&&fe("printer"))return ne("printer");if(M.info&&(A||!Ys[M.action])&&(ue!=="printerPostcard"||v.printed))return V.open(M.node,M.info);switch(M.action){case"faucetHandle":v.water=!v.water,N("faucetHandle",v.water,-.67);for(let k of["faucetWater","faucetRipple"])fe(k)&&(fe(k).visible=v.water);Pe("faucetHandle","water_tap",v.water,.15);break;case"fridgeDoor":v.fridge=!v.fridge,fe("fridgeInterior").visible=fe("fridgeLight").visible=!0,N(ue,v.fridge,1.55),Pe(ue,"microwave_hum",v.fridge,.035,.66),Ae(v.fridge?"fridge_chime":"cabinet_close",ue,.095);break;case"microwaveDoor":case"microwaveStart":v.door=M.action==="microwaveDoor"&&!v.door,N("microwaveDoor",v.door,-1.56),Me(v.door?0:10);break;case"toasterLever":v.toaster||(L=0,v.toaster=4,N("toasterLever",!0,0,-.036),N("toasterToast",!1,0,.055),fe("toasterCoils").visible=!0,ee("toasterCoils",9,16726277),ee("toasterToast",.17,16729860),Ae("click",ue));break;case"potLid":v.lid=!v.lid,N(ue,v.lid,-.32,.096);break;case"stoveBurner":v.simmer=!v.simmer,v.lid=v.simmer,N("potLid",v.lid),ee("stoveBurner",v.simmer?2.6:0,16729360),P&&(P.visible=v.simmer),Pe("stoveBurner","simmer_loop",v.simmer,.11);break;case"xmas_tree_fairy_lights":{v.tree=x.value=(v.tree+1)%4;let k=t?.fixtures?.xmas;k?k.override=[null,.93,.66,0][v.tree]:ee("xmas_tree_fairy_lights",[3,4,3,0][v.tree]),k||ee("xmas_tree_star",[2.4,3,1.8,0][v.tree]),a?.(sx[v.tree]),Ae("gift_chime",ue,.067);break}case"hallGiftLid":v.gift=!v.gift,N("hallGiftLid",v.gift,-.52,M.openAngle==null?.21:0),le("hallEasterBunny",!v.gift),Ae(v.gift?"gift_chime":"cabinet_close",ue);break;case"hallCredenzaL":case"hallCredenzaR":case"closetDoorL":case"closetDoorR":{let k=M.action.slice(0,-1);v[k]=!v[k],k==="hallCredenza"&&(fe("hallCredenzaInterior").visible=!0),N(k+"L",v[k],1.44),N(k+"R",v[k],-1.44),Ae(v[k]?"cabinet":"cabinet_close",ue);break}case"bedroomShadeL":case"bedroomShadeR":v[ue]=!v[ue],N(ue,v[ue],0,1.05);break;case"pianoDemo":v.demo=!v.demo,E=I=0;break;case"tardisPoster":B=1.65,fe("tardisGlow")&&(fe("tardisGlow").visible=!0),Ae("tardis_warp",ue,.15),Q.toggle();break;case"daw":n?.startDAW?.(),Zd(e,M.node);break;case"bedroomFanBlades":v.fan=(v.fan+1)%4,Pe("bedroomFanBlades","fan_hum",!!v.fan,.082,[0,.64,.96,1.31][v.fan]),a?.(["Off","Gentle","Medium","High"][v.fan]);break;case"printerPostcard":case"printer":if(v.printed)return ne("printerPostcard");D||(fe("printerPostcard").visible=!0,D=2.5,Pe("printerPostcard","printer_step",!0,.09));break;case"officeFanBlades":v.deskFan=!v.deskFan,Pe("officeFanBlades","fan_hum",v.deskFan,.07,1.32);break;case"officeGlobeSpin":j=Math.min(10,j+5.8),Ae("globe_spin",ue,.08);break;case"shredderPaper":O||(O=.78,Ae("shredder",ue));break;case"zerog_office_binoculars":$();break;default:return!1}return!0}function oe(ue,A){_?.play(ue),n?.notifyPianoNote?.(ue,A)}function Le(ue,A,M,k){if(!A&&!M)return 0;A=Ue.damp(A,M,M?2.1:1.34,k);let X=q(ue);return X&&Se(X,X.angle+A*k),A<.005?0:A}function Ee(ue){(Q.active||V.active||m.size||D||O||L||v.toaster||v.microwave||F||C)&&y++,p.value+=ue;let A=p.value,M=Q.active&&Q.update(ue);V.active&&V.update(ue);let k=!!e?.musicState?.().playing;if(k!==G&&(G=k,N("turntableArm",k,-.46),ee("turntableLed",k?3:0,16728609),k&&fe("turntableArm")&&Ae("vinyl_drop","turntableArm",.12)),G&&ee("turntableLed",2.4+1.3*Math.sin(23*A),16747551),m.size){for(let[te,W]of m){W.t=Math.min(1,W.t+ue/(te.startsWith("bedroomShade")?1.05:.58));let we=Ks(W.t);te==="hallGiftLid"&&W.to&&(we=W.t===1?1:1-Math.exp(-6*W.t)*(Math.cos(10*W.t)+.6*Math.sin(10*W.t))),Be(te,Ue.lerp(W.from,W.to,we),W.angle,W.travel),W.t===1&&(m.delete(te),te==="fridgeDoor"&&!v.fridge&&(fe("fridgeInterior").visible=fe("fridgeLight").visible=!1),te==="hallCredenzaL"&&!v.hallCredenza&&(fe("hallCredenzaInterior").visible=!1))}c?.(),o?.(!0)}else(M||D||O||L)&&c?.();let X=q("fridgeInterior")?.mats[0].cavity.power.value;if(X){let te=q("fridgeDoor").value,W=v.microwave?1.28:q("microwaveDoor").value;X.x!==te&&(X.x=te,ee("fridgeLight",te*2.6,16774362)),X.y!==W&&(X.y=Math.abs(X.y-W)<.003?W:Ue.damp(X.y,W,12,ue),ee("microwaveLight",X.y*2,16768422),c?.())}if(v.microwave){let te=q("microwavePlate");te&&Se(te,te.angle+Math.min(ue,v.microwave)*Vu/10),v.microwave-=ue,v.microwave<1e-8&&(Me(0),Ae("microwave_ding","microwaveDoor",.14),a?.("DING!"))}if(v.toaster)v.toaster-=ue,v.toaster<1e-8&&(v.toaster=0,ee("toasterCoils",0),ee("toasterToast",0),fe("toasterCoils").visible=!1,N("toasterLever",!1,0,-.036),Ae("toaster_pop","toasterLever",.16),Be("toasterToast",1,0,.055),L=.48);else if(L){L=Math.max(0,L-ue);let te=.48-L;Be("toasterToast",1+.42*Math.sin(te*29)*Math.exp(-9*te)*Ks(L,0,.12),0,.055)}if(F=Le("bedroomFanBlades",F,[0,3.8,7.9,13.8][v.fan],ue),C=Le("officeFanBlades",C,v.deskFan?23:0,ue),j&&!fe("officeGlobeSpin")?.userData.inspecting){let te=q("officeGlobeSpin");te&&Se(te,te.angle+j*ue),j*=Math.exp(-.86*ue),j<.013&&(j=0)}if(D){D=D-ue<1e-8?0:D-ue;let te=1-D/2.5;Be("printerPostcard",te-.002*Math.sin(Vu*24*te),0,[0,0,.18]),D||(v.printed=!0,Pe("printerPostcard","printer_step",!1))}if(O&&(O=Math.max(0,O-ue),Be("shredderPaper",O?Ks(1-O/.78):0,0,-.214)),B&&(B=Math.max(0,B-ue),w.value=2*Math.sin(Math.PI*B/1.65),ee("tardisGlow",Math.sin(Math.PI*B/1.65)*(3.4+1.1*Math.sin(25*A)),2740223),!B&&fe("tardisGlow")&&(fe("tardisGlow").visible=!1)),_?.update(ue),v.demo){for(E+=ue*76/60;I<xr.length&&xr[I][0]<=E;){let[,te,W]=xr[I++];e?.piano?.(te,W),oe(te,W)}I===xr.length&&(v.demo=!1)}}function ke(ue,A=()=>!1){R=ue;let M=new AbortController,{signal:k}=M;return R&&(R.checked=Q.inverted,R.addEventListener("change",()=>Q.set(R.checked),{signal:k})),window.addEventListener("keydown",X=>{if(!(X.repeat||X.altKey||X.ctrlKey||X.metaKey||X.defaultPrevented||V.active||A()||X.target.matches?.("input,select,textarea,[contenteditable=true]"))){if(X.code==="Escape"&&v.zoom)$();else return;X.preventDefault()}},{capture:!0,signal:k}),()=>M.abort()}function He(ue){let{action:A,info:M}=q(ue);return A==="printerPostcard"||A==="printer"?v.printed?"Inspect \xB7 NYC Postcard":Ys.printer:A==="faucetHandle"&&v.water?"Turn Off Faucet":A==="fridgeDoor"&&v.fridge?"Close Fridge":A==="microwaveDoor"&&v.door?"Close & Run \xB7 10s":A==="hallGiftLid"&&v.gift?"Close Gift Box":A==="stoveBurner"&&v.simmer?"Stop Simmering":A==="potLid"&&v.lid?"Lower Lid":A==="tardisPoster"&&Q.inverted?"Restore Gravity":A==="pianoDemo"&&v.demo?"Stop Satie Demo":A==="zerog_office_binoculars"&&v.zoom?"Exit Telephoto \xB7 ESC":v[A.slice(0,-1)]&&/^(closetDoor|hallCredenza)/.test(A)?Ys[A].replace("Open","Close"):Ys[A]??"Inspect \xB7 "+M.title}return{get revision(){return y},manifest:l,bind:Y,activate:ne,prompt:He,controls:ke,update:Ee,inspect:V,gravity:Q,state:v,note:oe,node:fe,highlight:ue=>_?.play(ue)}}var Gu=[[-.1095,3.9696,-.091,3.9694],[-.3603,3.9719,-.404,3.9723],[-.2536,4.0147,-.254,3.971],[-.2628,2.9658,-.254,3.971],[-.0896,4.1194,-.0956,4.1195],[.0597,4.0372,.0604,4.118],[-.3603,3.9719,-.254,3.971],[-.1095,3.9696,-.254,3.971],[-.0956,4.1195,-.2526,4.121],[-.404,3.9723,-.4254,1.5285],[-.4254,1.5285,-.4311,.88],[-.2843,.522,-.2628,2.9658],[-.328,.5223,-.2843,.522],[-.328,.5223,-.408,.523],[4.6673,2.9103,4.578,2.911],[4.7261,2.6753,4.728,2.9098],[4.5767,2.7514,4.5748,2.517],[4.6355,2.5165,4.7248,2.5158],[4.6446,.1424,4.5554,.1431],[-.2532,4.0517,-.2536,4.0147],[-.2526,4.121,-.2532,4.0517],[.0597,4.0372,.059,3.968],[4.728,2.9098,4.6673,2.9103],[4.578,2.911,4.5767,2.7514],[4.7248,2.5158,4.7261,2.6753],[4.5748,2.517,4.6355,2.5165],[4.7054,.1419,4.6446,.1424],[-.2945,-.6419,-.2943,-.618],[-.3387,-.6996,-.295,-.7],[-.2943,-.618,-.3864,-.6172],[-.2945,-.6419,-.295,-.7],[4.5536,-.074,4.551,-.393],[4.7028,-.1771,4.7054,.1419],[4.6117,-.3935,4.701,-.3942],[-.3387,-.6996,-.396,-.6991],[-.396,-.6171,-.3864,-.6172],[4.5554,.1431,4.5536,-.074],[4.7028,-.1771,4.701,-.3942],[4.6117,-.3935,4.551,-.393],[-2.66,-2.86,-2.7108,-2.86],[-2.76,-2.96,-2.76,-3.6417],[-2.66,-4.3,-2.66,-3.6183],[-2.76,-4.4,-2.7092,-4.4],[-2.7108,-2.86,-2.76,-2.86],[-2.66,-3.6183,-2.66,-2.86],[-2.76,-3.6417,-2.76,-4.4],[-2.7092,-4.4,-2.66,-4.4],[-1.309,-3.381,-1.309,-3.2673],[-1.386,-3.381,-1.3587,-3.381],[-1.309,-3.2207,-1.309,-3.2661],[-1.41,-2.86,-1.41,-3.1244],[-1.309,-2.86,-1.3603,-2.86],[-1.309,-3.2661,-1.309,-3.2673],[-1.41,-3.381,-1.4094,-3.381],[-1.4094,-3.381,-1.386,-3.381],[-1.3587,-3.381,-1.309,-3.381],[-1.41,-3.1244,-1.41,-3.381],[-1.309,-3.1166,-1.309,-3.2207],[-1.3603,-2.86,-1.41,-2.86],[-1.309,-2.96,-1.309,-3.1166],[-.0896,4.1219,-.0896,4.1194],[-.0082,4.1866,-.089,4.1874],[-.0217,3.9687,.059,3.968],[.0607,4.1491,.0604,4.118],[-.0082,4.1866,.0111,4.1865],[-.089,4.1874,-.0896,4.1219],[.061,4.186,.0607,4.1491],[.0111,4.1865,.061,4.186],[-.091,3.9694,-.0217,3.9687],[4.6039,4.1424,4.535,4.143],[4.6791,3.4789,4.685,4.1417],[4.5299,3.5747,4.524,2.912],[4.5299,3.5747,4.5313,3.7333],[4.5932,2.9114,4.674,2.9107],[4.6157,4.1423,4.6039,4.1424],[4.685,4.1417,4.6157,4.1423],[4.5313,3.7333,4.535,4.143],[4.674,2.9107,4.6791,3.4789],[4.5932,2.9114,4.578,2.9115],[4.4637,-.5423,4.4872,-.5425],[4.4421,-.3921,4.315,-.391],[4.5504,-.462,4.551,-.393],[4.4421,-.3921,4.4726,-.3923],[4.4872,-.5425,4.5497,-.543],[4.5503,-.4737,4.5504,-.462],[4.4726,-.3923,4.551,-.393],[4.5497,-.543,4.5503,-.4737],[-.2102,-1.0092,-.2105,-1.09],[2.2234,-.9481,-.21,-.94],[1.8761,-1.0969,4.3095,-1.105],[4.3097,-1.0358,4.31,-.955],[-.2102,-1.0092,-.21,-.94],[-.2105,-1.09,1.8761,-1.0969],[2.2234,-.9481,4.31,-.955],[4.3095,-1.105,4.3097,-1.0358],[-2.66,-4.4,-1.9748,-4.4],[-1.41,-4.3,-1.9952,-4.3],[-1.31,-4.3492,-1.31,-4.3487],[-1.31,-4.4,-1.31,-4.3492],[-1.9952,-4.3,-2.66,-4.3],[-1.9748,-4.4,-1.31,-4.4],[-1.31,-4.3,-1.31,-4.3487],[-.295,-.7002,-.295,-.7003],[-.2696,-.7003,-.295,-.7],[-.295,-.7002,-.295,-.7],[-.2482,-.7005,-.2696,-.7003],[-.208,-.701,-.2482,-.7005],[-5.5132,.92,-5.6253,.92],[-5.509,.8247,-5.509,.8609],[-5.88,.908,-5.88,.9],[-5.86,.8,-5.6917,.8],[-5.509,.92,-5.5132,.92],[-5.509,.9194,-5.509,.92],[-5.509,.8609,-5.509,.9194],[-5.5132,.8,-5.509,.8],[-5.509,.8,-5.509,.8247],[-5.6253,.92,-5.6973,.92],[-5.6917,.8,-5.5132,.8],[-5.88,.92,-5.88,.908],[-5.6973,.92,-5.88,.92],[-1.961,.8915,-1.961,.8591],[-1.9566,.8,-1.5486,.8],[-1.9566,.92,-1.961,.92],[-1.961,.92,-1.961,.8915],[-1.961,.8591,-1.961,.8007],[-1.961,.8,-1.9566,.8],[-1.961,.8007,-1.961,.8],[-.45,.92,-1.2169,.92],[-1.2169,.92,-1.9566,.92],[-1.5486,.8,-1.1941,.8],[-1.1941,.8,-.45,.8],[-.45,.8895,-.45,.92],[-.45,.88,-.45,.8895],[-5.86,-2.9473,-5.86,-2.96],[-5.86,-2.96,-4.2358,-2.96],[-2.76,-2.86,-4.2842,-2.86],[-4.2842,-2.86,-5.86,-2.86],[-5.86,-2.94,-5.86,-2.9473],[-2.76,-2.96,-4.2358,-2.96],[-1.309,-2.96,-.9227,-2.96],[-.45,-2.86,-.9373,-2.86],[-.9227,-2.96,-.45,-2.96],[-1.309,-2.86,-.9373,-2.86],[-1.333,-4.097,-1.3603,-4.097],[-1.41,-4.0992,-1.41,-4.154],[-1.309,-4.3,-1.309,-4.197],[-1.3095,-4.3,-1.309,-4.3],[-1.41,-4.097,-1.41,-4.0992],[-1.3603,-4.097,-1.41,-4.097],[-1.3093,-4.097,-1.333,-4.097],[-1.309,-4.097,-1.3093,-4.097],[-1.309,-4.0992,-1.309,-4.097],[-1.41,-4.2,-1.41,-4.154],[-1.309,-4.197,-1.309,-4.0992],[-1.41,-4.3,-1.41,-4.2],[-1.3095,-4.3,-1.31,-4.3],[.0619,4.275,.061,4.186],[.6246,4.3306,.0624,4.336],[.4458,4.1823,1.008,4.1769],[1.0085,4.2378,1.0094,4.3269],[3.2797,4.2441,3.2789,4.1551],[4.026,4.2979,3.2803,4.3051],[3.7893,4.1502,4.535,4.143],[4.5356,4.2039,4.5364,4.293],[.0624,4.336,.0619,4.275],[.4458,4.1823,.061,4.186],[1.0094,4.3269,.6246,4.3306],[1.008,4.1769,1.0085,4.2378],[3.2803,4.3051,3.2797,4.2441],[3.2789,4.1551,3.7893,4.1502],[4.5364,4.293,4.026,4.2979],[4.5356,4.2039,4.535,4.143],[4.5531,2.9115,4.578,2.911],[4.578,2.911,4.578,2.9114],[4.5531,2.9115,4.5489,2.9115],[4.5489,2.9115,4.524,2.912],[4.578,2.9115,4.578,2.9114],[4.4627,-.6554,4.4637,-.5423],[4.3127,-.6514,4.31,-.955],[4.3792,-.9556,4.46,-.9563],[4.4623,-.696,4.4627,-.6554],[4.46,-.9563,4.4623,-.696],[4.315,-.391,4.3127,-.6514],[4.3792,-.9556,4.31,-.955],[-.295,-.7003,-.3079,-.7002],[-.3589,-.8101,-.36,-.9387],[-.2091,-.8297,-.208,-.701],[-.2907,-.9393,-.21,-.94],[-.3079,-.7002,-.358,-.6997],[-.358,-.6997,-.3589,-.8101],[-.36,-.9387,-.2907,-.9393],[-.2091,-.8297,-.21,-.94],[-5.9489,.465,-5.9142,.465],[-5.88,.9,-5.9158,.9],[-5.86,.465,-5.86,.6203],[-5.97,.9,-5.97,.6792],[-5.97,.465,-5.9697,.465],[-5.9697,.465,-5.9489,.465],[-5.97,.4677,-5.97,.465],[-5.9142,.465,-5.86,.465],[-5.86,.6203,-5.86,.6225],[-5.97,.6792,-5.97,.4677],[-5.9158,.9,-5.97,.9],[-5.86,.6225,-5.86,.6858],[-5.86,.6858,-5.86,.8],[-5.8811,-.465,-5.9158,-.465],[-5.97,-.4691,-5.97,-1.2499],[-5.97,-.465,-5.97,-.4691],[-5.9158,-.465,-5.97,-.465],[-5.8605,-.465,-5.8811,-.465],[-5.86,-.465,-5.8605,-.465],[-5.86,-.4691,-5.86,-.465],[-5.86,-2.86,-5.86,-1.6837],[-5.97,-2.94,-5.9142,-2.94],[-5.9142,-2.94,-5.9002,-2.94],[-5.86,-1.6837,-5.86,-.4691],[-5.97,-1.2499,-5.97,-1.7213],[-5.97,-1.7213,-5.97,-2.94],[-5.9002,-2.94,-5.86,-2.94],[-.45,.8,-.45,.6937],[-.4409,.513,-.4287,.513],[-.408,.513,-.408,.5165],[-.4311,.88,-.4396,.88],[-.45,.6937,-.45,.513],[-.408,.5165,-.408,.523],[-.45,.513,-.4409,.513],[-.4287,.513,-.4267,.513],[-.4267,.513,-.4257,.513],[-.4257,.513,-.408,.513],[-.4396,.88,-.4417,.88],[-.4417,.88,-.45,.88],[-.4077,-.612,-.4234,-.612],[-.45,-.612,-.45,-1.3114],[-.396,-.6166,-.396,-.612],[-.4459,-.612,-.45,-.612],[-.4234,-.612,-.4459,-.612],[-.396,-.612,-.4077,-.612],[-.396,-2.96,-.396,-1.7682],[-.396,-1.4754,-.396,-1.7682],[-.45,-2.96,-.4226,-2.96],[-.396,-.6171,-.396,-.6166],[-.45,-1.3114,-.45,-1.8038],[-.396,-.6991,-.396,-1.4754],[-.45,-1.8038,-.45,-2.86],[-.4226,-2.96,-.396,-2.96],[-4.721,.8953,-4.721,.8591],[-4.7168,.8,-4.1211,.8],[-2.7534,.92,-3.2859,.92],[-4.7168,.92,-4.721,.92],[-4.721,.92,-4.721,.8953],[-4.721,.8591,-4.721,.8006],[-4.721,.8,-4.7168,.8],[-4.721,.8006,-4.721,.8],[-2.749,.8285,-2.749,.8609],[-2.749,.92,-2.7534,.92],[-2.749,.9193,-2.749,.92],[-2.749,.8609,-2.749,.9193],[-2.749,.8,-2.749,.8285],[-2.7534,.8,-2.749,.8],[-3.7499,.92,-4.7168,.92],[-4.1211,.8,-3.7201,.8],[-3.2859,.92,-3.7499,.92],[-3.7201,.8,-2.7534,.8],[-13.9862,2.0066,-14.0052,2.0066],[-13.9862,2.0067,-13.9862,2.0066],[-14.0783,1.9328,-14.0782,1.8566],[-13.9101,2.0067,-13.9862,2.0067],[-13.8362,1.9305,-13.8362,2.0067],[-14.0782,1.8566,-14.0029,1.8566],[-14.0783,2.0066,-14.0052,2.0066],[-14.0783,1.9328,-14.0783,2.0066],[-13.8362,2.0067,-13.9101,2.0067],[-13.8362,1.8567,-13.8362,1.9305],[-13.9862,1.8566,-14.0029,1.8566],[-13.836,.5945,-13.8362,1.8567],[-13.986,.6368,-13.9861,1.3802],[-13.986,.6368,-13.9857,-.7754],[-13.9119,-.7754,-13.8357,-.7754],[-13.8357,-.8492,-13.8357,-.9254],[-12.7053,-.7751,-13.8357,-.7754],[-12.7391,-.9252,-11.6087,-.9249],[-11.6087,-.8511,-11.6087,-.7749],[-13.9861,1.3802,-13.9862,1.8566],[-13.8357,-.7754,-13.836,.5945],[-13.9857,-.7754,-13.9119,-.7754],[-13.8357,-.7754,-13.8357,-.8492],[-13.8357,-.9254,-12.7391,-.9252],[-12.7053,-.7751,-11.6087,-.7749],[-11.6087,-.9249,-11.6087,-.8511],[-14.1527,4.3815,-14.2288,4.3815],[-14.1527,4.3815,-14.1304,4.3815],[-14.0786,3.2869,-14.0788,4.3816],[-14.2285,3.2121,-14.2283,2.0066],[-14.1544,2.0066,-14.0783,2.0066],[-14.1304,4.3815,-14.0788,4.3816],[-14.0785,3.176,-14.0786,3.2869],[-14.2288,4.3815,-14.2285,3.2121],[-14.0785,3.176,-14.0783,2.0066],[-14.2283,2.0066,-14.1544,2.0066],[-11.5867,4.3279,-11.5867,4.2721],[-11.5867,4.3279,-11.5867,4.3442],[-11.5867,4.3821,-11.5868,4.3821],[-11.5867,4.3442,-11.5868,4.3821],[-11.2957,4.2722,-11.2957,4.2721],[-11.2196,4.4652,-11.2958,4.4651],[-11.1458,4.4446,-11.1458,4.4222],[-11.2218,4.2722,-11.1457,4.2722],[-11.2196,4.4652,-11.1969,4.4652],[-11.2958,4.4651,-11.2958,4.4321],[-11.1458,4.4652,-11.1458,4.4446],[-11.2957,4.2721,-11.2218,4.2722],[-11.1969,4.4652,-11.1458,4.4652],[-11.2958,4.4222,-11.2958,4.4321],[-9.2747,4.4656,-9.3438,4.4656],[-9.1934,2.5829,-9.1938,4.4656],[-9.3434,2.6393,-9.3435,3.202],[-9.3433,1.9397,-9.343,.7566],[-9.2676,4.4656,-9.2747,4.4656],[-9.1938,4.4656,-9.2676,4.4656],[-9.3435,3.202,-9.3438,4.4656],[-9.3434,2.6393,-9.3433,1.9397],[-9.1934,2.5829,-9.1931,.9066],[-5.9921,.7572,-6.04,.7572],[-6.04,.5699,-6.0399,.4822],[-5.89,.6695,-5.89,.7572],[-5.9378,.4822,-5.8899,.4822],[-5.89,.7572,-5.9921,.7572],[-6.04,.5699,-6.04,.7572],[-5.8899,.4822,-5.89,.6695],[-6.0399,.4822,-5.9378,.4822],[-5.992,-.4828,-6.0398,-.4828],[-5.8898,-.5293,-5.8898,-.4828],[-5.9376,-.6288,-5.8898,-.6288],[-6.0398,-.5822,-6.0398,-.6288],[-6.0398,-.4828,-6.0398,-.5822],[-5.8898,-.4828,-5.992,-.4828],[-5.8898,-.6288,-5.8898,-.5293],[-5.9376,-.6288,-6.0047,-.6288],[-11.1996,-1.042,-11.1996,-1.0898],[-11.1996,-1.042,-11.1996,-.9398],[-9.9113,-.9396,-11.1996,-.9398],[-8.449,-1.0893,-7.1606,-1.089],[-11.1996,-1.0898,-8.449,-1.0893],[-7.1607,-.939,-9.9113,-.9396],[-7.1607,-.9869,-7.1607,-.939],[-6.3045,-.9389,-6.3747,-.9389],[-6.3746,-1.041,-6.3746,-1.0889],[-6.1547,-.9867,-6.1547,-.9388],[-6.2248,-1.0888,-6.1546,-1.0888],[-7.1606,-1.089,-7.1607,-.9869],[-6.3747,-.9389,-6.3746,-1.041],[-6.3746,-1.0889,-6.2248,-1.0888],[-6.3045,-.9389,-6.1547,-.9388],[-6.1546,-1.0888,-6.1547,-.9867],[-11.1997,-.6409,-11.1997,-.5648],[-11.4011,-.5648,-11.6087,-.5648],[-11.4073,-.7148,-11.3497,-.7148],[-11.4587,-.7148,-11.4073,-.7148],[-11.1997,-.7148,-11.1997,-.6409],[-11.4011,-.5648,-11.3497,-.5648],[-14.0788,4.4734,-14.0788,4.3816],[-13.8106,4.5316,-14.0788,4.5316],[-13.909,4.3816,-13.6408,4.3817],[-13.6408,4.4398,-13.6408,4.5317],[-12.2358,4.4738,-12.2358,4.382],[-11.8383,4.5321,-12.2358,4.532],[-11.9842,4.382,-11.5868,4.3821],[-11.5868,4.4403,-11.5868,4.5321],[-14.0788,4.5316,-14.0788,4.4734],[-13.6408,4.5317,-13.8106,4.5316],[-13.909,4.3816,-14.0788,4.3816],[-13.6408,4.3817,-13.6408,4.4398],[-12.2358,4.532,-12.2358,4.4738],[-12.2358,4.382,-11.9842,4.382],[-11.5868,4.5321,-11.8383,4.5321],[-11.5868,4.4403,-11.5868,4.3821],[-11.3695,4.2721,-11.2957,4.2722],[-11.1457,4.4222,-11.1458,4.4222],[-11.1457,4.3461,-11.1457,4.4222],[-11.5867,4.4221,-11.5867,4.3944],[-11.3629,4.4221,-11.5867,4.4221],[-11.5867,4.2721,-11.3695,4.2721],[-11.1457,4.3461,-11.1457,4.2722],[-11.5867,4.3821,-11.5867,4.3944],[-11.3629,4.4221,-11.2958,4.4222],[-11.1458,4.5577,-11.1458,4.4652],[-10.9702,4.6153,-11.1458,4.6152],[-10.8608,4.5229,-10.8608,4.6153],[-11.0364,4.4653,-10.8608,4.4653],[-11.1458,4.6152,-11.1458,4.5577],[-11.0364,4.4653,-11.1458,4.4652],[-10.8608,4.6153,-10.9702,4.6153],[-10.8608,4.4653,-10.8608,4.5229],[-9.4029,4.6156,-9.4978,4.6156],[-9.4978,4.558,-9.4978,4.4656],[-9.3438,4.5232,-9.3438,4.6156],[-9.4387,4.4656,-9.3438,4.4656],[-9.4978,4.6156,-9.4978,4.558],[-9.4978,4.4656,-9.4387,4.4656],[-9.3438,4.6156,-9.4029,4.6156],[-9.3438,4.5232,-9.3438,4.4656],[-8.5785,.9067,-9.1931,.9066],[-7.7106,.7569,-9.343,.7566],[-7.7106,.7569,-6.946,.757],[-6.9461,.8592,-6.9461,.907],[-6.167,.805,-6.167,.7572],[-6.1265,.9072,-6.1671,.9072],[-6.04,.8594,-6.04,.9072],[-6.0805,.7572,-6.04,.7572],[-6.9461,.907,-8.5785,.9067],[-6.946,.757,-6.9461,.8592],[-6.1671,.9072,-6.167,.805],[-6.04,.9072,-6.1265,.9072],[-6.04,.8594,-6.04,.7572],[-6.167,.7572,-6.0805,.7572],[-6.1547,-.8399,-6.1547,-.9388],[-6.0047,-.7277,-6.0047,-.6288],[-6.0808,-.9388,-6.0047,-.9388],[-6.0786,-.6288,-6.1547,-.6288],[-6.0047,-.745,-6.0047,-.7277],[-6.0047,-.7861,-6.0047,-.745],[-6.1547,-.7815,-6.1547,-.8399],[-6.0808,-.9388,-6.1547,-.9388],[-6.1547,-.6288,-6.1547,-.7815],[-6.0786,-.6288,-6.0398,-.6288],[-6.0047,-.9388,-6.0047,-.7861],[-11.1997,-.7148,-11.1997,-.7552],[-11.2475,-.9399,-11.1996,-.9398],[-11.2736,-.5648,-11.3497,-.5648],[-11.3497,-.7495,-11.3496,-.9399],[-11.1997,-.7552,-11.1996,-.9398],[-11.2758,-.9399,-11.2475,-.9399],[-11.2736,-.5648,-11.1997,-.5648],[-11.3497,-.7495,-11.3497,-.7148],[-11.3496,-.9399,-11.2758,-.9399],[-11.6087,-.6683,-11.6087,-.7749],[-11.5349,-.7749,-11.4587,-.7749],[-11.4587,-.7749,-11.4587,-.7268],[-11.6087,-.5648,-11.6087,-.6683],[-11.5349,-.7749,-11.6087,-.7749],[-11.4587,-.7148,-11.4587,-.7268],[-7.8763,4.5558,-7.9546,4.5563],[-7.115,4.7282,-7.115,4.637],[-7.8154,2.7773,-7.8046,4.5554],[-6.9338,4.787,-7.115,4.787],[-6.9982,4.637,-6.817,4.637],[-6.817,4.6958,-6.817,4.787],[-7.8763,4.5558,-7.8046,4.5554],[-7.115,4.787,-7.115,4.7282],[-7.9546,4.5563,-7.9645,2.931],[-7.115,4.637,-6.9982,4.637],[-6.817,4.787,-6.9338,4.787],[-6.817,4.637,-6.817,4.6958],[-7.9645,2.931,-7.9752,1.1529],[-7.8713,1.1522,-7.8253,1.152],[-7.8264,1.1173,-7.8269,1.102],[-7.8264,1.1173,-7.8253,1.152],[-7.1194,1.1281,-7.8253,1.152],[-6.2322,1.0481,-5.5264,1.0243],[-7.8269,1.102,-6.2322,1.0481],[-5.5247,1.0742,-7.1194,1.1281],[-7.8154,2.7773,-7.8253,1.152],[-7.9036,1.1524,-7.8713,1.1522],[-7.9752,1.1529,-7.9036,1.1524],[-5.405,4.7282,-5.405,4.637],[-5.2931,4.787,-5.405,4.787],[-5.221,4.6958,-5.221,4.787],[-5.314,4.637,-5.221,4.637],[-5.405,4.787,-5.405,4.7282],[-5.405,4.637,-5.3329,4.637],[-5.221,4.6958,-5.221,4.637],[-5.221,4.787,-5.2931,4.787],[-5.3329,4.637,-5.314,4.637],[-5.5252,1.0589,-5.5247,1.0742],[-5.5264,1.0243,-5.5252,1.0589],[-4.7143,1.0122,-4.7149,.9968],[-4.6647,1.0452,-4.7132,1.0468],[-4.6054,.9931,-4.557,.9915],[-4.5558,1.0261,-4.5553,1.0415],[-4.7132,1.0468,-4.7143,1.0122],[-4.7149,.9968,-4.6054,.9931],[-4.6647,1.0452,-4.5553,1.0415],[-4.557,.9915,-4.5558,1.0261],[-7.1152,4.637,-7.1152,4.6445],[-7.8048,4.6338,-7.8046,4.5554],[-7.4446,4.7061,-7.8049,4.7054],[-7.4753,4.5561,-7.115,4.5568],[-7.8049,4.7054,-7.8048,4.6338],[-7.4753,4.5561,-7.8046,4.5554],[-7.1152,4.6445,-7.1153,4.7068],[-7.1153,4.7068,-7.4446,4.7061],[-5.221,4.5953,-5.221,4.57],[-5.1277,4.57,-5.071,4.57],[-5.071,4.6117,-5.071,4.637],[-5.221,4.5953,-5.221,4.6039],[-5.1643,4.637,-5.221,4.637],[-5.221,3.471,-5.221,3.434],[-5.221,3.471,-5.221,3.5015],[-5.1277,3.434,-5.071,3.434],[-5.071,4.637,-5.1643,4.637],[-5.221,4.57,-5.1277,4.57],[-5.071,4.57,-5.071,4.6117],[-5.221,4.6039,-5.221,4.637],[-5.221,3.434,-5.1277,3.434],[-5.221,3.532,-5.221,3.5015],[-7.1151,4.637,-7.1152,4.637],[-7.115,4.5985,-7.115,4.637],[-7.115,4.637,-7.1151,4.637],[-7.115,4.5985,-7.115,4.5951],[-7.115,4.5951,-7.115,4.5568],[-5.221,3.584,-5.221,3.5482],[-4.8694,3.584,-5.1277,3.584],[-4.5374,3.5056,-4.5374,3.584],[-4.8945,3.434,-4.5374,3.434],[-5.1323,3.584,-5.221,3.584],[-5.1277,3.584,-5.1323,3.584],[-4.8645,3.584,-4.8694,3.584],[-4.8638,3.584,-4.8645,3.584],[-5.221,3.532,-5.221,3.5482],[-4.8945,3.434,-5.071,3.434],[-4.5374,3.584,-4.8638,3.584],[-4.5374,3.434,-4.5374,3.5056],[-4.459,3.4334,-4.5374,3.434],[-4.3874,3.4329,-4.459,3.4334],[-4.3967,2.1829,-4.3874,3.4329],[-4.5498,1.7755,-4.5553,1.0415],[-4.4836,1.0409,-4.4053,1.0403],[-4.5374,3.434,-4.5459,2.2914],[-4.5459,2.2914,-4.5498,1.7755],[-4.3967,2.1829,-4.4053,1.0403],[-4.4836,1.0409,-4.5553,1.0415],[-1.1654,-3.1747,-1.165,-3.2153],[-.3901,-3.0585,-1.1663,-3.0653],[-1.1663,-3.0653,-1.1654,-3.1747],[.9257,-3.1969,-1.165,-3.2153],[.9257,-3.1969,1.7019,-3.1901],[-.3901,-3.0585,1.7006,-3.0401],[1.7009,-3.0807,1.7006,-3.0401],[2.3915,-3.1435,2.3919,-3.1841],[1.7019,-3.1901,1.7009,-3.0807],[2.3905,-3.0341,2.3915,-3.1435],[2.8544,-3.03,2.3905,-3.0341],[4.104,-3.0596,4.1037,-3.019],[3.6412,-3.1731,4.105,-3.169],[2.3919,-3.1841,3.6412,-3.1731],[4.1037,-3.019,2.8544,-3.03],[4.104,-3.0596,4.1042,-3.0762],[4.1911,-3.169,4.105,-3.169],[4.105,-3.2146,4.105,-3.276],[4.255,-3.2304,4.255,-3.169],[4.1689,-3.276,4.255,-3.276],[4.105,-5.18,4.0945,-5.18],[4.105,-5.0697,4.105,-5.18],[4.2,-5.18,4.218,-5.18],[4.1911,-4.787,4.105,-4.787],[4.255,-5.0127,4.255,-4.787],[4.1042,-3.0762,4.105,-3.169],[4.105,-3.2146,4.105,-3.169],[4.105,-3.276,4.1689,-3.276],[4.255,-3.169,4.1911,-3.169],[4.255,-3.276,4.255,-3.2304],[4.0945,-5.18,4.05,-5.18],[4.105,-4.9543,4.105,-5.0697],[4.218,-5.18,4.255,-5.18],[4.255,-4.787,4.1911,-4.787],[4.105,-4.787,4.105,-4.9543],[4.255,-5.18,4.255,-5.0127],[4.2,-5.2846,4.2,-5.18],[4.05,-5.4158,4.05,-5.64],[4.2,-5.4042,4.2,-5.4284],[4.2,-5.4284,4.2,-5.4614],[4.05,-5.64,4.1175,-5.64],[4.2,-5.3864,4.2,-5.2846],[4.2,-5.4614,4.2,-5.64],[4.05,-5.18,4.05,-5.4158],[4.2,-5.398,4.2,-5.3864],[4.2,-5.398,4.2,-5.4042],[4.122,-5.64,4.1175,-5.64],[-.5869,-5.23,-.65,-5.23],[-.51,-5.23,-.5869,-5.23],[-.66,-5.5169,-.66,-5.625],[-.66,-5.5091,-.66,-5.5169],[-.51,-5.4225,-.51,-5.23],[-.5831,-5.625,-.51,-5.625],[-.66,-5.4325,-.66,-5.5091],[-.66,-5.4325,-.66,-5.23],[-.65,-5.625,-.5831,-5.625],[-.51,-5.4225,-.51,-5.625],[-.6502,-7.3604,-.6504,-7.4335],[1.6756,-7.2904,-.65,-7.2835],[-.65,-7.2835,-.6502,-7.3604],[-.6504,-7.4335,1.796,-7.4408],[1.796,-7.4408,4.1216,-7.4477],[1.6756,-7.2904,2.269,-7.2922],[2.269,-7.2922,2.2691,-7.2922],[4.1218,-7.365,4.122,-7.2977],[2.2691,-7.2922,4.122,-7.2977],[4.1218,-7.3708,4.1218,-7.365],[4.1216,-7.4477,4.1218,-7.3708],[-.8,-5.6722,-.8,-5.69],[-.6911,-5.69,-.65,-5.69],[-.7589,-6.28,-.8,-6.28],[-.7589,-5.625,-.8,-5.625],[-.65,-5.6428,-.65,-5.625],[-.8,-5.625,-.8,-5.6722],[-.66,-5.625,-.7589,-5.625],[-.8,-5.69,-.6911,-5.69],[-.65,-5.69,-.65,-5.6428],[-.65,-6.28,-.7589,-6.28],[-.8,-6.4906,-.8,-6.57],[-.65,-6.3594,-.65,-6.28],[-.6911,-6.57,-.65,-6.57],[-.7589,-7.16,-.8,-7.16],[-.8,-7.2497,-.8,-7.2835],[-.65,-7.1938,-.65,-7.16],[-.6911,-7.2835,-.65,-7.2835],[-.8,-6.28,-.8,-6.4906],[-.65,-6.57,-.65,-6.3594],[-.8,-6.57,-.6911,-6.57],[-.65,-7.16,-.7589,-7.16],[-.8,-7.16,-.8,-7.2497],[-.8,-7.2835,-.6911,-7.2835],[-.65,-7.2835,-.65,-7.1938],[-1.0235,-4.275,-1.165,-4.275],[-1.165,-4.3519,-1.165,-4.425],[-.65,-4.3481,-.65,-4.275],[-.901,-4.425,-.8,-4.425],[-1.165,-4.3519,-1.165,-4.275],[-.914,-4.275,-1.0235,-4.275],[-1.165,-4.425,-.901,-4.425],[-.65,-4.425,-.65,-4.3481],[-.65,-4.275,-.914,-4.275],[4.2081,-5.64,4.2,-5.64],[4.272,-5.9679,4.272,-5.64],[4.122,-5.8831,4.122,-6.211],[4.1859,-6.211,4.272,-6.211],[4.2081,-7.174,4.122,-7.174],[4.122,-7.2267,4.122,-7.2977],[4.272,-7.245,4.272,-7.174],[4.1859,-7.2977,4.272,-7.2977],[4.272,-5.64,4.2081,-5.64],[4.122,-5.8831,4.122,-5.6814],[4.272,-6.211,4.272,-5.9679],[4.122,-6.211,4.1859,-6.211],[4.122,-5.6814,4.122,-5.64],[4.122,-7.174,4.122,-7.2267],[4.122,-7.2977,4.1859,-7.2977],[4.272,-7.174,4.2081,-7.174],[4.272,-7.2977,4.272,-7.245],[-.65,-4.425,-.65,-4.7404],[-.7231,-5.23,-.66,-5.23],[-.8,-4.7646,-.8,-5.23],[-.8,-4.7646,-.8,-4.425],[-.65,-4.7404,-.65,-5.23],[-.8,-5.23,-.7231,-5.23],[-1.2738,-3.2153,-1.315,-3.2153],[-1.165,-3.2558,-1.165,-3.2153],[-1.315,-3.3239,-1.315,-3.365],[-1.2062,-3.365,-1.165,-3.365],[-1.2738,-4.107,-1.315,-4.107],[-1.315,-3.2153,-1.315,-3.3239],[-1.2738,-3.2153,-1.165,-3.2153],[-1.165,-3.2564,-1.165,-3.2558],[-1.315,-3.365,-1.2062,-3.365],[-1.165,-3.365,-1.165,-3.2564],[-1.165,-4.107,-1.2738,-4.107],[-1.315,-4.2288,-1.315,-4.275],[-1.165,-4.1532,-1.165,-4.107],[-1.2062,-4.275,-1.165,-4.275],[-1.315,-4.107,-1.315,-4.2288],[-1.165,-4.1532,-1.165,-4.275],[-1.315,-4.275,-1.2062,-4.275],[-4.3465,4.225,-4.419,4.225],[-4.269,4.2975,-4.269,4.225],[-3.919,4.375,-4.269,4.375],[-3.895,4.225,-3.695,4.225],[-4.269,2.7045,-4.269,4.225],[-3.895,4.225,-4.269,4.225],[-4.269,4.375,-4.269,4.2975],[-4.3465,4.225,-4.269,4.225],[-3.919,4.375,-3.695,4.375],[-4.419,4.225,-4.419,2.6005],[-4.419,2.6005,-4.419,1.08],[-4.3415,1.08,-4.269,1.08],[-4.269,2.7045,-4.269,1.08],[-4.419,1.08,-4.3415,1.08],[-.757,4.38,-.757,4.3907],[-.8261,4.283,-.757,4.283],[-.8372,4.433,-.9,4.433],[-.9,4.3555,-.9,4.283],[-.8349,4.433,-.8372,4.433],[-.757,4.3907,-.757,4.433],[-.8309,4.433,-.8349,4.433],[-.9,4.283,-.8261,4.283],[-.757,4.433,-.8309,4.433],[-.9,4.3555,-.9,4.38],[-1.942,1.0478,-1.942,1.0075],[-1.942,.93,-1.834,.93],[-1.54,1.08,-1.7344,1.08],[-1.942,1.08,-1.942,1.0478],[-1.942,1.0075,-1.942,.93],[-1.54,.93,-1.54,1.0025],[-1.7344,1.08,-1.942,1.08],[-1.834,.93,-1.7476,.93],[-1.7476,.93,-1.54,.93],[-1.54,1.0025,-1.54,1.08],[-3.6225,4.38,-3.695,4.38],[-3.6175,4.225,-3.545,4.225],[-3.695,4.38,-3.695,4.377],[-3.6225,4.38,-3.6032,4.38],[-3.545,4.312,-3.545,4.38],[-3.695,4.225,-3.6175,4.225],[-3.545,4.3051,-3.545,4.312],[-3.6032,4.38,-3.545,4.38],[-3.695,4.375,-3.695,4.377],[-3.545,4.225,-3.545,4.3051],[-.7556,4.38,-.757,4.38],[-.75,4.3331,-.75,4.38],[-.75,4.38,-.7556,4.38],[-.75,4.3331,-.75,4.283],[-1.1614,2.242,-1.54,2.242],[-1.54,2.1645,-1.54,2.092],[-.757,2.1695,-.757,2.242],[-1.1356,2.092,-.757,2.092],[-1.54,2.242,-1.54,2.1645],[-1.1356,2.092,-1.39,2.092],[-1.1614,2.242,-.757,2.242],[-.757,2.092,-.757,2.1695],[-3.5325,4.53,-3.545,4.53],[-3.545,4.4653,-3.545,4.38],[-3.523,4.4447,-3.523,4.53],[-3.5355,4.38,-3.523,4.38],[-3.523,4.53,-3.5325,4.53],[-3.545,4.53,-3.545,4.4653],[-3.523,4.38,-3.523,4.4447],[-3.5355,4.38,-3.545,4.38],[-1.067,4.4653,-1.067,4.38],[-.9721,4.53,-1.067,4.53],[-.9949,4.38,-.9,4.38],[-.9,4.4447,-.9,4.53],[-1.067,4.53,-1.067,4.4653],[-1.067,4.38,-.9949,4.38],[-.9,4.53,-.9721,4.53],[-.9,4.4447,-.9,4.433],[-.6845,4.283,-.75,4.283],[-.607,3.2962,-.607,4.283],[-.757,3.2288,-.757,2.242],[-.607,4.283,-.6845,4.283],[-.757,4.283,-.757,3.2288],[-.607,3.2962,-.607,2.242],[-.6795,2.242,-.607,2.242],[-.6795,2.242,-.757,2.242],[-1.39,1.6802,-1.39,2.092],[-1.54,1.08,-1.54,1.6418],[-1.4625,1.08,-1.39,1.08],[-1.39,1.08,-1.39,1.6802],[-1.54,1.6418,-1.54,2.092],[-1.4625,1.08,-1.54,1.08],[-4.269,1.08,-4.269,1.0075],[-4.269,.93,-3.5419,.93],[-2.765,1.08,-3.1692,1.08],[-2.765,.9622,-2.765,1.0025],[-2.765,1.0025,-2.765,1.08],[-2.765,.93,-2.765,.9622],[-4.269,1.0075,-4.269,.93],[-3.4921,1.08,-4.269,1.08],[-3.4921,1.08,-3.1692,1.08],[-3.5419,.93,-2.765,.93]];function ux(i,e,t){let n=e-i.x,r=t-i.z;for(let s=0;s<Gu.length;s++){let a=Gu[s],o=a[2]-a[0],c=a[3]-a[1],l=n*c-r*o;if(Math.abs(l)<1e-8)continue;let u=a[0]-i.x,f=a[1]-i.z,h=(u*c-f*o)/l;if(h<.001||h>.999)continue;let d=(u*r-f*n)/l;if(d>=0&&d<=1)return!1}return!0}function sp(i,e){let t=new Map(i.rooms.map((_,R)=>[_.id,1<<R])),n=t.get(i.rooms[0].id),r=i.props.filter(_=>_.rooms).map(_=>{let R=new H(..._.pivot),S=R.clone().add(new H(_.leaf[0],2.07,_.leaf[1])),T=new dt().setFromPoints([R,S]);return{id:_.id,bit:t.get(_.rooms[1]),a:R,b:S,opening:T,box:T.clone().expandByScalar(.035)}}),s=i.rooms.flatMap(_=>_.windows.map(R=>{let S=R.normal,T=new H(Math.abs(S[2])*R.size[0]/2,R.size[1]/2,Math.abs(S[0])*R.size[0]/2),E=new H(...R.center);return{bit:t.get(_.id),box:new dt(E.clone().sub(T),E.clone().add(T)).expandByScalar(.28)}})),a=new On,o=new Ye;function c(_,R){if(!(e.get(_.id)?.value>.005))return!1;if(_.box.distanceToPoint(R)<.18)return!0;if(!a.intersectsBox(_.box))return!1;let{a:S,b:T}=_;for(let E=0;E<17;E++){let I=(E+.5)/17;if(ux(R,S.x+I*(T.x-S.x),S.z+I*(T.z-S.z)))return!0}return!1}function l(_,R,S){let T=S??_.position;a.setFromProjectionMatrix(o.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let E=t.get(R)??n,I=E;if(E!==n)for(let F of r)F.bit===E&&c(F,T)&&(I|=n);if(I&n)for(let F of r)E!==F.bit&&c(F,T)&&(I|=F.bit);return I}for(let _ of r)_.cone=rp(_.box),_.meshes=[];for(let _ of s)_.cone=rp(_.box),_.door=r.find(R=>R.bit===_.bit);let u=i.rooms.map((_,R)=>({bit:1<<R,door:r.find(S=>S.bit===1<<R),items:[]}));function f(_,R){let{items:S}=u.find(E=>t.get(_)===E.bit),T=E=>{if(E.isMesh&&E.userData.eggDynamic&&E.geometry.boundingBox)S.push({o:E,box:new dt,dynamic:!0});else if(E.isMesh&&!E.userData.eggDynamic&&!E.userData.screenId&&!E.userData.surrounds&&!E.userData.reflectionPanel){let I=E.geometry.boundingBox.clone().applyMatrix4(E.matrixWorld).expandByScalar(.025);S.push({o:E,box:I})}};R.traverseVisible(T);for(let{p:E,group:I}of e.values())E.room===_&&(E.kind==="switch"||E.kind==="piano"||E.eye)&&I.traverseVisible(T)}let h=[],d=[],g=[],b=0;function m(_,R,S,T){let E=0;for(let I of u){if(!(_&I.bit))continue;let F=I.bit!==R&&I.door?.cone;F&&F.set(S);for(let C of I.items)C.o.visible&&(C.dynamic&&(C.revision!==i.eggs.revision||C.geo!==C.o.geometry)&&(C.revision=i.eggs.revision,C.geo=C.o.geometry,C.o.updateWorldMatrix(!0,!1),C.box.copy(C.geo.boundingBox).applyMatrix4(C.o.matrixWorld)),(!a.intersectsBox(C.box)||F&&!F.sees(C.box))&&(T[E++]=C.o))}return E}function p(_,R,S){let T=m(_,t.get(R),S,d);d.length=T;for(let E=0;E<T;E++)d[E].visible=!1}function x(){for(let _=0;_<d.length;_++)d[_].visible=!0}function v(_,R,S){let T=t.get(S),E=R.position;b=m(_,T,E,h),g.length=0;let I=0;for(let F=0;F<s.length;F++){let C=s[F];!(_&C.bit)||!a.intersectsBox(C.box)||C.bit!==T&&C.door&&!C.door.cone.sees(C.box)||(C.cone.set(E),I|=1<<F,g.push(C.cone))}return g.length&&i.exterior.select(R,g,a,I),g.length>0}function y(_){for(let R=0;R<b;R++)h[R].visible=_}function w(_){if(_&n)return!0;for(let R of r)if(_&R.bit&&a.intersectsBox(R.surround))return!0;return!1}for(let _ of r)_.surround=_.box.clone().expandByScalar(.45);function P(_){let R=1/0,S;for(let T of i.rooms)for(let E of T.walk)for(let I=0;I<E.length;I++){let[F,C]=E[I],[j,G]=E[(I+1)%E.length],L=j-F,D=G-C,O=Ue.clamp(((_.x-F)*L+(_.z-C)*D)/(L*L+D*D||1),0,1),B=(_.x-F-O*L)**2+(_.z-C-O*D)**2;B<R&&(R=B,S=T.id)}return S}return{bind:f,reveal:y,mirror:p,restoreMirror:x,bits:t,mask:l,exterior:v,doors:r,surrounds:w,closest:P}}function rp(i){let e=i.min,t=i.max,n=i.getCenter(new H),r=t.x-e.x>t.z-e.z,s=[e.clone(),e.clone(),t.clone(),t.clone()];s[1].y=t.y,s[3].y=e.y;for(let l of s)l[r?"z":"x"]=r?n.z:n.x;let a=s.map(()=>new ti),o=new H,c;return{set(l){c=Math.abs(r?l.z-n.z:l.x-n.x)<.25;for(let u=0;u<4;u++){let f=a[u].setFromCoplanarPoints(l,s[u],s[(u+1)%4]);f.distanceToPoint(n)<0&&f.negate()}},sees(l){if(c)return!0;let u=l.min,f=l.max;for(let h=0;h<4;h++){let d=a[h],g=d.normal;if(o.set(g.x>0?f.x:u.x,g.y>0?f.y:u.y,g.z>0?f.z:u.z),d.distanceToPoint(o)<-.04)return!1}return!0}}}var ap={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function op(i){let e,t,n,r,s=!1,a=()=>i?.musicState?.()??{},o=()=>s||!!(i?.isMuted?.()??a().muted);function c(){if(!e){r=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=r?.context??new AudioContext,t=e.createGain(),t.gain.value=o()?0:.65,t.connect(r??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let d=n.getChannelData(0);for(let g=0;g<d.length;g++)d[g]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function u(){if(!e)return;let d=o()?0:.65*(r?1:a().volume??1);d!==l&&t.gain.setTargetAtTime(l=d,e.currentTime,.009)}function f(d,g=.09,b=.12,m="sine",p=0,x=0){if(!e||o()||b<=0)return;let v=e.currentTime+x,y=e.createGain(),w;if(m==="noise"){w=e.createBufferSource(),w.buffer=n;let P=e.createBiquadFilter();P.type=d>3e3?"highpass":"bandpass",P.frequency.value=d,w.connect(P).connect(y)}else w=e.createOscillator(),w.type=m,w.frequency.setValueAtTime(d,v),p&&w.frequency.exponentialRampToValueAtTime(p,v+g*.72),w.connect(y);y.gain.setValueAtTime(1e-5,v),y.gain.linearRampToValueAtTime(b,v+.004),y.gain.exponentialRampToValueAtTime(1e-5,v+g),y.connect(t),w.start(v),w.stop(v+g+.01)}function h(d,g=.12,b=0){let m=440*2**((d-69)/12);f(m,.95,g,"sine",0,b),f(m*2.003,.34,g*.32,"triangle",0,b),f(m*4.01,.11,g*.17,"sine",0,b)}return{piano:d=>i.piano(d,.8),unlock:c,play:f,note:h,update:u,muted:o,status:a,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():s=!s,u()},dispose(){t?.disconnect(),r||e?.close()}}}var Yt="#5c7a67",ii="#f3ede2",Kn="#766353",Kt="#b8563c",zn="#c6994b",pt="#2b2520",Un="#6e4e37",Jt=(i,e,t)=>Math.min(t,Math.max(e,i));function Oe(i,e,t,n,r,s,a=0){if(i.fillStyle=s,!a)return i.fillRect(e,t,n,r);i.beginPath(),i.roundRect(e,t,n,r,a),i.fill()}function at(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function Dt(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[r,s]of e)i.lineTo(r,s);i.stroke()}function nt(i,e,t,n,r=22,s=pt,a=500,o="left",c=!1,l=1200){i.font=a+" "+r+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=o,i.fillStyle=s,i.fillText(e,t,n,l)}function Qi(i,e,t,n,r=Kn,s="left",a=17){nt(i,e,t,n,a,r,600,s,!1)}function Jn(i,e,t,n,r){let s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),Oe(i,e-n,t-n,n*2,n*2,s)}function nl(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),Oe(i,0,0,1200,720,n)}function Qa(){return new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"})}function Hu(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function Vn(i,e,t,n,r,s=pt,a="left",o=1200){i.font="bold "+r+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=a,i.fillStyle=s,i.fillText(e,t,n,o)}function Gn(i,e,t,...n){let r=i.createLinearGradient(0,e,0,e+t);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),r}function eo(i,e,t,n,r){Oe(i,e,t,n,r,Gn(i,t,r,"#935937","#673824","#925635","#562e1e"));for(let s=0;s<r;s+=2){let a=Math.sin(s*.31);Dt(i,Array.from({length:13},(o,c)=>[e+n*c/12,t+s+a*2*Math.sin(c*.72+s/20)]),s%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+a*.67)}}function cp(i,e,t){nl(i),Oe(i,0,79,1200,1,"#bfae95"),e.forEach((n,r)=>{let s=600+(r-(e.length-1)/2)*206;r===t&&Oe(i,s-80,75,160,5,Kt),nt(i,n,s,42,26,r===t?pt:Kn,r===t?700:400,"center")})}function to(i,e){Oe(i,0,80,1200,640,"#f3ede2e5"),Vn(i,e,600,365,70,pt,"center"),Qi(i,"Restart to play again",600,445,Kt,"center",24)}var fx=2*Math.PI;function dx(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var Cn=dx(65536);function ts(i,e){let t=Math.floor(i),n=Math.floor(e),r=(n&255)*256,s=(n+1&255)*256,a=t&255,o=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(Cn[r+a]*(1-i)+Cn[r+o]*i)*(1-e)+(Cn[s+a]*(1-i)+Cn[s+o]*i)*e}function lp(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),r=n.createImageData(e,t),s=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function a(o,c,l,u,f,h,d){o.save(),o.translate(c,l),o.rotate(f);let g=o.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((b,m)=>g.addColorStop(m/5,b)),Oe(o,0,-60,u,120,g,38);for(let b=0;b<360;b++){let m=26+Cn[b+300]*(u-60),p=Cn[b+128]*108-54,x=ts(m*.014,d+p*.061+h*.15)>.58&&b%4===0,v=[[m-14,p],[m,p+4],[m+Cn[b+55]*33,p-2]];x&&Jn(o,m,p,29,"#ff480984"),Dt(o,v,x?b%3?"#ff5e0a":"#ffcb53":b%2?"#08050994":"#8e39182e",2+Cn[b]*6)}for(let b=0;b<9;b++)o.beginPath(),o.ellipse(19,1,30-b*3,56-b*6,0,0,fx),o.fillStyle=b%2?"#160907":"#2b0b07",o.fill();o.restore()}return(o,c)=>{for(let f=0,h=0;f<t;f++)for(let d=0;d<e;d++){let g=d/e,b=1-f/t,m=ts(6*g,3*b-c*1.7)-.5,p=g*11+m*(b*3+.28),x=3*b-c*3,v=ts(p,x)+.45*ts(2*p,x*2.5),y=ts(p+v,x+.6*m)+.5*ts(2*p+v*2,2*x)+.24*ts(5*p,x*5),w=1-Math.abs(g-.5)*1.64,_=Jt((y*.65+.26*v+w*.39-b*1.04-.135)*Math.min(1,w*2),0,.999)*8,R=_|0;_-=R;for(let S=0;S<3;S++)r.data[h++]=s[R][S]*(1-_)+s[R+1][S]*_;r.data[h++]=255}n.putImageData(r,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),Oe(n,0,t*.8,e,t*.2+1,l),o.drawImage(i,0,0,1200,720),a(o,281,560,797,-.071,c,30),a(o,34,512,704,.221,c,20),a(o,591,645,610,-.286,c,10);for(let f=0;f<360;f++){let h=1200*Cn[2*f],d=652+74*Cn[2*f+1],g=Cn[f+153]*8;at(o,h,d,g,f%4?"#2b0c06":"#fe4a08"),f%6===0&&Jn(o,h,d,25+13*Math.sin(c*4+f),"#ff6609e0")}o.globalCompositeOperation="lighter",o.globalAlpha=.46,o.drawImage(i,0,365,1200,365),o.globalAlpha=1;for(let f=0;f<128;f++){let h=(c*(.17+Cn[f]*.41)+Cn[f+211])%1,d=100+Cn[f+431]*1e3+Math.sin(h*14+f)*25,g=703-710*h;o.globalAlpha=1-h,Jn(o,d,g,12,"#ff621a9a"),Dt(o,[[d,g],[d+1,g+11*Cn[f+10]]],"#ffb03e",1+3*Cn[f])}o.globalAlpha=1,o.globalCompositeOperation="source-over";let u=o.createRadialGradient(600,420,285,600,420,679);u.addColorStop(0,"transparent"),u.addColorStop(1,"#100205bd"),Oe(o,0,0,1200,720,u)}}var il=["#78edd8","#ed97aa","#e8bb77","#a2baff"];function bn(i,e,t,n,r,s){i.fillStyle=e,i.fillRect(t,n,r,s)}function er(i,e,t,n,r,s="#fffbef"){i.fillStyle=s,i.font=r,i.fillText(e,t,n)}function up(i,e,t){let n=i.createLinearGradient(0,0,0,650);n.addColorStop(0,t?"#0a1830":"#283760"),n.addColorStop(1,t?"#4c677a":"#fe9673"),bn(i,n,0,0,1200,720);for(let r=0;r<2;r++)for(let s=0;s<24;s++){let a=s*52-12*r,o=145+215*Math.sin(s*8.3+r)**2,c=706-o+r*94;s===16&&!r&&(bn(i,"#253251",a+5,c-75,40,80),bn(i,"#253251",a+17,c-121,15,52),bn(i,"#ffdea1",a+23,c-185,3,66)),bn(i,r?"#0a1120":"#253251",a,c,51,o+20);for(let l=0;l<39;l++)Math.sin(l*34+s*9+r)>.29&&bn(i,"#ffcd8590",a+7+10*(l%4),c+12+14*(l>>2),4,6)}if(t)for(let r=0;r<160;r++){let s=(r*139+e*(287+r%4*81))%760;bn(i,"#bbdeff55",r*157%1200,s-22,1.5,15+r%9)}}var hp=i=>1-Math.abs(1-i%2);function fp({sound:i,audio:e,onTvModeChange:t},n){let r=0,s=0,a=0,o;function c(){r=(r+1)%5,s=0,t?.(!!r)}function l(f,h,d){r&&(h.color.set([0,16740910,9681662,11369712,16763040][r]),h.intensity=r===1?.34+.09*Math.sin(f*13)+.045*Math.sin(f*31):.17,!(f<s||!d)&&(r===1?(s=f+.04+Math.random()*.14,e.play(380,.42,.05*d,"noise"),e.play(1800+Math.random()*1900,.03+Math.random()*.08,.12*d*Math.random(),"noise")):r===2&&!e.status().playing&&(s=f+1.62,[[45,60,64,67,71],[50,60,64,66,69],[43,59,62,66,69],[40,59,62,65,68]][a++%4].forEach((b,m)=>e.note(b,.055*d,m*.032)))))}function u(f,h){if(r){if(f.save(),f.textAlign="left",f.textBaseline="alphabetic",r===1&&n(f,h),r===2){up(f,h,!0),er(f,"MANHATTAN   /   FM  92.9",62,96,"600 25px system-ui","#9de9e5"),er(f,"Rain & Jazz",55,211,"italic 102px Georgia");let d=i.getAnalyser?.();d&&(o?.length!==d.frequencyBinCount&&(o=new Uint8Array(d.frequencyBinCount)),d.getByteFrequencyData(o));for(let g=0;g<78;g++){let b=4+(o?.[Math.floor(2**(1+g/10))]??0)*.53;bn(f,"#a4f2e9",58+g*14,666-b,8,b)}}if(r===3){bn(f,"#040509",0,0,1200,720);let d=h*.128,g=h*.17,b=12+927*hp(d),m=76+587*hp(g),p=il[(Math.floor(d)+Math.floor(g))%4];er(f,"AHA-3D",b,m,"italic 900 54px system-ui",p),f.beginPath(),f.ellipse(b+113,m+21,104,11,0,0,Math.PI*2),f.fill(),bn(f,"#040509",b+85,m+19,55,4)}if(r===4){up(f,h,!1),bn(f,"#c03832",58,50,150,56),er(f,"NY   /   7",76,89,"bold 32px system-ui"),bn(f,"#121d38ee",0,465,1200,157),er(f,"Evening Edition",58,571,"bold 85px Georgia"),bn(f,"#ffefd8",0,621,1200,99);let d="CITY DESK     \u2022     Winter lights return to the park     /     Late set at the Blue Room     /     East River ferry at sunset     \u2022     ";f.font="600 35px system-ui";let g=f.measureText(d).width;for(let b=-(h*117%g);b<1200;b+=g)er(f,d,b,684,f.font,"#152446")}f.restore()}}return{cycle:c,update:l,draw:u,get channel(){return r},state:()=>({channel:r,peak:o?.reduce((f,h)=>Math.max(f,h),0)??0,forecast:!1})}}function dp(i,e){i.save(),bn(i,"#121821",0,0,1200,720),er(i,"HUDSON   /   STUDIO",49,77,"600 32px system-ui"),er(i,"120 BPM     4 / 4     Dmaj9",752,77,"27px monospace",il[0]);for(let t=0;t<16;t++)bn(i,t%4?"#2b3440":"#536175",240+t*57,119,2,536);["Velvet","Glass","Reed","Sub"].forEach((t,n)=>{let r=138+n*132;er(i,t,48,r+64,"500 30px system-ui",il[n]);for(let s=0;s<16;s+=n+1)bn(i,il[n],243+s*57,r+14+28*((s+n)%3),Math.min(16-s,n+1)*57-8,20)}),bn(i,"#fff",240+e*114,115,4,550),i.restore()}var tr=Math.PI,Wu=10,qu=.414,px=-.52,Xu=[[159,252],[336,252],[248,349]],pp=[[93,433,151,550],[403,433,345,550]],no=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*tr/48),255-171*Math.sin(t*tr/48)];no.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)no.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;no.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var mp=[179,249,319],gp=[142,354],bp=["ArrowDown","Space"],vp=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function _p(i){let e,t,n,r,s,a,o,c,l,u,f,h,d,g,b,m,p,x,v,y,w;function P(){e=503,t=604,n=r=u=0,c=!0,l=!1,h=[!1,!1,!1],f=1}function _(){s=0,a=1,o=!1,b=[qu,qu],m=[!1,!1],p=[0,0],d=[0,0,0],g=[0,0],x={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},v=w=0,P()}_();function R(C){if(C==="KeyR")return _();o||(c&&bp.includes(C)&&(l=!0),vp.forEach((j,G)=>{j.includes(C)&&(p[G]=.075)}))}function S(C){i.play(C,.65,.17),i.play(C*2.74,.24,.047),i.play(950,.038,.16,"noise")}function T(C,j,G,L,D,O,B=0,q=0){let fe=G-C,Ae=L-j,Pe=Jt(((e-C)*fe+(t-j)*Ae)/(fe*fe+Ae*Ae||1),0,1),de=e-C-Pe*fe,Q=t-j-Pe*Ae,V=Math.hypot(de,Q);if(V>=Wu+D)return!1;let Y=de/(V||1),le=Q/(V||1);e+=Y*(Wu+D-V),t+=le*(Wu+D-V);let ee=Y*(n+B*Pe*Ae)+le*(r-B*Pe*fe);if(ee>=0)return!1;let Se=-(1+O)*ee+q;return n+=Y*Se,r+=le*Se,ee<-18}function E(C,j){let G=b.map((O,B)=>{let q=vp[B].some(fe=>j.has(fe))||p[B]>0;return p[B]-=C,q!==m[B]&&(i.play(q?1300:800,.046,.25,"noise"),i.play(q?242:172,.081,.15,"triangle",69),m[B]=q),b[B]=Jt(O+(q?-15:10)*C,px,qu),(b[B]-O)/C*(B?-1:1)});if(o)return;if(c){if(!l)return;if(bp.some(O=>j.has(O))){u=Math.min(1,u+C*1.18),t=604+u*39;return}c=l=!1,v=985+u*440,r=-v,u=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let L=t;r+=850*C;let D=Math.min(1-.085*C,1550/Math.hypot(n,r));n*=D,r*=D,e+=n*C,t+=r*C;for(let O of no)T(...O,4,.58);if(e>486&&t>604&&r>0){P();return}L<169&&t>=169&&mp.forEach((O,B)=>{Math.abs(O-e)>35||h[B]||(x.rollover++,h[B]=!0,s+=250*f,S(660+B*110),h.filter(Boolean).length>=2&&(f=h.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Xu.forEach(([O,B],q)=>{d[q]-=C,T(O,B,O,B,36,.67,0,d[q]<=0?530:0)&&d[q]<=0&&(x.bumper++,d[q]=.19,s+=100*f,S([784,988,1175][q]))}),pp.forEach((O,B)=>{g[B]-=C,T(...O,6,.64,0,g[B]<=0?390:0)&&g[B]<=0&&(x.sling++,g[B]=.15,s+=50*f,i.play(154,.13,.17,"triangle",52))}),gp.forEach((O,B)=>{let q=b[B],fe=B?-1:1;T(O,609,O+fe*87*Math.cos(q),609+87*Math.sin(q),10,.36,G[B])&&(x.flipper++,G[B]*fe<0&&x.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),a===3?o=!0:(a++,P()))}function I(C,j){for(w+=C*360;w>=1;)E(1/360,j),w--}function F(C,j){if(!y){y=document.createElement("canvas"),y.width=1920,y.height=1152;let L=y.getContext("2d");L.scale(1.6,1.6),gx(L)}C.drawImage(y,0,0,1200,720),C.save(),C.translate(330,0),C.lineCap="round",xp(C,109,String(s).padStart(6,"0").slice(-6)),xp(C,449,String(a)),mp.forEach((L,D)=>$s(C,L,168,h[D],10)),[2,3].forEach((L,D)=>{let O=211+74*D;$s(C,O,485,f>=L,22),nt(C,L+"\xD7",O,486,20,f>=L?xn:Zt,700,"center")}),Xu.forEach(([L,D],O)=>mx(C,L,D,O===2?Pi:_r,d[O])),pp.forEach(([L,D,O,B],q)=>{g[q]>0&&Jn(C,(L+O)/2,490,102,"#ffbd39"),Dt(C,[[L,D],[O,B]],g[q]>0?"#fff5af":_r,10);for(let[fe,Ae]of[[L,D],[O,B]])Js(C,fe,Ae)}),gp.forEach((L,D)=>{C.save(),C.translate(L,609),C.scale(D?-1:1,1),C.rotate(b[D]);for(let[O,B,q]of[[4,"#43200e70",26],[1,xn,24],[0,_r,22],[-1,Zt,15]])Dt(C,[[0,O],[87,O]],B,q);Js(C,0,0),C.restore()});let G=c?t+11:615;Dt(C,[[503,G],[503,692]],xn,7);for(let L=0;L<10;L++)Dt(C,[[493,G+(684-G)*L/10],[513,G+(684-G)*(L+.7)/10]],vn,3);Oe(C,489,G,28,10,_r,4);for(let L=0;L<6;L++)$s(C,503,556-28*L,u*6>L||c&&!l&&Math.floor(j*5)%6===L,6);if(o)Oe(C,45,294,406,123,Zt,10),Vn(C,"Game over",248,337,50,xn,"center"),nt(C,"Restart to play again",248,385,22,_r,600,"center");else{at(C,e+3,t+5,12,"#4220057a");let L=C.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((D,O)=>L.addColorStop(O/5,D)),at(C,e,t,11,L),at(C,e-3,t-5,3,"white")}C.restore()}return{key:R,draw:F,update:I,state:()=>({x:e,y:t,vx:n,vy:r,score:s,ball:a,over:o,ready:c,charge:u,launchSpeed:v,mult:f,lights:[...h],angles:[...b],hits:{...x}})}}var Zt="#fff0cb",xn="#372219",_r="#a93626",Pi="#30594b",vn="#ca9448";function Zs(i,e,t){Dt(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function yr(i,e,t,n,r,s=4){Zs(i,Array.from({length:2*s},(a,o)=>{let c=o*tr/s,l=o%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),r)}function Js(i,e,t){at(i,e,t+1,7,xn),at(i,e,t,6,Gn(i,t-6,12,Zt,vn,"#845026")),Dt(i,[[e-3,t+2],[e+3,t-2]],xn,1.3)}function $s(i,e,t,n,r){at(i,e,t,r+3,vn),at(i,e,t,r+1,xn),at(i,e,t,r,Gn(i,t-r,2*r,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Jn(i,e,t,r*3.3,"#ffcf45cc"),at(i,e-r*.25,t-r*.48,r*.19,"#fff8d586")}function xp(i,e,t){Oe(i,e-5,10,t.length*37+7,55,xn,6);for(let n=0;n<t.length;n++){let r=e+n*37;Oe(i,r,14,34,47,Gn(i,14,47,"#a38960",Zt,"#fff9de","#e8d3a5","#846340"),3),nt(i,t[n],r+17,39,38,xn,700,"center",!0),Oe(i,r,38,34,1,"#31160844")}}function mx(i,e,t,n,r){let s=r>0;at(i,e+2,t+6,41,"#45160d60");for(let[a,o]of[[40,xn],[38,vn],[36,Zt],[32,n],[26,xn],[24,vn],[21,s?"#fff9ae":Zt]])at(i,e,t,a,o);for(let a=0;a<12;a++)at(i,e+29*Math.sin(a*tr/6),t+29*Math.cos(a*tr/6),1.6,Zt);yr(i,e,t,18,n,8),$s(i,e,t,!0,5),s&&Jn(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function yp(i,e,t){i.save(),i.translate(e,0);for(let[r,s]of[[-8,vn],[-5,xn],[-2,Zt],[0,Pi]])Oe(i,r,43+r,250-2*r,634-2*r,s,[125-r,125-r,22,22]);i.clip();let n=t?96:151;for(let r=0;r<32;r++){let s=a=>[n+760*Math.cos(a*tr/16),231+760*Math.sin(a*tr/16)];Zs(i,[[n,231],s(r),s(r+.49)],"#ffffff0c")}at(i,n,231,88,vn),at(i,n,231,84,Pi),at(i,n,231,79,"#efb851");for(let r=0;r<10;r++)Oe(i,n-79,228+r*8,158,1+r*.55,Pi);for(let[r,s,a]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])yr(i,r,s,a,Zt);for(let r=0;r<3;r++)for(let s=0;s<10;s++){let a=s*34-12-r*7,o=330+r*78+Math.sin(s*23+r*4)*51;Oe(i,a,o,34,600-o,["#d3854b","#98452e","#5c3427"][r]),Oe(i,a+6,o-8,22,10,["#d3854b","#98452e","#5c3427"][r]);for(let c=0;c<18;c++)(c*47+s*7)%13<6&&Oe(i,a+5+c%3*9,o+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let r=0;r<2;r++){let s=37+r*128,a=380-145*r,o=31+r*44;for(let c=-1;c<=1;c+=2){let l=[];for(let u=0;u<26;u++){let f=u/25,h=s+c*170*f,d=a+12+(2*f-f*f)*(132+35*r);l.push([h,d]),u%2===0&&Oe(i,h,d,1.8,512-d-h*.27,Zt)}Dt(i,l,xn,6),Dt(i,l,Zt,2)}Oe(i,s-o/2,a,o,599-a,"#213e37");for(let c=0;c<3;c++)Oe(i,s-o/2-3,a+6*c,o+6,3,vn);for(let c=-1;c<=1;c+=2){let l=s+o*c*.21;Zs(i,[[l-o*.14,501],[l-o*.14,a+61],[l,a+31],[l+o*.14,a+61],[l+o*.14,501]],"#de8b45")}}Dt(i,[[0,510],[250,443]],xn,19),Dt(i,[[0,501],[250,434]],vn,4)}else for(let[r,s]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){Oe(i,101-s/2,r,s,588-r,"#213e37"),Oe(i,101-s/2,r,s*.35,588-r,"#497160");for(let a=1;a<s/7;a++)Oe(i,101-s/2+a*7,r+6,1.5,Math.min(50,582-r),vn)}Oe(i,0,576,250,110,Pi);for(let r=0;r<38;r++)Oe(i,r*79%238,580+r*23%75,14+13*Math.cos(r),2,r%3?vn:Zt,1);i.restore()}function gx(i){eo(i,0,0,1200,720),yp(i,38,!1),yp(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){Oe(i,e-10,0,20,720,Gn(i,0,720,vn,Zt,vn)),Oe(i,e-8,0,16,720,xn);for(let t=0;t<16;t++)$s(i,e,22+t*45,t%3!==1,5)}Oe(i,0,73,540,647,xn,10),Oe(i,6,78,528,635,Gn(i,78,635,"#edcf91",Zt,"#f1cf93"),8),nt(i,"SCORE",54,39,20,Zt,700,"center"),nt(i,"BALL",397,39,20,Zt,700,"center"),Js(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*tr/18),349+223*Math.sin(n*tr/18)];Zs(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Xu)at(i,e,t,57,vn),at(i,e,t,55,Zt),yr(i,e,t,52,e===248?_r:Pi,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let r=8*n;Dt(i,[[t(124+r),301],[t(83+r),378],[t(18+r),442]],[Pi,vn,_r][n],6)}for(let n=0;n<3;n++)yr(i,t(40+n*24),532+n*13,10,Pi);Zs(i,[[t(155),433],[t(169),510],[t(97),550]],Pi),yr(i,t(142),502,18,Zt),Zs(i,[[t(225),567],[t(225),690],[t(52),690]],Pi);for(let n=0;n<3;n++)yr(i,t(189-n*35),627+n*17,10,Zt);for(let n=0;n<5;n++)$s(i,t(201),404+25*n,n%2===0,6)}yr(i,248,241,28,vn,8),yr(i,248,241,15,_r),Oe(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)Dt(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],Zt,4);for(let[e,t]of[[13,"#491a0a50"],[10,xn],[8,vn],[3,"#ffe3a1"]])for(let[n,r,s,a]of no)Dt(i,[[n,r],[s,a]],t,e);for(let e of[68,428])for(let t of[279,343])Js(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Js(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Js(i,e,t)}function Mp(i,e,t,n){for(let[r,s,a]of[[56,"Score",e],[56+n/2,"Best",t]])nt(i,s,r,405,23,Kn),Vn(i,a,r,464,59,pt,"left",n/2-10);for(let r of[357,521])Oe(i,56,r,n,1,"#bba98b")}var Sp=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],ju=[-1,0,1,0],Yu=[0,-1,0,1];function wp(i){let e=Hu("snake"),t=26,n=20,r,s,a,o,c,l,u,f,h=!0;function d(){let x=[];for(let v=0;v<t*n;v++)r.includes(v)||x.push(v);o=x[Math.floor(Math.random()*x.length)],x.length||(u=!0)}function g(){r=Array.from({length:7},(x,v)=>t*10+12-v),a=[],s=2,l=u=!1,f=c=0,d()}g();function b(x){if(x==="KeyR")return g();if(x==="KeyB"){h=!h;return}if(u)return;let v=Sp.indexOf(x);x==="Space"&&(l=!l),!(v<0)&&(l=!0,(a.at(-1)??s)%2!==v%2&&a.length<2&&a.push(v))}function m(x){if(!l||u)return;f+=x;let v=Math.max(.065,.153-c*55e-5);for(;f>=v&&!u;){f-=v,s=a.shift()??s;let y=r[0]%t+ju[s],w=Math.floor(r[0]/t)+Yu[s],P=(w+n)%n*t+(y+t)%t;if(!h&&(y<0||y>=t||w<0||w>=n)||r.slice(0,-1).includes(P)){u=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}r.unshift(P),P===o?(c+=10,e(c),d(),i.play(790,.15)):r.pop()}}function p(x,v,y){let w=_=>451+_%t*28,P=_=>134+Math.floor(_/t)*28;x.save(),y?(nt(x,"Score   "+c,258,119,26,pt,600),nt(x,h?"Wrap edges":"Solid walls",938,119,26,Yt,600,"right"),x.translate(-201,40),x.scale(1,.96)):(Vn(x,"Snake",50,225,98),nt(x,"Collect the apples.",56,301,27,Kn),Mp(x,c,e(),314),nt(x,h?"Wrap edges":"Solid walls",56,615,25,pt,600),Oe(x,295,595,74,40,h?Yt:"#c7b9a2",20),at(x,h?349:315,615,15,"#fffaf2")),Oe(x,431,113,740,574,h?"#b9b297":Un,13),Oe(x,435,117,732,566,"#efe9da",10);for(let _=0;_<t*n;_++)(_%t+Math.floor(_/t))%2&&Oe(x,w(_)-14,P(_)-14,28,28,"#886c4510");if(o!=null){let _=w(o),R=P(o);at(x,_,R,11+Math.sin(v*5),Kt),at(x,_-4,R-3,2.5,"#ffcf9f"),Dt(x,[[_,R-9],[_+4,R-16]],Un,2),x.fillStyle=Yt,x.beginPath(),x.ellipse(_-3,R-13,6,2.7,.55,0,Math.PI*2),x.fill()}r.forEach((_,R)=>{let S=w(_),T=P(_);if(Oe(x,S-13,T-13,26,26,R?"hsl(146 19% "+(34+R/r.length*23)+"%)":"#284b38",R?6:11),!R)for(let E of[-1,1])at(x,S+ju[s]*6+E*Yu[s]*6,T+Yu[s]*6+E*ju[s]*6,2.9,ii)}),x.restore(),u&&to(x,r.length===t*n?"Grid full":"Game over")}return{key:b,draw:p,update:m,tap(x,v){x>262&&x<400&&v>570&&b("KeyB")},state:()=>({head:r[0],dir:s,fruit:o,score:c,best:e(),wrap:h,over:u,running:l})}}function Tp(i){let e=Hu("merge"),t,n,r,s,a,o,c;function l(){let d=t.flatMap((g,b)=>g?[]:[b]);a=d[Math.floor(Math.random()*d.length)],t[a]=Math.random()<.9?2:4}function u(){t=Array(16).fill(0),n=c=0,r=!1,s=[],o=1,l(),l()}u();function f(d){if(d==="KeyR")return u();let g=Sp.indexOf(d);if(g<0||r)return;let b=Array(16).fill(0),m=[],p=0;for(let x=0;x<4;x++){let v=P=>{let _=g<2?P:3-P;return g%2?x+_*4:_+x*4},y=[0,1,2,3].map(v).filter(P=>t[P]),w=0;for(;y.length;){let P=y.shift(),_=v(w++);b[_]=t[P],m.push({from:P,to:_,v:t[P]}),t[y[0]]===t[P]&&(m.push({from:y.shift(),to:_,v:t[P]}),b[_]*=2,p+=b[_])}}m.every(x=>x.from===x.to)||(o=0,s=m,t=b,c++,n+=p,e(n),l(),i.play(p?380+Math.log2(p)*55:190,.14,.09,"triangle"),r=t.every((x,v)=>x&&x!==t[v+4]&&(v%4===3||x!==t[v+1])))}function h(d,g,b){d.save(),b?(nt(d,"Score   "+n,317,117,26,pt,600),nt(d,"Best   "+e(),883,117,26,Yt,600,"right"),d.translate(-250,45),d.scale(1,.96)):(Vn(d,"2048",51,211,132,Un),nt(d,"Slide matching tiles together.",56,301,27,Kn),Mp(d,n,e(),413),nt(d,t.some(v=>v>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,Yt,600)),Oe(d,553,108,594,584,"#a18a72",20),Oe(d,553,108,594,579,"#b59e85",20);let m=v=>637+v%4*142,p=v=>184+Math.floor(v/4)*142;function x(v,y,w,P=1){let _=Math.log2(w),R=w?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",Yt,"#355649",Un,"#843e25","#633125",pt][_]??pt:"#d3c1a9";Oe(d,v-66*P,y-63*P,132*P,132*P,w?"#72533c99":"#a78d72",12),Oe(d,v-66*P,y-66*P,132*P,132*P,R,12),w&&(Oe(d,v-58*P,y-65*P,116*P,2,"#fff7",1),nt(d,w,v,y+4,(w>999?43:w>99?53:66)*P,_>3?"#fff7e7":pt,700,"center"))}for(let v=0;v<16;v++)x(m(v),p(v),0);if(o<.122){let v=1-(1-o/.122)**3;for(let y of s)x(m(y.from)*(1-v)+m(y.to)*v,p(y.from)*(1-v)+p(y.to)*v,y.v)}else t.forEach((v,y)=>{v&&x(m(y),p(y),v,y===a?Math.min(1,.45+(o-.122)*6):1)});d.restore(),r&&to(d,"No moves left")}return{key:f,update(d){o+=d},draw:h,state:()=>({score:n,best:e(),cells:[...t],over:r,moves:c})}}function Ap(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});Vn(i,"New York",64,209,60),nt(i,Qa(),61,330,95,Un,500,"left",!0),nt(i,e,67,439,31,Kn),Oe(i,67,553,421,3,Kt),Oe(i,605,161,525,481,"#77503320",8),Oe(i,600,154,525,481,Gn(i,154,481,"#fffcf3","#fff9e8"),8),Oe(i,786,137,151,38,"#dfc59299"),Vn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let r=344+t*91;Oe(i,650,r+37,427,1,"#cfbea0"),at(i,667,r,6,[Kt,Yt,zn][t]),nt(i,n,696,r,27,pt)}}var bx=[Kt,"#ce7950",zn,Yt,"#39584b"],Ep=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],rl="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),Ku=i=>rl[i%12]+(Math.floor(i/12)-1);function Rp(i){let e=!1,t=104,n=-1,r=0,s=0,a=[0,0],o=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],u=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function f(m,p=0){m===0&&i.play(156,.37,.55*c,"sine",36,p),m===1&&(i.play(1700,.22,.42*c,"noise",0,p),i.play(196,.12,.24*c,"triangle",125,p)),m===2&&i.play(6400,.083,.21*c,"noise",0,p),m===3&&Ep[s%4].forEach(x=>i.note(x,.129*c,p))}function h(m){let[p,x]=a;m==="Space"?(e=!e,r=i.now,n=-1,s=0):m==="Minus"||m==="Equal"?t=Jt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(u[x][p]^=1,u[x][p]&&f(x)):m.startsWith("Arrow")&&(a=[(p+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(x+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],o=!0)}function d(m,p){if(p<204&&m>930)return h("Space");if(p<202&&m>=655&&m<=914)return h(m<775?"Minus":"Equal");p>=340&&p<660&&m>=202&&m<1162&&(a=[Math.floor((m-202)/60),Math.floor((p-340)/80)],h("Enter"),o=!1)}function g(m){if(c=m,!!e)for(r<i.now-.15&&(r=i.now);r<=i.now+.032;)n===15&&s++,n=(n+1)%16,u.forEach((p,x)=>{p[n]&&f(x,Math.max(0,r-i.now))}),r+=15/t}function b(m,p){Oe(m,0,80,1200,640,Gn(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let v=80;v<720;v+=2)Oe(m,0,v,1200,1,v%6?"#ffffff1a":"#3628150d");for(let v of[0,1170])eo(m,v,80,30,640);for(let v of[53,1147])for(let y of[106,696])at(m,v,y,8,Kn),at(m,v,y-1,6,ii),Dt(m,[[v-4,y+2],[v+4,y-4]],Kn,2);for(let v=0;v<2;v++){let y=196+v*260;Oe(m,y-120,119,240,157,pt,11),Oe(m,y-112,127,224,141,Gn(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let w=(_,R)=>[y+R*Math.sin(_),283-R*Math.cos(_)];for(let _=0;_<=40;_++){let R=(_-20)*.037;Dt(m,[w(R,122),w(R,_%5?128:134)],_>30?Kt:pt,2)}nt(m,"VU",y,221,20,Kn,700,"center");let P=e?.23+.12*Math.sin(p*18+v)+.57*u[v][Math.max(0,n)]:0;Dt(m,[[y,266],w(-.74+1.46*P,126)],Kt,3),Oe(m,y-22,251,44,17,pt,6)}let x=(v,y,w,P)=>{Oe(m,v,129,y,69,pt,9),Oe(m,v+2,131,y-4,60,P,7),Oe(m,v+7,133,y-14,3,"#ffffff80",2),nt(m,w,v+y/2,163,27,P===ii?pt:ii,700,"center")};x(661,55,"\u2212",ii),x(858,55,"+",ii),nt(m,t,788,152,42,pt,700,"center",!0),Qi(m,"BPM",788,187,Kn,"center"),x(946,180,e?"Stop":"Play",e?Kt:"#425f4f"),nt(m,["Cmaj7","Am7","Fmaj7","G7"][s%4],668,251,28,pt,600),nt(m,"Bar "+(s+1),1121,251,23,pt,500,"right"),Oe(m,57,295,1086,2,"#72695777"),l.forEach((v,y)=>{let w=346+y*80;at(m,65,w+34,6,e&&u[y][n]?"#ffb02c":Un),nt(m,v,81,w+35,24,pt,600),u[y].forEach((P,_)=>{let R=205+_*60;y||(_===n&&Jn(m,R+27,321,32,"#ffae23"),Qi(m,String(_+1),R+27,321,_===n?Kt:pt,"center",19)),o&&a[0]===_&&a[1]===y&&Oe(m,R-3,w-3,60,74,Kt,10),Oe(m,R,w,54,68,"#42382f",8),Oe(m,R+2,w+1,50,65,P?"#ad5923":"#928571",6);let S=_===n;Oe(m,R+2,w+1,50,59,Gn(m,w,59,...P?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),Oe(m,R+13,w+11,28,6,S?"#fff5c0":P?"#9c461c":"#b6a890",3),S&&Jn(m,R+27,w+13,35,"#ffb339e0")})});for(let v=0;v<4;v++)Oe(m,206+v*240,674,232,5,[Kt,zn,Yt,Un][v],2)}return{key:h,tap:d,update:g,draw:b,get animated(){return e},state:()=>({playing:e,bpm:t,step:n,bar:s,pattern:u.map(m=>m.join(""))})}}function Cp(i){let e=[],t=[],n=0;function r(h,d=1){if(Number.isFinite(h)&&(h=Jt(Math.round(h),0,127),e=e.filter(g=>g.m!==h),d>0)){let g={m:h,v:Math.min(1,d),t:n};e.push(g),t.push(g),t=t.slice(-14)}}function s(){let h=Array.from(new Set(e.map(d=>d.m%12)));for(let d of h)for(let[g,b]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(h.length===b.length&&b.every(m=>h.includes((d+m)%12)))return rl[d]+g;return e.map(d=>Ku(d.m)).join("  ")}let a=[],o=0;for(let h=48;h<=83;h++){let d=rl[h%12].length>1;a.push({m:h,black:d,x:54+52*o-(d?16:0),w:d?31:49,h:d?106:172}),d||o++}a.sort((h,d)=>h.black-d.black);function c(h){i.piano(h),r(h)}function l(h,d){let g=a.findLast(b=>h>=b.x&&h<b.x+b.w&&d>=495&&d<495+b.h);g&&c(g.m)}function u(h){let d=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(h);d>=0&&Ep[d].forEach(g=>c(g+12))}function f(h,d){Vn(h,s()||"Piano",51,204,81,pt,"left",730),nt(h,e.map(b=>Ku(b.m)).slice(-5).join("  "),1148,208,28,Yt,600,"right");for(let b=0;b<5;b++)Oe(h,57,329+22*b,1085,2,"#958670");nt(h,"4",72,351,45,zn,600),nt(h,"4",72,396,45,zn,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(b=>({m:b}))).forEach(({m:b,t:m,v:p},x)=>{let v=163+x*71,y=Math.floor((b-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][b%12],w=Jt(440-y*11,306,462),_=m!=null&&n-m<1.3?Kt:pt;(w>=439||w<=307)&&Oe(h,v-23,w-1,46,2,Kn),rl[b%12].length>1&&nt(h,"\u266F",v-32,w,22,zn),h.beginPath(),h.ellipse(v,w,14,10,-.4,0,Math.PI*2),h.fillStyle=_,h.fill(),Oe(h,v+(w<370?-13:10),w,3,w<370?52:-52,_)}),Oe(h,48,489,1104,185,Un,8);for(let b of a){let m=e.find(p=>p.m===b.m);Oe(h,b.x,495,b.w,b.h,m?b.black?Kt:zn:b.black?pt:"#fffaf0",6),m&&at(h,b.x+b.w/2,495+b.h-18,6*m.v,pt),b.m%12===0&&Qi(h,Ku(b.m),b.x+24,635,pt,"center")}}return{notify:r,key:u,tap:l,draw:f,get animated(){return e.length>0||n-t.at(-1)?.t<1.35},update(h){n+=h,e=e.filter(d=>n-d.t<1.35)},state:()=>({active:e.map(h=>h.m),chord:s(),notes:t.map(h=>h.m)})}}function Ju(i,e=!1){let t,n,r,s,a,o,c,l,u,f,h,d,g,b,m,p,x,v=()=>g>0?244:158;function y(){t=e?600:a,n=e?400:627,r=e?495:203,s=e?177:-391,b=!1,p=[],f=0}function w(){a=e?400:600,o=400,c=null,l=g=x=0,u=e?0:3,m=!1,d=[],h=Array.from({length:e?0:60},(I,F)=>({x:50+F%12*92,y:186+Math.floor(F/12)*43,row:Math.floor(F/12),alive:!0})),y()}w();function P(I){if(I==="KeyR")return w();if(!m){if(I==="Space"){b=!b;return}I.startsWith("Arrow")&&(c=null,a+=(["ArrowLeft","ArrowUp"].includes(I)?-1:1)*21,_())}}function _(){a=e?Jt(a,189,611):Jt(a,39+v()/2,1161-v()/2)}function R(I,F){c=e?F:I}function S(I,F){x+=I;let C=Number(F.has("ArrowRight")||F.has("ArrowDown"))-Number(F.has("ArrowLeft")||F.has("ArrowUp"));if(a+=C?C*I*724:c!=null?Jt(c-a,-1400*I,1400*I):0,g-=I,_(),!b||m){!e&&!m&&(t=a);return}let j=t,G=n;if(t+=r*I,n+=s*I,e){let L=r>0?n+s*Jt((1110-t)/r,0,.28):400;o=Jt(o+Jt(L+Math.sin(x*5)*38-o,-355*I,355*I),189,611),(n<125||n>675)&&(n=Jt(n,125,675),s=-s);let D=r<0,O=D?a:o;(D?j>=90&&t<=90:j<=1110&&t>=1110)&&Math.abs(n-O)<82&&(r=(D?1:-1)*Math.min(940,Math.abs(r)*1.055),s=(n-O)*6.8,i.play(D?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?u++:l++,i.note(t<20?43:70),y(),m=Math.max(l,u)>=5);return}if((t<48||t>1152)&&(r=-r,t=Jt(t,48,1152)),n<175&&(s=Math.abs(s),n=175),s>0&&G<=633&&n>=633&&Math.abs(t-a)<v()/2+8){let L=(t-a)/v()*2.07,D=Math.min(690,Math.hypot(r,s)+10);r=Math.sin(L)*D,s=-Math.cos(L)*D,f=0,i.play(264)}if(n>708){u--,g=0,d=[],y(),m=!u;return}for(let L of h)if(L.alive&&t>L.x-9&&t<L.x+98&&n>L.y-9&&n<L.y+45){if(L.alive=!1,G<=L.y-9||G>=L.y+45?s=-s:r=-r,l+=10*++f,i.note(60+[0,3,5,7,10,12,15,17][(f-1)%8]),!h.some(D=>D.alive)){m=!0,b=!1;return}(l===10||Math.random()<.16)&&d.push({x:L.x+44,y:L.y+38});break}d=d.filter(L=>(L.y+=182*I,L.y>=635&&L.y<665&&Math.abs(L.x-a)<v()/2+13?(g=9,i.note(81),!1):L.y<670))}function T(I,F){for(let C=I;C>0;C-=1/160)S(Math.min(C,1/160),F);b&&(p.push([t,n]),p.length>10&&p.shift())}function E(I,F){I.save();let C=e?110:164;if(eo(I,31,C-7,1138,710-C),Oe(I,38,C,1124,696-C,e?"#ece2cc":"#e4ceb0",9),e){for(let j=118;j<690;j+=34)Oe(I,598,j,4,17,"#b39f7d");Qi(I,"YOU",300,156,Yt,"center",21),Qi(I,"CPU",900,156,Kt,"center",21),nt(I,l,300,246,106,Yt,600,"center",!0),nt(I,u,900,246,106,Kt,600,"center",!0);for(let[j,G,L]of[[62,a,Yt],[1120,o,Kt]])Oe(I,j,G-73,18,146,L,9)}else{nt(I,"Score   "+l,48,120,26,pt,600),nt(I,"Combo   \xD7"+f,600,120,24,Un,600,"center");for(let j=0;j<3;j++)at(I,1064+j*36,120,10,j<u?Kt:"#c9bca7");for(let j of h)j.alive&&(Oe(I,j.x,j.y,87,35,bx[j.row],8),Oe(I,j.x+6,j.y+4,75,4,"#ffffff70",3),Oe(I,j.x+3,j.y+28,81,6,"#4824164d",3));for(let j of d)at(I,j.x,j.y,17,zn),nt(I,"+",j.x,j.y,27,pt,700,"center");Oe(I,a-v()/2,643,v(),18,g>0?zn:Yt,9),g>0&&Oe(I,a-v()/2,665,v()*g/9,3,zn)}p.forEach(([j,G],L)=>at(I,j,G,L*.94,"#7c402018")),at(I,t,n+3,13,"#5e3b2540"),at(I,t,n,12,pt),at(I,t-3,n-4,3,ii),I.restore(),m?to(I,e?l>u?"You win":"CPU wins":u?"Stage clear":"Game over"):b||Qi(I,"Tap or press Space",600,538,Un,"center",23)}return{key:P,pointer:R,draw:E,update:T,tap(I,F){R(I,F),b||P("Space")},state:()=>({running:b,over:m,x:t,y:n,pad:a,ai:o,score:l,lives:u,combo:f,wide:g>0,bricks:h.filter(I=>I.alive).length})}}var Zu=["Daylight","Golden hour","Tree lights","Lights out"];function Pp(i,e){let t=0,n=!1,r=!1;function s(c){r||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function a(c=!1){s(t/2),r=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:Zu[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function o(c,l,u){s(u),nl(c),nt(c,"Lighting",62,87,39,Un,600),Vn(c,Zu[t],54,216,92,pt,"left",655),nt(c,Qa(),62,334,51,Yt);for(let f=0;f<3;f++){let h=104+f*87,d=91+f*38;Dt(c,[[935-d,h+134],[935,h],[935+d,h+134]],Yt,14)}for(let f=0;f<15;f++){let h=935+Math.sin(f*23)*(f*8),d=125+18*f;n&&Jn(c,h,d,41,"#ffb233be"),at(c,h,d,9,n?zn:"#587370")}["Room preset","Christmas tree"].forEach((f,h)=>{let d=56+h*553,g=h?n:t===1||t===2;Oe(c,d,476,533,186,"#fffaf0",31),nt(c,f,d+38,531,41,pt,600),nt(c,h?g?"On":"Off":"Next preset  \u2192",d+38,609,34,Un),h&&(Oe(c,d+367,574,124,64,g?Yt:"#d8cdbc",32),at(c,d+(g?458:400),606,23,ii))})}return{cycle:a,draw:o,state:()=>({mode:t,preset:Zu[t],tree:n})}}var vx=Object.fromEntries(Object.entries(ap).map(([i,e])=>[i,{...e,id:i}])),ns={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},xx={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},yx={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},_x={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},Qs=i=>new H(...i);function Mx(i,e,t){let n=e;e.traverse(f=>{f.isMesh&&(f.name===i.name||f.name===xt.sanitizeNodeName(i.name))&&(n=f)});let r=document.createElement("canvas");r.width=i.id==="tablet"?960:1536,r.height=Math.round(r.width*i.height/i.width);let s=r.getContext("2d",{alpha:!1});s.scale(r.width/1200,r.height/720);let a=new Ia(r);a.colorSpace=Ft,a.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let o=new gt(new Tn(i.width,i.height),new rn({map:a,toneMapped:!1}));o.geometry.computeBoundingBox(),o.name="NYC.display."+i.id,o.userData.screenId=i.id,o.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=Qs(i.right).normalize(),l=c.clone().cross(Qs(i.up)).normalize(),u=l.clone().cross(c);return o.matrix.makeBasis(c,u,l).setPosition(Qs(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),o.matrix.premultiply(new Ye().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),o.matrixAutoUpdate=!1,n.add(o),o.updateWorldMatrix(!0,!1),{b:i,mesh:o,c:s,map:a,roomRoot:e,age:1/0,frames:0}}function $u(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function Ip({scene:i,camera:e,gl:t,cfg:n={},sound:r,onFocusChange:s,onTvModeChange:a,onLightAction:o}){let c=new AbortController,{signal:l}=c,u=op(r),f=new Map,h=fp({sound:r,audio:u,onTvModeChange:a},lp()),d=-1/0,g=Pp(n,o),b={pinball:_p(u),snake:wp(u),merge:Tp(u),breakout:Ju(u),pong:Ju(u,!0),sequencer:Rp(u),piano:Cp(u)},m=new Yi(16740389,0,1.7,2),p=new Set,x=new Map,v=new On,y=new Ye,w={t:0,timeOfDay:n.time??0},P=document.createElement("link");P.rel="stylesheet",P.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(P);let _=document.createElement("div");_.id="nyc-screen-focus",_.setAttribute("role","dialog"),_.setAttribute("aria-label","Screen controls");let R=new Wr,S=new H,T=new It,E=null,I=0,F,C,j=!1,G=!1,L=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,D=()=>E?ns[E][1][I]:null,O=()=>b[D()];function B(){p.clear(),x.clear(),C=null}function q(){let{mesh:$,b:ne}=f.get(E);$.updateWorldMatrix(!0,!1),$.getWorldPosition(S),$.getWorldQuaternion(T),j=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(D());let oe={pinball:556,snake:754,merge:648}[D()],Le=innerHeight-(L()?innerHeight<550?116:204:119),Ee=Jt(Le/innerHeight,.34,.9),ke=Math.min(Ee,.94*e.aspect*ne.height/ne.width*(j?1200/oe:1)),He=ne.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*ke);e.position.set(0,0,He).applyQuaternion(T).add(S),e.quaternion.copy(T),e.near=Math.max(.01,He-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function fe(){if(!E)return;ns[E][2]=I,E=null,B(),_.remove(),e.position.copy(F.position),e.quaternion.copy(F.quaternion),e.near=F.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let $=f.get(F.id);$.age=1/0,$.map.generateMipmaps=!0,$.map.minFilter=jt,s?.(null)}function Ae($){B(),I=$,q(),Q(),f.get(E).age=1/0}function Pe($,ne){$=$?.userData?.screenId??$?.id??$;let oe=f.get($);return!oe||G?!1:(u.unlock(),E&&fe(),oe.age=1/0,$==="tv"?(h.cycle(),oe.mesh.material.visible=!!h.channel,h.channel||(m.intensity=0)):$==="tablet"?(g.cycle(ne&&ne.x>.5&&ne.y<.36),u.play(540)):(F={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:$},E=$,oe.map.generateMipmaps=L(),oe.map.minFilter=L()?jt:St,document.pointerLockElement&&document.exitPointerLock(),s?.($),document.body.append(_),Ae($==="desktop"||$==="right"?1:0)),!0)}function de($){if($==="Escape")return fe();let ne=ns[E][0].length;if($==="Tab")return ne>1&&Ae((I+1)%ne);if($==="KeyM"&&D()!=="pinball"){u.toggle(),Q();return}O()?.key($)}function Q(){let $=D();_.dataset.app=$,_.replaceChildren();function ne(M,k,X="",te="div"){let W=document.createElement(te);return W.className=k,W.textContent=X,M.append(W),W}let oe=(M,k,X,te="")=>{let W=ne(M,te,k,"button");return W.type="button",X&&(W.onclick=X,W.ontouchend=we=>{we.preventDefault(),X()}),W},Le=ne(_,"sf-bar sf-top");oe(Le,"\u2039   Back to Room",fe,"sf-back"),["pinball","snake","merge","breakout","pong"].includes($)&&oe(Le,"Restart",()=>de("KeyR"));let Ee=oe(Le,"",()=>{u.toggle(),Q()},"sf-mute");Ee.setAttribute("aria-label",u.muted()?"Unmute":"Mute"),Ee.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(u.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let ke=ne(_,"sf-bar sf-bottom");ne(ke,"sf-hint",xx[$]+" \xB7 Esc Exit");let He=ne(ke,"sf-pad"),ue=ne(ke,"sf-pad sf-actions");function A(M,k){M.dataset.key=k,M.onpointerdown=X=>V(X,k)}if(["snake","merge","breakout","pong"].includes($)){let M=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];$==="breakout"&&(M=[M[0],M[2]]),$==="pong"&&(M=[M[1],M[3]]),M.length===2&&(He.style.gridTemplateColumns="repeat(2,60px)");for(let[k,X]of M){let te=oe(He,X);k==="ArrowDown"&&M.length===4&&(te.style.gridColumn="2"),A(te,k)}}for(let[M,k]of yx[$]??[])A(oe(ue,k),M);!He.children.length&&!ue.children.length&&L()&&(ke.hidden=!0)}function V($,ne){$.preventDefault(),$.target.setPointerCapture($.pointerId),x.set($.pointerId,ne),p.add(ne),de(ne)}_.onlostpointercapture=$=>{let ne=x.get($.pointerId);x.delete($.pointerId),[...x.values()].includes(ne)||p.delete(ne)};function Y($){R.setFromCamera({x:$.clientX/innerWidth*2-1,y:1-$.clientY/innerHeight*2},e);let ne=R.intersectObject(f.get(E).mesh,!1)[0]?.uv;return ne?[1200*ne.x,720*(1-ne.y)]:null}_.onpointerdown=$=>{if($.target!==_)return;let ne=Y($);if(!ne)return;let[oe,Le]=ne,Ee=ns[E][0];if(D()==="pinball")return V($,oe>810&&oe<870&&b.pinball.state().ready?"Space":oe<578?"ArrowLeft":"ArrowRight");if(Le<=80){let ke=Math.floor((oe-600+Ee.length*103)/206);ke>=0&&ke<Ee.length&&Ae(ke);return}_.setPointerCapture($.pointerId),C={id:$.pointerId,x:$.clientX,y:$.clientY},O()?.tap?.(oe,Le)},_.onpointermove=$=>{if($.target!==_||!O()?.pointer)return;let ne=Y($);ne&&ne[1]>80&&O().pointer(...ne)},_.onpointerup=$=>{if($.pointerId!==C?.id)return;let ne=$.clientX-C.x,oe=$.clientY-C.y;["merge","snake"].includes(D())&&Math.max(Math.abs(ne),Math.abs(oe))>15&&de(Math.abs(ne)>Math.abs(oe)?ne>0?"ArrowRight":"ArrowLeft":oe>0?"ArrowDown":"ArrowUp"),C=null};for(let $ of["keydown","keyup"])window.addEventListener($,ne=>{if(!E||ne.metaKey||ne.ctrlKey||ne.altKey)return;ne.stopImmediatePropagation(),ne.preventDefault();let oe=_x[ne.code]??ne.code;$==="keyup"?p.delete(oe):ne.repeat||(p.add(oe),de(oe))},{capture:!0,signal:l});window.addEventListener("blur",B,{signal:l}),window.addEventListener("resize",()=>{E&&(q(),Q())},{signal:l});function le($){$.mesh.removeFromParent(),$.map.dispose(),$.mesh.geometry.dispose(),$.mesh.material.dispose(),$.b.id==="tv"&&m.removeFromParent()}function ee($,ne){if(!G){for(let oe of Object.values(vx))if(oe.room===$){let Le=f.get(oe.id);if(Le?.roomRoot===ne)continue;Le&&le(Le);let Ee=Mx(oe,ne,t);f.set(oe.id,Ee),oe.id==="tv"&&(m.position.copy(Qs(oe.center)).addScaledVector(Qs(oe.right).cross(Qs(oe.up)),.31),m.position.y-=.21,ne.add(m),Ee.mesh.material.visible=!!h.channel)}}}function Se($){let{c:ne,b:{id:oe}}=$;if(oe==="tv")h.draw(ne,w.t);else if(oe==="desktop"&&!E&&w.t-d<8)dp(ne,w.t-d);else if(oe==="tablet")g.draw(ne,w.t,w.timeOfDay);else{let[Le,Ee,ke]=ns[oe],He=oe===E?I:ke,ue=Ee[He];Le.length&&cp(ne,Le,He),ue==="dashboard"?Ap(ne,w):b[ue].draw(ne,w.t,j&&E===oe)}$.map.needsUpdate=!0,$.age=0,$.frames++}function Be($,ne=w.timeOfDay){if(!G){w.t+=$,w.timeOfDay=Jt(ne,0,1),u.update(),E?q():e.updateMatrixWorld(),b.piano.update($),E&&!["piano","sequencer"].includes(D())&&O()?.update(Math.min($,.1),p);for(let[oe,Le]of f){Le.age+=$;let Ee=Le.mesh;Ee.material.color.setScalar(1.36-.58*w.timeOfDay),Ee.getWorldPosition(S);let ke=S.distanceTo(e.position),He=$u(Ee)?Jt((5-ke)/3,0,1):0;oe==="desktop"&&b.sequencer.update(He),oe==="tv"&&h.update(w.t,m,He),oe===E&&Se(Le)}}}function N(){let $=!1;v.setFromProjectionMatrix(y.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[ne,oe]of f){if(ne===E||!oe.mesh.material.visible||!$u(oe.mesh)||!v.intersectsObject(oe.mesh))continue;let Le=ns[ne]?.[1][ns[ne][2]];if(Le==="pinball"&&oe.age!==1/0)continue;let Ee=ne==="tv"?15:Le==="sequencer"?18:Le==="dashboard"||ne==="tablet"?1:6;if(!(oe.age<1/Ee-.001)){if(Le==="sequencer"||Le==="piano"){let ke=b[Le].animated||ne==="desktop"&&w.t-d<8;if(!ke&&!oe.moving&&oe.age!==1/0)continue;oe.moving=ke}if((Le==="dashboard"||ne==="tablet")&&oe.age!==1/0){if($)continue;$=!0}Se(oe)}}}function Me(){return{focus:E,app:D(),muted:u.muted(),tv:h.state(),tablet:g.state(),screens:Object.fromEntries([...f].map(([$,ne])=>[$,ne.frames])),...Object.fromEntries(Object.entries(b).map(([$,ne])=>[$,ne.state()]))}}return{bindRoom:ee,paintVisible:N,interact:Pe,exitFocus:fe,isFocused:()=>!!E,update:Be,getState:Me,startDAW(){d=w.t},pickables:()=>Array.from(f.values(),$=>$.mesh).filter($u),notifyPianoNote($,ne){b.piano.notify($,ne);let oe=f.get("laptop");oe&&(oe.age=1/0)},dispose(){G||(fe(),G=!0,c.abort(),P.remove(),h.channel&&a?.(!1),f.forEach(le),f.clear(),u.dispose())}}}var Sx=`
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
}`,wx=Dp+`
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
`+Lp,Tx=Dp+`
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
`+Lp;function Ax(i){let e=new Float32Array(i*i).fill(200);function t(c,l,u){let f=l.x-c.x,h=l.y-c.y,d=u.x-c.x,g=u.y-c.y,b=f*g-h*d;if(Math.abs(b)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,u.x))),p=Math.min(i-1,Math.max(c.x,l.x,u.x)),x=Math.max(0,Math.ceil(Math.min(c.y,l.y,u.y))),v=Math.min(i-1,Math.max(c.y,l.y,u.y));for(let y=x;y<=v;y++)for(let w=m;w<=p;w++){let P=((w-c.x)*g-(y-c.y)*d)/b,_=((y-c.y)*f-(w-c.x)*h)/b;if(P>=0&&_>=0&&P+_<=1){let R=y*i+w;e[R]=Math.min(e[R],c.z+P*(l.z-c.z)+_*(u.z-c.z))}}}let n=Array.from({length:8},()=>new H),r=new H(-1,.76,-1),s=new H;function a(c){for(let l=0;l<8;l++){let u=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),f=u.x+u.z;u.set(((u.x-u.z)/106+.5)*i-.5,(u.y+.38*f+28)/70*i-.5,f)}for(let l=0;l<3;l++){let u=s.setFromMatrixColumn(c,l).dot(r)>0?1<<l:0,f=u|1<<(l+1)%3,h=u|1<<(l+2)%3;t(n[u],n[f],n[h]),t(n[f|h],n[f],n[h])}}let o=new kn(e,i,i,br,dn);return o.needsUpdate=!0,{box:a,map:o}}function Fp({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new pn;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=(K,J)=>K+(J-K)*r(),a=H,o=new a(0,1,0),c=new ji().setPath(String(i).replace(/\/?$/,"/")),l=new Map,u=Ax(e?1024:2048);function f(K){if(!l.has(K)){let J=c.load(K+".webp",he=>{if(!e||K==="plane_tree"||K==="rooms")return;let Z=document.createElement("canvas");Z.width=Z.height=512,Z.getContext("2d").drawImage(he.image,0,0,512,512),he.image=Z});J.wrapS=J.wrapT=Mn,J.anisotropy=e?2:4,/nor_gl|nrm/.test(K)||(J.colorSpace=Ft),l.set(K,J)}return l.get(K)}let h=Array.from({length:9},()=>new a),d={sun:{value:new a},sky:{value:new ze},tint:{value:new ze},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:u.map},lampPositions:{value:h}},g=[];function b(K,J,he={},Z,ge=1){let pe={...d,scale:{value:ge}};if(Z){let Ie=!!he.PBR,z=Z==="bark";pe.baseMap={value:f(Z+(Ie?z?"_col":"_diff":""))},Ie&&(pe.relief={value:f(Z+(z?"_nrm":"_nor_gl"))})}let ye=new yt({name:K,defines:he,uniforms:pe,vertexShader:Sx,fragmentShader:Tx,side:he.LEAF?Nt:mn}),me=[];return g.push({name:K,geo:J,material:ye,rows:me}),me}let m=()=>new di,p=b("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),x=b("Buff brick",m(),{PBR:1},"yellow_brick",2.3),v=b("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),y=b("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),w=b("Paint and steel",m()),P=b("Road paint",m(),{GROUND:1}),_=b("Sash",m()),R=b("Apartments",new Tn,{GLASS:1},"rooms"),S=b("Cedar staves",new dr(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),T=b("Slate",new La(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),E=b("Pipework",new dr(.5,.5,1,10)),I=b("Tank bands",new Fa(.5,.004,4,e?18:28)),F=b("Platanus",new dr(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),C=b("Canopy",new Tn,{LEAF:1},"plane_tree"),j=b("Light sources",new Ns(.5,10,8),{BULB:1}),G=b("Lamp halos",new Tn),L=g.at(-1).material;L.uniforms.elapsed={value:0},L.onBeforeRender=()=>{L.uniforms.elapsed.value=performance.now()*.001},Object.assign(L,{transparent:!0,depthWrite:!1,blending:qr,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let D=[.024,.023,.023],O=[.061,.067,.072],B=[1.49,1.62,1.74],q=[.72,.8,.89],fe=[1.2,.58,.36],Ae=(K,J)=>K.map(he=>he*J),Pe=new a,de=new It;function Q(K,J,he){Pe.set(K,0,J),de.setFromAxisAngle(o,he)}function V(K,J,he,Z,ge,pe,ye,me,Ie,z=!0){let ae=new Ye().compose(new a(J,he,Z).applyQuaternion(de).add(Pe),Ie?de.clone().multiply(Ie):de,new a(ge,pe,ye));K.push([ae,me]),z&&(K===w||K===v||K===p||K===x||K===_)&&u.box(ae)}function Y(K,J,he,Z,ge){let pe=he.clone().sub(J),ye=J.clone().lerp(he,.5),me=pe.length();V(K,ye.x,ye.y,ye.z,Z,me,Z,ge,new It().setFromUnitVectors(o,pe.normalize()))}function le(K,J,he,Z){for(let pe of[-1,1]){for(let ye of[-1,1])V(w,K+ye*Z,J+1.32,he+pe*Z,.145,2.64,.145,D),Y(w,new a(K+Z*ye,J,he+pe*Z),new a(K-Z*ye,J+2.56,he+pe*Z),.068,O),Y(w,new a(K+Z*ye,J,he+pe*Z),new a(K+Z*ye,J+2.56,he-pe*Z),.068,O);V(w,K,J+2.62,he+Z*pe,3.44*Z,.24,.19,D)}V(E,K,J+1.35,he,.31,2.7,.31,O),V(w,K,J+2.79,he,Z*3.4,.12,Z*3.4,O);let ge=J+2.85+Z*3.72;V(S,K,ge-Z*1.86,he,3.2*Z,Z*3.72,3.2*Z,[2.1,1.43,.95]);for(let pe of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])V(I,K,J+2.85+pe*Z,he,Z*3.23,Z*3.23,Z*3.23,D,new It().setFromAxisAngle(new a(1,0,0),Math.PI/2));V(T,K,ge+.89,he,3.66*Z,1.78,3.66*Z,[.28,.37,.51]),V(E,K,ge+1.79,he,.13,.31,.13,D),V(E,K+1.05*Z,ge-1.7,he+1.35*Z,.085,5.1,.085,O)}function ee(K,J,he,Z,ge){for(let pe=1;pe<Z;pe++){let ye=J+pe*ge;V(w,K,ye,.68,he,.13,1.34,D);for(let Ie of[.18,.83,1.02])V(w,K,ye+Ie,1.33,he,.045,.045,D);let me=Math.ceil(he/.155);for(let Ie=0;Ie<=me;Ie++)V(w,K-he/2+Ie*he/me,ye+.53,1.33,Ie%5?.023:.045,1.04,.032,D);for(let Ie of[-1,1]){let z=K+Ie*he/2;for(let be of[.18,.83,1.02])V(w,z,ye+be,.67,.04,.045,1.36,D);for(let be=1;be<8;be++)V(w,z,ye+.52,be*.16,.027,1,.027,D);if(Y(w,new a(z,ye-.89,.01),new a(z,ye,1.25),.064,D),pe===1)continue;let ae=Ie===1?1.02:.39;if(Y(w,new a(K-.91,ye-ge,ae),new a(K+.91,ye,ae),.09,D),Ie===1){Y(w,new a(K-.91,ye-ge+.8,ae),new a(K+.91,ye+.8,ae),.045,D);for(let be=0;be<=13;be++){let Re=K-.91+be/13*1.82,_e=ye-ge+be/13*ge;(be%3===0||be===13)&&V(w,Re,_e+.4,ae,.035,.82,.035,D),be<13&&V(w,Re,_e,.704,.18,.043,.64,D)}}}}for(let pe=0;pe<2;pe++)V(w,K+.72*pe,J+ge-.96,1.41,.05,3.9,.05,D);for(let pe=0;pe<13;pe++)V(w,K+.36,J+ge-2.9+.31*pe,1.41,.74,.034,.04,D)}function Se(K,J,he,Z,ge,pe,ye,me,Ie){if(V(R,K,J,-.232,he,Z,1,[r(),r(),r()]),!!Ie){for(let z of[-1,1])V(_,K+z*(he-.074)/2,J,-.153,.084,Z,.16,pe),V(_,K,J+z*(Z-.077)/2,-.144,he,.086,.16,pe);if(V(_,K,J+.024,-.134,he,.076,.17,pe),ye!==1&&V(_,K,J+(ye===0?Z*.25:0),-.17,.043,ye===0?Z*.5:Z,.09,pe),ye===0&&V(_,K,J+Z*.29,-.17,he,.033,.091,pe),V(v,K,J-Z/2-.074,.05,he+.29,.148,.4,ge),V(v,K,J+Z/2+.127,.018,he+.34,.254,.24,ge),ye===1||me===1){V(v,K,J+Z/2+.29,.046,he+.52,.085,.36,ge),V(v,K,J+Z/2+.17,.11,.25,.34,.2,Ae(ge,1.12));for(let z of[-1,1])V(v,K+z*he*.45,J-Z/2-.23,.056,.13,.22,.21,ge)}if(r()<.16&&me>0){V(w,K,J-Z/2+.192,.114,.75,.41,.68,[.5,.48,.4]),V(w,K-.06,J-Z/2+.204,.46,.53,.28,.02,O);for(let z=0;z<6;z++)V(w,K-.06,J-Z/2+.09+z*.046,.476,.54,.014,.024,q)}}}function Be(K,J,he,Z,ge,pe,ye,me,Ie,z=12){Q(K,J,he);let ae=[3.18,3.36,3.05][ye],be=-13.82,Re=be+ae*ge,_e=ye===1?x:p,ce=ye===0?[1.18,.95,.85]:ye===1?[.84,.77,.65]:[.73,.69,.65],Fe=[B,[1.37,1.41,1.46],fe][ye],ie=[O,[.46,.426,.341],D][ye],Te=(Z-1.16)/pe,De=Math.min(Te*.62,ye===1?1.63:1.38),Ce=ae*.63,We=Xe=>(Xe+.5-pe/2)*Te;V(_e,0,(Re+be)/2,-z/2-.27,Z,Re-be,z,ce);for(let Xe=0;Xe<ge;Xe++){let mt=be+Xe*ae,ct=mt+ae*.54,_t=Xe===0||ye===1&&Xe===1,Gt=_t?v:_e,un=_t?q:ce,ai=(Pt,an)=>V(Gt,0,(Pt+an)/2,-.16,Z,an-Pt,.32,un);ai(mt,ct-Ce/2),ai(ct+Ce/2,mt+ae);for(let Pt=0;Pt<=pe;Pt++){let an=Pt===0?-Z/2:We(Pt-1)+De/2,$t=Pt===pe?Z/2:We(Pt)-De/2;V(Gt,(an+$t)/2,ct,-.16,$t-an,Ce,.32,un),Pt<pe&&Se(We(Pt),ct,De,Ce,Fe,ie,ye,Xe,!e||Xe>1)}(Xe===0||Xe===ge-2||ye===1&&Xe===1)&&(V(v,0,mt+ae,.02,Z+.11,.2,.39,Fe),V(v,0,mt+ae-.18,.03,Z+.07,.073,.3,Fe))}for(let Xe of[-1,1]){let mt=Xe*(Z/2-.31);if(V(_e,mt,(Re+be)/2,.053,.53,Re-be,.145,ce),ye===1)for(let ct=0;ct<ge*4;ct++)V(v,mt,be+(ct+.5)*ae/4,.12,ct%2?.53:.81,ae/4-.03,.14,Fe)}if(ye===0){V(w,0,Re-.43,.033,Z+.26,.088,.3,O);for(let Xe=.22;Xe<Z;Xe+=.253)V(w,Xe-Z/2,Re-.34,.217,.104,.149,.108,O)}let rt=ye===0?[.26,.35,.39]:Fe;for(let[Xe,mt,ct]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){V(v,0,Re+Xe,ct/2-.14,Z+ct*.67,mt,ct+.28,rt);for(let _t of[-1,1])V(v,_t*(Z/2-.12+ct*.17),Re+Xe,-z/2-.28,.24+ct*.34,mt,z,rt)}for(let Xe=.32;Xe<Z;Xe+=ye===2?.39:.57)V(v,Xe-Z/2,Re-.052,.28,.19,.47,.43,rt);V(_e,0,Re+.47,-.38,Z,1,.44,ce),V(v,0,Re+1,-.38,Z+.09,.16,.57,q),V(y,0,Re,-z/2-.25,Z,.1,z,q);let ut=me>0?-Z*.23:Z*.25;V(_e,ut,Re+1.27,-4.7,4.4,2.55,4.35,ce),V(w,ut,Re+2.61,-4.7,4.67,.16,4.57,O),V(w,ut+.4,Re+1,-2.51,1.1,2,.12,D);for(let Xe=0;Xe<3;Xe++){let mt=(Xe-1)*(Z/2-.73),ct=s(1.6,3.35),_t=-s(1.3,2.1);V(_e,mt,Re+ct/2,_t,.94,ct,.86,ce),V(v,mt,Re+ct,_t,1.12,.19,1.01,q);for(let Gt of[-.23,.23])V(E,mt+Gt,Re+ct+.27,_t,.28,.42,.28,[.25,.087,.041])}let Rt=he===N?Math.sign(K):-Math.sign(J),kt=new a(Rt*Z/2,0,-z*.5).applyQuaternion(de).add(Pe);Q(kt.x,kt.z,he+Rt*Math.PI/2);for(let Xe=0;Xe<3;Xe++){let mt=(Xe-1)*2.55;for(let ct=0;ct<ge;ct++){let _t=be+(ct+.53)*ae,Gt=(ct*37+Xe*7+Z)*.618;V(R,mt,_t,.022,1.12,1.81,1,[Gt%1,Gt*33%1,Gt*3.7%1]),V(_,mt,_t,.043,1.2,.084,.092,ie),V(v,mt,_t-.96,.059,1.38,.136,.235,q),V(v,mt,_t+.98,.03,1.35,.17,.12,q)}}Q(K,J,he);let sn=We(pe-2);V(w,sn,be+1.18,.055,1.94,2.36,.24,D);for(let Xe of[-1,1])V(R,sn+Xe*.372,be+1.3,.191,.69,1.81,1,[.24,.44,.32]),V(v,sn+Xe*.99,be+1.16,.205,.24,2.32,.38,Fe),V(w,sn+Xe*.094,be+1.12,.236,.04,.37,.071,[.46,.228,.054]);V(w,sn,be+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),V(w,sn,be+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let Xe of[-1,1])V(E,sn+Xe*1.21,be+1.22,2.42,.072,2.44,.072,O);for(let Xe=0;Xe<3;Xe++)V(v,sn,be+.06+Xe*.125,.56-.16*Xe,2.25,.125,1.37-Xe*.32,q);me&&le(me*Z*.211,Re,-4,1),Ie!==null&&ee((We(Ie)+We(Ie+1))/2,be+.42,Te+De+.62,ge,ae)}let N=Math.PI,Me=-Math.PI/2;Be(-8.8,24.85,N,16,6,6,0,-1,2),Be(-24.98,26,N,16.24,9,6,1,0,null),Be(-41.85,25.3,N,17.3,8,7,2,1,4),Be(12.8,27.5,N,15,7,6,1,0,null),Be(25.6,11.4,Me,17,8,6,2,-1,1),Be(27,-5.47,Me,16.6,6,6,1,1,null),Be(24.67,-22.7,Me,17.7,7,7,0,0,3),Be(26,-39.64,Me,16,9,6,1,0,null);function $(K,J,he,Z,ge,pe,ye){let me=[p,x,v,p][pe],Ie=[[.91,.8,.78],[.77,.8,.86],B,[.67,.59,.56]][pe],z=-14,ae=Z;function be(Re){Q(K,J,he);let _e=Re*3.18;V(me,0,z+_e/2,0,ae,_e,ae,Ie,null,!1),V(v,0,z+_e,0,ae+.45,.38,ae+.45,q,null,!1);for(let ce of[0,Math.PI/2,-Math.PI/2]){Q(K,J,he+ce);let Fe=Math.floor(ae/2.57),ie=ae/Fe;for(let Te=0;Te<Fe;Te++){let De=(Te+.5)*ie-ae/2;(pe===2||Te%3===0&&pe===1)&&V(v,De-ie*.45,z+_e/2,ae/2,.42,_e,.51,B,null,!1);for(let Ce=0;Ce<Re;Ce++){let We=z+(Ce+.5)*3.18;if(!(e&&Math.abs(ce)>0&&Math.abs(K)+Math.abs(J)>93)){if(We<-3){let rt=Math.abs(Math.sin(De*156.41+We*21.2+K+J*24.1));V(R,De,We,ae/2+.042,1.44,1.91,1,[rt,rt*21%1,rt*9%1]);continue}V(R,De,We,ae/2+.035,pe===3?1.82:1.33,1.93,1,[r(),r(),r()]),e||(V(w,De,We-.98,ae/2+.064,1.56,.117,.22,q,null,!1),V(_,De,We+.04,ae/2+.06,pe===3?1.82:1.33,.073,.084,D,null,!1))}}}}z+=_e}if(be(ge),ge>=9&&(ae*=.71,be(ye?4:2)),Q(K,J,he),V(me,0,z+1,0,ae*.56,2,ae*.56,Ie,null,!1),pe===3||pe===1){for(let Re of[0,Math.PI/2,-Math.PI/2]){Q(K,J,he+Re),V(w,0,z-.16,ae/2+.08,ae,.116,.18,O,null,!1),V(v,0,z-.32,ae/2+.078,ae,.139,.24,q,null,!1);let _e=Math.floor(ae/2.57);for(let ce=0;ce<=_e;ce++)V(me,ae*(ce/_e-.5),z-3.04,ae/2+.12,.38,6.7,.31,Ie,null,!1)}Q(K,J,he)}if(ye){for(let Re=0;Re<5;Re++)V(v,0,z+2+Re*1.23,0,6.3-Re*1.18,1.47,6.3-Re*1.18,B,null,!1);V(E,0,z+10,0,.21,7,.21,O),V(j,0,z+13.48,0,.34,.34,.34,[1,.023,.006]),V(G,0,z+13.48,0,3.5,3.5,1,B)}else pe===0&&le(-ae*.32,z,1,.76)}for(let[K,J,he,Z,ge,pe]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])$(K,J,K>J&&K>0?Me:N,he,Z,ge,pe);Q(0,0,0),V(y,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[K,J,he,Z,ge]of[[0,21.6,N,-20,53],[21.42,0,Me,-50,20]]){Q(K,J,he);for(let pe=Z;pe<ge;pe+=2)V(v,pe+1,-13.937,-2.18,1.982,.195,5,Ae(q,s(.82,1.04))),V(v,pe+1,-13.91,.447,1.985,.24,.26,B),(pe-Z)%6===0&&V(P,pe+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}Q(0,0,0);for(let K=0;K<8;K++)V(P,15,-13.984,9.8+K*1.13,3.2,.024,.55,[.68,.65,.58]);let ne=0;function oe(K,J){let he=[.039,.061,.053];V(E,K,-10.96,J,.147,5.96,.147,he),V(E,K,-13.46,J,.37,.96,.37,he),V(E,K,-8.08,J,.34,.18,.34,O),V(j,K,-7.72,J,.48,.66,.48,[1,.53,.19]),V(E,K,-7.36,J,.59,.11,.59,he),V(E,K,-7.23,J,.096,.25,.096,he),V(G,K,-7.72,J,6,6,1,B),h[ne++].set(K,-7.72,J)}for(let K of[-35,-19,-4,10])oe(K,20.64);for(let K of[-37,-22,-8,5,17])oe(20.52,K);function Le(K,J,he,Z,ge){let pe=new a(K,-13.94,J),ye=new a(K+.31,-13.94+he*.4,J-.27);V(w,K,J>23||K>23?-13.98:-13.814,J,1.42,.055,1.4,D),Y(F,pe,ye,.64,B);let me=ge?[1.54,.78,.39]:[.66,.91,.61];for(let Ie=0;Ie<8;Ie++){let z=Ie*2.4,ae=Z*(Ie<5?.73:.41),be=new a(K+ae*Math.cos(z),pe.y+he-(Ie<5?s(2.1,4.6):s(.6,1.8)),J+ae*Math.sin(z)),Re=ye.clone().lerp(pe,.19*(1+Math.sin(Ie*9.25))),_e=Re.clone().lerp(be,.48);_e.x+=s(-.56,.56),Y(F,Re,_e,.25,q),Y(F,_e,be,.16,q);for(let ce=0;ce<7;ce++){let Fe=s(0,6.28),ie=s(-.9,1.28),Te=be.clone().add(new a(Math.cos(Fe)*Math.cos(ie),Math.sin(ie),Math.sin(Fe)*Math.cos(ie)).multiplyScalar(Z*.48));Y(F,_e.clone().lerp(be,.52),Te,.064,q);for(let De=0;De<5;De++){let Ce=s(.46,.79)*Z,We=Fe+De*2.4,rt=s(-1.15,1.15),ut=new It().setFromEuler(new wn(rt,We,s(-1.6,1.6),"YXZ")),Rt=Te.clone().add(new a(0,Ce*.29,0).applyQuaternion(ut)),kt=Ae(me,s(.4,1.2)*(.36+.51*(Rt.y-pe.y)/he+.27*Math.sin(We)));(!e||De<3)&&V(C,Rt.x,Rt.y,Rt.z,Ce,Ce,1,kt,ut)}}}}for(let K of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])Le(...K);let Ee=[];for(let{name:K,geo:J,material:he,rows:Z}of g){let ge=new Hi(J,he,Z.length);ge.name=K,ge.userData.exterior=!0;let pe=new Map,ye=new dt;J.computeBoundingBox();for(let[me,Ie]of Z){let z=me.elements,ae=[z[12],z[13],z[14]].map(Re=>Math.floor(Re/2)).join();pe.has(ae)||pe.set(ae,{box:new dt,rows:[],visible:!1});let be=pe.get(ae);be.box.union(ye.copy(J.boundingBox).applyMatrix4(me)),be.rows.push({m:me,color:new ze().fromArray(Ie)})}ge.frustumCulled=!1,ge.setColorAt(0,new ze),ge.visible=!1,ge.count=0,ge.renderOrder=1,Ee.push({mesh:ge,cells:[...pe.values()]}),t.add(ge),Z.length=0}let ke=new a(1/0,0,0),He=new It,ue=new On,A=0,M,k;function X(K,J,he,Z){if(!(Z===A&&M===K.fov&&k===K.aspect&&ke.distanceToSquared(K.position)<.0064&&Math.abs(He.dot(K.quaternion))>.99995)){A=Z,M=K.fov,k=K.aspect,ke.copy(K.position),He.copy(K.quaternion),ue.copy(he);for(let ge of ue.planes)ge.constant+=2.5;for(let ge of Ee){let{mesh:pe,cells:ye}=ge,me=!1;for(let z of ye){let ae=!1;if(ue.intersectsBox(z.box)){for(let be=0;be<J.length;be++)if(J[be].sees(z.box)){ae=!0;break}}ae!==z.visible&&(me=!0,z.visible=ae)}if(!me)continue;let Ie=0;for(let z of ye)if(z.visible)for(let ae of z.rows)pe.setMatrixAt(Ie,ae.m),pe.setColorAt(Ie++,ae.color);pe.visible=Ie>0,pe.count=Ie,Ie&&(pe.instanceMatrix.needsUpdate=!0,pe.instanceColor.needsUpdate=!0)}}}let te=new gt(new Ns(113,48,24),new yt({uniforms:d,side:gn,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:wx}));te.userData.exterior=!0,te.name="Atmosphere",te.renderOrder=2,t.add(te);function W(K,J,he,Z){let ge=Ue.clamp(K,0,1),pe=Ue.smoothstep(ge,0,.5),ye=Ue.smoothstep(ge,.5,1);d.clockTime.value=ge,d.dusk.value=pe,d.night.value=ye;let me=1.85+1.1*ge,Ie=Ue.degToRad((32-18*pe)*(1-ye)+5*ye);J?d.sun.value.copy(J).normalize():d.sun.value.set(Math.sin(me)*Math.cos(Ie),Math.sin(Ie),-Math.cos(me)*Math.cos(Ie));let z=(ae,be,Re,_e,ce)=>be?ae.value.copy(be):ae.value.setRGB(...Re).lerp(new ze(..._e),pe).lerp(new ze(...ce),ye);z(d.sky,he,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),z(d.tint,Z,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function we(){t.removeFromParent();for(let K of t.children)K.dispose?.(),K.geometry.dispose(),K.material.dispose();t.clear(),u.map.dispose(),l.forEach(K=>K.dispose()),l.clear()}return W(0),{group:t,select:X,update:W,dispose:we}}function Np(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new qt,l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in s){let f=Up(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let b=0;b<a[u].length;++b)d.push(a[u][b][h]);let g=Up(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Up(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new At(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){let b=u.getComponent(h,g);o.setComponent(h+f,g,b)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Qu(i,e){if(e===bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gs||e===Ja){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Gs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kp(i,e,t,n){let r=new Map,s=new Map(i.objects.map((d,g)=>[d,g])),a=(d,g,b)=>{if(!g||!g.visible||/^(microwaveDoor|pianoKeyGlow|tardisGlow|turntable|xmas|officeGlobe|printerPostcard|faucetWater|faucetRipple)/.test(d))return;let m=d.startsWith("officeDrawer")?"entry":d.startsWith("zerog_hall")||d.startsWith("hall")?"hall":d.includes("kitchen")||i.id==="nyc_kitchen_dining"?g.position.z>3?"counter":"range":i.id;g.updateWorldMatrix(!0,!0),g.traverseVisible(p=>{if(b?.some(w=>p.parent===n.node(w)||p.parent.parent===n.node(w))||!p.isMesh||!p.castShadow||p.material.transparent||!p.geometry.index)return;let x=p.material,v=x.userData.nativePBR;if(!v&&(!x.lightMap||x.map||x.sheen||x.userData.optical==="Evergreen")||v&&(x.map||x.emissiveMap))return;let y=m+"/"+(v?"native":[x.ior,x.clearcoat,x.clearcoatRoughness,x.specularIntensity,x.side,x.envMapIntensity].join("/"));r.has(y)||r.set(y,[]),r.get(y).push({o:p,base:p.matrixWorld.clone(),index:s.get(p),node:g})})};for(let d of n.manifest)d.room===i.id&&a(d.id,n.node(d.id),d.carry);for(let{p:d,group:g}of t.values())d.room===i.id&&d.id.startsWith("officeDrawer")&&a(d.id,g);let o=new Map;for(let d of i.objects)d.name.includes("_static_")&&d.geometry.index.count<9e4&&d.parent&&d.visible&&d.castShadow&&d.material.lightMap&&!d.material.map&&!d.material.emissiveMap&&!d.material.transparent&&!d.material.sheen&&!d.material.userData.ratedGlow&&o.set(d.material.name,d);let c=[];for(let d of r.values()){for(let{o:_}of d.slice()){let R=o.get(_.material.name);!R||R.material.userData.optical!==_.material.userData.optical||(o.delete(_.material.name),d.unshift({o:R,base:R.matrixWorld.clone(),index:s.get(R),node:e}))}if(d.length<2)continue;for(let{o:_}of d)_.userData.restBatched=!0;let g=d[0].o.material,b=g.userData.nativePBR,m=g;b&&(m=new pi({vertexColors:!0,side:Nt,envMap:g.envMap}),m.onBeforeCompile=_=>{_.vertexShader=`varying vec2 finish;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finish=uv;`),_.fragmentShader=`varying vec2 finish;
`+_.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.y;")});let p=b&&d.find(_=>_.o.material.cavity)?.o.material.cavity;p&&p.attach(m);let x=_=>{let R=Np(d.map(({o:S,index:T,base:E})=>{let I=(_[T]??S.geometry).clone().applyMatrix4(E);if(b){let{color:F,metalness:C,roughness:j}=S.material,G=I.attributes.position.count,L=new Float32Array(G*3),D=new Float32Array(G*2);for(let O=0;O<G;O++)F.toArray(L,O*3),D[2*O]=j,D[2*O+1]=C;if(I.setAttribute("color",new At(L,3)),I.setAttribute("uv",new At(D,2)),p){let O=S.material.cavity,B=O?I.attributes.uv1.clone():new At(new Float32Array(G*2),2);for(let q=0;q<G;q++)B.setX(q,O?B.getX(q)+2*O.zone:-1);I.setAttribute("uv1",B)}}for(let F of Object.keys(I.attributes))!(p&&F==="uv1")&&!["position","normal",...b?["color","uv"]:["uv1"]].includes(F)&&I.deleteAttribute(F);return I}));return R.computeBoundingBox(),R},v=x(i.low),y=new gt(v,m);y.name="Rest "+d[0].o.name,y.userData.eggDynamic=!0,y.userData.room=i.id,y.receiveShadow=y.castShadow=!0,e.add(y);let w=[...new Set(d.map(_=>_.node).filter(_=>_!==e))].map(_=>({n:_,matrix:_.matrix.clone()})),P=d.every(_=>_.index===void 0)?v:null;c.push(()=>{let _=!n.gravity.active&&!n.inspect.active&&w.every(({n:R,matrix:S})=>(R.updateMatrix(),R.visible&&S.equals(R.matrix)))&&d.every(({o:R})=>!R.material.emissiveIntensity||R.material.emissive.getHex()===0);y.visible=_,_&&(y.geometry=i.bound===i.high?P??=x(i.high):v);for(let{o:R}of d)R.visible=!_,R.userData.restHidden=_})}let l,u,f,h=[...t.values()].filter(({p:d})=>d.room===i.id&&d.id.startsWith("officeDrawer"));return()=>{let d=h.some(g=>g.value!==0);if(!(l===i.bound&&u===n.revision&&f===d)){l=i.bound,u=n.revision,f=d;for(let g of c)g()}}}var sl=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new yh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);a=Ji.resolveURL(l,this.path)}else a=Ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Vr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Gp){try{a[lt.KHR_BINARY_GLTF]=new _h(e)}catch(f){r&&r(f);return}s=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(f){case lt.KHR_MATERIALS_UNLIT:a[f]=new rh;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Mh(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[f]=new Sh;break;case lt.KHR_MESH_QUANTIZATION:a[f]=new wh;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Ex(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ih=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new ze(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],on);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yi(u),l.distance=f;break;case"spot":l=new Gr(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},rh=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,n){let r=[];e.color=new ze(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new et(o,o)}return Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],on)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ft)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(o[0],o[1],o[2],on),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(o[0],o[1],o[2],on),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ft)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},bh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},vh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xh=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,f=r.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,r.mode,r.filter),d})})}else return null}},yh=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let g of f){let b=new Ye,m=new H,p=new It,x=new H(1,1,1),v=new Hi(g.geometry,g.material,h);for(let y=0;y<h;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,b.compose(m,p,x));for(let y in c)if(y==="_COLOR_0"){let w=c[y];v.instanceColor=new fr(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);zt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Gp="glTF",io=12,Op={JSON:1313821514,BIN:5130562},_h=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,io),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-io,s=new DataView(e,io),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Op.JSON){let l=new Uint8Array(e,io+a,o);this.content=n.decode(l)}else if(c===Op.BIN){let l=io+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=Ah[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Ah[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=ea[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,h){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}f(d)},o,l,on,h)})})}},Sh=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wh=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},al=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=r-t,f=(n-t)/u,h=f*f,d=h*f,g=e*l,b=g-l,m=-2*d+3*h,p=d-h,x=1-m,v=p-h+f;for(let y=0;y!==o;y++){let w=a[b+y+o],P=a[b+y+c]*u,_=a[g+y+o],R=a[g+y]*u;s[y]=x*w+v*P+m*_+p*R}return s}},Rx=new It,Th=class extends al{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Rx.fromArray(s).normalize().toArray(s),s}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bp={9728:en,9729:St,9984:mc,9985:Bs,9986:Kr,9987:jt},zp={33071:ni,33648:Ts,10497:Mn},eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cx={CUBICSPLINE:void 0,LINEAR:Nr,STEP:Ur},th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Px(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),i.DefaultMaterial}function is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ix(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(r){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(s){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Dx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lx(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nh(t.attributes):e=i.indices+":"+nh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+nh(i.targets[n]);return e}function nh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ux=new Ye,Rh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ex,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new ji(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return is(s,o,r),Ii(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Ji.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=eh[r.type],o=ea[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new At(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=eh[r.type],l=ea[r.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,b,m;if(d&&d!==f){let p=Math.floor(h/d),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=t.cache.get(x);v||(b=new l(o,p*d,r.count*d/u),v=new ur(b,d/u),t.cache.add(x,v)),m=new hr(v,c,h%d/u,g)}else o===null?b=new l(r.count*c):b=new l(o,h,r.count*c),m=new At(b,c,g);if(r.sparse!==void 0){let p=eh.SCALAR,x=ea[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,w=new x(a[1],v,r.sparse.count*p),P=new l(a[2],y,r.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,R=w.length;_<R;_++){let S=w[_];if(m.setX(S,P[_*c]),c>=2&&m.setY(S,P[_*c+1]),c>=3&&m.setZ(S,P[_*c+2]),c>=4&&m.setW(S,P[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return u.magFilter=Bp[h.magFilter]||St,u.minFilter=Bp[h.minFilter]||jt,u.wrapS=zp[h.wrapS]||Mn,u.wrapT=zp[h.wrapT]||Mn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==St,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(h,d){let g=h;t.isImageBitmapLoader===!0&&(g=function(b){let m=new tn(b);m.needsUpdate=!0,h(m)}),t.load(Ji.resolveURL(f,s.path),g,void 0,d)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),Ii(f,a),f.userData.mimeType=a.mimeType||Fx(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Us,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fs,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return pi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let f=r[lt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],on),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Nt);let u=s.alphaMode||th.OPAQUE;if(u===th.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===th.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==rn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new et(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==rn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==rn){let f=s.emissiveFactor;o.emissive=new ze().setRGB(f[0],f[1],f[2],on)}return s.emissiveTexture!==void 0&&a!==rn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(l).then(function(){let f=new a(o);return s.name&&(f.name=s.name),Ii(f,s),t.associations.set(f,{materials:e}),s.extensions&&is(r,f,s),f})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Vp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Lx(l),f=r[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=Vp(new qt,l,t),r[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Px(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],m=a[d],p,x=l[d];if(m.mode===ri.TRIANGLES||m.mode===ri.TRIANGLE_STRIP||m.mode===ri.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Ta(b,x):new gt(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ri.TRIANGLE_STRIP?p.geometry=Qu(p.geometry,Ja):m.mode===ri.TRIANGLE_FAN&&(p.geometry=Qu(p.geometry,Gs));else if(m.mode===ri.LINES)p=new Ea(b,x);else if(m.mode===ri.LINE_STRIP)p=new Br(b,x);else if(m.mode===ri.LINE_LOOP)p=new Ra(b,x);else if(m.mode===ri.POINTS)p=new Ca(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Dx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Ii(p,s),m.extensions&&is(r,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return s.extensions&&is(r,f[0],s),f[0];let h=new pn;s.extensions&&is(r,h,s),t.associations.set(h,{meshes:e});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(Ue.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new Ye;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Aa(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=r.channels.length;f<h;f++){let d=r.channels[f],g=r.samplers[d.sampler],b=d.target,m=b.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,x=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],g=f[2],b=f[3],m=f[4],p=[];for(let v=0,y=h.length;v<y;v++){let w=h[v],P=d[v],_=g[v],R=b[v],S=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,P,_,R,S);if(T)for(let E=0;E<T.length;E++)p.push(T[E])}let x=new ka(s,void 0,p);return Ii(x,r),x})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Ux)});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new Ls:l.length>1?u=new pn:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(s.name&&(u.userData.name=s.name,u.name=a),Ii(u,s),s.extensions&&is(n,u,s),s.matrix!==void 0){let f=new Ye;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let f=r.associations.get(u);r.associations.set(u,{...f})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new pn;n.name&&(s.name=r.createUniqueName(n.name)),Ii(s,n),n.extensions&&is(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++)s.add(c[u]);let l=u=>{let f=new Map;for(let[h,d]of r.associations)(h instanceof Ln||h instanceof tn)&&f.set(h,d);return u.traverse(h=>{let d=r.associations.get(h);d!=null&&f.set(h,d)}),f};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];Mr[s.path]===Mr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Mr[s.path]){case Mr.weights:l=Ti;break;case Mr.rotation:l=Ai;break;case Mr.translation:case Mr.scale:l=Ei;break;default:n.itemSize===1?l=Ti:l=Ei;break}let u=r.interpolation!==void 0?Cx[r.interpolation]:Nr,f=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){let g=new l(c[h]+"."+Mr[s.path],t.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ai?Th:al;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nx(i,e,t){let n=e.attributes,r=new dt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),o.normalized){let u=Eh(ea[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new H,c=new H;for(let l=0,u=s.length;l<u;l++){let f=s[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let b=Eh(ea[h.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Sn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Vp(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ah[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return ft.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ii(i,e),Nx(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ix(i,e.targets,t):i})}var Ch=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var y=p.charCodeAt(v);x[v]=y>96?y-97:y>64?y-39:y+4}for(var w=0,v=0;v<p.length;++v)x[w++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,w)}function c(p,x,v,y,w,P,_){var R=p.exports.sbrk,S=y+3&-4,T=R(S*w),E=R(P.length),I=new Uint8Array(p.exports.memory.buffer);I.set(P,E);var F=x(T,y,w,E,P.length);if(F==0&&_&&_(T,S,w),v.set(I.subarray(T,T+y*w)),R(T-R(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var y=v.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(v),w=f.length;w<p;++w)f[w]=d(y);for(var w=p;w<f.length;++w)f[w].object.postMessage({});f.length=p,URL.revokeObjectURL(y)}function b(p,x,v,y,w){for(var P=f[0],_=1;_<f.length;++_)f[_].pending<P.pending&&(P=f[_]);return new Promise(function(R,S){var T=new Uint8Array(v),E=++h;P.pending+=p,P.requests[E]={resolve:R,reject:S},P.object.postMessage({id:E,count:p,size:x,source:T,mode:y,filter:w},[T.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(v){try{var y=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],y,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,v,y,w){c(s,s.exports.meshopt_decodeVertexBuffer,p,x,v,y,s.exports[l[w]])},decodeIndexBuffer:function(p,x,v,y){c(s,s.exports.meshopt_decodeIndexBuffer,p,x,v,y)},decodeIndexSequence:function(p,x,v,y){c(s,s.exports.meshopt_decodeIndexSequence,p,x,v,y)},decodeGltfBuffer:function(p,x,v,y,w,P){c(s,s.exports[u[w]],p,x,v,y,s.exports[l[P]])},decodeGltfBufferAsync:function(p,x,v,y,w){return f.length>0?b(p,x,v,u[y],l[w]):a.then(function(){var P=new Uint8Array(p*x);return c(s,s.exports[u[y]],P,p,x,v,s.exports[l[w]]),P})}}})();var Hp=()=>new Promise(requestAnimationFrame);function kx(i){let e=[];return i.traverse(t=>{t.isMesh&&e.push(t)}),e}var Wp=i=>i.reduce((e,t)=>e+t.geometry.index.count/3,0);function qp(i,e,t,n,r){let s=i.rooms.map((D,O)=>({id:D.id,bit:1<<O,activeLod:"hidden",lod0Tris:0,lod1Tris:0})),a=new Map(s.map(D=>[D.id,D])),o=()=>!e.isTouchDevice&&e.settings.mode!=="Low"&&e.settings.tier!=="Low";Ch.useWorkers(e.isTouchDevice?1:3);let c=new sl().setMeshoptDecoder(Ch),l=new rn,u;function f(D){return u??=new Worker("./lod-worker.js?v=30",{type:"module"}),new Promise((O,B)=>{u.onerror=B,u.onmessage=({data:q})=>{if(q.error){B(Error(q.error));return}O(q.meshes.map(({name:fe,index:Ae,attributes:Pe,box:de,sphere:Q})=>{let V=new qt;V.setIndex(new At(Ae,1));for(let[Y,le]of Object.entries(Pe))V.setAttribute(Y,le.stride?new hr(new ur(le.array,le.stride),le.itemSize,le.offset,le.normalized):new At(le.array,le.itemSize,le.normalized));return V.boundingBox=new dt().copy(de),V.boundingSphere=new Sn().copy(Q),{name:fe,geometry:V}}))},u.postMessage("assets/"+D.id+".glb?v=32")})}let h=s.map(D=>c.loadAsync("assets/"+D.id+"-lod1.glb")),d=o()?f(s[0]):null,g={mirror:0,shadow:0,ao:0,violations:0},b,m=!1,p=0,x=0,v=0;i.prioritize=D=>{b=D;let O=a.get(D);O&&(x|=O.bit)};function y(D,O){let B=a.get(D);B.objects=kx(O),B.low=B.objects.map(q=>q.geometry),B.lod1Tris=Wp(B.objects)}let w=new Or;l.visible=!1;async function P(D){let O=e.gl,B=0;for(let q of D){let fe=new gt(q,l);fe.frustumCulled=!1,w.add(fe);for(let de of Object.values(q.attributes))B+=de.array.byteLength;if(B<4e6&&q!==D.at(-1))continue;await Hp();let Ae=O.autoClear,Pe=O.shadowMap.needsUpdate;O.autoClear=!1,O.shadowMap.needsUpdate=!1;try{O.render(w,t)}finally{O.autoClear=Ae,O.shadowMap.needsUpdate=Pe,w.clear()}B=0}}async function _(D,O){let B=await O,q=B.map(fe=>fe.geometry);if(B.length!==D.objects.length||B.some((fe,Ae)=>fe.name!==D.objects[Ae].name))throw Error("Mismatched LOD primitives in "+D.id);await Promise.all([n.indexHigh(D.objects,q),P(q.filter((fe,Ae)=>!D.objects[Ae].userData.restBatched))]),D.lod0Tris=Wp(B),D.high=q,v|=D.bit}function R(D){if(D.id===b)return-2;if(D.bit&p)return-1;let O=r.doors.find(B=>B.bit===D.bit);return O?O.box.distanceToPoint(t.position):0}async function S(){if(!(m||!o())){m=!0;try{for(;o();){let D=s.filter(O=>!O.high&&x&O.bit).sort((O,B)=>R(O)-R(B))[0];if(!D||(await Hp(),!o()))return;await _(D,f(D))}}finally{u?.terminate(),u=null,m=!1}}}function T(D){for(let O of s){let B=D&O.bit&&O.high?O.high:O.low;if(!(O.bound===B||!B)){O.bound=B;for(let q=0;q<B.length;q++)O.objects[q].geometry=B[q];O.updateRest?.()}}}function E(D,O){let B=r.bits.get(D)??1;for(let q of r.doors)q.opening.distanceToPoint(t.position)<=1.35&&i.openDoor(q.id)&&(B|=q.bit|1);x|=B&O,p=o()?r.bits.get(D)&O:0,T(p);for(let q of s)q.updateRest?.();for(let q of s){let fe=O&q.bit?q.high&&q.bound===q.high?"lod0":"lod1":"hidden";q.activeLod!==fe&&n.invalidatePick(),q.activeLod=fe}!m&&o()&&x&~v&&i.streamReady&&S()}function I(D){T(0),g[D]++;for(let O of s)O.low&&O.objects.some((B,q)=>B.geometry!==O.low[q])&&g.violations++}let F=e.gl.shadowMap,C=F.render.bind(F);F.render=(D,O,B)=>{if(!F.needsUpdate||!D.length)return C(D,O,B);I("shadow"),r.reveal(!0);try{return C(D,O,B)}finally{r.reveal(!1),T(p)}};function j(){return Object.fromEntries(s.map(D=>[D.id,{lod0Loaded:!!D.high,activeLod:D.activeLod,lod0Tris:D.lod0Tris,lod1Tris:D.lod1Tris}]))}async function G(D){let O=await c.loadAsync("assets/"+i.hallEggs+"?v=32");for(let B of[...D.children])(B.name==="xmas_tree_present_1"||B.name==="hall_cabinet_hp_reeded"||B.name.startsWith("zerog_hall_"))&&D.remove(B);D.add(O.scene)}function L(D,O,B){let q=a.get(D);q.updateRest=kp(q,O,B,i.eggs)}return{low:h,bind:y,batch:L,mountHall:G,entry:async()=>{d&&await _(s[0],d),d=null},stream:S,select:E,state:j,passes:g,mirror:()=>I("mirror"),ao:()=>I("ao"),restore:()=>T(p)}}var ol=["Low","Medium","High","Ultra"],Xp=[85e4,145e4,21e5,33e5],Ox=[1,.85,.72,.62];function jp(i,e,t,n,r){return/swiftshader|llvmpipe/i.test(i)||t<4||n<4?0:e?t>=6&&n>=6?1:0:/RTX|Radeon RX [67]/i.test(i)&&!/Apple|Intel|Iris|UHD/i.test(i)&&t>=8&&n>=8?2:(/Apple M[1-9]/i.test(i)||/Intel|Iris|Vega|UHD/i.test(i)||t<6||r>84e5,1)}function Yp(i,e){let t=new Float32Array(1024),n=new Uint16Array(201),r="Auto",s=i,a=0,o=0,c=0,l=0,u=0,f=0,h=0;function d(){n.fill(0),o=c=l=h=u=f=0}function g(){e(r,s,Ox[a]),d()}function b(p){r=p,s=p==="Auto"?i:ol.indexOf(p),a=0,g()}function m(p){if(r!=="Auto"||p<=0)return;if(p>1200){d();return}let x=Math.min(200,p);if(h+=x,h<400)return;for(u=u?u+(x-u)*(1-Math.exp(-x/1400)):x;c&&(l+x>2e3||c===t.length);){let y=t[o];n[Math.round(y)]--,l-=y,c--,o=(o+1)%t.length}if(t[(o+c)%t.length]=x,c++,l+=x,n[Math.round(x)]++,h>=1200&&u>32&&s>0){s--,a=0,g();return}if(h<2200||l<1500)return;let v=Math.ceil(c*.95);for(f=0;f<200&&(v-=n[f])>0;)f++;if(u>20&&f>24){if(a<3)a++;else if(s>0)s--,a=0;else return;g()}else if(h>=6e3&&u<17&&f<=20){if(a>0)a--;else if(s<i)s++;else return;g()}}return{sample:m,select:b,reset:d}}var Ph=i=>new H(...i),ta=i=>({value:i});function Bx(i,e,t){let n=Ph(i.center),r=Ph(i.normal).normalize(),s=Ph(i.up??[0,1,0]).cross(r).normalize(),a=r.clone().cross(s),o=new dt;for(let v of[-.5,.5])for(let y of[-.5,.5])o.expandByPoint(n.clone().addScaledVector(s,i.width*v).addScaledVector(a,i.height*y));o.expandByScalar(.009);let c=new Wt;c.quaternion.setFromRotationMatrix(new Ye().makeBasis(s.clone().negate(),a,r.clone().negate()));let u=(e?384:768)/Math.max(i.width,i.height),f=new nn(Math.round(u*i.width),Math.round(u*i.height),{type:Xt,samples:0,generateMipmaps:!!i.television,minFilter:i.television?jt:St}),h=ta(!1),d=new H,g=new H,b,m;function p(v){m=v===1?.0025:4e-4;let y=v===0?0:e?384:[0,384,512,768][v];if(!y)return;let w=y/Math.max(i.width,i.height);f.setSize(Math.round(w*i.width),Math.round(w*i.height)),b=void 0}function x(v,y,w,P,_,R,S,T){let E=(i.maxDistance??(e?5:9))+(h.value?.06:0);if(h.value=!1,_&&_!==i.room||R&&i.television||!P.intersectsBox(o))return;d.subVectors(w,n);let I=d.dot(r);if(I<.012||d.length()>E)return;if(b===T&&g.distanceToSquared(w)<=m)return h.value=!0,!1;c.position.copy(w).addScaledVector(r,-2*I),c.updateMatrixWorld();let F=d.dot(s),C=-d.dot(a);c.near=I+.001,c.far=I+80;let j=c.near/I;c.projectionMatrix.makePerspective((F-i.width/2)*j,(F+i.width/2)*j,(C+i.height/2)*j,(C-i.height/2)*j,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),v.setRenderTarget(f),t.mirrorLOD.mirror();let G=t.reflectRooms(c,i.room,n),L=v.shadowMap.needsUpdate;v.shadowMap.needsUpdate=!1;try{v.render(y,c)}finally{t.mirrorLOD.restore(),G(),v.shadowMap.needsUpdate=L}return g.copy(w),b=T,h.value=!0,!0}return{quality:p,capture:x,target:f,enabled:h,center:n,right:s,up:a,normal:r,spec:i}}function zx(i){let e={},t="",n="";return i.forEach(({center:r,right:s,up:a,normal:o,spec:c,enabled:l,target:u},f)=>{let h=String(f);e["image"+h]=ta(u.texture),e["activePlane"+h]=l,e["center"+h]=ta(r),e["right"+h]=ta(s.clone().divideScalar(c.width)),e["up"+h]=ta(a.clone().divideScalar(c.height)),e["face"+h]=ta(o),t+=`uniform sampler2D image${h}; uniform bool activePlane${h};
      uniform vec3 center${h},right${h},up${h},face${h};
`,n+=`if(activePlane${h}){
      vec3 d=world-center${h};
      vec2 xy=vec2(-dot(d,right${h}),dot(d,up${h}));
      if(max(abs(xy.x),abs(xy.y))<.503 && abs(dot(d,face${h}))<.012){
        float fres=pow(1.-clamp(dot(normalize(cameraPosition-world),face${h}),0.,1.),5.);
        vec3 light=textureLod(image${h},xy+.5,${c.television?"2.5":"0."}).rgb;
        rgb=${c.television?"vec3(.006,.008,.012)+light/(1.+.38*light)*(.053+.136*fres)":"light*mix(vec3(.91,.92,.934),vec3(1.),fres)"};
      }
    }
`}),new yt({uniforms:e,side:Nt,vertexShader:`varying vec3 world; void main(){
      vec4 p=modelMatrix*vec4(position,1.); world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`varying vec3 world; void main(){
      vec3 rgb=vec3(.006,.008,.012);
      ${n}
      gl_FragColor=vec4(rgb,1.);}`})}function Vx(i,e){let t=!1;for(let n=0,r=i.length-1;n<i.length;r=n++){let[s,a]=i[n],[o,c]=i[r];a>e.z!=c>e.z&&e.x<(o-s)*(e.z-a)/(c-a)+s&&(t=!t)}return t}function Kp(i,e,t,n,r){let s=r.mirrors,a=new Map,o=new On,c=new Ye,l=new H,u=!1,f=0;function h(b){let m=s.filter(x=>x.room===b.userData.room&&x.material===b.userData.reflectionPanel);if(!m.length||a.has(b))return;let p=m.map(x=>Bx(x,t,r));for(let x of p)x.quality(f);a.set(b,{planes:p,material:zx(p),fallback:b.material})}function d(b,m){if(!a.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),m??=r.rooms.find(v=>v.walk?.some(y=>Vx(y,l)))?.id,o.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let p=i.getRenderTarget(),x=0;for(let[v,y]of a)v.material=y.fallback;if(!f)return 0;try{for(let[v,y]of a){y.active=!1;let w=v;for(;w&&w.visible&&w!==b;)w=w.parent;if(w===b){v.visible=!1;try{for(let P of y.planes)P.capture(i,b,l,o,m,u,e,r.reflectionState)&&x++,P.enabled.value&&(y.active=!0)}finally{v.visible=!0}}}}finally{i.setRenderTarget(p);for(let[v,y]of a)y.active&&(v.material=y.material)}return x}function g(){for(let[b,m]of a){b.material=m.fallback,m.material.dispose();for(let p of m.planes)p.target.dispose()}a.clear()}return{register:h,render:d,dispose:g,setTvOn:b=>{u=!!b,r.reflectionState++},quality(b){f=b;for(let m of a.values())for(let p of m.planes)p.quality(f)}}}var cl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gx=new Ki(-1,1,1,-1,0,1),Ih=class extends qt{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},Hx=new Ih,Sr=class{constructor(e){this._mesh=new gt(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ro={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new et},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ye},cameraProjectionMatrixInverse:{value:new Ye},cameraWorldMatrix:{value:new Ye},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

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
		}`},so={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ll={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Jp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Wx(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new H(Math.cos(c),Math.sin(c),0).normalize();r[a*4]=(l.x*.5+.5)*255,r[a*4+1]=(l.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}let s=new kn(r,e,e);return s.wrapS=Mn,s.wrapT=Mn,s.needsUpdate=!0,s}function Wx(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}var ao={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Dh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new et},cameraProjectionMatrixInverse:{value:new Ye},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Dh(i,e,t){let n=qx(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function qx(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new H(Math.cos(s),Math.sin(s),a))}return n}var ul={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),u=(3-Math.sqrt(3))/6,f=(c+l)*u,h=c-f,d=l-f,g=e-h,b=t-d,m,p;g>b?(m=1,p=0):(m=0,p=1);let x=g-m+u,v=b-p+u,y=g-1+2*u,w=b-1+2*u,P=c&255,_=l&255,R=this.perm[P+this.perm[_]]%12,S=this.perm[P+m+this.perm[_+p]]%12,T=this.perm[P+1+this.perm[_+1]]%12,E=.5-g*g-b*b;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[R],g,b));let I=.5-x*x-v*v;I<0?r=0:(I*=I,r=I*I*this._dot(this.grad3[S],x,v));let F=.5-y*y-w*w;return F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[T],y,w)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),f=Math.floor(t+l),h=Math.floor(n+l),d=1/6,g=(u+f+h)*d,b=u-g,m=f-g,p=h-g,x=e-b,v=t-m,y=n-p,w,P,_,R,S,T;x>=v?v>=y?(w=1,P=0,_=0,R=1,S=1,T=0):x>=y?(w=1,P=0,_=0,R=1,S=0,T=1):(w=0,P=0,_=1,R=1,S=0,T=1):v<y?(w=0,P=0,_=1,R=0,S=1,T=1):x<y?(w=0,P=1,_=0,R=0,S=1,T=1):(w=0,P=1,_=0,R=1,S=1,T=0);let E=x-w+d,I=v-P+d,F=y-_+d,C=x-R+2*d,j=v-S+2*d,G=y-T+2*d,L=x-1+3*d,D=v-1+3*d,O=y-1+3*d,B=u&255,q=f&255,fe=h&255,Ae=this.perm[B+this.perm[q+this.perm[fe]]]%12,Pe=this.perm[B+w+this.perm[q+P+this.perm[fe+_]]]%12,de=this.perm[B+R+this.perm[q+S+this.perm[fe+T]]]%12,Q=this.perm[B+1+this.perm[q+1+this.perm[fe+1]]]%12,V=.6-x*x-v*v-y*y;V<0?r=0:(V*=V,r=V*V*this._dot3(this.grad3[Ae],x,v,y));let Y=.6-E*E-I*I-F*F;Y<0?s=0:(Y*=Y,s=Y*Y*this._dot3(this.grad3[Pe],E,I,F));let le=.6-C*C-j*j-G*G;le<0?a=0:(le*=le,a=le*le*this._dot3(this.grad3[de],C,j,G));let ee=.6-L*L-D*D-O*O;return ee<0?o=0:(ee*=ee,o=ee*ee*this._dot3(this.grad3[Q],L,D,O)),32*(r+s+a+o)}noise4d(e,t,n,r){let s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,f,h,d,g,b=(e+t+n+r)*c,m=Math.floor(e+b),p=Math.floor(t+b),x=Math.floor(n+b),v=Math.floor(r+b),y=(m+p+x+v)*l,w=m-y,P=p-y,_=x-y,R=v-y,S=e-w,T=t-P,E=n-_,I=r-R,F=S>T?32:0,C=S>E?16:0,j=T>E?8:0,G=S>I?4:0,L=T>I?2:0,D=E>I?1:0,O=F+C+j+G+L+D,B=a[O][0]>=3?1:0,q=a[O][1]>=3?1:0,fe=a[O][2]>=3?1:0,Ae=a[O][3]>=3?1:0,Pe=a[O][0]>=2?1:0,de=a[O][1]>=2?1:0,Q=a[O][2]>=2?1:0,V=a[O][3]>=2?1:0,Y=a[O][0]>=1?1:0,le=a[O][1]>=1?1:0,ee=a[O][2]>=1?1:0,Se=a[O][3]>=1?1:0,Be=S-B+l,N=T-q+l,Me=E-fe+l,$=I-Ae+l,ne=S-Pe+2*l,oe=T-de+2*l,Le=E-Q+2*l,Ee=I-V+2*l,ke=S-Y+3*l,He=T-le+3*l,ue=E-ee+3*l,A=I-Se+3*l,M=S-1+4*l,k=T-1+4*l,X=E-1+4*l,te=I-1+4*l,W=m&255,we=p&255,K=x&255,J=v&255,he=o[W+o[we+o[K+o[J]]]]%32,Z=o[W+B+o[we+q+o[K+fe+o[J+Ae]]]]%32,ge=o[W+Pe+o[we+de+o[K+Q+o[J+V]]]]%32,pe=o[W+Y+o[we+le+o[K+ee+o[J+Se]]]]%32,ye=o[W+1+o[we+1+o[K+1+o[J+1]]]]%32,me=.6-S*S-T*T-E*E-I*I;me<0?u=0:(me*=me,u=me*me*this._dot4(s[he],S,T,E,I));let Ie=.6-Be*Be-N*N-Me*Me-$*$;Ie<0?f=0:(Ie*=Ie,f=Ie*Ie*this._dot4(s[Z],Be,N,Me,$));let z=.6-ne*ne-oe*oe-Le*Le-Ee*Ee;z<0?h=0:(z*=z,h=z*z*this._dot4(s[ge],ne,oe,Le,Ee));let ae=.6-ke*ke-He*He-ue*ue-A*A;ae<0?d=0:(ae*=ae,d=ae*ae*this._dot4(s[pe],ke,He,ue,A));let be=.6-M*M-k*k-X*X-te*te;return be<0?g=0:(be*=be,g=be*be*this._dot4(s[ye],M,k,X,te)),27*(u+f+h+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var na=class i extends cl{constructor(e,t,n=512,r=512,s,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new nn(this.width,this.height,{type:Xt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new yt({defines:Object.assign({},ro.defines),uniforms:vr.clone(ro.uniforms),vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ua,this.normalMaterial.blending=fn,this.pdMaterial=new yt({defines:Object.assign({},ao.defines),uniforms:vr.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new yt({defines:Object.assign({},so.defines),uniforms:vr.clone(so.uniforms),vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new yt({uniforms:vr.clone(ul.uniforms),vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ha,blendDst:Xr,blendEquation:jn,blendSrcAlpha:Ga,blendDstAlpha:Xr,blendEquationAlpha:jn}),this.blendMaterial=new yt({uniforms:vr.clone(ll.uniforms),vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:rc,blendSrc:Ha,blendDst:Xr,blendEquation:jn,blendSrcAlpha:Ga,blendDstAlpha:Xr,blendEquationAlpha:jn}),this._fsQuad=new Sr(null),this._originalClearColor=new ze,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new zr,this.depthTexture.format=gr,this.depthTexture.type=mr,this.normalRenderTarget=new nn(this.width,this.height,{minFilter:en,magFilter:en,type:Xt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Dh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new hl,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;r[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new kn(r,e,e,Fn,Yn);return s.wrapS=Mn,s.wrapT=Mn,s.needsUpdate=!0,s}};na.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Lh=class extends na{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function Zp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=navigator.maxTouchPoints>0||n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),s=new el({canvas:i,powerPreference:r?"default":"high-performance"});s.toneMapping=fc,s.shadowMap.enabled=!0,s.shadowMap.type=ic,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let a=s.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES),c=o.includes(2)?2:0,l=new nn(1,1,{samples:c,type:Xt}),u=new nn(1,1,{type:Xt,depthBuffer:!1}),f=new nn(1,1,{type:Xt,depthBuffer:!1,generateMipmaps:!0,minFilter:jt}),h=new nn(1,1,{type:Xt,depthBuffer:!1});f.texture.name="UnrealBloom.bright",h.texture.name="UnrealBloom.glow";let d={value:null},g="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",b=new Sr(new yt({vertexShader:g,uniforms:{source:{value:null}},fragmentShader:`
    varying vec2 v;
    uniform sampler2D source;
    void main(){
      vec3 c=texture2D(source,v).rgb;
      gl_FragColor=vec4(c*smoothstep(1.22,1.23,luminance(c)),1.);
    }`})),m=new Sr(new yt({vertexShader:g,uniforms:{source:{value:f.texture},strength:{value:t.bloom??.012}},fragmentShader:`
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
    }`})),p={value:.0039},x={value:0},v={value:!1},y={detail:v,grain:p,vignette:x,gtao:!r,exposureScale:{value:1},bloom:!0},w={value:1},P={value:l.texture},_={value:null},R=fetch("assets/agx.bin?v=29").then(N=>N.arrayBuffer()).then(N=>{let Me=new Ps(new Uint16Array(N),64,64,64);Me.type=Xt,Me.minFilter=Me.magFilter=St,Me.needsUpdate=!0,_.value=Me}),S=new Sr(new yt({uniforms:{resolutionScale:w,grain:p,vignette:x,frame:P,agx:_,bloomMap:d,useBloom:{value:!1}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})),T,E,I,F,C=a.getExtension("WEBGL_debug_renderer_info"),j=a.getParameter(C?C.UNMASKED_RENDERER_WEBGL:a.RENDERER),G=jp(j,r,navigator.hardwareConcurrency||4,navigator.deviceMemory||8,innerWidth*innerHeight*devicePixelRatio**2),L=Kp(s,e,r,c,t);function D(){let N=F==="Ultra"&&E===3&&!r?1:2;return[Math.ceil(l.width/N),Math.ceil(l.height/N)]}function O(){let N=innerWidth,Me=innerHeight,$=Math.min(Xp[E],r?96e4:1/0),ne=Math.min(devicePixelRatio,r?1.5:2,Math.sqrt($/(N*Me)))*I;s.setPixelRatio(ne),s.setSize(N,Me,!1),l.setSize(i.width,i.height),u.setSize(l.width,l.height);let[oe,Le]=D().map(Ee=>Math.ceil(Ee/2));f.setSize(oe,Le),h.setSize(oe,Le),T?.setSize(...D()),e.aspect=N/Me,e.updateProjectionMatrix(),y.status=(F==="Auto"?"Auto \xB7 ":"")+ol[E]+" \xB7 "+i.width+"\xD7"+i.height,y.tier=ol[E],y.scale=I}function B(N,Me,$){if(E!==Me||F!==N||I!==$){let ne=Me===0||Me===1&&$<1?0:N==="Ultra"&&Me>=3&&!r&&o.includes(4)?4:c;l.samples!==ne&&(l.dispose(),l.samples=ne),v.value=Me>=2,y.gtao=!r&&Me>=3,y.bloom=Me>0,E!==Me&&L.quality(Me)}y.mode=N,F=N,E=Me,I=$,O()}let q=Yp(G,B),fe=q.select;fe("Auto"),document.addEventListener("visibilitychange",q.reset);function Ae(N){document.hidden||q.sample(N)}let Pe;addEventListener("resize",()=>{if(!r)return O();clearTimeout(Pe),Pe=setTimeout(O,160)});let de=136e6/t.rooms.length,Q=0,V=0;function Y(N){if(!r)return;let Me=N.image;for(;Me.width>64&&3*Math.max(Me.width/4,112)*Me.width*8>4e6;){let $=Math.floor(Me.width/2),ne=Math.floor(Me.height/2),oe=new Me.data.constructor($*ne*4);for(let Le=0;Le<ne;Le++)for(let Ee=0;Ee<$;Ee++){let ke=(Le*Me.width+Ee)*8,He=(Le*$+Ee)*4;for(let ue=0;ue<4;ue++)oe[He+ue]=Me.data[ke+ue]}Object.assign(Me,{data:oe,width:$,height:ne})}}function le(N){Q+=N.image.width*N.image.height*8}function ee(N,Me){let $=Me.id==="nyc_living_room"||Me.id==="nyc_kitchen_dining",ne=r?{base:1024,day:1024,detail:1024,light:512,pbr:512}:{base:2048,day:$&&G>=2?3072:2048,detail:1024,light:768,pbr:G>=2?1536:1280},oe=new Map,Le={base:0,day:0,detail:0,light:0,pbr:0};for(let[He,ue]of N){let{width:A,height:M}=He.image,k=He.isCompressedTexture?1/0:ue==="pbr"&&G>=2&&s.extensions.has("EXT_texture_compression_bptc")?2048:ne[ue],X=Math.min(1,k/Math.max(A,M));oe.set(He,X),Le[ue]+=A*M*X**2*4*4/3}let Ee=de-Q/t.rooms.length,ke=Math.min(1,Math.sqrt((Ee-Le.day)/(Le.base+Le.light+Le.detail+Le.pbr)));for(let[He,ue]of oe){let{width:A,height:M}=He.image,k=ue*(r&&N.get(He)!=="day"?ke:1);if(k<1){let X=document.createElement("canvas");X.width=Math.max(1,Math.floor(A*k)),X.height=Math.max(1,Math.floor(M*k));let te=X.getContext("2d");te.imageSmoothingQuality="high",te.drawImage(He.image,0,0,X.width,X.height),He.image=X}He.anisotropy=Math.min(G>=2?8:4,s.capabilities.getMaxAnisotropy()),V+=He.isCompressedTexture?He.mipmaps.reduce((X,te)=>X+te.data.byteLength,0):He.image.width*He.image.height*4*4/3}}function Se(N,Me){let $=s.getRenderTarget();s.setRenderTarget(l);try{return s.compileAsync(N,e,Me)}finally{s.setRenderTarget($)}}function Be(N,Me){y.reflectionPasses=L.render(N,Me),s.setRenderTarget(l),t.reveal(!1);try{s.render(N,e)}finally{t.reveal(!0)}if(y.gtao){if(!T){T=new Lh(N,e,...D()),T.output=na.OUTPUT.Default,T.blendIntensity=t.gtaoStrength??.16;let ne=r?6:8;T.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:ne}),T.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:ne})}t.mirrorLOD?.ao?.();try{T.render(s,u,l)}finally{t.mirrorLOD?.restore?.()}}let $=y.gtao?u:l;S.material.uniforms.useBloom.value=y.bloom,y.bloom&&(b.material.uniforms.source.value=$.texture,s.setRenderTarget(f),b.render(s),s.setRenderTarget(h),m.render(s),d.value=h.texture),P.value=$.texture,s.setRenderTarget(null),S.render(s)}return{gl:s,compile:Se,ready:R,registerPanel:L.register,setTvOn:L.setTvOn,disposePanels:L.dispose,settings:y,setQuality:fe,render:Be,fitProbe:Y,countProbe:le,fitRoom:ee,isTouchDevice:r,isAppleTouch:n,monitor:Ae,get samples(){return l.samples},textureBytes:()=>Math.ceil(Q+V)}}async function $p(i){let e=await new ks().loadAsync("assets/cavity-"+i+".webp?v=32"),t=document.createElement("canvas"),n=t.getContext("2d",{willReadFrequently:!0});function r(s,a){t.width=t.height=s,n.imageSmoothingQuality="high",n.drawImage(e,0,0,s,s);let o=n.getImageData(0,0,s,s).data,c=new Uint8Array(s*s*(a?1:2));for(let u=0,f=0;u<o.length;u+=4)a?c[f++]=o[u]:(c[f++]=o[u+1],c[f++]=o[u+2]);let l=new kn(c,s,s,a?br:qa);return l.channel=1,l.generateMipmaps=!0,l.magFilter=St,l.minFilter=jt,l.needsUpdate=!0,l}return[r(e.width,!0),i==="bunny"?null:r(e.width/4,!1)]}async function Qp(i,e,t){let n={nyc_living_room:"hall",nyc_office:"office",nyc_bedroom:"bedroom",nyc_kitchen_dining:"kitchen"}[i];if(!n)return;let[[r,s],a]=await Promise.all([$p(n),n==="hall"?$p("bunny"):null]),o={value:new ze},c={value:new et},l={office:.32,hall:.64,bedroom:.67,kitchen:.41}[n],u=new ze;e.push(()=>o.value.setRGB(1,.74,.52).multiplyScalar(.64).lerp(u,Ue.smoothstep(t.value.g,.07,.88)).multiplyScalar(l));function f(h,d=-1){h.cavity={attach:f,zone:d,power:c},h.lightMap=r;let g=h.onBeforeCompile,b=h.customProgramCacheKey();h.customProgramCacheKey=()=>b+"/cavity",h.onBeforeCompile=function(m,p){g.call(this,m,p),Object.assign(m.uniforms,{bounceColor:{value:s},balance:o,power:c,zone:{value:d}}),m.fragmentShader=`uniform sampler2D bounceColor; uniform vec3 balance; uniform vec2 power; uniform float zone;
`+m.fragmentShader.replace("#include <lights_fragment_maps>",Ze.lights_fragment_maps.replace(/#ifdef USE_LIGHTMAP[^]*?#endif/,"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          if(vLightMapUv.x>=0.){
            vec2 at=vLightMapUv;
            float id=zone;
            if(zone<0.){ id=floor(at.x*.5);at.x-=id*2.; }
            float y=texture2D(lightMap,at).r;
            vec2 rb=(texture2D(bounceColor,at).rg-.5)/.58;
            vec3 gi=5.*y*y*max(vec3(.25),1.+vec3(rb.x,-rb.x-rb.y,rb.y));
            vec3 scale=balance;
            if(id==1.)scale=vec3(.49,.51,.52)*(.06+.94*power.x);
            if(id==2.)scale=vec3(.51,.54,.55)*power.y*mix(vec3(1.),vec3(1.12,.92,.66),smoothstep(1.,1.28,power.y));
            vec3 lit=scale*gi;
            if(id==0.)lit+=.018*sqrt(gi);
            reflectedLight.directDiffuse=vec3(0.);
            reflectedLight.indirectDiffuse=material.diffuseColor*lit;
            float visibility=smoothstep(0.,.8,dot(lit,vec3(.333)));
            reflectedLight.directSpecular*=visibility*.16;
            reflectedLight.indirectSpecular*=visibility*mix(.26,.65,metalnessFactor);
          }`)}}return h=>{let d=h.userData.cavity;d==="bunny"?(h.aoMap=a[0],h.envMapIntensity=1.21):f(h,d==="fridge"?1:d==="micro"?2:0)}}var ia=class extends Oa{constructor(e){super(e),this.type=Xt}parse(e){let a=function(R,S){switch(R){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},f=function(R,S,T){S=S||1024;let I=R.pos,F=-1,C=0,j="",G=String.fromCharCode.apply(null,new Uint16Array(R.subarray(I,I+128)));for(;0>(F=G.indexOf(`
`))&&C<S&&I<R.byteLength;)j+=G,C+=G.length,I+=128,G+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(I,I+128)));return-1<F?(T!==!1&&(R.pos+=C+F+1),j+G.slice(0,F)):!1},h=function(R){let S=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},j,G;for((R.pos>=R.byteLength||!(j=f(R)))&&a(1,"no header found"),(G=j.match(S))||a(3,"bad initial token"),C.valid|=1,C.programtype=G[1],C.string+=j+`
`;j=f(R),j!==!1;){if(C.string+=j+`
`,j.charAt(0)==="#"){C.comments+=j+`
`;continue}if((G=j.match(T))&&(C.gamma=parseFloat(G[1])),(G=j.match(E))&&(C.exposure=parseFloat(G[1])),(G=j.match(I))&&(C.valid|=2,C.format=G[1]),(G=j.match(F))&&(C.valid|=4,C.height=parseInt(G[1],10),C.width=parseInt(G[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||a(3,"missing format specifier"),C.valid&4||a(3,"missing image size specifier"),C},d=function(R,S,T){let E=S;if(E<8||E>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);E!==(R[2]<<8|R[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*S*T);I.length||a(4,"unable to allocate buffer space");let F=0,C=0,j=4*E,G=new Uint8Array(4),L=new Uint8Array(j),D=T;for(;D>0&&C<R.byteLength;){C+4>R.byteLength&&a(1),G[0]=R[C++],G[1]=R[C++],G[2]=R[C++],G[3]=R[C++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=E)&&a(3,"bad rgbe scanline format");let O=0,B;for(;O<j&&C<R.byteLength;){B=R[C++];let fe=B>128;if(fe&&(B-=128),(B===0||O+B>j)&&a(3,"bad scanline data"),fe){let Ae=R[C++];for(let Pe=0;Pe<B;Pe++)L[O++]=Ae}else L.set(R.subarray(C,C+B),O),O+=B,C+=B}let q=E;for(let fe=0;fe<q;fe++){let Ae=0;I[F]=L[fe+Ae],Ae+=E,I[F+1]=L[fe+Ae],Ae+=E,I[F+2]=L[fe+Ae],Ae+=E,I[F+3]=L[fe+Ae],F+=4}D--}return I},g=function(R,S,T,E){let I=R[S+3],F=Math.pow(2,I-128)/255;T[E+0]=R[S+0]*F,T[E+1]=R[S+1]*F,T[E+2]=R[S+2]*F,T[E+3]=1},b=function(R,S,T,E){let I=R[S+3],F=Math.pow(2,I-128)/255;T[E+0]=lr.toHalfFloat(Math.min(R[S+0]*F,65504)),T[E+1]=lr.toHalfFloat(Math.min(R[S+1]*F,65504)),T[E+2]=lr.toHalfFloat(Math.min(R[S+2]*F,65504)),T[E+3]=lr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=h(m),x=p.width,v=p.height,y=d(m.subarray(m.pos),x,v),w,P,_;switch(this.type){case dn:_=y.length/4;let R=new Float32Array(_*4);for(let T=0;T<_;T++)g(y,T*4,R,T*4);w=R,P=dn;break;case Xt:_=y.length/4;let S=new Uint16Array(_*4);for(let T=0;T<_;T++)b(y,T*4,S,T*4);w=S,P=Xt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:v,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:P}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(a,o){switch(a.type){case dn:case Xt:a.colorSpace=on,a.minFilter=St,a.magFilter=St,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,r)}};var Fh=.88;function Uh(i,e){let t=Ue.clamp(i,0,1),n=t<.5?Ue.lerp(.13,.5,t*2):t,r=Ue.smoothstep(n,0,.5),s=Ue.smoothstep(n,.5,1),a=(h,d,g)=>Ue.lerp(Ue.lerp(h,d,r),g,s),o=(h,d,g)=>new ze(...h).lerp(new ze(...d),r).lerp(new ze(...g),s),c=Ue.smoothstep(t,0,.5),l=c*(1-s),u=e.azimuth+n*e.sweep,f=Ue.degToRad(a(32,14,5));return{direction:new H(Math.sin(u)*Math.cos(f),Math.sin(f),-Math.cos(u)*Math.cos(f)),sun:new ze(1,.80155872,.54311744).lerp(new ze(1,.74,.4),c).lerp(new ze(1,.48,.25),s),strength:Ue.lerp(e.intensity*1.4358848,8.4,c)*(1-s),sky:o([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:new ze(.91952896,.88351408,.81432288).lerp(new ze(.34,.424,.62),c).lerp(new ze(.032,.071,.175),s),neutralFill:.89*l,reflection:a(.72,.78,.35),exposure:a(e.exposure??1,.71,.67)+.052*l,auto:Ue.smoothstep(n,.2,.5)*Ue.lerp(.26,Fh,s)}}var Xx=i=>new H(...i),wr=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",Zn=i=>({value:i}),jx=`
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
`;async function em(i,e,t,n){await e.ready;let{gl:r,fitRoom:s,countProbe:a,isTouchDevice:o}=e,c=!o&&e.settings.detail.value&&r.capabilities.maxTextures>=16,l=new Xs(r),u={};await Promise.all(t.rooms.map(async C=>{let j=await(await fetch("assets/"+C.id+".json?v=29")).json();u[C.id]={args:[j.min,j.max,j.center].map(wr).join(","),waiters:[]}}));let f=t.rooms.length,h=!1;async function d(C){let j=await new ia().loadAsync("assets/"+C.id+".hdr");e.fitProbe(j);let G=u[C.id];if(G.map=l.fromEquirectangular(j).texture,G.local=[],G.fixtures={},c)for(let L of t.fixtures.filter(D=>D.room===C.id&&D.id!=="gallery")){let D=await new ia().loadAsync("assets/"+C.id+"-"+L.id+".hdr"),O=l.fromEquirectangular(D).texture;a(O),G.fixtures[L.id]=O,D.dispose()}if(c)for(let[L,D]of(C.localProbes??[]).entries()){let O=await new ia().loadAsync("assets/"+C.id+"-local"+L+".hdr"),B=l.fromEquirectangular(O).texture;a(B),G.local.push({map:B,spec:D}),O.dispose()}if(!h){h=!0;for(let L of t.rooms)a(G.map)}for(let L of G.waiters)L.value=G.map;G.waiters.length=0,j.dispose(),--f||l.dispose()}let g=new Hr;g.castShadow=!0,g.shadow.mapSize.setScalar(o?1024:2048);let b=11.75;g.target.position.set(-4.75,1.55,-1.275),Object.assign(g.shadow.camera,{left:-b,right:b,bottom:-b,top:b,near:.1,far:4*b}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.012,i.add(g,g.target);let m=Zn(new ze),p=Zn(new H),x={};for(let C of t.fixtures){let j=new Yi(C.color,0);j.position.fromArray(C.position),i.add(j),x[C.id]={f:C,point:j,power:Zn(0),override:null,bulbs:[]}}let v=[],y=Zn(0),w=Zn(new ze);async function P(C,j,G){let L=!o&&r.extensions.has("EXT_texture_compression_bptc")&&typeof OffscreenCanvas<"u"?new Worker("./atlas.js?v=29"):null;async function D(A,M){if(L&&M){let k=await new Promise(X=>{L.onmessage=te=>X(te.data),L.onerror=()=>X(null),L.postMessage({url:A})});if(k){let X=new Pa(k,k[0].width,k[0].height,Vs);return X.needsUpdate=!0,X}}return new ji().loadAsync(A)}let O=[],B=new Map;async function q(A){let M=A==="base"||A==="day",k=await D("assets/"+C.id+"-"+A+".webp"+(L&&M?"?v=29":""),M);return k.userData.label=C.id+"-"+A,B.set(k,["base","pbr","day"].includes(A)?A:"light"),k.flipY=!1,k.channel=1,k}let fe=d(C),Ae=Qp(C.id,v,m),Pe=new Map;for(let{f:A}of Object.values(x))(A.room===C.id||C.spill?.[A.id])&&Pe.set(A.id,q(A.id));let[de,Q]=await Promise.all(["base","pbr"].map(q)),V=await q("day");de.colorSpace=Ft;let Y={solar:p,tint:m,reflection:w,neutralFill:y,highDetail:e.settings.detail,pbrMap:Zn(Q),dayGI:Zn(V)},le=`uniform float neutralFill; uniform bool highDetail; vec3 daylightGI, lampGI; uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,ee=(C.dayGain??1).toFixed(5),Se=C.id==="nyc_living_room"?"mix(vec3(1.),vec3(.51,.46,.41),smoothstep(-.68,-.12,worldAt.x))":C.id==="nyc_kitchen_dining"?"vec3(1.13,1.,.82)*(1.+1.9*smoothstep(-10.4,-6.5,worldAt.x))":"vec3(1.)",Be=C.id==="nyc_bedroom"?"dayBounce/=1.+max(dayBounce.g-2.,0.)*mix(.44,.04,smoothstep(.07,.38,tint.g));":"",N="",Me="vec3(0.)",$="vec3(0.)";for(let A of Object.values(x)){let M=A.f,k=C.spill?.[M.id];if(!k&&M.room!==C.id)continue;let X=O.length;O.push(A),Y["mapGI"+X]=Zn(await Pe.get(M.id)),Y["power"+X]=k?Zn(0):A.power,k&&v.push(()=>Y["power"+X].value=A.power.value*(n.get(k)?.open??0)),le+=`uniform sampler2D mapGI${X}; uniform float power${X};
`,k||!c||M.id==="gallery"?Me+=`+lamp${X}`:(le+=`uniform sampler2D lampProbe${X};
`,$+=`+(power${X}>.005?power${X}*textureCubeUV(lampProbe${X},projected,roughness).rgb:vec3(0.))`),le+=`vec3 lamp${X};
`,N+=`lamp${X}=vec3(0.);if(power${X}>.005)lamp${X}=power${X}*decodeGI(mapGI${X});lampGI+=lamp${X};
`}await fe;let ne=await Ae,oe=u[C.id];O.forEach(({f:A},M)=>{oe.fixtures[A.id]&&(Y["lampProbe"+M]=Zn(oe.fixtures[A.id]))});let Le=`vec3 projected=boxRay(reflectVec,${oe.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);
                     vec3 bounce=lampGI*(.22+.28*roughness);
                     if(highDetail && roughness<.72){`;for(let[A,M]of t.props.filter(k=>k.rooms?.includes(C.id)).entries()){let k=u[M.rooms.find(te=>te!==C.id)];if(!c||!k||A+O.length+oe.local.length+Object.keys(oe.fixtures).length+7>=16)continue;let X=Xx(M.pivot).add(new H(M.leaf[0],0,M.leaf[1]).multiplyScalar(.5));le+=`uniform sampler2D neighbor${A}; uniform float opened${A};
`,Y["neighbor"+A]=Zn(k.map??u[C.id].map),k.map||k.waiters.push(Y["neighbor"+A]),Y["opened"+A]=Zn(0),v.push(()=>Y["opened"+A].value=n.get(M.id)?.open??0),Le+=`if(opened${A}>.005 && distance(worldAt.xz,${wr(X.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${A},boxRay(reflectVec,${k.args}),roughness),.5*opened${A}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${wr(X.toArray())}.xz))));`}for(let[A,{map:M,spec:k}]of u[C.id].local.entries()){let X=wr(k.center),te=k.radius.toFixed(5);le+=`uniform sampler2D local${A};
`,Y["local"+A]=Zn(M);let W=k.min&&k.max?`boxRay(reflectVec,${wr(k.min)},${wr(k.max)},${X})`:"reflectVec";Le+=`if(distance(worldAt,${X})<${te})result=mix(result,textureCubeUV(local${A},${W},roughness),
        1.-smoothstep(.45*${te},${te},distance(worldAt,${X})));`}let Ee=C.windows.map(A=>`aperture(${wr(A.center)},${wr(A.normal)},vec2(${A.size.map(M=>(M/2).toFixed(6)).join(",")}))`).join("+")||"0.";le+=`vec3 decodeGI(sampler2D tex);
`;let ke=Ze.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );","").replace("return envMapColor.rgb * envMapIntensity;",Le+`bounce=(${Me})*(.22+.28*roughness)+(${$});}
        return envMapIntensity*(result.rgb*reflection*${ee}*mix(.23,1.,smoothstep(.02,.85,dot(daylightGI,vec3(.3333))))+bounce);`),He=/^(upholstery_|wool_felt|velvet_nap|cotton_bands|linen_arcs|pillow_)/;if(L&&C.id==="nyc_living_room"){let A=new Map;j.traverse(M=>{let k=M.material?.map;k&&He.test(k.name)&&A.set(k.name,k)});for(let M of G.json.images){let k=M.name,X=A.get(k);if(!X)continue;let te=await D(new URL("assets/"+M.uri+"?v=29",location.href).href,!0);te.name=k,te.colorSpace=X.colorSpace,te.flipY=!1,te.wrapS=X.wrapS,te.wrapT=X.wrapT,A.set(k,te)}j.traverse(M=>{let k=M.material?.map;k&&A.has(k.name)&&(M.material.map=A.get(k.name))})}let ue=Ze.lights_fragment_begin.replace("pointLight = pointLights[ i ];","pointLight = pointLights[ i ]; if(any(greaterThan(pointLight.color,vec3(0.)))) {").replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint; }").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${ee}*min(1.,${Ee});directLight.visible=any(greaterThan(directLight.color,vec3(0.)));`);j.traverse(A=>{if(!A.isMesh||A.userData.exterior)return;A.castShadow=A.receiveShadow=!0;let M=A.material,k=M.userData,X=k.optical;if(A.userData.room=C.id,k.nativePBR){let me=A.material=M.clone();me.envMap=u[C.id].map,me.forceSinglePass=me.transparent,k.cavity&&ne(me);for(let Ie of[me.map,me.emissiveMap])Ie&&B.set(Ie,"detail");return}if(X==="WindowPane"){if(A.castShadow=A.receiveShadow=!1,A.userData.exterior=!0,t.exterior)A.visible=!1;else{let me=new ze().fromArray(k.radiance);A.material=new rn({side:Nt}),v.push(()=>A.material.color.copy(me).multiply(m.value).multiplyScalar(Math.min(1,m.value.g*1.9)))}return}(X==="PanelTV"||X==="Mirror")&&(A.userData.reflectionPanel=X==="PanelTV"?"tv":k.sourceName);let te=A.userData.part||A.parent.userData.part,W={musicDoor:.105,officeDoor:.42}[te]??1,we=X==="MuseumGlass",K=X==="ClearGlass",J=A.material=new An;J.name=M.name,J.userData=k,J.ior=k.eta??1.5;let he=k.coatRough>=0;if(J.clearcoat=he?1:0,J.clearcoatRoughness=he?k.coatRough:0,J.specularIntensity=he?2*k.specLevel:1,k.sheenWeight&&(J.sheen=k.sheenWeight,J.sheenRoughness=k.sheenRoughness,J.sheenColor.setRGB(1,1,1)),k.gain&&M.map){J.map=M.map,J.color.fromArray(k.gain);let me={Garnet:[.59,.67,.69],Parquet:X==="SatinFloor"?[.71,.91,1.13]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]};if(C.id==="nyc_living_room"){let z={velvet_nap:[[.7,.89,1.14],[.07,.115,.19],1.28],wool_felt:[[.68,.78,.89],[.31,.4,.5],1.42],upholstery_wool_tweed:[[.64,.74,.83],[.39,.47,.56],1.43],pillow_white_scandi:[[.96,.97,.99],[.55,.55,.55],1.43],pillow_dark_mcm:[[.92,.95,1],[.42,.42,.46],1.43],cotton_bands:[[.95,.98,1],[.56,.55,.51],1.43],linen_arcs:[[.88,.94,1],[.44,.47,.5],1.43],Stripe:[[.81,.88,.98],[.44,.49,.56],1.43]}[J.map.name];z&&(J.color.multiply(new ze(...z[0])),J.sheenColor.fromArray(z[1]),J.ior=z[2])}let Ie=me[J.map.name];Ie&&J.color.multiply(new ze(...Ie)),k.bumpHeight&&(c||C.id==="nyc_living_room"&&(He.test(M.map.name)||M.map.name==="Stripe")&&r.capabilities.maxTextures>=20)&&(J.bumpMap=M.map,J.bumpScale=k.bumpHeight)}M.emissive&&(J.emissive.copy(M.emissive),J.emissiveMap=M.emissiveMap,J.emissiveIntensity=M.emissiveIntensity);for(let me of Object.values(J))me?.isTexture&&!B.has(me)&&B.set(me,me.name==="vintage_globe_atlas"?"base":"detail");k.weave&&(J.defines.USE_UV="",J.transparent=!0,J.depthWrite=!1,A.castShadow=!1),we&&(A.userData.glass=!0,A.castShadow=!1,J.transparent=!0,J.depthWrite=!1,J.polygonOffset=!0,J.polygonOffsetFactor=J.polygonOffsetUnits=-1,J.opacity=.048),K&&(A.userData.glass=!0,A.castShadow=!1,J.transparent=!0,J.depthWrite=!1,J.forceSinglePass=!0,J.opacity=Math.max(.075,1-k.transmissionWeight));let Z=O.find(me=>me.f.emitters.includes(k.sourceName||J.name));Z&&(J.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:3.8}[J.name]??Z.f.glow??3,Z.bulbs.push(J),J.emissive.getHex()||J.emissive.set(Z.f.color),J.name==="galleryOpal"&&J.emissive.setRGB(1,.79,.6)),J.side=k.sheet||k.weave||K||we||X==="Evergreen"?Nt:mn,J.envMap=u[C.id].map,J.envMapIntensity=(C.reflection??1)*(X==="SatinFloor"?.36:J.map?.name==="Parquet"?.91:1),J.lightMap=de;let ge=J.map?.name==="Tabriz",pe=C.id==="nyc_living_room"&&J.map?.name==="upholstery_oatmeal_linen",ye=J.name==="galleryOpal"||J.map?.name==="Garnet"?J.name:X==="Jacquard"||X==="Evergreen"?X:"";J.customProgramCacheKey=()=>pe+"/"+ge+"/"+C.id+"/"+ye+"/"+he+"/"+(k.weave??"")+"/"+!!k.modulated+"/"+W+(J.uDynamicLift?"/lift":""),J.onBeforeCompile=me=>{if(Object.assign(me.uniforms,Y),me.vertexShader=`varying vec3 worldAt;
`+me.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),k.weave){let[Ie,z]=k.weave.map(ae=>ae.toFixed(7));me.fragmentShader=me.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${Ie},${z})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}me.fragmentShader=le+me.fragmentShader.replace("#include <envmap_physical_pars_fragment>",jx+ke).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${pe?"if(vMapUv.y < -15.) discard;":""}
                ${ge?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${k.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               ${J.name==="galleryOpal"?"diffuseColor.rgb=vec3(.78,.746,.698);":""}
               ${J.map?.name==="Garnet"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.24);":""}
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${X==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",Ze.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.r;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",Ze.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",he?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",`daylightGI=decodeGI(dayGI);lampGI=vec3(0.);${N}
`+ue).replace("#include <normal_fragment_maps>",Ze.normal_fragment_maps.replace("normal = perturbNormalArb","if(highDetail || dot(vViewPosition,vViewPosition)<6.25)normal = perturbNormalArb")).replace("#include <lights_fragment_maps>",Ze.lights_fragment_maps.slice(Ze.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
               vec3 dayBounce=daylightGI;
               ${Be}
               vec3 bakedIrradiance=${W.toFixed(4)}*${ee}*${Se}*tint*dayBounce+lampGI;
               bakedIrradiance=mix(bakedIrradiance,${C.id==="nyc_bedroom"?"vec3(.85,1.,1.44)":"vec3(.98,1.,1.075)"}*dot(bakedIrradiance,vec3(.244,.68,.076)),neutralFill);
               ${X==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`),J.uDynamicLift&&(me.uniforms.uDynamicLift=J.uDynamicLift,me.uniforms.uInspect=J.uInspect,me.fragmentShader=`uniform float uDynamicLift, uInspect;
`+me.fragmentShader.replace("reflectedLight.directDiffuse=beforePoint;","reflectedLight.directDiffuse=mix(beforePoint,reflectedLight.directDiffuse,uDynamicLift);").replace("dot(daylightGI,vec3(.3333))","dot(mix(daylightGI,vec3(1.),uDynamicLift),vec3(.3333))").replace("vec3 bounce=lampGI*","vec3 bounce=(1.-uDynamicLift)*lampGI*").replace("bounce=(vec3(0.)","bounce=(1.-uDynamicLift)*(vec3(0.)").replace("reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;",`
              if(uDynamicLift>0.){
                vec3 live=getIBLIrradiance(geometryNormal)*RECIPROCAL_PI*reflection*${ee};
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
              reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;`))}}),j.traverse(A=>{A.userData.reflectionPanel&&e.registerPanel(A)}),s(B,C);for(let A of B.keys())await new Promise(requestAnimationFrame),r.initTexture(A);L?.terminate()}let _=Object.values(x),R,S=Uh(t.time,t.day).auto,T=()=>Ue.clamp(S*2.5,.15,1),E={living:.88,gallery:.53,kitchen:.88,music:.71,bedroom:1.1,office:.75,xmas:1.12};function I(C){let j=x[C],G=(j.override??(C==="xmas"?T():S))>=.1;j.override=G?0:S>=.1?null:Fh}function F(C,j){if(C!==R){let L=Uh(C,t.day);R=C,S=L.auto,y.value=L.neutralFill,p.value.copy(L.direction),m.value.copy(L.tint),g.position.copy(g.target.position).addScaledVector(L.direction,2*b),g.color.copy(L.sun),g.intensity=L.strength,i.background=L.sky,w.value.copy(L.tint).multiplyScalar(L.reflection),t.exterior?.update?.(C,L.direction,L.sky,L.tint),r.toneMappingExposure=L.exposure,r.shadowMap.needsUpdate=!0}let G=Ue.smoothstep(C,.5,1);for(let L of _){let D=L.f.id,O=D==="xmas"?T():Math.min(D==="gallery"?.2:.26,S),B=L.override??Ue.lerp(O,E[D],G);L.power.value=Ue.damp(L.power.value,B,9,j),!B&&L.power.value<.005&&(L.power.value=0),L.point.intensity=L.power.value>.005?L.power.value*L.f.intensity:0;for(let q of L.bulbs)q.emissiveIntensity=L.power.value*q.userData.ratedGlow}for(let L of v)L()}return{patch:P,update:F,toggle:I,fixtures:x}}var Nh=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],Yx=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],Kx={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},SS=Nh.map(i=>i.name),oo=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),tm=i=>Math.atan2(Math.sin(i),Math.cos(i));function nm(i,e,t,n,r){let s=new Map;for(let g of Yx){let b;for(let[m,p,x]of g){s.has(m)||s.set(m,{id:m,x:p,z:x,edges:[]});let v=s.get(m);if(b){let y=Kx[b.id+" "+m]||(b.id==="musicDoor"&&m==="music"?"musicDoor":void 0);b.edges.push({node:v,gate:y}),v.edges.push({node:b,gate:y})}b=v}}let a=[],o=0,c=0,l=0;function u(){a=[],o=c=l=0}function f(g){let b=Math.ceil(oo(i,g)/.028);for(let m=1;m<=b;m++)if(!e({x:Ue.lerp(i.x,g.x,m/b),z:Ue.lerp(i.z,g.z,m/b)}))return!1;return!0}function h(g){u();let m=Array.from(s.values()).sort((x,v)=>oo(i,x)-oo(i,v)).find(f);if(!m)return!1;a.push({node:m});let p=g===void 0?[0,1,2,4,3,0]:[g];for(let x of p){let v=s.get(Nh[x].at),y=[{node:m,route:[]}],w=new Set([m]);for(let{node:P,route:_}of y){if(P===v){a.push(..._);for(let[R,S,T]of Nh[x].views)a.push({yaw:R,pitch:S,time:T});x===2&&a.push({node:s.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:v}),x===4&&a.push({node:s.get("officeTurn")},{node:s.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:s.get("officeTurn")},{node:v}),x===1&&a.push({node:s.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:v}),m=v;break}for(let R of P.edges)w.has(R.node)||(w.add(R.node),y.push({node:R.node,route:[..._,R]}))}}return!0}function d(g,b,m,p){let x=a[0],{node:v,gate:y}=x;if(!v){let T=tm(x.yaw-b);return b+=Ue.clamp(T*(1-Math.exp(-2.4*g)),-1.65*g,1.65*g),m=Ue.damp(m,x.pitch,3,g),Math.abs(T)<.5&&(c+=g),c>=x.time&&(c=0,a.shift()),[b,m]}let w=oo(i,v);if(w<.007)return a.shift(),[b,m];let P=v.x-i.x,_=v.z-i.z,R=tm(Math.atan2(-P,-_)-b);if(b+=Ue.clamp(R*(1-Math.exp(-4*g)),-2.15*g,2.15*g),m=Ue.damp(m,-.125,3,g),y){let T=t.get(y);if(!T||T.p.rooms.some(E=>!r.has(E)))return[b,m];if(T.target||n(T.p),T.open<.965)return[b,m]}o=Ue.damp(o,Math.max(0,Math.cos(R))*1.32,6,g);let S=Math.min(o*g,w);return p(P/w*S,_/w*S),S>.001&&oo(i,v)>w-1e-4?l+=g:l=0,l>.5&&u(),[b,m]}return{start:h,update:d,cancel:u,get active(){return a.length>0}}}function im(i,e){return co(i[0],i[1],e)}function co(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let[a,o]=t[r],[c,l]=t[s];o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function gi(i,e){for(let t of i.rooms)for(let n of t.walk)if(co(e.x,e.z,n))return t;for(let t of i.props){if(!t.rooms||!co(e.x,e.z,t.corridor))continue;let n=t.leaf[0]*(e.z-t.pivot[2])-t.leaf[1]*(e.x-t.pivot[0]),r;for(let o of i.rooms)o.id===t.rooms[1]&&(r=o.probe);let s=r&&t.leaf[0]*(r[2]-t.pivot[2])-t.leaf[1]*(r[0]-t.pivot[0]),a=t.rooms[n*s>0?1:0];for(let o of i.rooms)if(o.id===a)return o}for(let t of i.seats)if(Math.hypot(t.eye[0]-e.x,t.eye[2]-e.z)<.45){for(let n of i.rooms)if(n.id===t.room)return n}}function rm(i,e,t,n,r,s,a){let o=new H(...t.start),c=new Set,l=t.props.filter(Y=>Y.leaf),u=t.radius??.16,f=t.yaw??0,h=-.185,d=2,g=0,b=0,m=null,p=null,x=new H,v=new H,y={x:0,z:0,u:0,v:0,distance(Y){let{x:le,z:ee,u:Se,v:Be}=this,N=Ue.clamp(((Y.x-le)*Se+(Y.z-ee)*Be)/(Se*Se+Be*Be),0,1);return Math.hypot(Y.x-le-N*Se,Y.z-ee-N*Be)}};function w(Y,le){let[ee,,Se]=Y.pivot,[Be,N]=Y.leaf,Me=Y.angle*le,$=Math.cos(Me),ne=Math.sin(Me),oe=Be*$+N*ne,Le=N*$-Be*ne;return y.x=ee,y.z=Se,y.u=oe,y.v=Le,y}function P(Y,le=!1){let ee=!1;for(let Se of t.rooms){if(!ee&&a.has(Se.id)){for(let Be of Se.walk)if(co(Y.x,Y.z,Be)){ee=!0;break}}if(Se.walkExclusions){for(let Be of Se.walkExclusions)if(Math.hypot(Y.x-Be[0],Y.z-Be[1])<Be[2]+u)return!1}}for(let Se of l)if(!ee&&n.has(Se.id)&&a.has(Se.rooms[0])&&a.has(Se.rooms[1])&&co(Y.x,Y.z,Se.corridor)&&(ee=!0),le){if(Math.hypot(Y.x-Se.pivot[0],Y.z-Se.pivot[2])<=Math.hypot(...Se.leaf)+u)return!1}else if(w(Se,n.get(Se.id)?.value??0).distance(Y)<=u)return!1;return ee}function _(Y,le){return v.set(o.x+Y,o.y,o.z+le),P(v)?(o.copy(v),!0):!1}function R(Y,le){let ee=Math.ceil(Math.hypot(Y,le)/(.4*u));if(ee){Y/=ee,le/=ee;for(let Se=0;Se<ee;Se++)if(!(_(Y,le)||Y&&_(Y,0)||le&&_(0,le)))for(let Be of l){let N=w(Be,n.get(Be.id)?.value??0),{u:Me,v:$}=N,ne=(Y*Me+le*$)/(Me*Me+$*$);if(N.distance(o)<u*1.6&&_(Me*ne,$*ne))break}}}let S="walk",T,E,I,F=!0,C=e.fov;function j(){e.fov=C=Ue.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}j(),addEventListener("resize",j);function G(Y){I=null,C=Ue.clamp(C+.035*Y,29,85)}let L=nm(o,P,n,Y=>E(Y,!0),a);function D(Y,le){(Y!==S||Y==="tour")&&(c.clear(),L.cancel(),S=Y,I=null,S!=="free"&&j(),T=S==="tour"?{index:le}:null,S!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function O(){I=null,S==="tour"&&D("walk")}function B(Y){if(Y&&O(),p||(m&&(Y=null),!Y&&!m))return;let le=new H(...(Y??m).exitPos);if(!P(le,!0))throw Error("Seat exit intersects a wall or door sweep");let ee=Y??m;s(Y?ee.clip:ee.standClip,n.get(ee.id).group,ee),b=0,p={from:o.clone(),to:Y?new H(...Y.eye):le,t:0,target:Y,yaw:f,pitch:h},m=Y??m}let q=1;function fe(Y,le,ee=q){if(p)return;(Y||le)&&O(),f-=Y*ee;let Se=S==="free"?1.45:1.25;h=Ue.clamp(h-le*ee,-Se,Se),m&&(f=Ue.clamp(f,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{d=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",Y=>{if(document.pointerLockElement!==i)return;if(d>0){d--;return}let{movementX:le,movementY:ee}=Y;!Number.isFinite(le+ee)||Math.max(Math.abs(le),Math.abs(ee))>120||fe(Ue.clamp(le,-60,60)*.0018,Ue.clamp(ee,-60,60)*.0018)}),addEventListener("keydown",Y=>{Y.ctrlKey||Y.altKey||Y.metaKey||Y.code==="Space"&&Y.target.matches?.("input,button")||Y.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(Y.code)&&(Y.target.matches?.("input,select,[role=slider]")||(m?(Y.preventDefault(),Y.repeat||B(null)):Y.code!=="Space"&&S!=="free"&&(Y.preventDefault(),c.add(Y.code))))}),addEventListener("keyup",Y=>c.delete(Y.code)),addEventListener("blur",()=>c.clear());function Ae(Y,le,ee,Se){let[Be,N]=Y.leaf,Me=Math.hypot(Be,N);if(Y.id==="musicDoor"&&ee>le&&le<.01&&o.z>1.05&&o.z<1.71&&o.x>-5.65&&o.x<-4.9)return R(-Math.min(1.18*Se,Math.max(0,o.x+5.67)),Ue.clamp(1.46-o.z,-Se,Se)),!1;if(Math.hypot(o.x-Y.pivot[0],o.z-Y.pivot[2])>Me+u)return!0;let $=Math.ceil(Math.abs(ee-le)*Me*Math.abs(Y.angle)/.04);for(let ne=1;ne<=$;ne++)if(!(w(Y,Ue.lerp(le,ee,ne/$)).distance(o)>u)){if(ee>le&&!m&&!p){let Le=Math.sign(Y.angle)*Se*1.08/Me,Ee=n.get(Y.id);Ee.value=le;let ke=o.x,He=o.z;R(N*Le,-Be*Le),ke===o.x&&He===o.z&&R(Be*Math.abs(Le),N*Math.abs(Le)),Ee.value=ee}return!1}return!0}let Pe=(Y,le)=>Number(c.has(Y)||c.has(le));function de(Y,le){let ee=le.x+Pe("KeyD","ArrowRight")-Pe("KeyA","ArrowLeft"),Se=le.z+Pe("KeyS","ArrowDown")-Pe("KeyW","ArrowUp");if((ee||Se)&&O(),T&&!p&&(m?B(null):(L.start(T.index)||D("walk"),T=null)),I){let $=I;$.t=Math.min(1,$.t+Y/1.65);let ne=Ue.smoothstep($.t,0,1);o.lerpVectors($.from,$.to,ne),f=$.yaw+$.delta*ne,h=Ue.lerp($.pitch,$.endPitch,ne),$.t===1&&(I=null)}else if(p){let $=p;$.t=Math.min(1,$.t+Y/.65);let ne=Ue.smoothstep($.t,0,1);if(o.lerpVectors($.from,$.to,ne),h=Ue.lerp($.pitch,-.12,ne),$.target){let oe=$.target.yaw-$.yaw;f=$.yaw+Math.atan2(Math.sin(oe),Math.cos(oe))*ne}$.t===1&&(m=$.target,m&&(f=m.yaw),p=null)}else if(m)(ee||Se)&&B(null);else{let $=x.copy(o),ne=Y*1.28/Math.max(1,Math.hypot(ee,Se));if(L.active){let ke=L.update(Y,f,h,R);f=ke[0],h=ke[1],L.active||D("walk")}else S==="walk"&&R((Math.cos(f)*ee+Math.sin(f)*Se)*ne,(Math.cos(f)*Se-Math.sin(f)*ee)*ne);let oe=$.distanceTo(o),Le=Y?Math.min(1,oe/(1.28*Y)):0;g+=Math.PI*1.85*Le*Y;let Ee=gi(t,o);o.y=(Ee?.floor??0)+t.eye,oe&&r(o,Ee,oe),b=F?Ue.damp(b,Le,11,Y):0}let Be=Math.sin(g)*b;e.position.copy(o),e.position.x+=.005*Be*Math.cos(f),e.position.z-=.005*Be*Math.sin(f),e.position.y+=.015*b*Math.sin(2*g);let N=S==="free"&&!I&&!p?1-Math.exp(-12*Y):1,Me=f-e.rotation.y;e.rotation.set(Ue.lerp(e.rotation.x,h,N),e.rotation.y+Math.atan2(Math.sin(Me),Math.cos(Me))*N,.0035*Be,"YXZ"),e.fov!==C&&(e.fov=Ue.damp(e.fov,C,12,Y),Math.abs(e.fov-C)<.001&&(e.fov=C),e.updateProjectionMatrix()),e.updateMatrixWorld()}function Q({position:Y,yaw:le,pitch:ee}){let Se=new H(...Y),Be=o.distanceTo(Se),N=!m&&Be<2.6&&gi(t,o)===gi(t,Se);for(let $=.05;N&&$<Be;$+=.05)N=P(o.clone().lerp(Se,$/Be));let Me=S;if(!N){V(Y,le,ee),e.rotation.set(ee,le,0,"YXZ"),Me==="free"&&D("free");return}O(),c.clear(),b=0,I={from:o.clone(),to:Se,yaw:f,pitch:h,endPitch:ee,delta:Math.atan2(Math.sin(le-f),Math.cos(le-f)),t:0}}function V(Y,le=0,ee=0){D("walk"),I=null,o.fromArray(Y),f=le,h=ee,m=p=null,b=0,c.clear()}return{keys:c,turn:fe,zoom:G,viewpoint:Q,setFov(Y){C=Y},get fov(){return C},get bob(){return F},set bob(Y){F=Y,Y||(b=0)},get sensitivity(){return q},get standing(){return p?.target===null},set sensitivity(Y){q=Y},move:R,allowed:P,clearSwing:Ae,sit:B,update:de,pos:o,place:V,get mode(){return S},get touring(){return S==="tour"},setMode:D,interrupt:O,onDoor(Y){E=Y},get pitch(){return h},get yaw(){return f},get seat(){return m},get moving(){return!!p}}}var am=new Uint16Array(32);for(let i=0;i<32;i++)for(let e=0;e<5;e++)am[i]|=(i>>e&1)<<3*e;var sm=()=>new Promise(requestAnimationFrame);async function kh(i,e,t=i.geometry){let n=t.attributes.position,r=t.index;t.boundingBox||t.computeBoundingBox();let s=(r?.count??n.count)/3,a={mesh:i,box:t.boundingBox,ix:r?.array,pos:n,order:null,tree:null,count:s};if(s<96)return a;let o=new H,c=t.boundingBox.getSize(new H),l=t.boundingBox.min,u=new Uint16Array(s),f=new Uint32Array(32768),h=new Uint32Array(s),d=(b,m,p)=>am[Math.min(31,Math.max(0,(b/3-m)*32/(p||1)|0))];for(let b=0;b<s;b++){let m=b*3,p=r?r.getX(m):m,x=r?r.getX(m+1):m+1,v=r?r.getX(m+2):m+2,y=d(n.getX(p)+n.getX(x)+n.getX(v),l.x,c.x)|d(n.getY(p)+n.getY(x)+n.getY(v),l.y,c.y)<<1|d(n.getZ(p)+n.getZ(x)+n.getZ(v),l.z,c.z)<<2;u[b]=y,f[y]++,!(b&2047)&&performance.now()>e.until&&(await sm(),e.until=performance.now()+4)}for(let b=0,m=0;b<f.length;b++){let p=f[b];f[b]=m,m+=p}for(let b=0;b<s;b++)h[f[u[b]]++]=3*b;a.order=h;let g=[];for(let b=0;b<s;b+=32){let m=Math.min(b+32,s),p=new dt;for(let x=b;x<m;x++)for(let v=0;v<3;v++){let y=h[x]+v;p.expandByPoint(o.fromBufferAttribute(n,r?r.getX(y):y))}g.push({box:p,start:b,end:m,children:null}),!(b&1023)&&performance.now()>e.until&&(await sm(),e.until=performance.now()+4)}for(;g.length>1;){let b=[];for(let m=0;m<g.length;m+=8){let p=g.slice(m,m+8),x=new dt;for(let v of p)x.union(v.box);b.push({box:x,start:0,end:0,children:p})}g=b}return a.tree=g[0],a}function om(i){let e=new wi,t=new Ye,n=new H,r=new H,s=new H,a=new H,o=new H,c={action:null,uv:new et,point:new H,distance:1/0},l,u,f;function h(b,m){let{mesh:p,pos:x,ix:v,order:y,action:w}=u;for(let P=b;P<m;P++){let _=y?y[P]:3*P,R=v?v[_]:_,S=v?v[_+1]:_+1,T=v?v[_+2]:_+2;if(n.fromBufferAttribute(x,R),r.fromBufferAttribute(x,S),s.fromBufferAttribute(x,T),!e.intersectTriangle(n,r,s,p.material.side===mn,a))continue;let E=e.origin.distanceTo(a);if(!(E>=l)){if(f)return!0;if(l=c.distance=E,c.action=w,c.point.copy(a).applyMatrix4(p.matrixWorld),w.kind==="screen"){let I=p.geometry.attributes.uv;Mi.getBarycoord(a,n,r,s,o),c.uv.set(I.getX(R)*o.x+I.getX(S)*o.y+I.getX(T)*o.z,I.getY(R)*o.x+I.getY(S)*o.y+I.getY(T)*o.z)}}}return!1}function d(b){if(!e.intersectsBox(b.box))return!1;if(!b.children)return h(b.start,b.end);for(let m=0;m<b.children.length;m++)if(d(b.children[m]))return!0;return!1}function g(b){for(let m=0;m<b.length;m++){u=b[m];let p=u.mesh;if(u.high?.pos===p.geometry.attributes.position&&(u=u.high),!(!p.visible&&!p.userData.restHidden)&&(u.action&&p.updateWorldMatrix(!0,!1),e.copy(i.ray).applyMatrix4(t.copy(p.matrixWorld).invert()),!!e.intersectsBox(u.box)&&(u.tree?d(u.tree):h(0,u.count))))return!0}return!1}return(b,m)=>{if(l=i.far,c.action=null,f=!1,g(b),!!c.action){f=!0,l-=.001;for(let p=0;p<m.length;p++){let x=m[p];if(i.ray.intersectsBox(x.bounds)&&g(x.fixed))return}return c}}}function cm(i,e,t,n,r,s,a,o,c,l){let u=new Wr;u.far=n.reach??3;let f=[],h=[],d=om(u),g=new et,b=new H,m=new H,p=new H,x=[0,1,0],v=new WeakMap,y=!1,w,P;async function _(L,D){y=!1;let O=[];D.traverse(Pe=>{Pe.isMesh&&!Pe.userData.exterior&&!Pe.userData.glass&&O.push(Pe)});for(let Pe of[...n.props,...n.seats]){if(Pe.room!==L)continue;let de=new pn;de.position.fromArray(Pe.pivot??Pe.eye),e.add(de);let Q=[];if(e.traverse(Y=>{Y.userData.part===Pe.id&&Q.push(Y)}),!Q.length)throw Error("Missing part "+Pe.id);for(let Y of Q)de.attach(Y);de.userData.action=Pe;let V=Pe.defaultOpen?1:0;V&&(de.rotation.y=Pe.angle),r.set(Pe.id,{group:de,p:Pe,value:V,velocity:0,target:V,open:V})}e.updateMatrixWorld();let B=[],q=new dt,fe=new dt,Ae={until:performance.now()+4};for(let Pe of O){let de=Pe;for(;de&&!de.userData.action;)de=de.parent;let Q=await kh(Pe,Ae);if(v.set(Pe,Q),de){let V=Q.action=de.userData.action;if(f.push(Q),!V.pickResult){let Y=V.rooms?V.id.replace("Door"," door"):V.label?.toLowerCase();Object.defineProperty(V,"pickResult",{value:{...V,openLabel:"Open "+Y,closeLabel:"Close "+Y}})}}else B.push(Q),q.union(fe.copy(Q.box).applyMatrix4(Pe.matrixWorld));performance.now()>Ae.until&&(await new Promise(requestAnimationFrame),Ae.until=performance.now()+4)}h.push({fixed:B,bounds:q}),y=!1}async function R(L,D){let O={until:performance.now()+3};for(let B=0;B<L.length;B++){let q=v.get(L[B]);if(!q)continue;let fe=await kh(L[B],O,D[B]);fe.action=q.action,q.high=fe}}function S(){y=!1,E=-1/0}function T(L=innerWidth/2,D=innerHeight/2){if(u.setFromCamera(g.set(L/innerWidth*2-1,1-D/innerHeight*2),t),y&&b.equals(u.ray.origin)&&m.equals(u.ray.direction))return w;y=!0,b.copy(u.ray.origin),m.copy(u.ray.direction);let O=d(f,h);if(!O)return w=void 0;let B=O.action,q=B.pickResult;if(q.kind==="egg"&&(q.label=n.eggs.prompt(q.id)),q.kind==="screen"&&(q.uv=O.uv),q.kind==="piano"&&(q.hit=O.point),q.rooms||q.kind==="cabinet"||q.kind==="drawer"){let fe=q.rooms&&(!c.has(q.rooms[0])||!c.has(q.rooms[1]));q.label=fe?"Opening soon\u2026":r.get(q.id).target?q.closeLabel:q.openLabel}return w=q}let E=-1/0,I;function F(L,D){let O=performance.now();return O-E>=50&&(E=O,I=T(L,D)),I}function C(L,D=!1,O=!1){if(!L)return;if(D||a.interrupt(),y=!1,L.kind==="egg")return n.eggs.activate(L.id,O);if(L.kind==="screen")return l.interact(L.id,L.uv);if(L.kind==="piano"){let[q,fe]=L.keyRange,Ae=60;if(L.hit&&L.hit.y<.79&&L.hit.y>.62){let Pe=Ue.clamp((L.hit.z-q)/(fe-q)*52,0,51.99),de=Math.floor(Pe);if(Ae=21+12*Math.floor(de/7)+[0,2,3,5,7,8,10][de%7],L.hit.y>.694){let Q=Math.round(Pe),V=[0,2,3,5,7,8,10][(Q+6)%7];Q>0&&Q<52&&![2,7].includes(V)&&(Ae=22+12*Math.floor((Q-1)/7)+V)}}P?P(Ae):o.piano(Ae,.8);return}let B=r.get(L.id);if(L.eye)return a.sit(L);if(!L.rooms?.some(q=>!c.has(q))){if(L.kind==="player")return o.onMusicControl("toggle");L.fixture?s.toggle(L.fixture):B.target=1-B.target,o.onInteract(!B.target&&L.closeClip?L.closeClip:L.clip,B.group,L)}}function j(L){let D=!1,O=!1;for(let B of r.values()){let{p:q,group:fe}=B;if(q.eye||q.kind==="player"&&!q.speed)continue;q.kind==="player"&&(B.target=Number(o.musicState().playing));let Ae=B.value;if(q.fixture&&(B.target=s.fixtures[q.fixture].power.value),q.kind==="motor"||q.kind==="player")B.velocity=Ue.damp(B.velocity,B.target*q.speed,B.target?3:1.5,L),Math.abs(B.velocity)<.001&&!B.target&&(B.velocity=0),B.value+=B.velocity*L,q.kind==="motor"&&o.motor(q,fe,Math.abs(B.velocity/q.speed));else{let Pe=q.frequency??9,de=Math.exp(-Pe*L),Q=B.value-B.target,V=B.velocity+Pe*Q;B.value=Ue.clamp(B.target+(Q+V*L)*de,0,1),B.velocity=(B.velocity-Pe*V*L)*de,Math.abs(B.value-B.target)+Math.abs(B.velocity)<1e-4&&(B.value=B.target,B.velocity=0),q.rooms&&!a.clearSwing(q,Ae,B.value,L)&&(B.value=Ae,B.velocity=0,B.target||(B.target=1)),B.open=Math.sin(Math.min(Math.PI/2,Math.abs(B.value*(q.angle??Math.PI/2))))}Math.abs(Ae-B.value)<1e-7||(D=!0,(q.rooms||q.kind==="drawer"||q.kind==="cabinet")&&(O=!0),q.rooms&&o.onDoorAngle(q.id,q.angle*B.value),q.displacement?fe.position.fromArray(q.pivot).addScaledVector(p.fromArray(q.displacement),B.value):fe.setRotationFromAxisAngle(p.fromArray(q.axis??x),B.value*(q.angle??1)),!B.velocity&&Ae!==B.target&&o.onInteract(q.stopClip,fe,q))}return D&&(y=!1),O}a.onDoor(C),i.addEventListener("wheel",L=>{a.mode==="free"&&(L.preventDefault(),a.zoom(L.deltaY))},{passive:!1});let G;return i.addEventListener("pointerdown",L=>{if(!(L.pointerType!=="mouse"||L.button!==0)){if(a.interrupt(),document.pointerLockElement===i){let D=T();if(D?.kind!=="egg")return C(D);G={locked:D,time:L.timeStamp};return}G={time:L.timeStamp,x:L.clientX,y:L.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(L.pointerId)}}),i.addEventListener("pointermove",L=>{if(!G||G.locked)return;let D=L.clientX-G.x,O=L.clientY-G.y;!G.moved&&Math.hypot(D,O)<5||(G.moved=!0,a.turn(D-G.dx,O-G.dy,.0028*a.fov/60),G.dx=D,G.dy=O)}),i.addEventListener("pointerup",L=>{if(!G||L.pointerType!=="mouse"||L.button!==0)return;let D=L.timeStamp-G.time>=460;if(G.locked){let q=G.locked;return G=null,C(q,!1,D)}let O=!G.moved&&Math.hypot(L.clientX-G.x,L.clientY-G.y)<5;if(G=null,!O)return;let B=T(L.clientX,L.clientY);B?C(B,!1,D):a.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{G=null}),i.addEventListener("pointercancel",()=>{G=null}),document.addEventListener("pointerlockchange",()=>{G=null}),{register:_,indexHigh:R,invalidateMotion(){y=!1},invalidatePick:S,activate:C,pick:T,hover:F,update:j,onPiano(L){P=L}}}function Jx(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let r=n.shift(),s=t.get(r);for(let{p:a,open:o}of i.values()){if(!a.rooms?.includes(r))continue;let c=a.rooms.find(h=>h!==r),l=s.hops+1,u=l===1?o:.2*(s.through+o)+.6*s.through*o,f=l===1?.3+.38*o:(.18+.24*u)*.6**(l-2);f>(t.get(c)?.gain??0)&&(t.set(c,{gain:f,through:u,hops:l}),n.push(c))}}return t}function lm(i,e,t){let{clips:n,ir:r,stride:s,player:a,playlist:o}=i.audio,c=i.props.find(ie=>ie.kind==="piano"),l=i.props.find(ie=>ie.id==="vinyl"),u={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},f=.8,h=.72,d=1,g=i.audio.ambience?.accents,b=[],m=[],p,x,v,y=0,w=new Map,P=new Map,_=new Set,R=new Map,S=[],T=[],E=new H(...i.start),I,F,C,j,G,L,D,O,B,q,fe,Ae=gi(i,E).irSends,Pe=0,de=!1,Q=0,V=i.time,Y=i.audio.musicVolume,le=0,ee=!1,Se=0,Be=0,N,Me;function $(){for(;Pe<(t?2:4)&&S.length;){let{url:ie,request:Te,buf:De,resolve:Ce,reject:We}=S.shift();if(w.get(ie)!==Te){Ce();continue}Pe++,new Promise((rt,ut)=>F.decodeAudioData(De.slice(0),rt,ut)).then(Ce,We).finally(()=>{Pe--,$()})}}function ne(ie,Te=!0){if(!w.has(ie)){let De=fetch(ie).then(Ce=>{if(!Ce.ok)throw Error(Ce.statusText);return Ce.arrayBuffer()}).then(Ce=>new Promise((We,rt)=>{let ut={url:ie,request:De,buf:Ce,resolve:We,reject:rt};Te?S.unshift(ut):S.push(ut),$()})).catch(Ce=>{w.get(ie)===De&&(T.push(ie+": "+Ce),w.delete(ie))});w.set(ie,De)}return w.get(ie)}function oe(){!document.hidden&&["suspended","interrupted"].includes(F.state)&&F.resume().catch(()=>{})}function Le(ie){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!O&&["touchstart","touchend","click"].includes(ie.type))try{O=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),O.setAttribute("playsinline",""),O.play()?.catch(()=>{O=null})}catch{}if(F?.state!=="running")try{let Te=window.AudioContext||window.webkitAudioContext;F??=new Te({latencyHint:"interactive"}),F.resume().catch(()=>{});let De=F.createBufferSource();if(De.buffer=F.createBuffer(1,1,F.sampleRate),De.connect(F.destination),De.start(),C)return;F.addEventListener("statechange",oe),document.addEventListener("visibilitychange",oe),C=F.createGain(),C.gain.value=de?0:h,p=F.createGain(),p.gain.value=d,p.connect(C),j=F.createAnalyser(),C.connect(j).connect(F.destination),G=F.createConvolver(),G.connect(C),L=F.createBiquadFilter(),L.type="lowpass",L.frequency.value=4500,L.connect(G),D=F.createDelay(.1),D.delayTime.value=.018;let Ce=F.createBiquadFilter();Ce.type="highshelf",Ce.frequency.value=3800,Ce.gain.value=-3,I=F.createConvolver(),D.connect(Ce).connect(I).connect(C),ne(r).then(We=>{We&&(G.buffer=We)});for(let[We,rt]of Object.entries(n))rt.forEach((ut,Rt)=>ne(ut,Rt<2&&["wood","tile","rug"].includes(We)));M()}catch(Te){T.push(String(Te))}}for(let ie of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(ie,Le,{capture:!0,passive:!0});let Ee=new H,ke=new H,He=new H;function ue(ie,Te=!1){let{group:De,anchor:Ce,pan:We,lp:rt,hp:ut,level:Rt,foot:kt,key:sn,send:Xe}=ie,mt=De?De.localToWorld(Ee.copy(Ce)):Ce,ct=kt?q:ie.room??gi(i,mt)?.id;B??=Jx(e,q);let{gain:_t,through:Gt,hops:un}=B.get(ct)??{gain:.12,through:0,hops:2},ai=E.distanceTo(mt),Pt=Ue.clamp((ai-1)/4.5,0,1),an=F.currentTime;We.positionX.value=mt.x,We.positionY.value=mt.y,We.positionZ.value=mt.z;let $t=un===0?18e3-6e3*Pt:un===1?900+3300*Gt:520+1080*Gt,cs=un===0?32+38*Pt:un===1?65+10*Pt+10*(1-Gt):105+10*Pt+15*(1-Gt),U=_t*ie.volume;if(ie.piano&&($t=Math.min($t,ie.cutoff),un||(cs=20)),ie.platter&&($t=Math.min($t,670)),ie.window&&($t=un?420+240*Gt:1050-300*Pt,ie.trim.gain.setTargetAtTime(sn==="exterior_day"?1-V:V,an,.15)),ie.detail&&(U*=1-Ue.smoothstep(ai,.6,2.5)),ie.music){un?un===1&&($t=1050+7150*Gt):($t=18e3,cs=22);let re=.105+.055*Pt+.06*(1-_t);Xe.gain.setTargetAtTime(re,an,.08)}Te&&!ie.window&&!ie.music&&!ie.detail&&(kt||(rt.frequency.value=$t),ut.frequency.value=cs,Rt.gain.value=U),kt||rt.frequency.setTargetAtTime($t,an,.08),ut.frequency.setTargetAtTime(cs,an,.08),Rt.gain.setTargetAtTime(U,an,ie.window?.15:ie.detail?.045:.08)}async function A(ie,Te,De,Ce={}){if(!C)return;let{loop:We=!1,foot:rt=!1,volume:ut=.5}=Ce,Rt=Ce.music?[o[le].url]:Ce.piano?[Ce.sample.url]:n[ie];if(!Rt?.length)return;let kt=Math.floor(Math.random()*Rt.length);P.get(ie)===kt&&(kt=(kt+1)%Rt.length),P.set(ie,kt);let sn=Ce.buffer??await ne(Rt[kt]);if(!sn||Ce.id!=null&&Ce.id!==Se)return;let Xe=F.createBufferSource(),mt=F.createBiquadFilter(),ct=F.createBiquadFilter(),_t=F.createPanner(),Gt=F.createGain(),un=F.createGain();Xe.buffer=sn,Xe.loop=We,Ce.piano&&(Xe.playbackRate.value=Ce.rate),Ce.platter&&(Xe.playbackRate.value=.18,Xe.playbackRate.setTargetAtTime(.47,F.currentTime,.18)),rt&&(Xe.playbackRate.value=.96+.08*Math.random()),mt.type="lowpass",mt.frequency.value=Ce.window?1050:rt?ie==="rug"?170:ie==="tile"?470:220:18e3,mt.Q.value=rt?.6:.707,ct.type="highpass",ct.frequency.value=32,_t.panningModel="HRTF",_t.distanceModel="inverse",_t.refDistance=Ce.detail?.35:1.1,_t.rolloffFactor=Ce.music?.62:1.3;let ai=!Ce.window&&!Ce.detail&&!Ce.music&&!Ce.piano;un.gain.value=ai?Ae[rt?0:1]:Ce.detail?.04:Ce.piano?.17:.105,Gt.gain.value=We||Ce.music?0:ut;let Pt=F.createGain();if(Pt.gain.value=Ce.window?0:Ce.music?Y/f:1,Ce.piano){let $t=F.createBiquadFilter();$t.type="peaking",$t.frequency.value=235,$t.Q.value=.76,$t.gain.value=1.65,Xe.connect($t).connect(Pt)}else Xe.connect(Pt);Pt.connect(ct).connect(mt).connect(Gt).connect(_t),_t.connect(Ce.window?p:C),Ce.window||_t.connect(un).connect(ai?L:Ce.music?D:G);let an={...Ce,contact:ai,trim:Pt,source:Xe,pan:_t,lp:mt,hp:ct,level:Gt,group:Te,anchor:De,foot:rt,volume:ut,key:ie,send:un,started:F.currentTime};return ue(an,!0),_.add(an),Xe.onended=()=>{_.delete(an),_t.disconnect(),un.disconnect(),N===an&&(N=null,W("next"))},Xe.start(0,(Ce.offset??0)%sn.duration),an}async function M(){if(g)for(let We of n[g.clip])ne(We).then(rt=>{rt&&m.push(rt)});let ie=0;for(let We of i.rooms)for(let rt of We.windows){let ut=new H(...rt.center),Rt={loop:!0,window:!0,volume:.105,room:We.id,offset:ie++*3.71};A("exterior_day",null,ut,Rt).then(kt=>{kt&&g&&b.push(kt.hp)}),A("exterior_night",null,ut,Rt)}let Te=await ne(n.room_tone[0]);if(!Te)return;let De=F.createGain(),Ce=F.createBufferSource();De.gain.value=0,Ce.buffer=Te,Ce.loop=!0,Ce.connect(De).connect(p),Ce.start(),De.gain.setTargetAtTime(.032,F.currentTime,.15)}function k(){return 1-Ue.smoothstep(V,g.fadeStart,g.fadeEnd)}function X(){if(!b.length||!m.length||!k())return;let ie=F.currentTime;if(v??=ie+9+Math.random()*9,ie<v||x)return;v=null;let Te=F.createBufferSource();Te.buffer=m[y++%m.length],x=F.createGain(),x.gain.value=k(),Te.connect(x).connect(b[Math.floor(Math.random()*b.length)]),Te.onended=()=>{x.disconnect(),x=null},Te.start()}function te(ie){ie&&(_.delete(ie),ie.platter&&ie.source.playbackRate.setTargetAtTime(.1,F.currentTime,.22),ie.level.gain.setTargetAtTime(0,F.currentTime,ie.platter?.135:.025),ie.source.stop(F.currentTime+(ie.platter?.81:.15)))}async function W(ie){if(!C||!o.length)return;let Te=++Se;if(ie==="toggle"?(ee=!ee,N&&(Be=F.currentTime-N.started+N.offset)):(w.delete(o[le].url),le=Number.isInteger(ie)?ie:(le+(ie==="next"?1:-1)+o.length)%o.length,ee=!0,Be=0),te(N),te(Me),N=Me=null,!ee)return;I.buffer||ne(i.audio.musicIR).then(ut=>{ut&&!I.buffer&&(I.buffer=ut)});let De=new H(...a.position),Ce=await A("music",null,De,{id:Te,music:!0,offset:Be,volume:.68,room:a.room});if(Se!==Te||(N=Ce,ee=!!Ce,!ee))return;let We=l?new H(...l.pivot):De,rt=await A(a.motor,null,We,{id:Te,detail:!0,platter:!0,loop:!0,volume:.022,room:a.room});Se===Te&&(Me=rt)}function we(ie){Y=Ue.clamp(ie,0,1),N?.trim.gain.setTargetAtTime(Y/f,F.currentTime,.04)}function K(ie){d=Ue.clamp(ie,0,1),p?.gain.setTargetAtTime(d,F.currentTime,.04)}function J(ie){h=Ue.clamp(ie,0,1),de||C?.gain.setTargetAtTime(h,F.currentTime,.025)}function he(){return de=!de,C?.gain.setTargetAtTime(de?0:h,F.currentTime,.025),de}function Z(ie,Te,De){if(Q+=De,Q<s||!Te)return;Q%=s;let We=Te.zones?.find(rt=>im([ie.x,ie.z],rt.polygon))?.surface??Te.surface;A(We,null,new H(ie.x,(Te.floor??0)+.04,ie.z),{foot:!0,volume:We==="rug"?.112:.158})}function ge(ie,Te,De){if(!ie)return;let Ce=De.eye?[0,-.61,0]:De.kind==="cabinet"?[.21,.21,0]:[0,0,0];return A(ie,Te,new H(...De.anchor??Ce),{room:De.room,volume:u[ie]})}let pe=!1;function ye(){if(!(pe||!C||F.state!=="running")){pe=!0;for(let{midi:ie,url:Te}of i.audio.piano)(ie===48||ie>=57&&ie<=84)&&ne(Te,!1)}}function me(ie,Te=!1){if(!ie||!_.has(ie))return;let De=F.currentTime,Ce=ie.trim.gain,We=Te?De:Math.max(De,ie.started+.085);if(Ce.cancelScheduledValues(De),Ce.setValueAtTime(Ce.value,De),Te)_.delete(ie),Ce.linearRampToValueAtTime(0,De+.04),ie.source.stop(De+.041);else{let rt=ie.midi>=89?.48:Ue.lerp(.24,.09,(ie.midi-21)/87);Ce.setTargetAtTime(0,We,rt),ie.source.stop(We+rt*8)}}async function Ie(ie,Te=.8,De=!1){if(!C||!c||!Number.isFinite(ie)||!(Te>0))return;ie=Ue.clamp(Math.round(ie),21,108),Te=Math.min(1,Te);let Ce=i.audio.piano[Math.round((ie-21)/3)];i.eggs?.highlight(ie);let We=ne(Ce.url);ye();let rt=await We;if(!rt)return;let ut=[..._].filter(sn=>sn.piano);ut.length>=16&&me(ut[0],!0);let Rt=new H(...c.pivot);Rt.z=Ue.lerp(...c.keyRange,(ie-21)/87);let kt=await A("piano",null,Rt,{piano:!0,buffer:rt,room:c.room,sample:Ce,midi:ie,rate:2**((ie-Ce.midi)/12),cutoff:Ue.lerp(1800,14e3,Te**1.5),volume:.89*Te**1.3});return De||setTimeout(()=>me(kt),1150),kt}function z(ie,Te,De){if(!ie.loop||!C)return;!R.has(ie.id)&&De>.01&&(R.set(ie.id,null),A(ie.loop,Te,new H(...ie.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:ie.room}).then(We=>R.set(ie.id,We)));let Ce=R.get(ie.id);Ce&&(Ce.source.playbackRate.setTargetAtTime(.4+.6*De,F.currentTime,.07),Ce.volume=De*.45,De===0&&(te(Ce),R.delete(ie.id)))}function ae(ie,Te){B=null}function be(ie){if(V=ie,g&&!k()&&(v=null),x){let Te=x.gain;Te.cancelScheduledValues(F.currentTime),Te.setValueAtTime(Te.value,F.currentTime),Te.linearRampToValueAtTime(k(),F.currentTime+.04)}}function Re(ie){E.copy(ie.position);let Te=gi(i,E),De=Te?.id??q;if(Te&&De!==q){Ae=Te.irSends;for(let We of _)We.contact&&We.send.gain.setTargetAtTime(Ae[We.foot?0:1],F.currentTime,.08)}if((De!==q||e.size!==fe)&&(q=De,fe=e.size,B=null),!C)return;!pe&&q===c?.room&&ye(),g&&X(),ie.getWorldDirection(ke),He.copy(ie.up).applyQuaternion(ie.quaternion);let Ce=F.listener;Ce.positionX.value=E.x,Ce.positionY.value=E.y,Ce.positionZ.value=E.z,Ce.forwardX.value=ke.x,Ce.forwardY.value=ke.y,Ce.forwardZ.value=ke.z,Ce.upX.value=He.x,Ce.upY.value=He.y,Ce.upZ.value=He.z;for(let We of _)ue(We)}let _e;function ce(){return(!_e||le!==_e.track||ee!==_e.playing||h!==_e.volume||Y!==_e.musicVolume||d!==_e.ambienceVolume||de!==_e.muted)&&(_e={track:le,playing:ee,volume:h,musicVolume:Y,ambienceVolume:d,muted:de}),_e}function Fe(){let ie=new Float32Array(j?.fftSize??1);return j?.getFloatTimeDomainData(ie),{...ce(),musicGain:N?.trim.gain.value??0,irLoaded:!!G?.buffer,errors:T,context:F?.state??"inactive",masterGain:C?.gain.value??(de?0:h),rms:Math.sqrt(ie.reduce((Te,De)=>Te+De*De,0)/ie.length),voices:[..._].map(Te=>({low:Te.lp.frequency.value,high:Te.hp.frequency.value,position:["X","Y","Z"].map(De=>Te.pan["position"+De].value),gain:Te.level.gain.value*(Te.window?Te.trim.gain.value:1),send:Te.window?0:Te.send.gain.value,foot:Te.foot,key:Te.key,...Te.piano&&{midi:Te.midi,sample:Te.sample.url,rate:Te.source.playbackRate.value}}))}}return{masterNode:()=>C,getAnalyser:()=>j,onMute:he,onInteract:ge,motor:z,onStep:Z,onTimeChange:be,onDoorAngle:ae,setVolume:J,setAmbienceVolume:K,onMusicVolume:we,onMusicControl:W,musicState:ce,update:Re,state:Fe,play:A,piano:Ie,dampNote:me}}function um(i,e,t,n){let r=i("keysPad"),s=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],a="AWSEDFTGYHUJK",o=[],c=60,l=p=>s[p%12]+(Math.floor(p/12)-1),u=new Map;function f(p){u.get(p)?.then(e.dampNote),u.delete(p)}function h(){for(let p of u.keys())f(p)}addEventListener("blur",h),addEventListener("keyup",p=>f(p.code));function d(){h(),r.hidden=!0,document.body.classList.remove("piano")}function g(p){c=Math.max(24,Math.min(96,p)),i("note").value=l(c),o.forEach((x,v)=>x.setAttribute("aria-label",l(c+v)))}function b(p,x){r.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),r.hidden=!1,g(12*Math.floor(p/12))),i("note").value=l(p);let v=e.piano(p,.8,x!=null);x!=null&&u.set(x,v),n.notifyPianoNote(p,.8);let y=o[p-c];y&&(y.classList.add("pressed"),clearTimeout(y.timer),y.timer=setTimeout(()=>y.classList.remove("pressed"),170))}let m=0;for(let[p,x]of[...a].entries()){let v=document.createElement("button");v.innerHTML="<span>"+x+"</span>",s[p%12].includes("\u266F")?(v.className="sharp",v.style.left=100*m/8+"%"):m++,v.onpointerdown=y=>{y.preventDefault(),v.setPointerCapture(y.pointerId),b(c+p,y.pointerId)},v.onlostpointercapture=y=>f(y.pointerId),v.onclick=y=>{!y.detail&&!y.pointerType&&b(c+p)},i("octave").append(v),o.push(v)}return i("up").onclick=()=>g(c+12),i("down").onclick=()=>g(c-12),i("closePiano").onclick=d,addEventListener("keydown",p=>{if(document.querySelector("dialog[open]")||r.hidden||p.altKey||p.ctrlKey||p.metaKey)return;if(p.code==="Escape")return p.preventDefault(),d();if(!p.code.startsWith("Key"))return;let x=a.indexOf(p.code.slice(3));x<0||(p.preventDefault(),p.repeat||b(c+x,p.code))},!0),{play:b,hide:d}}var qe=i=>document.getElementById(i),ra=(i,e)=>qe(i).setAttribute("aria-pressed",e);function lo(i,e){let t=qe(i);t.hidden!==e&&(t.hidden=e)}function Oh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,qe(i).append(n),n}var hm;function sa(i){let e=qe("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(hm),hm=setTimeout(()=>e.hidden=!0,1500)}function Zx(i,e){let t=Array.from(document.querySelectorAll("#time button"),p=>p.title);t.forEach((p,x)=>Oh("moods",p,()=>c(x)));let n=qe("scrub"),r=document.querySelectorAll("#moods button,#time button"),s=document.createElement("input");Object.assign(s,{type:"range",min:0,max:1,step:.001,value:i});let a,o;function c(p){e(),o={from:+s.value,to:p/2,elapsed:0}}function l(p){let x=(o?.to??+s.value)*2,v=((p>0?Math.floor(x):Math.ceil(x))+p+3)%3;c(v),sa(t[v])}function u(p){o=null,e(),s.value=p}function f(p){if(o){o.elapsed+=p;let x=Math.min(1,o.elapsed/.65);s.value=o.from+(o.to-o.from)*x*x*(3-2*x),x===1&&(o=null)}m()}let h=qe("time"),d=Array.from(h.querySelectorAll("button")),g=null;d.forEach((p,x)=>{p.onclick=v=>{v.detail||c(x)}});let b=p=>{let x=qe("rail").getBoundingClientRect();u(Math.max(0,Math.min(1,(p.clientX-x.left)/x.width)))};h.onpointerdown=p=>{if(g||p.button!==0)return;let x=d.indexOf(p.target.closest("button"));g={id:p.pointerId,x:p.clientX,stop:x},h.setPointerCapture(p.pointerId),x<0&&b(p)},h.onpointermove=p=>{g?.id===p.pointerId&&(g.stop>=0&&Math.abs(p.clientX-g.x)<5||(g.stop=-1,b(p)))},h.onpointerup=p=>{g?.id===p.pointerId&&(g.stop>=0?c(g.stop):b(p),g=null)},h.onpointercancel=h.onlostpointercapture=p=>{g?.id===p.pointerId&&(g=null)},n.onkeydown=p=>{let x={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[p.key];x&&(p.preventDefault(),p.stopPropagation(),u(Math.max(0,Math.min(1,+s.value+x))))};function m(){a!==s.value&&(a=s.value,n.setAttribute("aria-valuenow",a),qe("thumb").style.setProperty("--position",a*100+"%"),r.forEach((p,x)=>p.setAttribute("aria-pressed",Math.abs(+a-x%3/2)<.01)))}return m(),{slider:s,update:f,step:l,set:u}}function fm(i,e,t,n){let r=e.isTouchDevice;document.body.classList.toggle("touch",r),qe("touch").hidden=!r,qe("keys").hidden=r;let s=qe("settings"),a={},o=Zx(i.time,()=>{for(let de of Object.values(a))de.override=null}),c=qe("playlist"),l=qe("musicTrack"),u=t.musicState(),f=[0,0],h,d,g,b;function m(de){c.inert=!de,qe("playlistToggle").setAttribute("aria-expanded",de),de&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}qe("playlistToggle").onclick=()=>m(c.inert),document.addEventListener("pointerdown",de=>{!c.inert&&!de.target.closest("#nowPlaying")&&m(!1)},!0),i.audio.playlist.forEach(({title:de},Q)=>{l.add(new Option(de)),Oh("playlist",de,()=>{t.onMusicControl(Q),m(!1),qe("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let de of document.querySelectorAll("[data-music]"))de.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(de.dataset.music)+1]);qe("playlistToggle").title=r?"":"J / K \xB7 Prev / Next \xB7 N Next",qe("quickMute").onclick=()=>t.onMute(),qe("flash").onclick=qe("light").onclick=()=>{n.visible=!n.visible,ra("flash",n.visible),ra("light",n.visible),sa(n.visible?"Flashlight on":"Flashlight off")},ra("flash",!1),ra("light",!1);function p(de,Q,V,Y,le,ee=1,Se=.01,Be=0){let N=document.createElement("label");N.className="row",N.htmlFor=Q,N.textContent=V;let Me=document.createElement("input");if(Me.id=Q,qe(de).append(N),typeof Y=="boolean")Me.type="checkbox",Me.checked=Y,Me.onchange=()=>le(Me.checked),N.append(Me);else{let $=document.createElement("output");$.id=Q+"Out",N.append($),Object.assign(Me,{type:"range",min:Be,max:ee,step:Se,value:Y});let ne=()=>{$.value=Q==="grain"?Number(Me.value).toFixed(3):Math.round(100*Me.value)+"%"};Me.oninput=()=>{ne(),le(+Me.value)},ne(),qe(de).append(Me)}}let x=e.settings;p("adjust","exposure","Exposure",x.exposureScale.value,de=>x.exposureScale.value=de,2,.01,.45),p("adjust","vignette","Vignette",x.vignette.value,de=>x.vignette.value=de),p("adjust","grain","Film Grain",x.grain.value,de=>x.grain.value=de,.05,.001),p("adjust","gtao","Contact AO",x.gtao,de=>x.gtao=de),p("adjust","bloom","Bloom",x.bloom,de=>x.bloom=de),p("adjust","treeLights","Christmas Tree",!1,de=>a.xmas.override=Number(de)),p("input","bob","Head Bob",!0,de=>h.bob=de),p("input","sensitivity",r?"Look Sensitivity":"Mouse Sensitivity",1,de=>h.sensitivity=de,1.65,.05,.35),p("input","volume","Sound Volume",u.volume,t.setVolume),p("input","musicVolume","Music Volume",u.musicVolume,de=>{qe("pillVolume").value=de,t.onMusicVolume(de)}),p("input","ambienceVolume","Ambience",u.ambienceVolume,t.setAmbienceVolume),p("input","mute","Mute",u.muted,t.onMute),qe("pillVolume").value=u.musicVolume,qe("pillVolume").oninput=de=>{qe("musicVolume").value=de.target.value,qe("musicVolume").oninput()},qe("quality").onchange=de=>{e.setQuality(de.target.value),qe("gtao").checked=x.gtao,qe("bloom").checked=x.bloom};let v=qe("room");function y(){s.close(),qe("touch").before(qe("quick")),qe("menu").setAttribute("aria-expanded",!1),v.focus()}function w(){if(s.open)return y();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),m(!1),b=null,s.prepend(qe("quick")),s.showModal(),qe("sheet").scrollTop=0,qe("menu").setAttribute("aria-expanded",!0)}qe("menu").onclick=w,s.oncancel=de=>{de.preventDefault(),y()},s.onclick=de=>{de.target===s&&y()};let P=["walk","free","tour"],{living:_,gallery:R,kitchen:S,bedroom:T,office:E}=i.qa.views,I={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},F=[_,R,S,I,T,E],C=-1;function j(){return b&&!document.pointerLockElement?g.pick(...b):g.pick()}function G(de,Q,V,Y){a=V.fixtures,g=Q,h=de,d=um(qe,t,h,Y),g.onPiano(d.play);function le(ee){d.hide(),C=-1,h.setMode(ee),y(),ee==="walk"&&!r&&v.requestPointerLock?.()?.catch(()=>{}),sa({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[ee])}for(let ee of P)qe(ee).onclick=()=>le(ee);qe("resume").onclick=()=>le("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((ee,Se)=>{let Be=Oh("views",ee,()=>{d.hide(),h.setMode("free"),i.prioritize?.(i.rooms[Math.max(0,Se-1)].id),h.viewpoint(F[Se]),C=Se,y()});Be.disabled=!0}),qe("stand").onclick=()=>h.sit(null),qe("interact").onclick=()=>g.activate(g.pick()),v.addEventListener("pointermove",ee=>{b=!r&&!ee.buttons&&!document.pointerLockElement?f:null,f[0]=ee.clientX,f[1]=ee.clientY,ee.buttons&&(C=-1)}),v.addEventListener("pointerleave",()=>{b=null}),document.addEventListener("pointerlockchange",()=>{b=null}),addEventListener("keydown",ee=>{if(!(ee.defaultPrevented||ee.repeat||ee.altKey||ee.metaKey||ee.ctrlKey)){if(ee.code==="Escape"){ee.preventDefault(),c.inert?s.open?y():document.pointerLockElement?document.exitPointerLock():h.touring?h.interrupt():w():(m(!1),qe("playlistToggle").focus());return}ee.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(ee.code)&&qe("flash").click(),!s.open&&(ee.key==="?"&&w(),ee.code==="KeyH"&&document.body.classList.toggle("nohud"),ee.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(ee.code)&&t.onMusicControl("next"),(ee.code==="KeyQ"||ee.code==="KeyE")&&o.step(ee.code==="KeyE"?1:-1),ee.code==="KeyT"&&le(h.touring?"free":"tour"),/^Digit[1-6]$/.test(ee.code)&&!document.pointerLockElement&&qe("views").children[Number(ee.key)-1]?.click(),ee.code==="KeyF"&&(h.seat?h.sit(null):g.activate(j(),!1,!0)))}})}let L={},D,O,B,q,fe;function Ae(de){let{track:Q,playing:V,muted:Y}=de;Q!==L.track&&(qe("piece").textContent=i.audio.playlist[Q].title,L.track!==void 0&&sa(qe("piece").textContent),l.selectedIndex=Q,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[Q].setAttribute("aria-current","true")),V!==L.playing&&(qe("playMusic").textContent=V?"\u275A\u275A":"\u25B6",qe("playMusic").setAttribute("aria-label",V?"Pause music":"Play music")),Y!==L.muted&&(L.muted!==void 0&&sa(Y?"Muted":"Unmuted"),qe("mute").checked=Y,ra("quickMute",Y),qe("quickMute").title=Y?"Unmute":"Mute",qe("quickMute").setAttribute("aria-label",qe("quickMute").title)),L=de;let le=x.status;if(q!==le&&(qe("qualityStatus").textContent=q=le,qe("gtao").checked=x.gtao,qe("bloom").checked=x.bloom),!h)return;!qe("keysPad").hidden&&gi(i,h.pos)?.id!==i.rooms[2].id&&d.hide();let ee=i.getLightState().tree;qe("treeLights").checked!==ee&&(qe("treeLights").checked=ee);let{mode:Se,seat:Be,moving:N}=h,Me=!!document.pointerLockElement,$=i.eggs?.inspect.active||!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(lo("touch",!r||$),lo("keys",r||$||h.touring),Se!==D&&(D=Se,P.forEach(Le=>ra(Le,Se===Le)),qe("joystick").hidden=Se!=="walk"),C!==fe&&(fe=C,Array.from(qe("views").children).forEach((Le,Ee)=>Le.setAttribute("aria-pressed",Ee===C))),$){Pe(null),lo("reticle",!0);return}let ne=!N&&!h.touring&&(r||Me||b)?b&&!Me?g.hover(b[0],b[1]):g.hover():null;Pe(Be&&ne?.kind!=="screen"?null:ne),lo("reticle",!Me&&!(r&&Se==="walk")),lo("stand",!Be||N);let oe=Be?N?h.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(Se==="free"?"Drag to look":Me?"ESC Cursor":"Click room to look"):Se==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":Me?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";oe!==O&&(qe("keys").textContent=O=oe)}function Pe(de){let Q=b&&de?"pointer":"";qe("room").style.cursor!==Q&&(qe("room").style.cursor=Q);let V=de?.eye?"Sit on "+de.label.split(" \xB7 ").at(-1):de?.label??"",Y=qe(r?"interact":"action");if(V!==B&&(B=V,Y.hidden=!V,Y.textContent=r?V.replace(" \xB7 F Inspect"," \xB7 Hold to inspect"):(V.includes("F Inspect")?"Click \xB7 ":"Click / F \xB7 ")+V),!V||r)return;let le=b?.[0]??innerWidth/2,ee=b?.[1]??innerHeight/2,Se=Y.offsetWidth/2+4;Y.style.left=Math.max(Se,Math.min(innerWidth-Se,le))+"px",Y.style.top=ee+(ee>innerHeight-55?-42:18)+"px"}return{notice:sa,connect:G,sync:Ae,update:o.update,setTime:o.set,slider:o.slider,clearFocus(){b=null,d.hide(),Pe(null),m(!1)}}}function dm(i,e,t,n){let r=document.getElementById("joystick"),s=document.getElementById("nub"),a={x:0,z:0,reset:l};if(n){for(let h of["gesturestart","gesturechange","gestureend"])document.addEventListener(h,d=>d.preventDefault(),{passive:!1});for(let h of document.querySelectorAll("button:not(#playlist button,#octave button)"))h.onpointerup=d=>{d.pointerType==="touch"&&!d.isPrimary&&document.elementFromPoint(d.clientX,d.clientY)?.closest("button")===h&&h.click()}}let o=null,c=null;function l(){o=null,c=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform="")}function u(h,d,g,b){!r||!s||(r.classList.add("active"),r.style.transform=`translate3d(${h-r.offsetWidth/2}px,${d-r.offsetHeight/2}px,0)`,s.style.transform=`translate3d(${g}px,${b}px,0)`)}i.addEventListener("pointerdown",h=>{if(h.pointerType!=="touch")return;let d=i.getBoundingClientRect(),g=Math.min(d.width,d.height),b=h.clientX-d.left<d.width*.5;if(b&&e.mode!=="free"&&!o){let m=Math.max(40,Math.min(78,g*.14));o={id:h.pointerId,x:h.clientX,y:h.clientY,startX:h.clientX,startY:h.clientY,time:h.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(h.pointerId),r.style.setProperty("--diameter",2*m+"px"),u(o.x,o.y,0,0),h.preventDefault();return}(!b||e.mode==="free")&&!c&&(c={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,g)},i.setPointerCapture(h.pointerId),h.preventDefault())}),i.addEventListener("pointermove",h=>{if(o&&h.pointerId===o.id){let d=h.clientX-o.x,g=h.clientY-o.y,b=Math.hypot(d,g);o.distanceMoved+=Math.hypot(h.clientX-o.startX,h.clientY-o.startY),o.startX=h.clientX,o.startY=h.clientY;let m=Math.min(1,Math.max(0,(b/o.radius-.085)/.915)),p=d/(b||1),x=g/(b||1);a.x=m*p,a.z=m*x,b>o.radius&&(o.x=h.clientX-p*o.radius,o.y=h.clientY-x*o.radius);let v=Math.min(b,o.radius);u(o.x,o.y,p*v,x*v);return}if(c&&h.pointerId===c.id){let d=h.clientX-c.x,g=h.clientY-c.y;c.x=h.clientX,c.y=h.clientY,c.distanceMoved+=Math.hypot(d,g),Math.abs(d)<=160&&Math.abs(g)<=160&&(d||g)&&e.turn(d*c.scale,g*c.scale)}});function f(h){if(o&&h.pointerId===o.id){let d=h.type==="pointerup"&&o.distanceMoved<12&&h.timeStamp-o.time>=460,g=h.type==="pointerup"&&o.distanceMoved<12&&h.timeStamp-o.time<300;if(o=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform=""),t&&(g||d)){let b=t.pick(h.clientX,h.clientY);(g||b?.kind==="egg")&&t.activate(b,!1,d)}return}if(c&&h.pointerId===c.id){let d=h.type==="pointerup"&&c.distanceMoved<12&&h.timeStamp-c.time>=460,g=h.type==="pointerup"&&c.distanceMoved<12&&h.timeStamp-c.time<300;if(c=null,t&&(g||d)){let b=t.pick(h.clientX,h.clientY);(g||b?.kind==="egg")&&t.activate(b,!1,d)}}}return i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),i.addEventListener("lostpointercapture",h=>{(o?.id===h.pointerId||c?.id===h.pointerId)&&f(h)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),a}var aa=i=>document.getElementById(i);function os(i){aa("progress").textContent="Loading NYC Apartment... "+i+"%",aa("bar").style.width=i+"%"}os(5);var it=await(await fetch("./showcase_manifest.json?v=32")).json(),bi=document.querySelector("canvas"),yi=new Or,Et=new Wt(68,1,.1,115),Vt=Zp(bi,Et,it);bi.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});bi.addEventListener("webglcontextrestored",()=>location.reload());var as=new Gr(16774109,14,14,.46,.65);as.visible=!1;as.target.position.z=-1;Et.add(as,as.target);yi.add(Et);yi.matrixAutoUpdate=!1;tp(it,"assets/audio/");var _i=new Map,si=lm(it,_i,Vt.isTouchDevice);it.audio.ambienceVolume!=null&&si.setAmbienceVolume(it.audio.ambienceVolume);var Tr=fm(it,Vt,si,as);Tr.sync(si.musicState());os(15);it.exterior=Fp({isTouch:Vt.isTouchDevice});yi.add(it.exterior.group);var Li=await em(yi,Vt,it,_i),fo=Tr.slider,Vh=Li.fixtures.xmas,Bh={},$x=Object.values(Li.fixtures);function Qx(i){return i.override===0}it.getLightState=()=>(Bh.tree=(Vh.override??Vh.power.value)>=.1,Bh.mode=+fo.value<.25?0:+fo.value<.75?1:$x.every(Qx)?3:2,Bh);var rs,uo;function _m(){return{position:Et.position.clone(),rotation:Et.quaternion.clone(),near:Et.near}}var xi=Ip({scene:yi,camera:Et,gl:Vt.gl,cfg:it,sound:si,onTvModeChange:Vt.setTvOn,onFocusChange(i){rs={start:i?_m():uo,near:i?null:Et.near,elapsed:0},Di.keys.clear(),gl.reset(),Tr.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||bi.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){Vh.override=t?1:0;return}Tr.setTime(e),!n&&e===1&&Object.values(Li.fixtures).forEach(r=>r.override=0)}});addEventListener("pagehide",i=>{i.persisted||(xi.dispose(),Vt.disposePanels(),it.exterior.dispose())});var Gh,nr=new Set,Mm=new Map,Di=rm(bi,Et,it,_i,si.onStep,si.onInteract,nr),Ar=cm(bi,yi,Et,it,_i,Li,Di,si,nr,xi);Tr.connect(Di,Ar,Li,xi);var gl=dm(bi,Di,Ar,Vt.isTouchDevice),dl=it.eggs=ip({camera:Et,audio:si,lights:Li,screens:xi,player:Di,input:gl,toast:Tr.notice,manifest:it.eggProps,piano:it.props.find(i=>i.kind==="piano"),keyPositions:it.eggKeys,invalidate:Ar.invalidateMotion,setFov:Di.setFov,shadows:i=>{i?ho=!0:Vt.gl.shadowMap.needsUpdate=!0}});dl.controls(null,()=>xi.isFocused()||document.querySelector("dialog[open]")||document.body.classList.contains("piano"));Jc.setURLModifier(i=>i.startsWith("assets/nyc_")&&!i.includes("?")?i+"?v=32":i);var Pn=sp(it,_i);it.openDoor=i=>_i.get(i)?.value>.005;var vi=qp(it,Vt,Et,Ar,Pn);async function Sm(i){let{scene:e,parser:t}=await vi.low[it.rooms.indexOf(i)];return vi.low[it.rooms.indexOf(i)]=null,vi.bind(i.id,e),i.id==="nyc_living_room"&&it.hallEggs&&await vi.mountHall(e),i===bl&&os(50),await Li.patch(i,e,t),e.traverse(n=>{n.updateMatrix(),n.matrixAutoUpdate=!1}),dl.bind(i.id,e),await Vt.compile(e,yi),e}async function wm(i){let e=await(vl.get(i)??Sm(i));Mm.set(i.id,e),yi.add(e),xi.bindRoom(i.id,e),await Ar.register(i.id,e),vi.batch(i.id,e,_i),Pn.bind(i.id,e),i===bl&&(e.traverse(n=>{n.userData.surrounds&&(Gh=n)}),yi.attach(Gh)),nr.add(i.id);let t=it.rooms.indexOf(i);aa("views").children[t?t+1:0].disabled=!1,t||(aa("views").children[1].disabled=!1),Vt.gl.shadowMap.needsUpdate=!0}var[bl,...pm]=it.rooms;os(25);var vl=new Map;if(!Vt.isTouchDevice)for(let i of it.rooms)vl.set(i,Sm(i));await wm(bl);vl.delete(bl);var ey=vi.entry();os(90);var ho=!1,zh=0,mm;function po(i){Tr.update(i);let e=+fo.value;mm!==e&&(si.onTimeChange(e),mm=e),Li.update(e,i);let t=Ar.update(i);if(zh+=i,ho||=t,ho&&zh>=.1&&(Vt.gl.shadowMap.needsUpdate=!0,zh=0,ho=!1),!dl.inspect.active&&!xi.isFocused()&&!document.querySelector("dialog[open]")&&Di.update(i,gl),dl.update(i),xi.update(i,e),rs?.start){let n=rs.start;rs.elapsed+=i;let r=Ue.smoothstep(rs.elapsed,0,.32);Et.position.lerp(n.position,1-r),Et.quaternion.slerp(n.rotation,1-r),Et.near=Ue.lerp(n.near,rs.near??Et.near,r),Et.updateProjectionMatrix(),Et.updateMatrixWorld(),r===1&&(rs=null)}xi.isFocused()&&(uo??=_m(),uo.position.copy(Et.position),uo.rotation.copy(Et.quaternion),uo.near=Et.near),si.update(Et),Tr.sync(si.musicState())}var pl=location.search==="?qa",ty=Array.from({length:1<<it.rooms.length},(i,e)=>new Set(it.rooms.filter(t=>e&Pn.bits.get(t.id)).map(t=>t.id))),Hh=Object.values(Li.fixtures),gm=new Float64Array(Hh.length),bm=new Float64Array(Pn.doors.length),Wh=0,vm,xm,ym,qh,Xh;it.reflectionState=0;function ny(){let i=+fo.value,e=vm!==as.visible||xm!==i||ym!==nr.size;vm=as.visible,xm=i,ym=nr.size;for(let t=0;t<Hh.length;t++){let n=Math.round(Hh[t].power.value*1e4);gm[t]!==n&&(e=!0,gm[t]=n)}for(let t=0;t<Pn.doors.length;t++){let n=Math.round(_i.get(Pn.doors[t].id).value*1e4);bm[t]!==n&&(e=!0,bm[t]=n)}e&&it.reflectionState++}function ml(i,e,t=!0){Gh.visible=t;for(let n=0;n<it.rooms.length;n++){let r=Mm.get(it.rooms[n].id);r&&(r.visible=!!(i&1<<n))}for(let n of _i.values()){let r=n.p;n.group.visible=!!(i&Pn.bits.get(r.room))||!!(r.rooms&&(t||i&Pn.bits.get(r.rooms[1])))}it.exterior.group.visible=e}function iy(){Pn.restoreMirror(),ml(Wh,qh,Xh)}it.reveal=Pn.reveal;it.mirrorLOD=vi;it.reflectRooms=(i,e,t)=>{let n=Pn.mask(i,e,t);return ml(n,!1),Pn.mirror(n,e,t),iy};function ss(){let i=Di.seat?.room??gi(it,Et.position)?.id??Pn.closest(Et.position);Et.updateMatrixWorld();let e=Pn.mask(Et,i);vi.select(i,e),it.visibleRooms=ty[e],qh=Pn.exterior(e,Et,i),Xh=Pn.surrounds(e),ml(e,qh,Xh),xi.paintVisible(),Wh!==e&&!ho&&(Vt.gl.shadowMap.needsUpdate=!0),Wh=e,ny();let t=Vt.gl.toneMappingExposure;Vt.gl.toneMappingExposure=t*Vt.settings.exposureScale.value;try{Vt.render(yi,i)}finally{Vt.gl.toneMappingExposure=t,ml(-1,!0)}}var fl=performance.now();function Tm(i){!pl&&nr.size===it.rooms.length&&Vt.monitor(i-fl),po(Math.min(.08,(i-fl)/1e3)),fl=i,!pl&&!document.hidden&&nr.size===it.rooms.length&&ss(),requestAnimationFrame(Tm)}Tm(fl);pl&&(ss(),window.entryCheck={cfg:it,player:Di,resident:nr,parts:_i,actions:Ar,update:po,draw:ss});for(let[i,e]of pm.entries())await wm(e),vl.delete(e),os(90+Math.round(10*(i+1)/pm.length));await ey;po(0);ss();os(100);aa("loader").remove();aa("nowPlaying").hidden=!1;it.streamReady=!0;window.demo={lodState:vi.state,lodPasses:vi.passes};vi.stream();pl&&(po(0),ss(),window.demo={...window.demo,cfg:it,scene:yi,camera:Et,screens:xi,view:Vt,resident:nr,player:Di,parts:_i,lights:Li,actions:Ar,sound:si,slider:fo,update:po,draw:ss,input:gl,luminance(){ss();let i=Vt.gl.getContext(),e=new Uint8Array(bi.width*bi.height*4);i.readPixels(0,0,bi.width,bi.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
