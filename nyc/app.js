var Df=0,su=1,Lf=2;var au=1,rc=2,Ci=3,gn=0,bn=1,Nt=2,dn=0,Dr=1,Wr=2,ou=3,cu=4,sc=5,Yn=100,Ff=101,Uf=102,Nf=103,kf=104,qr=200,Of=201,Bf=202,zf=203,Vo=204,Go=205,Ha=206,Vf=207,Wa=208,Gf=209,Hf=210,Wf=211,qf=212,Xf=213,jf=214,ac=0,oc=1,cc=2,Lr=3,lc=4,uc=5,hc=6,fc=7,lu=0,Yf=1,Kf=2,Zi=0,Jf=1,Zf=2,$f=3,Qf=4,ed=5,dc=6,td=7,jl="attached",nd="detached",uu=300,Xr=301,jr=302,pc=303,mc=304,qa=306,hn=1e3,ii=1001,Ts=1002,en=1003,gc=1004;var Yr=1005;var St=1006,Bs=1007;var jt=1008;var Kn=1009,hu=1010,fu=1011,zs=1012,bc=1013,pr=1014,pn=1015,Xt=1016,vc=1017,xc=1018,mr=1020,du=35902,pu=35899,mu=1021,gu=1022,Fn=1023,As=1026,gr=1027,br=1028,yc=1029,Xa=1030,_c=1031;var Mc=1033,ja=33776,Ya=33777,Ka=33778,Ja=33779,Sc=35840,wc=35841,Tc=35842,Ac=35843,Ec=36196,Rc=37492,Cc=37496,Pc=37808,Ic=37809,Dc=37810,Lc=37811,Fc=37812,Uc=37813,Nc=37814,kc=37815,Oc=37816,Bc=37817,zc=37818,Vc=37819,Gc=37820,Hc=37821,Vs=36492,Wc=36494,qc=36495,Xc=36283,jc=36284,Yc=36285,Kc=36286;var Fr=2300,Ur=2301,zo=2302,Yl=2400,Kl=2401,Jl=2402,id=2500;var bu=0,Za=1,Gs=2,rd=3200,sd=3201;var Jc=0,ad=1,$i="",Ft="srgb",an="srgb-linear",xa="linear",wt="srgb";var Ir=7680;var Zl=519,od=512,cd=513,ld=514,vu=515,ud=516,hd=517,fd=518,dd=519,Ho=35044;var xu="300 es",fi=2e3,ya=2001;var Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,ba=Math.PI/180,Nr=180/Math.PI;function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function Rm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Cm(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function Pm(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function Im(i,e=1){return e-Math.abs(yu(i,e*2)-e)}function Dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Um(i,e){return i+Math.random()*(e-i)}function Nm(i){return i*(.5-Math.random())}function km(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(i){return i*ba}function Bm(i){return i*Nr}function zm(i){return(i&i-1)===0&&i!==0}function Vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke={DEG2RAD:ba,RAD2DEG:Nr,generateUUID:di,clamp:ct,euclideanModulo:yu,mapLinear:Rm,inverseLerp:Cm,lerp:va,damp:Pm,pingpong:Im,smoothstep:Dm,smootherstep:Lm,randInt:Fm,randFloat:Um,randFloatSpread:Nm,seededRandom:km,degToRad:Om,radToDeg:Bm,isPowerOfTwo:zm,ceilPowerOfTwo:Vm,floorPowerOfTwo:Gm,setQuaternionFromProperEuler:Hm,normalize:Mt,denormalize:hi},et=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==u||l!==d||h!==g){let m=1-o,p=c*u+l*d+h*g+f*v,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let M=Math.sqrt(b),C=Math.atan2(M,p*x);m=Math.sin(m*C)/M,o=Math.sin(o*C)/M}let y=o*x;if(c=c*m+u*y,l=l*m+d*y,h=h*m+g*y,f=f*m+v*y,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[a],u=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*f+c*d-l*u,e[t+1]=c*g+h*u+l*f-o*d,e[t+2]=l*g+h*d+o*u-c*f,e[t+3]=h*g-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),f=o(s/2),u=c(n/2),d=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-s*f,this.z=r+c*f+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new H,Yh=new Pt,rt=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],x=r[1],b=r[4],y=r[7],M=r[2],C=r[5],_=r[8];return s[0]=a*v+o*x+c*M,s[3]=a*m+o*b+c*C,s[6]=a*p+o*y+c*_,s[1]=l*v+h*x+f*M,s[4]=l*m+h*b+f*C,s[7]=l*p+h*y+f*_,s[2]=u*v+d*x+g*M,s[5]=u*m+d*b+g*C,s[8]=u*p+d*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*s,d=l*s-a*c,g=t*f+n*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*l-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new rt;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=Es("canvas");return i.style.display="block",i}var Kh={};function Rs(i){i in Kh||(Kh[i]=!0,console.warn(i))}function md(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Jh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=ws(r.r),r.g=ws(r.g),r.b=ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?xa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var dt=Wm();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Es("canvas")),us.width=e.width,us.height=e.height;let r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qm=0,Cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ml(r[a].image)):s.push(Ml(r[a]))}else s=Ml(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xm=0,Sl=new H,tn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,r=ii,s=St,a=jt,o=Fn,c=Kn,l=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=di(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=uu;tn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,M=(p+1)/2,C=(h+u)/4,_=(f+v)/4,R=(g+m)/4;return b>y&&b>M?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=_/n):y>M?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=C/r,s=R/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=_/s,r=R/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new tn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ps=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ut=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(s,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),bo.subVectors(this.max,la),hs.subVectors(e.a,la),fs.subVectors(e.b,la),ds.subVectors(e.c,la),ir.subVectors(fs,hs),rr.subVectors(ds,fs),Er.subVectors(hs,ds);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Er.z,Er.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Er.z,0,-Er.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Er.y,Er.x,0];return!wl(t,hs,fs,ds,bo)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,hs,fs,ds,bo))?!1:(vo.crossVectors(ir,rr),t=[vo.x,vo.y,vo.z],wl(t,hs,fs,ds,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new H,new H,new H,new H,new H,new H,new H,new H],ci=new H,go=new ut,hs=new H,fs=new H,ds=new H,ir=new H,rr=new H,Er=new H,la=new H,bo=new H,vo=new H,Rr=new H;function wl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Rr.fromArray(i,s);let o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),c=e.dot(Rr),l=t.dot(Rr),h=n.dot(Rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jm=new ut,ua=new H,Tl=new H,Sn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ua,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Tl)),this.expandByPoint(ua.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ni=new H,Al=new H,xo=new H,sr=new H,El=new H,yo=new H,Rl=new H,wi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Al.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(Al);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xo),o=sr.dot(this.direction),c=-sr.dot(xo),l=sr.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*c-o,u=a*o-c,g=s*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Al).addScaledVector(xo,u),d}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),r=Ni.dot(Ni)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,r,s){El.subVectors(t,e),yo.subVectors(n,e),Rl.crossVectors(El,yo);let a=this.direction.dot(Rl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sr.subVectors(this.origin,e);let c=o*this.direction.dot(yo.crossVectors(sr,yo));if(c<0)return null;let l=o*this.direction.dot(El.cross(sr));if(l<0||c+l>a)return null;let h=-o*sr.dot(Rl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,r,s,a,o,c,l,h,f,u,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,f,u,d,g,v,m)}set(e,t,n,r,s,a,o,c,l,h,f,u,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,g=l*h,v=l*f;t[0]=u+v*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,g=l*h,v=l*f;t[0]=u-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=c*h,t[4]=g*l-d,t[8]=u*l+v,t[1]=c*f,t[5]=v*l+u,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ym,e,Km)}lookAt(e,t,n){let r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ar.crossVectors(n,Xn),ar.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ar.crossVectors(n,Xn)),ar.normalize(),_o.crossVectors(Xn,ar),r[0]=ar.x,r[4]=_o.x,r[8]=Xn.x,r[1]=ar.y,r[5]=_o.y,r[9]=Xn.y,r[2]=ar.z,r[6]=_o.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],b=n[7],y=n[11],M=n[15],C=r[0],_=r[4],R=r[8],S=r[12],w=r[1],A=r[5],I=r[9],U=r[13],E=r[2],j=r[6],W=r[10],L=r[14],k=r[3],N=r[7],O=r[11],X=r[15];return s[0]=a*C+o*w+c*E+l*k,s[4]=a*_+o*A+c*j+l*N,s[8]=a*R+o*I+c*W+l*O,s[12]=a*S+o*U+c*L+l*X,s[1]=h*C+f*w+u*E+d*k,s[5]=h*_+f*A+u*j+d*N,s[9]=h*R+f*I+u*W+d*O,s[13]=h*S+f*U+u*L+d*X,s[2]=g*C+v*w+m*E+p*k,s[6]=g*_+v*A+m*j+p*N,s[10]=g*R+v*I+m*W+p*O,s[14]=g*S+v*U+m*L+p*X,s[3]=x*C+b*w+y*E+M*k,s[7]=x*_+b*A+y*j+M*N,s[11]=x*R+b*I+y*W+M*O,s[15]=x*S+b*U+y*L+M*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*o*u+n*l*u+r*o*d-n*c*d)+v*(+t*c*d-t*l*u+s*a*u-r*a*d+r*l*h-s*c*h)+m*(+t*l*f-t*o*d-s*a*f+n*a*d+s*o*h-n*l*h)+p*(-r*o*h-t*c*f+t*o*u+r*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=f*m*l-v*u*l+v*c*d-o*m*d-f*c*p+o*u*p,b=g*u*l-h*m*l-g*c*d+a*m*d+h*c*p-a*u*p,y=h*v*l-g*f*l+g*o*d-a*v*d-h*o*p+a*f*p,M=g*f*c-h*v*c-g*o*u+a*v*u+h*o*m-a*f*m,C=t*x+n*b+r*y+s*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/C;return e[0]=x*_,e[1]=(v*u*s-f*m*s-v*r*d+n*m*d+f*r*p-n*u*p)*_,e[2]=(o*m*s-v*c*s+v*r*l-n*m*l-o*r*p+n*c*p)*_,e[3]=(f*c*s-o*u*s-f*r*l+n*u*l+o*r*d-n*c*d)*_,e[4]=b*_,e[5]=(h*m*s-g*u*s+g*r*d-t*m*d-h*r*p+t*u*p)*_,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*_,e[7]=(a*u*s-h*c*s+h*r*l-t*u*l-a*r*d+t*c*d)*_,e[8]=y*_,e[9]=(g*f*s-h*v*s-g*n*d+t*v*d+h*n*p-t*f*p)*_,e[10]=(a*v*s-g*o*s+g*n*l-t*v*l-a*n*p+t*o*p)*_,e[11]=(h*o*s-a*f*s-h*n*l+t*f*l+a*n*d-t*o*d)*_,e[12]=M*_,e[13]=(h*v*r-g*f*r+g*n*u-t*v*u-h*n*m+t*f*m)*_,e[14]=(g*o*r-a*v*r-g*n*c+t*v*c+a*n*m-t*o*m)*_,e[15]=(a*f*r-h*o*r+h*n*c-t*f*c-a*n*u+t*o*u)*_,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,f=o+o,u=s*l,d=s*h,g=s*f,v=a*h,m=a*f,p=o*f,x=c*l,b=c*h,y=c*f,M=n.x,C=n.y,_=n.z;return r[0]=(1-(v+p))*M,r[1]=(d+y)*M,r[2]=(g-b)*M,r[3]=0,r[4]=(d-y)*C,r[5]=(1-(u+p))*C,r[6]=(m+x)*C,r[7]=0,r[8]=(g+b)*_,r[9]=(m-x)*_,r[10]=(1-(u+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ps.set(r[0],r[1],r[2]).length(),a=ps.set(r[4],r[5],r[6]).length(),o=ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);let l=1/s,h=1/a,f=1/o;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=fi,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===fi)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ya)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=fi,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),d=-(n+r)/(n-r),g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===fi)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===ya)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new H,li=new je,Ym=new H(0,0,0),Km=new H(1,1,1),ar=new H,_o=new H,Xn=new H,$h=new je,Qh=new Pt,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jm=0,ef=new H,ms=new Pt,ki=new je,Mo=new H,ha=new H,Zm=new H,$m=new Pt,tf=new H(1,0,0),nf=new H(0,1,0),rf=new H(0,0,1),sf={type:"added"},Qm={type:"removed"},gs={type:"childadded",child:null},Cl={type:"childremoved",child:null},Vt=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new wn,n=new Pt,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new rt}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ha,Mo,this.up):ki.lookAt(Mo,ha,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(ki),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,Zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new H(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new H,Oi=new H,Pl=new H,Bi=new H,bs=new H,vs=new H,af=new H,Il=new H,Dl=new H,Ll=new H,Fl=new xt,Ul=new xt,Nl=new xt,Mi=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),Oi.subVectors(n,t),Pl.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Oi),c=ui.dot(Pl),l=Oi.dot(Oi),h=Oi.dot(Pl),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Fl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Fl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Ul,s.y),a.addScaledVector(Nl,s.z),a}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),Oi.subVectors(e,t),ui.cross(Oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ui.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;bs.subVectors(r,n),vs.subVectors(s,n),Il.subVectors(e,n);let c=bs.dot(Il),l=vs.dot(Il);if(c<=0&&l<=0)return t.copy(n);Dl.subVectors(e,r);let h=bs.dot(Dl),f=vs.dot(Dl);if(h>=0&&f<=h)return t.copy(r);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(bs,a);Ll.subVectors(e,s);let d=bs.dot(Ll),g=vs.dot(Ll);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(vs,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return af.subVectors(s,r),o=(f-h)/(f-h+(d-g)),t.copy(r).addScaledVector(af,o);let p=1/(m+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(bs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},So={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=yu(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=kl(a,s,e+1/3),this.g=kl(a,s,e),this.b=kl(a,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return dt.workingToColorSpace(Mn.copy(this),e),Math.round(ct(Mn.r*255,0,255))*65536+Math.round(ct(Mn.g*255,0,255))*256+Math.round(ct(Mn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,s=Mn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Ft){dt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(So);let n=va(or.h,So.h,t),r=va(or.s,So.s,t),s=va(or.l,So.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ve;Ve.NAMES=gd;var e0=0,Ln=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Dr,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Go,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vi=t0();function t0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function n0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ct(i,-65504,65504),Vi.floatView[0]=i;let e=Vi.uint32View[0],t=e>>23&511;return Vi.baseTable[t]+((e&8388607)>>Vi.shiftTable[t])}function i0(i){let e=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[e]+(i&1023)]+Vi.exponentTable[e],Vi.floatView[0]}var lr=class{static toHalfFloat(e){return n0(e)}static fromHalfFloat(e){return i0(e)}},Qt=new H,wo=new et,r0=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ho,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ho&&(e.usage=this.usage),e}};var Ma=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},s0=0,ti=new je,Ol=new Vt,xs=new H,jn=new ut,fa=new ut,un=new H,qt=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Sa:Ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(jn.min,fa.min),jn.expandByPoint(un),un.addVectors(jn.max,fa.max),jn.expandByPoint(un)):(jn.expandByPoint(fa.min),jn.expandByPoint(fa.max))}jn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)un.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(e,l),un.add(xs)),r=Math.max(r,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new H,c[R]=new H;let l=new H,h=new H,f=new H,u=new et,d=new et,g=new et,v=new H,m=new H;function p(R,S,w){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,w),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(A),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),o[R].add(v),o[S].add(v),o[w].add(v),c[R].add(m),c[S].add(m),c[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,S=x.length;R<S;++R){let w=x[R],A=w.start,I=w.count;for(let U=A,E=A+I;U<E;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new H,y=new H,M=new H,C=new H;function _(R){M.fromBufferAttribute(r,R),C.copy(M);let S=o[R];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(C,S);let A=y.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,A)}for(let R=0,S=x.length;R<S;++R){let w=x[R],A=w.start,I=w.count;for(let U=A,E=A+I;U<E;U+=3)_(e.getX(U+0)),_(e.getX(U+1)),_(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let r=new H,s=new H,a=new H,o=new H,c=new H,l=new H,h=new H,f=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new At(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new je,Cr=new wi,To=new Sn,cf=new H,Ao=new H,Eo=new H,Ro=new H,Bl=new H,Co=new H,lf=new H,Po=new H,gt=class extends Vt{constructor(e=new qt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],f=s[c];h!==0&&(Bl.fromBufferAttribute(f,e),a?Co.addScaledVector(Bl,h):Co.addScaledVector(Bl.sub(t),h))}t.add(Co)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(To.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(To,cf)===null||Cr.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(of.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,M=b;y<M;y+=3){let C=o.getX(y),_=o.getX(y+1),R=o.getX(y+2);r=Io(this,p,e,n,l,h,f,C,_,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Io(this,a,e,n,l,h,f,x,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,M=b;y<M;y+=3){let C=y,_=y+1,R=y+2;r=Io(this,p,e,n,l,h,f,C,_,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,b=m+1,y=m+2;r=Io(this,a,e,n,l,h,f,x,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function a0(i,e,t,n,r,s,a,o){let c;if(e.side===bn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===gn,o),c===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Po);return l<t.near||l>t.far?null:{distance:l,point:Po.clone(),object:i}}function Io(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Ao),i.getVertexPosition(c,Eo),i.getVertexPosition(l,Ro);let h=a0(i,e,t,n,Ao,Eo,Ro,lf);if(h){let f=new H;Mi.getBarycoord(lf,Ao,Eo,Ro,f),r&&(h.uv=Mi.getInterpolatedAttribute(r,o,c,l,f,new et)),s&&(h.uv1=Mi.getInterpolatedAttribute(s,o,c,l,f,new et)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,c,l,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};Mi.getNormal(Ao,Eo,Ro,u.normal),h.face=u,h.barycoord=f}return h}var pi=class i extends qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function g(v,m,p,x,b,y,M,C,_,R,S){let w=y/_,A=M/R,I=y/2,U=M/2,E=C/2,j=_+1,W=R+1,L=0,k=0,N=new H;for(let O=0;O<W;O++){let X=O*A-U;for(let ae=0;ae<j;ae++){let Ee=ae*w-I;N[v]=Ee*x,N[m]=X*b,N[p]=E,l.push(N.x,N.y,N.z),N[v]=0,N[m]=0,N[p]=C>0?1:-1,h.push(N.x,N.y,N.z),f.push(ae/_),f.push(1-O/R),L+=1}}for(let O=0;O<R;O++)for(let X=0;X<_;X++){let ae=u+X+j*O,Ee=u+X+j*(O+1),Re=u+(X+1)+j*(O+1),ge=u+(X+1)+j*O;c.push(ae,Ee,ge),c.push(Ee,Re,ge),k+=6}o.addGroup(d,k,S),d+=k,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Kr(i[t]);for(let r in n)e[r]=n[r]}return e}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var vr={clone:Kr,merge:En},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wa=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new H,uf=new et,hf=new et,Wt=class extends wa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,uf,hf),t.subVectors(hf,uf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,_s=1,Xo=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(ys,_s,e,t);r.layers=this.layers,this.add(r);let s=new Wt(ys,_s,e,t);s.layers=this.layers,this.add(s);let a=new Wt(ys,_s,e,t);a.layers=this.layers,this.add(a);let o=new Wt(ys,_s,e,t);o.layers=this.layers,this.add(o);let c=new Wt(ys,_s,e,t);c.layers=this.layers,this.add(c);let l=new Wt(ys,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends tn{constructor(e=[],t=Xr,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jo=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pi(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:dn});s.uniforms.tEquirect.value=t;let a=new gt(r,s),o=t.minFilter;return t.minFilter===jt&&(t.minFilter=St),new Xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},mn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kr=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ho,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new H,hr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ff=new H,df=new xt,pf=new xt,h0=new H,mf=new je,Do=new H,zl=new Sn,gf=new je,Vl=new wi,Aa=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jl,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ut),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(r),e.ray.intersectsSphere(zl)!==!1&&(gf.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&Vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;df.fromBufferAttribute(r.attributes.skinIndex,e),pf.fromBufferAttribute(r.attributes.skinWeight,e),ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=pf.getComponent(s);if(a!==0){let o=df.getComponent(s);mf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(h0.copy(ff).applyMatrix4(mf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},On=class extends tn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=en,h=en,f,u){super(null,a,o,c,l,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new je,f0=new je,Ea=class i{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:f0;bf.multiplyMatrices(o,t[s]),bf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new On(t,e,e,Fn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Ls),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},fr=class extends At{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new je,vf=new je,Lo=[],xf=new ut,d0=new je,da=new gt,pa=new Sn,Wi=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,d0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),xf.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),pa.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),vf.multiplyMatrices(n,Ms),da.matrixWorld=vf,da.raycast(e,Lo);for(let a=0,o=Lo.length;a<o;a++){let c=Lo[a];c.instanceId=s,c.object=this,t.push(c)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new On(new Float32Array(r*this.count),r,this.count,br,pn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new H,p0=new H,m0=new rt,ni=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gl.subVectors(n,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m0.getNormalMatrix(e),r=this.coplanarPoint(Gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pr=new Sn,g0=new et(.5,.5),Fo=new H,Bn=class{constructor(e=new ni,t=new ni,n=new ni,r=new ni,s=new ni,a=new ni){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],x=s[12],b=s[13],y=s[14],M=s[15];if(r[0].setComponents(l-a,d-h,p-g,M-x).normalize(),r[1].setComponents(l+a,d+h,p+g,M+x).normalize(),r[2].setComponents(l+o,d+f,p+v,M+b).normalize(),r[3].setComponents(l-o,d-f,p-v,M-b).normalize(),n)r[4].setComponents(c,u,m,y).normalize(),r[5].setComponents(l-c,d-u,p-m,M-y).normalize();else if(r[4].setComponents(l-c,d-u,p-m,M-y).normalize(),t===fi)r[5].setComponents(l+c,d+u,p+m,M+y).normalize();else if(t===ya)r[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=g0.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fo.x=r.normal.x>0?e.max.x:e.min.x,Fo.y=r.normal.y>0?e.max.y:e.min.y,Fo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new H,Ko=new H,yf=new je,ma=new wi,Uo=new Sn,Hl=new H,_f=new H,Or=class extends Vt{constructor(e=new qt,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Yo.fromBufferAttribute(t,r-1),Ko.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Yo.distanceTo(Ko);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Uo.radius+=s,e.ray.intersectsSphere(Uo)===!1)return;yf.copy(r).invert(),ma.copy(e.ray).applyMatrix4(yf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=h.getX(v),x=h.getX(v+1),b=No(this,e,ma,c,p,x,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=No(this,e,ma,c,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=No(this,e,ma,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=No(this,e,ma,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function No(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Yo.fromBufferAttribute(o,r),Ko.fromBufferAttribute(o,s),t.distanceSqToSegment(Yo,Ko,Hl,_f)>n)return;Hl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:_f.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new H,Sf=new H,Ra=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mf.fromBufferAttribute(t,r),Sf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new je,$l=new wi,ko=new Sn,Oo=new H,Pa=class extends Vt{constructor(e=new qt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;wf.copy(r).invert(),$l.copy(e.ray).applyMatrix4(wf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let m=l.getX(g);Oo.fromBufferAttribute(f,m),Tf(Oo,m,c,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Oo.fromBufferAttribute(f,g),Tf(Oo,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Tf(i,e,t,n,r,s,a){let o=$l.distanceSqToPoint(i);if(o<t){let c=new H;$l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ia=class extends tn{constructor(e,t,n,r,s,a,o,c,l,h,f,u){super(null,a,o,c,l,h,r,s,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Da=class extends tn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends tn{constructor(e,t,n=pr,r,s,a,o=en,c=en,l,h=As,f=1){if(h!==As&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},La=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var dr=class i extends qt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function x(){let y=new H,M=new H,C=0,_=(t-e)/n;for(let R=0;R<=s;R++){let S=[],w=R/s,A=w*(t-e)+e;for(let I=0;I<=r;I++){let U=I/r,E=U*c+o,j=Math.sin(E),W=Math.cos(E);M.x=A*j,M.y=-w*n+m,M.z=A*W,f.push(M.x,M.y,M.z),y.set(j,_,W).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-w),S.push(g++)}v.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){let w=v[S][R],A=v[S+1][R],I=v[S+1][R+1],U=v[S][R+1];(e>0||S!==0)&&(h.push(w,A,U),C+=3),(t>0||S!==s-1)&&(h.push(A,I,U),C+=3)}l.addGroup(p,C,0),p+=C}function b(y){let M=g,C=new et,_=new H,R=0,S=y===!0?e:t,w=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,m*w,0),u.push(0,w,0),d.push(.5,.5),g++;let A=g;for(let I=0;I<=r;I++){let E=I/r*c+o,j=Math.cos(E),W=Math.sin(E);_.x=S*W,_.y=m*w,_.z=S*j,f.push(_.x,_.y,_.z),u.push(0,w,0),C.x=j*.5+.5,C.y=W*.5*w+.5,d.push(C.x,C.y),g++}for(let I=0;I<r;I++){let U=M+I,E=A+I;y===!0?h.push(E,E+1,U):h.push(E+1,E,U),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class i extends dr{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class i extends qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,f=e/o,u=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*u-a;for(let b=0;b<l;b++){let y=b*f-s;g.push(y,-x,0),v.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let b=x+l*p,y=x+l*(p+1),M=x+1+l*(p+1),C=x+1+l*p;d.push(b,y,C),d.push(y,M,C)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ns=class i extends qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new H,u=new H,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],b=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let C=M/t;f.x=-e*Math.cos(r+C*s)*Math.sin(a+b*o),f.y=e*Math.cos(a+b*o),f.z=e*Math.sin(r+C*s)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+y,1-b),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let b=h[p][x+1],y=h[p][x],M=h[p+1][x],C=h[p+1][x+1];(p!==0||a>0)&&d.push(b,y,C),(p!==n-1||c<Math.PI)&&d.push(y,M,C)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class i extends qt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new H,f=new H,u=new H;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,x=(r+1)*d+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mi=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Na=class extends Ln{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Jo=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function v0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Af(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function bd(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var qi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends qi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:s=e,o=2*t-n;break;case Jl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,c=2*n-t;break;case Jl:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let M=0;M!==o;++M)s[M]=p*a[h+M]+x*a[l+M]+b*a[c+M]+y*a[f+M];return s}},Qo=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*f+a[c+u]*h;return s}},ec=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ur:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&b0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ur;var Xi=class extends zn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Fr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName="color";var Ti=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Ti.prototype.ValueTypeName="number";var tc=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ai=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends zn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Ei.prototype.ValueTypeName="vector";var Oa=class{constructor(e="",t=-1,n=[],r=id){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(y0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(zn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=v0(c);c=Af(c,1,h),l=Af(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Ti(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let f=h[1],u=r[f];u||(r[f]=u=[]),u.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,g,v){if(d.length!==0){let m=[],p=[];bd(d,m,p,g),m.length!==0&&v.push(new f(u,m,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)d[u[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let x=0;x!==u[g].morphTargets.length;++x){let b=u[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}r.push(new Ti(".morphTargetInfluence["+v+"]",m,p))}c=d.length*a}else{let d=".bones["+t[f].name+"]";n(Ei,d+".position",u,"pos",r),n(Ai,d+".quaternion",u,"rot",r),n(Ei,d+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function x0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return ka;case"quaternion":return Ai;case"bool":case"boolean":return Xi;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function y0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x0(i.type);if(i.times===void 0){let t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nc=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zc=new nc,gi=class{constructor(e){this.manager=e!==void 0?e:Zc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},Ql=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Si.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:r});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=zi[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,v=0,m=new ReadableStream({start(p){x();function x(){f.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let C=0,_=h.length;C<_;C++){let R=h[C];R.onProgress&&R.onProgress(M)}p.enqueue(y),x()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Ql(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Si.add(`file:${e}`,l);let h=zi[e];delete zi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,ks=class extends gi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Ss.get(a);f===void 0&&(f=[],Ss.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=Es("img");function c(){h(),t&&t(this);let f=Ss.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ss.delete(this),s.manager.itemEnd(e)}function l(f){h(),r&&r(f),Si.remove(`image:${e}`);let u=Ss.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Ss.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Ba=class extends gi{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new On,o=new zr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:ii,a.wrapT=l.wrapT!==void 0?l.wrapT:ii,a.magFilter=l.magFilter!==void 0?l.magFilter:St,a.minFilter=l.minFilter!==void 0?l.minFilter:St,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=jt),l.mipmapCount===1&&(a.minFilter=St),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,r),a}},Ri=class extends gi{constructor(e){super(e)}load(e,t,n,r){let s=new tn,a=new ks(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Os=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Wl=new je,Ef=new H,Rf=new H,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=class extends za{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Nr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vr=class extends Os{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cf=new je,ga=new H,ql=new H,tu=class extends za{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),ql.copy(n.position),ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ql),n.updateMatrixWorld(),r.makeTranslation(-ga.x,-ga.y,-ga.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,n.coordinateSystem,n.reversedDepth)}},Yi=class extends Os{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ki=class extends wa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends za{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Va=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xl=new WeakMap,Ga=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(Xl.has(a)===!0)r&&r(Xl.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Xl.set(c,l),Si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ic=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Su="\\[\\]\\.:\\/",_0=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",M0="[^"+Su.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",wu),w0=/(WCOD+)?/.source.replace("WCOD",M0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),E0=new RegExp("^"+S0+w0+T0+A0+"$"),R0=["material","materials","bones","map"],iu=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(e){let t=E0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);R0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=iu;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var Pf=new je,Hr=class{constructor(e,t,n=0,r=1/0){this.ray=new wi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,n=[]){return ru(e,this,n,t),n.sort(If),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ru(e[r],this,n,t);return n.sort(If),n}};function If(i,e){return i.distance-e.distance}function ru(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)ru(s[a],e,t,!0)}}function Tu(i,e,t,n){let r=C0(n);switch(t){case mu:return i*e;case br:return i*e/r.components*r.byteLength;case yc:return i*e/r.components*r.byteLength;case Xa:return i*e*2/r.components*r.byteLength;case _c:return i*e*2/r.components*r.byteLength;case gu:return i*e*3/r.components*r.byteLength;case Fn:return i*e*4/r.components*r.byteLength;case Mc:return i*e*4/r.components*r.byteLength;case ja:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:case Ac:return Math.max(i,16)*Math.max(e,8)/4;case Sc:case Tc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vs:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(i){switch(i){case Kn:case hu:return{byteLength:1,components:1};case zs:case fu:case Xt:return{byteLength:2,components:1};case vc:case xc:return{byteLength:2,components:4};case pr:case bc:case pn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function I0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
\t
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,B1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,nb=`#define STANDARD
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
}`,ib=`#define TOON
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
}`,rb=`#define TOON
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
}`,sb=`uniform float size;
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,cb=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,ub=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:D0,alphahash_pars_fragment:L0,alphamap_fragment:F0,alphamap_pars_fragment:U0,alphatest_fragment:N0,alphatest_pars_fragment:k0,aomap_fragment:O0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:H0,bsdfs:W0,iridescence_fragment:q0,bumpmap_pars_fragment:X0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:J0,color_fragment:Z0,color_pars_fragment:$0,color_pars_vertex:Q0,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:rg,displacementmap_vertex:sg,emissivemap_fragment:ag,emissivemap_pars_fragment:og,colorspace_fragment:cg,colorspace_pars_fragment:lg,envmap_fragment:ug,envmap_common_pars_fragment:hg,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:bg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:yg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:Mg,lights_pars_begin:Sg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Dg,lights_fragment_end:Lg,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:kg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:zg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:qg,morphnormal_vertex:Xg,morphtarget_pars_vertex:jg,morphtarget_vertex:Yg,normal_fragment_begin:Kg,normal_fragment_maps:Jg,normal_pars_fragment:Zg,normal_pars_vertex:$g,normal_vertex:Qg,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:r1,opaque_fragment:s1,packing:a1,premultiplied_alpha_fragment:o1,project_vertex:c1,dithering_fragment:l1,dithering_pars_fragment:u1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:b1,skinning_pars_vertex:v1,skinning_vertex:x1,skinnormal_vertex:y1,specularmap_fragment:_1,specularmap_pars_fragment:M1,tonemapping_fragment:S1,tonemapping_pars_fragment:w1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:E1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:P1,background_vert:I1,background_frag:D1,backgroundCube_vert:L1,backgroundCube_frag:F1,cube_vert:U1,cube_frag:N1,depth_vert:k1,depth_frag:O1,distanceRGBA_vert:B1,distanceRGBA_frag:z1,equirect_vert:V1,equirect_frag:G1,linedashed_vert:H1,linedashed_frag:W1,meshbasic_vert:q1,meshbasic_frag:X1,meshlambert_vert:j1,meshlambert_frag:Y1,meshmatcap_vert:K1,meshmatcap_frag:J1,meshnormal_vert:Z1,meshnormal_frag:$1,meshphong_vert:Q1,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:rb,points_vert:sb,points_frag:ab,shadow_vert:ob,shadow_frag:cb,sprite_vert:lb,sprite_frag:ub},ze={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Pi={basic:{uniforms:En([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:En([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:En([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:En([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:En([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:En([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:En([ze.points,ze.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:En([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:En([ze.common,ze.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:En([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:En([ze.sprite,ze.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:En([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:En([ze.lights,ze.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Pi.physical={uniforms:En([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var $c={r:0,b:0,g:0},Jr=new wn,hb=new je;function fb(i,e,t,n,r,s,a){let o=new Ve(0),c=s===!0?0:1,l,h,f=null,u=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function v(b){let y=!1,M=g(b);M===null?p(o,c):M&&M.isColor&&(p(M,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===qa)?(h===void 0&&(h=new gt(new pi(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Kr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,_,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Jr.copy(y.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(Jr)),h.material.toneMapped=dt.getTransfer(M.colorSpace)!==wt,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new gt(new Tn(2,2),new bt({name:"BackgroundMaterial",uniforms:Kr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB($c,Mu(i)),n.buffers.color.setClear($c.r,$c.g,$c.b,y,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:v,addToRenderList:m,dispose:x}}function db(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(w,A,I,U,E){let j=!1,W=f(U,I,A);s!==W&&(s=W,l(s.object)),j=d(w,U,I,E),j&&g(w,U,I,E),E!==null&&e.update(E,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(w,A,I,U),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,A,I){let U=I.wireframe===!0,E=n[w.id];E===void 0&&(E={},n[w.id]=E);let j=E[A.id];j===void 0&&(j={},E[A.id]=j);let W=j[U];return W===void 0&&(W=u(c()),j[U]=W),W}function u(w){let A=[],I=[],U=[];for(let E=0;E<t;E++)A[E]=0,I[E]=0,U[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,A,I,U){let E=s.attributes,j=A.attributes,W=0,L=I.getAttributes();for(let k in L)if(L[k].location>=0){let O=E[k],X=j[k];if(X===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),O===void 0||O.attribute!==X||X&&O.data!==X.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(w,A,I,U){let E={},j=A.attributes,W=0,L=I.getAttributes();for(let k in L)if(L[k].location>=0){let O=j[k];O===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(O=w.instanceColor));let X={};X.attribute=O,O&&O.data&&(X.data=O.data),E[k]=X,W++}s.attributes=E,s.attributesNum=W,s.index=U}function v(){let w=s.newAttributes;for(let A=0,I=w.length;A<I;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){let I=s.newAttributes,U=s.enabledAttributes,E=s.attributeDivisors;I[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),E[w]!==A&&(i.vertexAttribDivisor(w,A),E[w]=A)}function x(){let w=s.newAttributes,A=s.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==w[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function b(w,A,I,U,E,j,W){W===!0?i.vertexAttribIPointer(w,A,I,E,j):i.vertexAttribPointer(w,A,I,U,E,j)}function y(w,A,I,U){v();let E=U.attributes,j=I.getAttributes(),W=A.defaultAttributeValues;for(let L in j){let k=j[L];if(k.location>=0){let N=E[L];if(N===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(N=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(N=w.instanceColor)),N!==void 0){let O=N.normalized,X=N.itemSize,ae=e.get(N);if(ae===void 0)continue;let Ee=ae.buffer,Re=ae.type,ge=ae.bytesPerElement,Q=Re===i.INT||Re===i.UNSIGNED_INT||N.gpuType===bc;if(N.isInterleavedBufferAttribute){let G=N.data,Y=G.stride,pe=N.offset;if(G.isInstancedInterleavedBuffer){for(let ee=0;ee<k.locationSize;ee++)p(k.location+ee,G.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ee=0;ee<k.locationSize;ee++)b(k.location+ee,X/k.locationSize,Re,O,Y*ge,(pe+X/k.locationSize*ee)*ge,Q)}else{if(N.isInstancedBufferAttribute){for(let G=0;G<k.locationSize;G++)p(k.location+G,N.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let G=0;G<k.locationSize;G++)m(k.location+G);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let G=0;G<k.locationSize;G++)b(k.location+G,X/k.locationSize,Re,O,X*ge,X/k.locationSize*G*ge,Q)}}else if(W!==void 0){let O=W[L];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(k.location,O);break;case 3:i.vertexAttrib3fv(k.location,O);break;case 4:i.vertexAttrib4fv(k.location,O);break;default:i.vertexAttrib1fv(k.location,O)}}}}x()}function M(){R();for(let w in n){let A=n[w];for(let I in A){let U=A[I];for(let E in U)h(U[E].object),delete U[E];delete A[I]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let I in A){let U=A[I];for(let E in U)h(U[E].object),delete U[E];delete A[I]}delete n[w.id]}function _(w){for(let A in n){let I=n[A];if(I[w.id]===void 0)continue;let U=I[w.id];for(let E in U)h(U[E].object),delete U[E];delete I[w.id]}}function R(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:C,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function pb(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Fn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let R=_===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==pn&&!R)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:M,maxSamples:C}}function gb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ni,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||r;return r=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let x=s?0:n,b=x*4,y=p.clippingState||null;c.value=y,y=h(g,u,b,d);for(let M=0;M!==b;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(f[b]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function bb(i){let e=new WeakMap;function t(a,o){return o===pc?a.mapping=Xr:o===mc&&(a.mapping=jr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new jo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ws=4,vd=[.125,.215,.35,.446,.526,.582],Qr=20,Au=new Ki,xd=new Ve,Eu=null,Ru=0,Cu=0,Pu=!1,$r=(1+Math.sqrt(5))/2,Hs=1/$r,yd=[new H(-$r,Hs,0),new H($r,Hs,0),new H(-Hs,0,$r),new H(Hs,0,$r),new H(0,$r,-Hs),new H(0,$r,Hs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],vb=new H,Xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=vb}=s;Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eu,Ru,Cu),this._renderer.xr.enabled=Pu,e.scissorTest=!1,Qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:Xt,format:Fn,colorSpace:an,depthBuffer:!1},r=_d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xb(s)),this._blurMaterial=yb(s,e,t)}return r}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,r,s){let c=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(xd),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new fn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new gt(new pi,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(xd),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let M=this._cubeSize;Qc(r,y*M,b>2?M:0,M,M),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Xr||e.mapping===jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Qc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yd[(r-s-1)%yd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new gt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Qr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Qr;m>Qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qr}`);let p=[],x=0;for(let _=0;_<Qr;++_){let R=_/v,S=Math.exp(-R*R/2);p.push(S),_===0?x+=S:_<m&&(x+=2*S)}for(let _=0;_<p.length;_++)p[_]=p[_]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let y=this._sizeLods[r],M=3*y*(r>b-Ws?r-b+Ws:0),C=4*(this._cubeSize-y);Qc(t,M,C,3*y,2*y),c.setRenderTarget(t),c.render(f,Au)}};function xb(i){let e=[],t=[],n=[],r=i,s=i-Ws+1+vd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Ws?c=vd[a-i+Ws-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let _=C%3*2/3-1,R=C>2?0:-1,S=[_,R,0,_+2/3,R,0,_+2/3,R+1,0,_,R,0,_+2/3,R+1,0,_,R+1,0];x.set(S,v*g*C),b.set(u,m*g*C);let w=[C,C,C,C,C,C];y.set(w,p*g*C)}let M=new qt;M.setAttribute("position",new At(x,v)),M.setAttribute("uv",new At(b,m)),M.setAttribute("faceIndex",new At(y,p)),e.push(M),r>Ws&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _d(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function yb(i,e,t){let n=new Float32Array(Qr),r=new H(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zu(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Md(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Sd(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function _b(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===pc||c===mc,h=c===Xr||c===jr;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Xs(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Xs(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Mb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Sb(i,e,t,n){let r={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let b=0,y=x.length;b<y;b+=3){let M=x[b+0],C=x[b+1],_=x[b+2];u.push(M,C,C,_,_,M)}}else if(g!==void 0){let x=g.array;v=g.version;for(let b=0,y=x.length/3-1;b<y;b+=3){let M=b+0,C=b+1,_=b+2;u.push(M,C,C,_,_,M)}}else return;let m=new(_u(u)?Sa:Ma)(u,1);m.version=v;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function wb(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,s,u*a),t.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(u,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Tb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ab(i,e,t){let n=new WeakMap,r=new xt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*M*4*f),_=new _a(C,y,M,f);_.type=pn,_.needsUpdate=!0;let R=b*4;for(let w=0;w<f;w++){let A=m[w],I=p[w],U=x[w],E=y*M*4*w;for(let j=0;j<A.count;j++){let W=j*R;d===!0&&(r.fromBufferAttribute(A,j),C[E+W+0]=r.x,C[E+W+1]=r.y,C[E+W+2]=r.z,C[E+W+3]=0),g===!0&&(r.fromBufferAttribute(I,j),C[E+W+4]=r.x,C[E+W+5]=r.y,C[E+W+6]=r.z,C[E+W+7]=0),v===!0&&(r.fromBufferAttribute(U,j),C[E+W+8]=r.x,C[E+W+9]=r.y,C[E+W+10]=r.z,C[E+W+11]=U.itemSize===4?r.w:1)}}u={count:f,texture:_,size:new et(y,M)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Eb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Gd=new tn,wd=new Br(1,1),Hd=new _a,Wd=new Ps,qd=new Ta,Td=[],Ad=[],Ed=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nl(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),cn(t,n)}}function Lb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),cn(t,n)}}function Fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),cn(t,n)}}function Ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Bb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Hb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=vu,s=wd):s=Gd,t.setTexture2D(e||s,r)}function Wb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wd,r)}function qb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qd,r)}function Xb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hd,r)}function jb(i){switch(i){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Ib;case 35674:return Db;case 35675:return Lb;case 35676:return Fb;case 5124:case 35670:return Ub;case 35667:case 35671:return Nb;case 35668:case 35672:return kb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return zb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Yb(i,e){i.uniform1fv(this.addr,e)}function Kb(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Jb(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Zb(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function $b(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qb(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ev(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tv(i,e){i.uniform1iv(this.addr,e)}function nv(i,e){i.uniform2iv(this.addr,e)}function iv(i,e){i.uniform3iv(this.addr,e)}function rv(i,e){i.uniform4iv(this.addr,e)}function sv(i,e){i.uniform1uiv(this.addr,e)}function av(i,e){i.uniform2uiv(this.addr,e)}function ov(i,e){i.uniform3uiv(this.addr,e)}function cv(i,e){i.uniform4uiv(this.addr,e)}function lv(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Gd,s[a])}function uv(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Wd,s[a])}function hv(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qd,s[a])}function fv(i,e,t){let n=this.cache,r=e.length,s=nl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Hd,s[a])}function dv(i){switch(i){case 5126:return Yb;case 35664:return Kb;case 35665:return Jb;case 35666:return Zb;case 35674:return $b;case 35675:return Qb;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return rv;case 5125:return sv;case 36294:return av;case 36295:return ov;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return fv}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function pv(i,e,t){let n=i.name,r=n.length;for(Iu.lastIndex=0;;){let s=Iu.exec(n),a=Iu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Pd(t,l===void 0?new Du(o,i,e):new Lu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Fu(o),Pd(t,f)),t=f}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);pv(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mv=37297,gv=0;function bv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dd=new rt;function vv(i){dt._getMatrix(Dd,dt.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+bv(i.getShaderSource(e),o)}else return s}function xv(i,e){let t=vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yv(i,e){let t;switch(e){case Jf:t="Linear";break;case Zf:t="Reinhard";break;case $f:t="Cineon";break;case Qf:t="ACESFilmic";break;case dc:t="AgX";break;case td:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new H;function _v(){dt.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Sv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $a(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(Tv,Ev)}var Av=new Map;function Ev(i,e){let t=Ze[e];if(t===void 0){let n=Av.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(Rv,Cv)}function Cv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Iv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xr:case jr:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===jr&&(e="ENVMAP_MODE_REFRACTION"),e}function Lv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lu:e="ENVMAP_BLENDING_MULTIPLY";break;case Yf:e="ENVMAP_BLENDING_MIX";break;case Kf:e="ENVMAP_BLENDING_ADD";break}return e}function Fv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Uv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Pv(t),l=Iv(t),h=Dv(t),f=Lv(t),u=Fv(t),d=Mv(t),g=Sv(s),v=r.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Zi?yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,xv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),a=Uu(a),a=Fd(a,t),a=Ud(a,t),o=Uu(o),o=Fd(o,t),o=Ud(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+m+a,y=x+p+o,M=Id(r,r.VERTEX_SHADER,b),C=Id(r,r.FRAGMENT_SHADER,y);r.attachShader(v,M),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function _(A){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(M)||"",E=r.getShaderInfoLog(C)||"",j=I.trim(),W=U.trim(),L=E.trim(),k=!0,N=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,M,C);else{let O=Ld(r,M,"vertex"),X=Ld(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+j+`
`+O+`
`+X)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(W===""||L==="")&&(N=!1);N&&(A.diagnostics={runnable:k,programLog:j,vertexShader:{log:W,prefix:m},fragmentShader:{log:L,prefix:p}})}r.deleteShader(M),r.deleteShader(C),R=new qs(r,v),S=wv(r,v)}let R;this.getUniforms=function(){return R===void 0&&_(this),R};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,mv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=C,this}var Nv=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ku(e),t.set(e,n)),n}},ku=class{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}};function kv(i,e,t,n,r,s,a){let o=new Is,c=new Nu,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,A,I,U){let E=I.fog,j=U.geometry,W=S.isMeshStandardMaterial?I.environment:null,L=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),k=L&&L.mapping===qa?L.image.height:null,N=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let O=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,X=O!==void 0?O.length:0,ae=0;j.morphAttributes.position!==void 0&&(ae=1),j.morphAttributes.normal!==void 0&&(ae=2),j.morphAttributes.color!==void 0&&(ae=3);let Ee,Re,ge,Q;if(N){let Ie=Pi[N];Ee=Ie.vertexShader,Re=Ie.fragmentShader}else Ee=S.vertexShader,Re=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);let G=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),pe=U.isInstancedMesh===!0,ee=U.isBatchedMesh===!0,Me=!!S.map,Le=!!S.matcap,B=!!L,we=!!S.aoMap,K=!!S.lightMap,ne=!!S.bumpMap,ue=!!S.normalMap,Ne=!!S.displacementMap,Te=!!S.emissiveMap,Fe=!!S.metalnessMap,Ke=!!S.roughnessMap,he=S.anisotropy>0,P=S.clearcoat>0,T=S.dispersion>0,J=S.iridescence>0,z=S.sheen>0,$=S.transmission>0,D=he&&!!S.anisotropyMap,le=P&&!!S.clearcoatMap,q=P&&!!S.clearcoatNormalMap,ce=P&&!!S.clearcoatRoughnessMap,be=J&&!!S.iridescenceMap,Z=J&&!!S.iridescenceThicknessMap,te=z&&!!S.sheenColorMap,me=z&&!!S.sheenRoughnessMap,ye=!!S.specularMap,Se=!!S.specularColorMap,De=!!S.specularIntensityMap,V=$&&!!S.transmissionMap,ie=$&&!!S.thicknessMap,de=!!S.gradientMap,Ae=!!S.alphaMap,_e=S.alphaTest>0,fe=!!S.alphaHash,Ue=!!S.extensions,re=Zi;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ce={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:Ee,fragmentShader:Re,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ee,batchingColor:ee&&U._colorsTexture!==null,instancing:pe,instancingColor:pe&&U.instanceColor!==null,instancingMorph:pe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:an,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:Le,envMap:B,envMapMode:B&&L.mapping,envMapCubeUVHeight:k,aoMap:we,lightMap:K,bumpMap:ne,normalMap:ue,displacementMap:u&&Ne,emissiveMap:Te,normalMapObjectSpace:ue&&S.normalMapType===ad,normalMapTangentSpace:ue&&S.normalMapType===Jc,metalnessMap:Fe,roughnessMap:Ke,anisotropy:he,anisotropyMap:D,clearcoat:P,clearcoatMap:le,clearcoatNormalMap:q,clearcoatRoughnessMap:ce,dispersion:T,iridescence:J,iridescenceMap:be,iridescenceThicknessMap:Z,sheen:z,sheenColorMap:te,sheenRoughnessMap:me,specularMap:ye,specularColorMap:Se,specularIntensityMap:De,transmission:$,transmissionMap:V,thicknessMap:ie,gradientMap:de,opaque:S.transparent===!1&&S.blending===Dr&&S.alphaToCoverage===!1,alphaMap:Ae,alphaTest:_e,alphaHash:fe,combine:S.combine,mapUv:Me&&v(S.map.channel),aoMapUv:we&&v(S.aoMap.channel),lightMapUv:K&&v(S.lightMap.channel),bumpMapUv:ne&&v(S.bumpMap.channel),normalMapUv:ue&&v(S.normalMap.channel),displacementMapUv:Ne&&v(S.displacementMap.channel),emissiveMapUv:Te&&v(S.emissiveMap.channel),metalnessMapUv:Fe&&v(S.metalnessMap.channel),roughnessMapUv:Ke&&v(S.roughnessMap.channel),anisotropyMapUv:D&&v(S.anisotropyMap.channel),clearcoatMapUv:le&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:q&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:te&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(S.sheenRoughnessMap.channel),specularMapUv:ye&&v(S.specularMap.channel),specularColorMapUv:Se&&v(S.specularColorMap.channel),specularIntensityMapUv:De&&v(S.specularIntensityMap.channel),transmissionMapUv:V&&v(S.transmissionMap.channel),thicknessMapUv:ie&&v(S.thicknessMap.channel),alphaMapUv:Ae&&v(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ue||he),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(Me||Ae),fog:!!E,useFog:S.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:Te&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Nt,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ue&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&S.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)w.push(A),w.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(x(w,S),b(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let w=g[S.type],A;if(w){let I=Pi[w];A=vr.clone(I.uniforms)}else A=S.uniforms;return A}function M(S,w){let A;for(let I=0,U=h.length;I<U;I++){let E=h[I];if(E.cacheKey===w){A=E,++A.usedTimes;break}}return A===void 0&&(A=new Uv(i,w,S,s),h.push(A)),A}function C(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function _(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:C,releaseShaderCache:_,programs:h,dispose:R}}function Ov(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,u,d,g,v,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function o(f,u,d,g,v,m){let p=a(f,u,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(f,u,d,g,v,m){let p=a(f,u,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||Bv),n.length>1&&n.sort(u||Od),r.length>1&&r.sort(u||Od)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function zv(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Bd,i.set(n,[a])):r>=s.length?(a=new Bd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ve};break;case"SpotLight":t={position:new H,direction:new H,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hv=0;function Wv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qv(i){let e=new Vv,t=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let r=new H,s=new je,a=new je;function o(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,b=0,y=0,M=0,C=0,_=0;l.sort(Wv);for(let S=0,w=l.length;S<w;S++){let A=l[S],I=A.color,U=A.intensity,E=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*U,f+=I.g*U,u+=I.b*U;else if(A.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(A.sh.coefficients[W],U);_++}else if(A.isDirectionalLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,k=t.get(A);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=W,d++}else if(A.isSpotLight){let W=e.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=E,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[v]=W;let L=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,L.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[v]=L.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=j,y++}v++}else if(A.isRectAreaLight){let W=e.get(A);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=W,m++}else if(A.isPointLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let L=A.shadow,k=t.get(A);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,k.shadowCameraNear=L.camera.near,k.shadowCameraFar=L.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=W,g++}else if(A.isHemisphereLight){let W=e.get(A);W.skyColor.copy(A.color).multiplyScalar(U),W.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=_,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=_,n.version=Hv++)}function c(l,h){let f=0,u=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function zd(i){let e=new qv(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Xv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new zd(i),e.set(r,[o])):s>=a.length?(o=new zd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`;function Kv(i,e,t){let n=new Bn,r=new et,s=new et,a=new xt,o=new Jo({depthPacking:sd}),c=new Zo,l={},h=t.maxTextureSize,f={[gn]:bn,[bn]:gn,[Nt]:Nt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:jv,fragmentShader:Yv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(C,_,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(dn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Ci&&this.type===Ci,E=p===Ci&&this.type!==Ci;for(let j=0,W=C.length;j<W;j++){let L=C[j],k=L.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let N=k.getFrameExtents();if(r.multiply(N),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/N.x),r.x=s.x*N.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/N.y),r.y=s.y*N.y,k.mapSize.y=s.y)),k.map===null||U===!0||E===!0){let X=this.type!==Ci?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new nn(r.x,r.y,X),k.map.texture.name=L.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let O=k.getViewportCount();for(let X=0;X<O;X++){let ae=k.getViewport(X);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),I.viewport(a),k.updateMatrices(L,X),n=k.getFrustum(),y(_,R,k.camera,L,this.type)}k.isPointLightShadow!==!0&&this.type===Ci&&x(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,A)};function x(C,_){let R=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new nn(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(_,null,R,u,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(_,null,R,d,v,null)}function b(C,_,R,S){let w=null,A=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)w=A;else if(w=R.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=w.uuid,U=_.uuid,E=l[I];E===void 0&&(E={},l[I]=E);let j=E[U];j===void 0&&(j=w.clone(),E[U]=j,_.addEventListener("dispose",M)),w=j}if(w.visible=_.visible,w.wireframe=_.wireframe,S===Ci?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=R}return w}function y(C,_,R,S,w){if(C.visible===!1)return;if(C.layers.test(_.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Ci)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let U=e.update(C),E=C.material;if(Array.isArray(E)){let j=U.groups;for(let W=0,L=j.length;W<L;W++){let k=j[W],N=E[k.materialIndex];if(N&&N.visible){let O=b(C,N,S,w);C.onBeforeShadow(i,C,_,R,U,O,k),i.renderBufferDirect(R,null,U,O,C,k),C.onAfterShadow(i,C,_,R,U,O,k)}}}else if(E.visible){let j=b(C,E,S,w);C.onBeforeShadow(i,C,_,R,U,j,null),i.renderBufferDirect(R,null,U,j,C,null),C.onAfterShadow(i,C,_,R,U,j,null)}}let I=C.children;for(let U=0,E=I.length;U<E;U++)y(I[U],_,R,S,w)}function M(C){C.target.removeEventListener("dispose",M);for(let R in l){let S=l[R],w=C.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Jv={[ac]:oc,[cc]:hc,[lc]:fc,[Lr]:uc,[oc]:ac,[hc]:cc,[fc]:lc,[uc]:Lr};function Zv(i,e){function t(){let V=!1,ie=new xt,de=null,Ae=new xt(0,0,0,0);return{setMask:function(_e){de!==_e&&!V&&(i.colorMask(_e,_e,_e,_e),de=_e)},setLocked:function(_e){V=_e},setClear:function(_e,fe,Ue,re,Ce){Ce===!0&&(_e*=re,fe*=re,Ue*=re),ie.set(_e,fe,Ue,re),Ae.equals(ie)===!1&&(i.clearColor(_e,fe,Ue,re),Ae.copy(ie))},reset:function(){V=!1,de=null,Ae.set(-1,0,0,0)}}}function n(){let V=!1,ie=!1,de=null,Ae=null,_e=null;return{setReversed:function(fe){if(ie!==fe){let Ue=e.get("EXT_clip_control");fe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ie=fe;let re=_e;_e=null,this.setClear(re)}},getReversed:function(){return ie},setTest:function(fe){fe?G(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(fe){de!==fe&&!V&&(i.depthMask(fe),de=fe)},setFunc:function(fe){if(ie&&(fe=Jv[fe]),Ae!==fe){switch(fe){case ac:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=fe}},setLocked:function(fe){V=fe},setClear:function(fe){_e!==fe&&(ie&&(fe=1-fe),i.clearDepth(fe),_e=fe)},reset:function(){V=!1,de=null,Ae=null,_e=null,ie=!1}}}function r(){let V=!1,ie=null,de=null,Ae=null,_e=null,fe=null,Ue=null,re=null,Ce=null;return{setTest:function(Ie){V||(Ie?G(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Ie){ie!==Ie&&!V&&(i.stencilMask(Ie),ie=Ie)},setFunc:function(Ie,Pe,Xe){(de!==Ie||Ae!==Pe||_e!==Xe)&&(i.stencilFunc(Ie,Pe,Xe),de=Ie,Ae=Pe,_e=Xe)},setOp:function(Ie,Pe,Xe){(fe!==Ie||Ue!==Pe||re!==Xe)&&(i.stencilOp(Ie,Pe,Xe),fe=Ie,Ue=Pe,re=Xe)},setLocked:function(Ie){V=Ie},setClear:function(Ie){Ce!==Ie&&(i.clearStencil(Ie),Ce=Ie)},reset:function(){V=!1,ie=null,de=null,Ae=null,_e=null,fe=null,Ue=null,re=null,Ce=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,b=null,y=null,M=null,C=null,_=new Ve(0,0,0),R=0,S=!1,w=null,A=null,I=null,U=null,E=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,L=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=L>=1):k.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=L>=2);let N=null,O={},X=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Ee=new xt().fromArray(X),Re=new xt().fromArray(ae);function ge(V,ie,de,Ae){let _e=new Uint8Array(4),fe=i.createTexture();i.bindTexture(V,fe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<de;Ue++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ie+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return fe}let Q={};Q[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(i.DEPTH_TEST),a.setFunc(Lr),ne(!1),ue(su),G(i.CULL_FACE),we(dn);function G(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Y(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function pe(V,ie){return f[V]!==ie?(i.bindFramebuffer(V,ie),f[V]=ie,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ie),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function ee(V,ie){let de=d,Ae=!1;if(V){de=u.get(ie),de===void 0&&(de=[],u.set(ie,de));let _e=V.textures;if(de.length!==_e.length||de[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ue=_e.length;fe<Ue;fe++)de[fe]=i.COLOR_ATTACHMENT0+fe;de.length=_e.length,Ae=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(de)}function Me(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Le={[Yn]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};Le[Nf]=i.MIN,Le[kf]=i.MAX;let B={[qr]:i.ZERO,[Of]:i.ONE,[Bf]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Wa]:i.DST_COLOR,[Ha]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function we(V,ie,de,Ae,_e,fe,Ue,re,Ce,Ie){if(V===dn){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(G(i.BLEND),v=!0),V!==sc){if(V!==m||Ie!==S){if((p!==Yn||y!==Yn)&&(i.blendEquation(i.FUNC_ADD),p=Yn,y=Yn),Ie)switch(V){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,b=null,M=null,C=null,_.set(0,0,0),R=0,m=V,S=Ie}return}_e=_e||ie,fe=fe||de,Ue=Ue||Ae,(ie!==p||_e!==y)&&(i.blendEquationSeparate(Le[ie],Le[_e]),p=ie,y=_e),(de!==x||Ae!==b||fe!==M||Ue!==C)&&(i.blendFuncSeparate(B[de],B[Ae],B[fe],B[Ue]),x=de,b=Ae,M=fe,C=Ue),(re.equals(_)===!1||Ce!==R)&&(i.blendColor(re.r,re.g,re.b,Ce),_.copy(re),R=Ce),m=V,S=!1}function K(V,ie){V.side===Nt?Y(i.CULL_FACE):G(i.CULL_FACE);let de=V.side===bn;ie&&(de=!de),ne(de),V.blending===Dr&&V.transparent===!1?we(dn):we(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let Ae=V.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Te(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function ue(V){V!==Df?(G(i.CULL_FACE),V!==A&&(V===su?i.cullFace(i.BACK):V===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),A=V}function Ne(V){V!==I&&(W&&i.lineWidth(V),I=V)}function Te(V,ie,de){V?(G(i.POLYGON_OFFSET_FILL),(U!==ie||E!==de)&&(i.polygonOffset(ie,de),U=ie,E=de)):Y(i.POLYGON_OFFSET_FILL)}function Fe(V){V?G(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Ke(V){V===void 0&&(V=i.TEXTURE0+j-1),N!==V&&(i.activeTexture(V),N=V)}function he(V,ie,de){de===void 0&&(N===null?de=i.TEXTURE0+j-1:de=N);let Ae=O[de];Ae===void 0&&(Ae={type:void 0,texture:void 0},O[de]=Ae),(Ae.type!==V||Ae.texture!==ie)&&(N!==de&&(i.activeTexture(de),N=de),i.bindTexture(V,ie||Q[V]),Ae.type=V,Ae.texture=ie)}function P(){let V=O[N];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(V){Ee.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ee.copy(V))}function me(V){Re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Re.copy(V))}function ye(V,ie){let de=l.get(ie);de===void 0&&(de=new WeakMap,l.set(ie,de));let Ae=de.get(V);Ae===void 0&&(Ae=i.getUniformBlockIndex(ie,V.name),de.set(V,Ae))}function Se(V,ie){let Ae=l.get(ie).get(V);c.get(ie)!==Ae&&(i.uniformBlockBinding(ie,Ae,V.__bindingPointIndex),c.set(ie,Ae))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,O={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,b=null,y=null,M=null,C=null,_=new Ve(0,0,0),R=0,S=!1,w=null,A=null,I=null,U=null,E=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:G,disable:Y,bindFramebuffer:pe,drawBuffers:ee,useProgram:Me,setBlending:we,setMaterial:K,setFlipSided:ne,setCullFace:ue,setLineWidth:Ne,setPolygonOffset:Te,setScissorTest:Fe,activeTexture:Ke,bindTexture:he,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:J,texImage2D:be,texImage3D:Z,updateUBOMapping:ye,uniformBlockBinding:Se,texStorage2D:q,texStorage3D:ce,texSubImage2D:z,texSubImage3D:$,compressedTexSubImage2D:D,compressedTexSubImage3D:le,scissor:te,viewport:me,reset:De}}function $v(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):Es("canvas")}function v(P,T,J){let z=1,$=he(P);if(($.width>J||$.height>J)&&(z=J/Math.max($.width,$.height)),z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let D=Math.floor(z*$.width),le=Math.floor(z*$.height);f===void 0&&(f=g(D,le));let q=T?g(D,le):f;return q.width=D,q.height=le,q.getContext("2d").drawImage(P,0,0,D,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+D+"x"+le+")."),q}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,J,z,$=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let D=T;if(T===i.RED&&(J===i.FLOAT&&(D=i.R32F),J===i.HALF_FLOAT&&(D=i.R16F),J===i.UNSIGNED_BYTE&&(D=i.R8)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(D=i.R8UI),J===i.UNSIGNED_SHORT&&(D=i.R16UI),J===i.UNSIGNED_INT&&(D=i.R32UI),J===i.BYTE&&(D=i.R8I),J===i.SHORT&&(D=i.R16I),J===i.INT&&(D=i.R32I)),T===i.RG&&(J===i.FLOAT&&(D=i.RG32F),J===i.HALF_FLOAT&&(D=i.RG16F),J===i.UNSIGNED_BYTE&&(D=i.RG8)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(D=i.RG8UI),J===i.UNSIGNED_SHORT&&(D=i.RG16UI),J===i.UNSIGNED_INT&&(D=i.RG32UI),J===i.BYTE&&(D=i.RG8I),J===i.SHORT&&(D=i.RG16I),J===i.INT&&(D=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(D=i.RGB8UI),J===i.UNSIGNED_SHORT&&(D=i.RGB16UI),J===i.UNSIGNED_INT&&(D=i.RGB32UI),J===i.BYTE&&(D=i.RGB8I),J===i.SHORT&&(D=i.RGB16I),J===i.INT&&(D=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),J===i.UNSIGNED_INT&&(D=i.RGBA32UI),J===i.BYTE&&(D=i.RGBA8I),J===i.SHORT&&(D=i.RGBA16I),J===i.INT&&(D=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),T===i.RGBA){let le=$?xa:dt.getTransfer(z);J===i.FLOAT&&(D=i.RGBA32F),J===i.HALF_FLOAT&&(D=i.RGBA16F),J===i.UNSIGNED_BYTE&&(D=le===wt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function y(P,T){let J;return P?T===null||T===pr||T===mr?J=i.DEPTH24_STENCIL8:T===pn?J=i.DEPTH32F_STENCIL8:T===zs&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pr||T===mr?J=i.DEPTH_COMPONENT24:T===pn?J=i.DEPTH_COMPONENT32F:T===zs&&(J=i.DEPTH_COMPONENT16),J}function M(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==St?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=P.target;T.removeEventListener("dispose",C),R(T),T.isVideoTexture&&h.delete(T)}function _(P){let T=P.target;T.removeEventListener("dispose",_),w(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let J=P.source,z=u.get(J);if(z){let $=z[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(P),Object.keys(z).length===0&&u.delete(J)}n.remove(P)}function S(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let J=P.source,z=u.get(J);delete z[T.__cacheKey],a.memory.textures--}function w(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let $=0;$<T.__webglFramebuffer[z].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[z][$]);else i.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)i.deleteFramebuffer(T.__webglFramebuffer[z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=P.textures;for(let z=0,$=J.length;z<$;z++){let D=n.get(J[z]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(J[z])}n.remove(P)}let A=0;function I(){A=0}function U(){let P=A;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),A+=1,P}function E(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function j(P,T){let J=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let z=P.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(J,P,T);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function W(P,T){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){Q(J,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function L(P,T){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){Q(J,P,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function k(P,T){let J=n.get(P);if(P.version>0&&J.__version!==P.version){G(J,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let N={[hn]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},O={[en]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Bs]:i.LINEAR_MIPMAP_NEAREST,[jt]:i.LINEAR_MIPMAP_LINEAR},X={[od]:i.NEVER,[dd]:i.ALWAYS,[cd]:i.LESS,[vu]:i.LEQUAL,[ld]:i.EQUAL,[fd]:i.GEQUAL,[ud]:i.GREATER,[hd]:i.NOTEQUAL};function ae(P,T){if(T.type===pn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===St||T.magFilter===Bs||T.magFilter===Yr||T.magFilter===jt||T.minFilter===St||T.minFilter===Bs||T.minFilter===Yr||T.minFilter===jt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,N[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,O[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,X[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Yr&&T.minFilter!==jt||T.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));let z=T.source,$=u.get(z);$===void 0&&($={},u.set(z,$));let D=E(T);if(D!==P.__cacheKey){$[D]===void 0&&($[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),$[D].usedTimes++;let le=$[P.__cacheKey];le!==void 0&&($[P.__cacheKey].usedTimes--,le.usedTimes===0&&S(T)),P.__cacheKey=D,P.__webglTexture=$[D].texture}return J}function Re(P,T,J){return Math.floor(Math.floor(P/J)/T)}function ge(P,T,J,z){let D=P.updateRanges;if(D.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,z,T.data);else{D.sort((Z,te)=>Z.start-te.start);let le=0;for(let Z=1;Z<D.length;Z++){let te=D[le],me=D[Z],ye=te.start+te.count,Se=Re(me.start,T.width,4),De=Re(te.start,T.width,4);me.start<=ye+1&&Se===De&&Re(me.start+me.count-1,T.width,4)===Se?te.count=Math.max(te.count,me.start+me.count-te.start):(++le,D[le]=me)}D.length=le+1;let q=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Z=0,te=D.length;Z<te;Z++){let me=D[Z],ye=Math.floor(me.start/4),Se=Math.ceil(me.count/4),De=ye%T.width,V=Math.floor(ye/T.width),ie=Se,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,De,V,ie,de,J,z,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Q(P,T,J){let z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(z=i.TEXTURE_3D);let $=Ee(P,T),D=T.source;t.bindTexture(z,P.__webglTexture,i.TEXTURE0+J);let le=n.get(D);if(D.version!==le.__version||$===!0){t.activeTexture(i.TEXTURE0+J);let q=dt.getPrimaries(dt.workingColorSpace),ce=T.colorSpace===$i?null:dt.getPrimaries(T.colorSpace),be=T.colorSpace===$i||q===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Z=v(T.image,!1,r.maxTextureSize);Z=Ke(T,Z);let te=s.convert(T.format,T.colorSpace),me=s.convert(T.type),ye=b(T.internalFormat,te,me,T.colorSpace,T.isVideoTexture);ae(z,T);let Se,De=T.mipmaps,V=T.isVideoTexture!==!0,ie=le.__version===void 0||$===!0,de=D.dataReady,Ae=M(T,Z);if(T.isDepthTexture)ye=y(T.format===gr,T.type),ie&&(V?t.texStorage2D(i.TEXTURE_2D,1,ye,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,ye,Z.width,Z.height,0,te,me,null));else if(T.isDataTexture)if(De.length>0){V&&ie&&t.texStorage2D(i.TEXTURE_2D,Ae,ye,De[0].width,De[0].height);for(let _e=0,fe=De.length;_e<fe;_e++)Se=De[_e],V?de&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,te,me,Se.data):t.texImage2D(i.TEXTURE_2D,_e,ye,Se.width,Se.height,0,te,me,Se.data);T.generateMipmaps=!1}else V?(ie&&t.texStorage2D(i.TEXTURE_2D,Ae,ye,Z.width,Z.height),de&&ge(T,Z,te,me)):t.texImage2D(i.TEXTURE_2D,0,ye,Z.width,Z.height,0,te,me,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,ye,De[0].width,De[0].height,Z.depth);for(let _e=0,fe=De.length;_e<fe;_e++)if(Se=De[_e],T.format!==Fn)if(te!==null)if(V){if(de)if(T.layerUpdates.size>0){let Ue=Tu(Se.width,Se.height,T.format,T.type);for(let re of T.layerUpdates){let Ce=Se.data.subarray(re*Ue/Se.data.BYTES_PER_ELEMENT,(re+1)*Ue/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,re,Se.width,Se.height,1,te,Ce)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,Z.depth,te,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ye,Se.width,Se.height,Z.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,Z.depth,te,me,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ye,Se.width,Se.height,Z.depth,0,te,me,Se.data)}else{V&&ie&&t.texStorage2D(i.TEXTURE_2D,Ae,ye,De[0].width,De[0].height);for(let _e=0,fe=De.length;_e<fe;_e++)Se=De[_e],T.format!==Fn?te!==null?V?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,te,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ye,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?de&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,te,me,Se.data):t.texImage2D(i.TEXTURE_2D,_e,ye,Se.width,Se.height,0,te,me,Se.data)}else if(T.isDataArrayTexture)if(V){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,ye,Z.width,Z.height,Z.depth),de)if(T.layerUpdates.size>0){let _e=Tu(Z.width,Z.height,T.format,T.type);for(let fe of T.layerUpdates){let Ue=Z.data.subarray(fe*_e/Z.data.BYTES_PER_ELEMENT,(fe+1)*_e/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,Z.width,Z.height,1,te,me,Ue)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,te,me,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Z.width,Z.height,Z.depth,0,te,me,Z.data);else if(T.isData3DTexture)V?(ie&&t.texStorage3D(i.TEXTURE_3D,Ae,ye,Z.width,Z.height,Z.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,te,me,Z.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Z.width,Z.height,Z.depth,0,te,me,Z.data);else if(T.isFramebufferTexture){if(ie)if(V)t.texStorage2D(i.TEXTURE_2D,Ae,ye,Z.width,Z.height);else{let _e=Z.width,fe=Z.height;for(let Ue=0;Ue<Ae;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,ye,_e,fe,0,te,me,null),_e>>=1,fe>>=1}}else if(De.length>0){if(V&&ie){let _e=he(De[0]);t.texStorage2D(i.TEXTURE_2D,Ae,ye,_e.width,_e.height)}for(let _e=0,fe=De.length;_e<fe;_e++)Se=De[_e],V?de&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,te,me,Se):t.texImage2D(i.TEXTURE_2D,_e,ye,te,me,Se);T.generateMipmaps=!1}else if(V){if(ie){let _e=he(Z);t.texStorage2D(i.TEXTURE_2D,Ae,ye,_e.width,_e.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,me,Z)}else t.texImage2D(i.TEXTURE_2D,0,ye,te,me,Z);m(T)&&p(z),le.__version=D.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function G(P,T,J){if(T.image.length!==6)return;let z=Ee(P,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let D=n.get($);if($.version!==D.__version||z===!0){t.activeTexture(i.TEXTURE0+J);let le=dt.getPrimaries(dt.workingColorSpace),q=T.colorSpace===$i?null:dt.getPrimaries(T.colorSpace),ce=T.colorSpace===$i||le===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,Z=T.image[0]&&T.image[0].isDataTexture,te=[];for(let fe=0;fe<6;fe++)!be&&!Z?te[fe]=v(T.image[fe],!0,r.maxCubemapSize):te[fe]=Z?T.image[fe].image:T.image[fe],te[fe]=Ke(T,te[fe]);let me=te[0],ye=s.convert(T.format,T.colorSpace),Se=s.convert(T.type),De=b(T.internalFormat,ye,Se,T.colorSpace),V=T.isVideoTexture!==!0,ie=D.__version===void 0||z===!0,de=$.dataReady,Ae=M(T,me);ae(i.TEXTURE_CUBE_MAP,T);let _e;if(be){V&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,De,me.width,me.height);for(let fe=0;fe<6;fe++){_e=te[fe].mipmaps;for(let Ue=0;Ue<_e.length;Ue++){let re=_e[Ue];T.format!==Fn?ye!==null?V?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,0,0,re.width,re.height,ye,re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,De,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,0,0,re.width,re.height,ye,Se,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,De,re.width,re.height,0,ye,Se,re.data)}}}else{if(_e=T.mipmaps,V&&ie){_e.length>0&&Ae++;let fe=he(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,De,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Z){V?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te[fe].width,te[fe].height,ye,Se,te[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,De,te[fe].width,te[fe].height,0,ye,Se,te[fe].data);for(let Ue=0;Ue<_e.length;Ue++){let Ce=_e[Ue].image[fe].image;V?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,0,0,Ce.width,Ce.height,ye,Se,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,De,Ce.width,Ce.height,0,ye,Se,Ce.data)}}else{V?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ye,Se,te[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,De,ye,Se,te[fe]);for(let Ue=0;Ue<_e.length;Ue++){let re=_e[Ue];V?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,0,0,ye,Se,re.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,De,ye,Se,re.image[fe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),D.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Y(P,T,J,z,$,D){let le=s.convert(J.format,J.colorSpace),q=s.convert(J.type),ce=b(J.internalFormat,le,q,J.colorSpace),be=n.get(T),Z=n.get(J);if(Z.__renderTarget=T,!be.__hasExternalTextures){let te=Math.max(1,T.width>>D),me=Math.max(1,T.height>>D);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,D,ce,te,me,T.depth,0,le,q,null):t.texImage2D($,D,ce,te,me,0,le,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Te(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,$,Z.__webglTexture,0,Ne(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,$,Z.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let z=T.depthTexture,$=z&&z.isDepthTexture?z.type:null,D=y(T.stencilBuffer,$),le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=Ne(T);Te(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,D,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,D,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,D,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,P)}else{let z=T.textures;for(let $=0;$<z.length;$++){let D=z[$],le=s.convert(D.format,D.colorSpace),q=s.convert(D.type),ce=b(D.internalFormat,le,q,D.colorSpace),be=Ne(T);J&&Te(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ce,T.width,T.height):Te(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ce,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ce,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(T.depthTexture);z.__renderTarget=T,(!z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);let $=z.__webglTexture,D=Ne(T);if(T.depthTexture.format===As)Te(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(T.depthTexture.format===gr)Te(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Me(P){let T=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),z){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,z.removeEventListener("dispose",$)};z.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let z=P.texture.mipmaps;z&&z.length>0?ee(T.__webglFramebuffer[0],P):ee(T.__webglFramebuffer,P)}else if(J){T.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[z]),T.__webglDepthbuffer[z]===void 0)T.__webglDepthbuffer[z]=i.createRenderbuffer(),pe(T.__webglDepthbuffer[z],P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,D)}}else{let z=P.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pe(T.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,D)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,T,J){let z=n.get(P);T!==void 0&&Y(z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Me(P)}function B(P){let T=P.texture,J=n.get(P),z=n.get(T);P.addEventListener("dispose",_);let $=P.textures,D=P.isWebGLCubeRenderTarget===!0,le=$.length>1;if(le||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=T.version,a.memory.textures++),D){J.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[q]=[];for(let ce=0;ce<T.mipmaps.length;ce++)J.__webglFramebuffer[q][ce]=i.createFramebuffer()}else J.__webglFramebuffer[q]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)J.__webglFramebuffer[q]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(le)for(let q=0,ce=$.length;q<ce;q++){let be=n.get($[q]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let ce=$[q];J.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[q]);let be=s.convert(ce.format,ce.colorSpace),Z=s.convert(ce.type),te=b(ce.internalFormat,be,Z,ce.colorSpace,P.isXRRenderTarget===!0),me=Ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,J.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),ae(i.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps&&T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Y(J.__webglFramebuffer[q][ce],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ce);else Y(J.__webglFramebuffer[q],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let q=0,ce=$.length;q<ce;q++){let be=$[q],Z=n.get(be),te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,Z.__webglTexture),ae(te,be),Y(J.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+q,te,0),m(be)&&p(te)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,z.__webglTexture),ae(q,T),T.mipmaps&&T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Y(J.__webglFramebuffer[ce],P,T,i.COLOR_ATTACHMENT0,q,ce);else Y(J.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,q,0);m(T)&&p(q),t.unbindTexture()}P.depthBuffer&&Me(P)}function we(P){let T=P.textures;for(let J=0,z=T.length;J<z;J++){let $=T[J];if(m($)){let D=x(P),le=n.get($).__webglTexture;t.bindTexture(D,le),p(D),t.unbindTexture()}}}let K=[],ne=[];function ue(P){if(P.samples>0){if(Te(P)===!1){let T=P.textures,J=P.width,z=P.height,$=i.COLOR_BUFFER_BIT,D=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(P),q=T.length>1;if(q)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let ce=P.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let be=0;be<T.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let Z=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,J,z,0,0,J,z,$,i.NEAREST),c===!0&&(K.length=0,ne.length=0,K.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(K.push(D),ne.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let Z=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ne(P){return Math.min(r.maxSamples,P.samples)}function Te(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Fe(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ke(P,T){let J=P.colorSpace,z=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==an&&J!==$i&&(dt.getTransfer(J)===wt?(z!==Fn||$!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=L,this.setTextureCube=k,this.rebindTextures=Le,this.setupRenderTarget=B,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Te}function Qv(i,e){function t(n,r=$i){let s,a=dt.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hu)return i.BYTE;if(n===fu)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===pr)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===Fn)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===br)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===Xa)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===ja||n===Ya||n===Ka||n===Ja)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===wc||n===Tc||n===Ac)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Rc||n===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ec||n===Rc)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Cc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pc||n===Ic||n===Dc||n===Lc||n===Fc||n===Uc||n===Nc||n===kc||n===Oc||n===Bc||n===zc||n===Vc||n===Gc||n===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vs||n===Wc||n===qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vs)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===jc||n===Yc||n===Kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Hi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ou,p={},x=t.getContextAttributes(),b=null,y=null,M=[],C=[],_=new et,R=null,S=new Wt;S.viewport=new xt;let w=new Wt;w.viewport=new xt;let A=[S,w],I=new ic,U=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let G=M[Q];return G===void 0&&(G=new Ds,M[Q]=G),G.getTargetRaySpace()},this.getControllerGrip=function(Q){let G=M[Q];return G===void 0&&(G=new Ds,M[Q]=G),G.getGripSpace()},this.getHand=function(Q){let G=M[Q];return G===void 0&&(G=new Ds,M[Q]=G),G.getHandSpace()};function j(Q){let G=C.indexOf(Q.inputSource);if(G===-1)return;let Y=M[G];Y!==void 0&&(Y.update(Q.inputSource,Q.frame,l||a),Y.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",L);for(let Q=0;Q<M.length;Q++){let G=C[Q];G!==null&&(C[Q]=null,M[Q].disconnect(G))}U=null,E=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(b),d=null,u=null,f=null,r=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",W),r.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,pe=null,ee=null;x.depth&&(ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=x.stencil?gr:As,pe=x.stencil?mr:pr);let Me={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Me),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new nn(u.textureWidth,u.textureHeight,{format:Fn,type:Kn,depthTexture:new Br(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new nn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(Q){for(let G=0;G<Q.removed.length;G++){let Y=Q.removed[G],pe=C.indexOf(Y);pe>=0&&(C[pe]=null,M[pe].disconnect(Y))}for(let G=0;G<Q.added.length;G++){let Y=Q.added[G],pe=C.indexOf(Y);if(pe===-1){for(let Me=0;Me<M.length;Me++)if(Me>=C.length){C.push(Y),pe=Me;break}else if(C[Me]===null){C[Me]=Y,pe=Me;break}if(pe===-1)break}let ee=M[pe];ee&&ee.connect(Y)}}let k=new H,N=new H;function O(Q,G,Y){k.setFromMatrixPosition(G.matrixWorld),N.setFromMatrixPosition(Y.matrixWorld);let pe=k.distanceTo(N),ee=G.projectionMatrix.elements,Me=Y.projectionMatrix.elements,Le=ee[14]/(ee[10]-1),B=ee[14]/(ee[10]+1),we=(ee[9]+1)/ee[5],K=(ee[9]-1)/ee[5],ne=(ee[8]-1)/ee[0],ue=(Me[8]+1)/Me[0],Ne=Le*ne,Te=Le*ue,Fe=pe/(-ne+ue),Ke=Fe*-ne;if(G.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ke),Q.translateZ(Fe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ee[10]===-1)Q.projectionMatrix.copy(G.projectionMatrix),Q.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let he=Le+Fe,P=B+Fe,T=Ne-Ke,J=Te+(pe-Ke),z=we*B/P*he,$=K*B/P*he;Q.projectionMatrix.makePerspective(T,J,z,$,he,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function X(Q,G){G===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(G.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let G=Q.near,Y=Q.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),I.near=w.near=S.near=G,I.far=w.far=S.far=Y,(U!==I.near||E!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,E=I.far),I.layers.mask=Q.layers.mask|6,S.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let pe=Q.parent,ee=I.cameras;X(I,pe);for(let Me=0;Me<ee.length;Me++)X(ee[Me],pe);ee.length===2?O(I,S,w):I.projectionMatrix.copy(S.projectionMatrix),ae(Q,I,pe)};function ae(Q,G,Y){Y===null?Q.matrix.copy(G.matrixWorld):(Q.matrix.copy(Y.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(G.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(G.projectionMatrix),Q.projectionMatrixInverse.copy(G.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Nr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Q){return p[Q]};let Ee=null;function Re(Q,G){if(h=G.getViewerPose(l||a),g=G,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let pe=!1;Y.length!==I.cameras.length&&(I.cameras.length=0,pe=!0);for(let B=0;B<Y.length;B++){let we=Y[B],K=null;if(d!==null)K=d.getViewport(we);else{let ue=f.getViewSubImage(u,we);K=ue.viewport,B===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let ne=A[B];ne===void 0&&(ne=new Wt,ne.layers.enable(B),ne.viewport=new xt,A[B]=ne),ne.matrix.fromArray(we.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(we.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(K.x,K.y,K.width,K.height),B===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pe===!0&&I.cameras.push(ne)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let B=f.getDepthInformation(Y[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(ee&&ee.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let B=0;B<Y.length;B++){let we=Y[B].camera;if(we){let K=p[we];K||(K=new La,p[we]=K);let ne=f.getCameraImage(we);K.sourceTexture=ne}}}}for(let Y=0;Y<M.length;Y++){let pe=C[Y],ee=M[Y];pe!==null&&ee!==void 0&&ee.update(pe,G,l||a)}Ee&&Ee(Q,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let ge=new Vd;ge.setAnimationLoop(Re),this.setAnimationLoop=function(Q){Ee=Q},this.dispose=function(){}}},Zr=new wn,nx=new je;function ix(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,y=x.envMapRotation;b&&(m.envMap.value=b,Zr.copy(y),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),m.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Zr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){let y=b.program;n.uniformBlockBinding(x,y)}function l(x,b){let y=r[x.id];y===void 0&&(g(x),y=h(x),r[x.id]=y,x.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(x,M);let C=e.render.frame;s[x.id]!==C&&(u(x),s[x.id]=C)}function h(x){let b=f();x.__bindingPointIndex=b;let y=i.createBuffer(),M=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let b=r[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,_=y.length;C<_;C++){let R=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,w=R.length;S<w;S++){let A=R[S];if(d(A,C,S,M)===!0){let I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],E=0;for(let j=0;j<U.length;j++){let W=U[j],L=v(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,I+E,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,b,y,M){let C=x.value,_=b+"_"+y;if(M[_]===void 0)return typeof C=="number"||typeof C=="boolean"?M[_]=C:M[_]=C.clone(),!0;{let R=M[_];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return M[_]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(x){let b=x.uniforms,y=0,M=16;for(let _=0,R=b.length;_<R;_++){let S=Array.isArray(b[_])?b[_]:[b[_]];for(let w=0,A=S.length;w<A;w++){let I=S[w],U=Array.isArray(I.value)?I.value:[I.value];for(let E=0,j=U.length;E<j;E++){let W=U[E],L=v(W),k=y%M,N=k%L.boundary,O=k+N;y+=N,O!==0&&M-O<L.storage&&(y+=M-O),I.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=L.storage}}}let C=y%M;return C>0&&(y+=M-C),x.__size=y,x.__cache={},this}function v(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){let b=x.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var tl=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Ft;let C=0,_=0,R=null,S=-1,w=null,A=new xt,I=new xt,U=null,E=new Ve(0),j=0,W=t.width,L=t.height,k=1,N=null,O=null,X=new xt(0,0,W,L),ae=new xt(0,0,W,L),Ee=!1,Re=new Bn,ge=!1,Q=!1,G=new je,Y=new H,pe=new xt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Le(){return R===null?k:1}let B=n;function we(F,se){return t.getContext(F,se)}try{let F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){let se="webgl2";if(B=we(se,F),B===null)throw we(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let K,ne,ue,Ne,Te,Fe,Ke,he,P,T,J,z,$,D,le,q,ce,be,Z,te,me,ye,Se,De;function V(){K=new Mb(B),K.init(),ye=new Qv(B,K),ne=new mb(B,K,e,ye),ue=new Zv(B,K),ne.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),Ne=new Tb(B),Te=new Ov,Fe=new $v(B,K,ue,Te,ne,ye,Ne),Ke=new bb(y),he=new _b(y),P=new I0(B),Se=new db(B,P),T=new Sb(B,P,Ne,Se),J=new Eb(B,T,P,Ne),Z=new Ab(B,ne,Fe),q=new gb(Te),z=new kv(y,Ke,he,K,ne,Se,q),$=new ix(y,Te),D=new zv,le=new Xv(K),be=new fb(y,Ke,he,ue,J,d,c),ce=new Kv(y,J,ne),De=new rx(B,Ne,ne,ue),te=new pb(B,K,Ne),me=new wb(B,K,Ne),Ne.programs=z.programs,y.capabilities=ne,y.extensions=K,y.properties=Te,y.renderLists=D,y.shadowMap=ce,y.state=ue,y.info=Ne}V();let ie=new Bu(y,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let F=K.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=K.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(F){F!==void 0&&(k=F,this.setSize(W,L,!1))},this.getSize=function(F){return F.set(W,L)},this.setSize=function(F,se,ve=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=F,L=se,t.width=Math.floor(F*k),t.height=Math.floor(se*k),ve===!0&&(t.style.width=F+"px",t.style.height=se+"px"),this.setViewport(0,0,F,se)},this.getDrawingBufferSize=function(F){return F.set(W*k,L*k).floor()},this.setDrawingBufferSize=function(F,se,ve){W=F,L=se,k=ve,t.width=Math.floor(F*ve),t.height=Math.floor(se*ve),this.setViewport(0,0,F,se)},this.getCurrentViewport=function(F){return F.copy(A)},this.getViewport=function(F){return F.copy(X)},this.setViewport=function(F,se,ve,xe){F.isVector4?X.set(F.x,F.y,F.z,F.w):X.set(F,se,ve,xe),ue.viewport(A.copy(X).multiplyScalar(k).round())},this.getScissor=function(F){return F.copy(ae)},this.setScissor=function(F,se,ve,xe){F.isVector4?ae.set(F.x,F.y,F.z,F.w):ae.set(F,se,ve,xe),ue.scissor(I.copy(ae).multiplyScalar(k).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(F){ue.setScissorTest(Ee=F)},this.setOpaqueSort=function(F){N=F},this.setTransparentSort=function(F){O=F},this.getClearColor=function(F){return F.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(F=!0,se=!0,ve=!0){let xe=0;if(F){let oe=!1;if(R!==null){let Oe=R.texture.format;oe=Oe===Mc||Oe===_c||Oe===yc}if(oe){let Oe=R.texture.type,Ge=Oe===Kn||Oe===pr||Oe===zs||Oe===mr||Oe===vc||Oe===xc,Ye=be.getClearColor(),qe=be.getClearAlpha(),Qe=Ye.r,tt=Ye.g,Je=Ye.b;Ge?(g[0]=Qe,g[1]=tt,g[2]=Je,g[3]=qe,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=Qe,v[1]=tt,v[2]=Je,v[3]=qe,B.clearBufferiv(B.COLOR,0,v))}else xe|=B.COLOR_BUFFER_BIT}se&&(xe|=B.DEPTH_BUFFER_BIT),ve&&(xe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),be.dispose(),D.dispose(),le.dispose(),Te.dispose(),Ke.dispose(),he.dispose(),J.dispose(),Se.dispose(),De.dispose(),z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Xe),ie.removeEventListener("sessionend",it),ot.stop()};function de(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let F=Ne.autoReset,se=ce.enabled,ve=ce.autoUpdate,xe=ce.needsUpdate,oe=ce.type;V(),Ne.autoReset=F,ce.enabled=se,ce.autoUpdate=ve,ce.needsUpdate=xe,ce.type=oe}function _e(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function fe(F){let se=F.target;se.removeEventListener("dispose",fe),Ue(se)}function Ue(F){re(F),Te.remove(F)}function re(F){let se=Te.get(F).programs;se!==void 0&&(se.forEach(function(ve){z.releaseProgram(ve)}),F.isShaderMaterial&&z.releaseShaderCache(F))}this.renderBufferDirect=function(F,se,ve,xe,oe,Oe){se===null&&(se=ee);let Ge=oe.isMesh&&oe.matrixWorld.determinant()<0,Ye=ln(F,se,ve,xe,oe);ue.setMaterial(xe,Ge);let qe=ve.index,Qe=1;if(xe.wireframe===!0){if(qe=T.getWireframeAttribute(ve),qe===void 0)return;Qe=2}let tt=ve.drawRange,Je=ve.attributes.position,ft=tt.start*Qe,Tt=(tt.start+tt.count)*Qe;Oe!==null&&(ft=Math.max(ft,Oe.start*Qe),Tt=Math.min(Tt,(Oe.start+Oe.count)*Qe)),qe!==null?(ft=Math.max(ft,0),Tt=Math.min(Tt,qe.count)):Je!=null&&(ft=Math.max(ft,0),Tt=Math.min(Tt,Je.count));let Ht=Tt-ft;if(Ht<0||Ht===1/0)return;Se.setup(oe,xe,Ye,ve,qe);let Lt,Rt=te;if(qe!==null&&(Lt=P.get(qe),Rt=me,Rt.setIndex(Lt)),oe.isMesh)xe.wireframe===!0?(ue.setLineWidth(xe.wireframeLinewidth*Le()),Rt.setMode(B.LINES)):Rt.setMode(B.TRIANGLES);else if(oe.isLine){let $e=xe.linewidth;$e===void 0&&($e=1),ue.setLineWidth($e*Le()),oe.isLineSegments?Rt.setMode(B.LINES):oe.isLineLoop?Rt.setMode(B.LINE_LOOP):Rt.setMode(B.LINE_STRIP)}else oe.isPoints?Rt.setMode(B.POINTS):oe.isSprite&&Rt.setMode(B.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Rt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let $e=oe._multiDrawStarts,Bt=oe._multiDrawCounts,vt=oe._multiDrawCount,Wn=qe?P.get(qe).bytesPerElement:1,ls=Te.get(xe).currentProgram.getUniforms();for(let qn=0;qn<vt;qn++)ls.setValue(B,"_gl_DrawID",qn),Rt.render($e[qn]/Wn,Bt[qn])}else if(oe.isInstancedMesh)Rt.renderInstances(ft,Ht,oe.count);else if(ve.isInstancedBufferGeometry){let $e=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Bt=Math.min(ve.instanceCount,$e);Rt.renderInstances(ft,Ht,Bt)}else Rt.render(ft,Ht)};function Ce(F,se,ve){F.transparent===!0&&F.side===Nt&&F.forceSinglePass===!1?(F.side=bn,F.needsUpdate=!0,lt(F,se,ve),F.side=gn,F.needsUpdate=!0,lt(F,se,ve),F.side=Nt):lt(F,se,ve)}this.compile=function(F,se,ve=null){ve===null&&(ve=F),p=le.get(ve),p.init(se),b.push(p),ve.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),F!==ve&&F.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let xe=new Set;return F.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Oe=oe.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){let Ye=Oe[Ge];Ce(Ye,ve,oe),xe.add(Ye)}else Ce(Oe,ve,oe),xe.add(Oe)}),p=b.pop(),xe},this.compileAsync=function(F,se,ve=null){let xe=this.compile(F,se,ve);return new Promise(oe=>{function Oe(){if(xe.forEach(function(Ge){Te.get(Ge).currentProgram.isReady()&&xe.delete(Ge)}),xe.size===0){oe(F);return}setTimeout(Oe,10)}K.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Ie=null;function Pe(F){Ie&&Ie(F)}function Xe(){ot.stop()}function it(){ot.start()}let ot=new Vd;ot.setAnimationLoop(Pe),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(F){Ie=F,ie.setAnimationLoop(F),F===null?ot.stop():ot.start()},ie.addEventListener("sessionstart",Xe),ie.addEventListener("sessionend",it),this.render=function(F,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(se),se=ie.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,se,R),p=le.get(F,b.length),p.init(se),b.push(p),G.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Re.setFromProjectionMatrix(G,fi,se.reversedDepth),Q=this.localClippingEnabled,ge=q.init(this.clippingPlanes,Q),m=D.get(F,x.length),m.init(),x.push(m),ie.enabled===!0&&ie.isPresenting===!0){let Oe=y.xr.getDepthSensingMesh();Oe!==null&&Dt(Oe,se,-1/0,y.sortObjects)}Dt(F,se,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(N,O),Me=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Me&&be.addToRenderList(m,F),this.info.render.frame++,ge===!0&&q.beginShadows();let ve=p.state.shadowsArray;ce.render(ve,F,se),ge===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=m.opaque,oe=m.transmissive;if(p.setupLights(),se.isArrayCamera){let Oe=se.cameras;if(oe.length>0)for(let Ge=0,Ye=Oe.length;Ge<Ye;Ge++){let qe=Oe[Ge];rn(xe,oe,F,qe)}Me&&be.render(F);for(let Ge=0,Ye=Oe.length;Ge<Ye;Ge++){let qe=Oe[Ge];Ot(m,F,qe,qe.viewport)}}else oe.length>0&&rn(xe,oe,F,se),Me&&be.render(F),Ot(m,F,se);R!==null&&_===0&&(Fe.updateMultisampleRenderTarget(R),Fe.updateRenderTargetMipmap(R)),F.isScene===!0&&F.onAfterRender(y,F,se),Se.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],ge===!0&&q.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Dt(F,se,ve,xe){if(F.visible===!1)return;if(F.layers.test(se.layers)){if(F.isGroup)ve=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(se);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Re.intersectsSprite(F)){xe&&pe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(G);let Ge=J.update(F),Ye=F.material;Ye.visible&&m.push(F,Ge,Ye,ve,pe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Re.intersectsObject(F))){let Ge=J.update(F),Ye=F.material;if(xe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),pe.copy(F.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),pe.copy(Ge.boundingSphere.center)),pe.applyMatrix4(F.matrixWorld).applyMatrix4(G)),Array.isArray(Ye)){let qe=Ge.groups;for(let Qe=0,tt=qe.length;Qe<tt;Qe++){let Je=qe[Qe],ft=Ye[Je.materialIndex];ft&&ft.visible&&m.push(F,Ge,ft,ve,pe.z,Je)}}else Ye.visible&&m.push(F,Ge,Ye,ve,pe.z,null)}}let Oe=F.children;for(let Ge=0,Ye=Oe.length;Ge<Ye;Ge++)Dt(Oe[Ge],se,ve,xe)}function Ot(F,se,ve,xe){let oe=F.opaque,Oe=F.transmissive,Ge=F.transparent;p.setupLightsView(ve),ge===!0&&q.setGlobalState(y.clippingPlanes,ve),xe&&ue.viewport(A.copy(xe)),oe.length>0&&We(oe,se,ve),Oe.length>0&&We(Oe,se,ve),Ge.length>0&&We(Ge,se,ve),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function rn(F,se,ve,xe){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[xe.id]===void 0&&(p.state.transmissionRenderTarget[xe.id]=new nn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Xt:Kn,minFilter:jt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Oe=p.state.transmissionRenderTarget[xe.id],Ge=xe.viewport||A;Oe.setSize(Ge.z*y.transmissionResolutionScale,Ge.w*y.transmissionResolutionScale);let Ye=y.getRenderTarget(),qe=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Oe),y.getClearColor(E),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Me&&be.render(ve);let tt=y.toneMapping;y.toneMapping=Zi;let Je=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),p.setupLightsView(xe),ge===!0&&q.setGlobalState(y.clippingPlanes,xe),We(F,ve,xe),Fe.updateMultisampleRenderTarget(Oe),Fe.updateRenderTargetMipmap(Oe),K.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Tt=0,Ht=se.length;Tt<Ht;Tt++){let Lt=se[Tt],Rt=Lt.object,$e=Lt.geometry,Bt=Lt.material,vt=Lt.group;if(Bt.side===Nt&&Rt.layers.test(xe.layers)){let Wn=Bt.side;Bt.side=bn,Bt.needsUpdate=!0,mt(Rt,ve,xe,$e,Bt,vt),Bt.side=Wn,Bt.needsUpdate=!0,ft=!0}}ft===!0&&(Fe.updateMultisampleRenderTarget(Oe),Fe.updateRenderTargetMipmap(Oe))}y.setRenderTarget(Ye,qe,Qe),y.setClearColor(E,j),Je!==void 0&&(xe.viewport=Je),y.toneMapping=tt}function We(F,se,ve){let xe=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Oe=F.length;oe<Oe;oe++){let Ge=F[oe],Ye=Ge.object,qe=Ge.geometry,Qe=Ge.group,tt=Ge.material;tt.allowOverride===!0&&xe!==null&&(tt=xe),Ye.layers.test(ve.layers)&&mt(Ye,se,ve,qe,tt,Qe)}}function mt(F,se,ve,xe,oe,Oe){F.onBeforeRender(y,se,ve,xe,oe,Oe),F.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),oe.onBeforeRender(y,se,ve,xe,F,Oe),oe.transparent===!0&&oe.side===Nt&&oe.forceSinglePass===!1?(oe.side=bn,oe.needsUpdate=!0,y.renderBufferDirect(ve,se,xe,oe,F,Oe),oe.side=gn,oe.needsUpdate=!0,y.renderBufferDirect(ve,se,xe,oe,F,Oe),oe.side=Nt):y.renderBufferDirect(ve,se,xe,oe,F,Oe),F.onAfterRender(y,se,ve,xe,oe,Oe)}function lt(F,se,ve){se.isScene!==!0&&(se=ee);let xe=Te.get(F),oe=p.state.lights,Oe=p.state.shadowsArray,Ge=oe.state.version,Ye=z.getParameters(F,oe.state,Oe,se,ve),qe=z.getProgramCacheKey(Ye),Qe=xe.programs;xe.environment=F.isMeshStandardMaterial?se.environment:null,xe.fog=se.fog,xe.envMap=(F.isMeshStandardMaterial?he:Ke).get(F.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&F.envMap===null?se.environmentRotation:F.envMapRotation,Qe===void 0&&(F.addEventListener("dispose",fe),Qe=new Map,xe.programs=Qe);let tt=Qe.get(qe);if(tt!==void 0){if(xe.currentProgram===tt&&xe.lightsStateVersion===Ge)return Gt(F,Ye),tt}else Ye.uniforms=z.getUniforms(F),F.onBeforeCompile(Ye,y),tt=z.acquireProgram(Ye,qe),Qe.set(qe,tt),xe.uniforms=Ye.uniforms;let Je=xe.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Je.clippingPlanes=q.uniform),Gt(F,Ye),xe.needsLights=Ct(F),xe.lightsStateVersion=Ge,xe.needsLights&&(Je.ambientLightColor.value=oe.state.ambient,Je.lightProbe.value=oe.state.probe,Je.directionalLights.value=oe.state.directional,Je.directionalLightShadows.value=oe.state.directionalShadow,Je.spotLights.value=oe.state.spot,Je.spotLightShadows.value=oe.state.spotShadow,Je.rectAreaLights.value=oe.state.rectArea,Je.ltc_1.value=oe.state.rectAreaLTC1,Je.ltc_2.value=oe.state.rectAreaLTC2,Je.pointLights.value=oe.state.point,Je.pointLightShadows.value=oe.state.pointShadow,Je.hemisphereLights.value=oe.state.hemi,Je.directionalShadowMap.value=oe.state.directionalShadowMap,Je.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Je.spotShadowMap.value=oe.state.spotShadowMap,Je.spotLightMatrix.value=oe.state.spotLightMatrix,Je.spotLightMap.value=oe.state.spotLightMap,Je.pointShadowMap.value=oe.state.pointShadowMap,Je.pointShadowMatrix.value=oe.state.pointShadowMatrix),xe.currentProgram=tt,xe.uniformsList=null,tt}function _t(F){if(F.uniformsList===null){let se=F.currentProgram.getUniforms();F.uniformsList=qs.seqWithValue(se.seq,F.uniforms)}return F.uniformsList}function Gt(F,se){let ve=Te.get(F);ve.outputColorSpace=se.outputColorSpace,ve.batching=se.batching,ve.batchingColor=se.batchingColor,ve.instancing=se.instancing,ve.instancingColor=se.instancingColor,ve.instancingMorph=se.instancingMorph,ve.skinning=se.skinning,ve.morphTargets=se.morphTargets,ve.morphNormals=se.morphNormals,ve.morphColors=se.morphColors,ve.morphTargetsCount=se.morphTargetsCount,ve.numClippingPlanes=se.numClippingPlanes,ve.numIntersection=se.numClipIntersection,ve.vertexAlphas=se.vertexAlphas,ve.vertexTangents=se.vertexTangents,ve.toneMapping=se.toneMapping}function ln(F,se,ve,xe,oe){se.isScene!==!0&&(se=ee),Fe.resetTextureUnits();let Oe=se.fog,Ge=xe.isMeshStandardMaterial?se.environment:null,Ye=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:an,qe=(xe.isMeshStandardMaterial?he:Ke).get(xe.envMap||Ge),Qe=xe.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,tt=!!ve.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Je=!!ve.morphAttributes.position,ft=!!ve.morphAttributes.normal,Tt=!!ve.morphAttributes.color,Ht=Zi;xe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Lt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Rt=Lt!==void 0?Lt.length:0,$e=Te.get(xe),Bt=p.state.lights;if(ge===!0&&(Q===!0||F!==w)){let In=F===w&&xe.id===S;q.setState(xe,F,In)}let vt=!1;xe.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Bt.state.version||$e.outputColorSpace!==Ye||oe.isBatchedMesh&&$e.batching===!1||!oe.isBatchedMesh&&$e.batching===!0||oe.isBatchedMesh&&$e.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&$e.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&$e.instancing===!1||!oe.isInstancedMesh&&$e.instancing===!0||oe.isSkinnedMesh&&$e.skinning===!1||!oe.isSkinnedMesh&&$e.skinning===!0||oe.isInstancedMesh&&$e.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&$e.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&$e.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&$e.instancingMorph===!1&&oe.morphTexture!==null||$e.envMap!==qe||xe.fog===!0&&$e.fog!==Oe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==q.numPlanes||$e.numIntersection!==q.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==tt||$e.morphTargets!==Je||$e.morphNormals!==ft||$e.morphColors!==Tt||$e.toneMapping!==Ht||$e.morphTargetsCount!==Rt)&&(vt=!0):(vt=!0,$e.__version=xe.version);let Wn=$e.currentProgram;vt===!0&&(Wn=lt(xe,se,oe));let ls=!1,qn=!1,ca=!1,zt=Wn.getUniforms(),Qn=$e.uniforms;if(ue.useProgram(Wn.program)&&(ls=!0,qn=!0,ca=!0),xe.id!==S&&(S=xe.id,qn=!0),ls||w!==F){ue.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),zt.setValue(B,"projectionMatrix",F.projectionMatrix),zt.setValue(B,"viewMatrix",F.matrixWorldInverse);let kn=zt.map.cameraPosition;kn!==void 0&&kn.setValue(B,Y.setFromMatrixPosition(F.matrixWorld)),ne.logarithmicDepthBuffer&&zt.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&zt.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,qn=!0,ca=!0)}if(oe.isSkinnedMesh){zt.setOptional(B,oe,"bindMatrix"),zt.setOptional(B,oe,"bindMatrixInverse");let In=oe.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),zt.setValue(B,"boneTexture",In.boneTexture,Fe))}oe.isBatchedMesh&&(zt.setOptional(B,oe,"batchingTexture"),zt.setValue(B,"batchingTexture",oe._matricesTexture,Fe),zt.setOptional(B,oe,"batchingIdTexture"),zt.setValue(B,"batchingIdTexture",oe._indirectTexture,Fe),zt.setOptional(B,oe,"batchingColorTexture"),oe._colorsTexture!==null&&zt.setValue(B,"batchingColorTexture",oe._colorsTexture,Fe));let ei=ve.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&Z.update(oe,ve,Wn),(qn||$e.receiveShadow!==oe.receiveShadow)&&($e.receiveShadow=oe.receiveShadow,zt.setValue(B,"receiveShadow",oe.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(Qn.envMap.value=qe,Qn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&se.environment!==null&&(Qn.envMapIntensity.value=se.environmentIntensity),qn&&(zt.setValue(B,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&oi(Qn,ca),Oe&&xe.fog===!0&&$.refreshFogUniforms(Qn,Oe),$.refreshMaterialUniforms(Qn,xe,k,L,p.state.transmissionRenderTarget[F.id]),qs.upload(B,_t($e),Qn,Fe)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(qs.upload(B,_t($e),Qn,Fe),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&zt.setValue(B,"center",oe.center),zt.setValue(B,"modelViewMatrix",oe.modelViewMatrix),zt.setValue(B,"normalMatrix",oe.normalMatrix),zt.setValue(B,"modelMatrix",oe.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let In=xe.uniformsGroups;for(let kn=0,xl=In.length;kn<xl;kn++){let Ar=In[kn];De.update(Ar,Wn),De.bind(Ar,Wn)}}return Wn}function oi(F,se){F.ambientLightColor.needsUpdate=se,F.lightProbe.needsUpdate=se,F.directionalLights.needsUpdate=se,F.directionalLightShadows.needsUpdate=se,F.pointLights.needsUpdate=se,F.pointLightShadows.needsUpdate=se,F.spotLights.needsUpdate=se,F.spotLightShadows.needsUpdate=se,F.rectAreaLights.needsUpdate=se,F.hemisphereLights.needsUpdate=se}function Ct(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(F,se,ve){let xe=Te.get(F);xe.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),Te.get(F.texture).__webglTexture=se,Te.get(F.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:ve,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,se){let ve=Te.get(F);ve.__webglFramebuffer=se,ve.__useDefaultFramebuffer=se===void 0};let sn=B.createFramebuffer();this.setRenderTarget=function(F,se=0,ve=0){R=F,C=se,_=ve;let xe=!0,oe=null,Oe=!1,Ge=!1;if(F){let qe=Te.get(F);if(qe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(B.FRAMEBUFFER,null),xe=!1;else if(qe.__webglFramebuffer===void 0)Fe.setupRenderTarget(F);else if(qe.__hasExternalTextures)Fe.rebindTextures(F,Te.get(F.texture).__webglTexture,Te.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Je=F.depthTexture;if(qe.__boundDepthTexture!==Je){if(Je!==null&&Te.has(Je)&&(F.width!==Je.image.width||F.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(F)}}let Qe=F.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ge=!0);let tt=Te.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(tt[se])?oe=tt[se][ve]:oe=tt[se],Oe=!0):F.samples>0&&Fe.useMultisampledRTT(F)===!1?oe=Te.get(F).__webglMultisampledFramebuffer:Array.isArray(tt)?oe=tt[ve]:oe=tt,A.copy(F.viewport),I.copy(F.scissor),U=F.scissorTest}else A.copy(X).multiplyScalar(k).floor(),I.copy(ae).multiplyScalar(k).floor(),U=Ee;if(ve!==0&&(oe=sn),ue.bindFramebuffer(B.FRAMEBUFFER,oe)&&xe&&ue.drawBuffers(F,oe),ue.viewport(A),ue.scissor(I),ue.setScissorTest(U),Oe){let qe=Te.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+se,qe.__webglTexture,ve)}else if(Ge){let qe=se;for(let Qe=0;Qe<F.textures.length;Qe++){let tt=Te.get(F.textures[Qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,ve,qe)}}else if(F!==null&&ve!==0){let qe=Te.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qe.__webglTexture,ve)}S=-1},this.readRenderTargetPixels=function(F,se,ve,xe,oe,Oe,Ge,Ye=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Te.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ge!==void 0&&(qe=qe[Ge]),qe){ue.bindFramebuffer(B.FRAMEBUFFER,qe);try{let Qe=F.textures[Ye],tt=Qe.format,Je=Qe.type;if(!ne.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=F.width-xe&&ve>=0&&ve<=F.height-oe&&(F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ye),B.readPixels(se,ve,xe,oe,ye.convert(tt),ye.convert(Je),Oe))}finally{let Qe=R!==null?Te.get(R).__webglFramebuffer:null;ue.bindFramebuffer(B.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(F,se,ve,xe,oe,Oe,Ge,Ye=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Te.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ge!==void 0&&(qe=qe[Ge]),qe)if(se>=0&&se<=F.width-xe&&ve>=0&&ve<=F.height-oe){ue.bindFramebuffer(B.FRAMEBUFFER,qe);let Qe=F.textures[Ye],tt=Qe.format,Je=Qe.type;if(!ne.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.bufferData(B.PIXEL_PACK_BUFFER,Oe.byteLength,B.STREAM_READ),F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ye),B.readPixels(se,ve,xe,oe,ye.convert(tt),ye.convert(Je),0);let Tt=R!==null?Te.get(R).__webglFramebuffer:null;ue.bindFramebuffer(B.FRAMEBUFFER,Tt);let Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await md(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Oe),B.deleteBuffer(ft),B.deleteSync(Ht),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,se=null,ve=0){let xe=Math.pow(2,-ve),oe=Math.floor(F.image.width*xe),Oe=Math.floor(F.image.height*xe),Ge=se!==null?se.x:0,Ye=se!==null?se.y:0;Fe.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,ve,0,0,Ge,Ye,oe,Oe),ue.unbindTexture()};let $t=B.createFramebuffer(),cs=B.createFramebuffer();this.copyTextureToTexture=function(F,se,ve=null,xe=null,oe=0,Oe=null){Oe===null&&(oe!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Oe=oe,oe=0):Oe=0);let Ge,Ye,qe,Qe,tt,Je,ft,Tt,Ht,Lt=F.isCompressedTexture?F.mipmaps[Oe]:F.image;if(ve!==null)Ge=ve.max.x-ve.min.x,Ye=ve.max.y-ve.min.y,qe=ve.isBox3?ve.max.z-ve.min.z:1,Qe=ve.min.x,tt=ve.min.y,Je=ve.isBox3?ve.min.z:0;else{let ei=Math.pow(2,-oe);Ge=Math.floor(Lt.width*ei),Ye=Math.floor(Lt.height*ei),F.isDataArrayTexture?qe=Lt.depth:F.isData3DTexture?qe=Math.floor(Lt.depth*ei):qe=1,Qe=0,tt=0,Je=0}xe!==null?(ft=xe.x,Tt=xe.y,Ht=xe.z):(ft=0,Tt=0,Ht=0);let Rt=ye.convert(se.format),$e=ye.convert(se.type),Bt;se.isData3DTexture?(Fe.setTexture3D(se,0),Bt=B.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Fe.setTexture2DArray(se,0),Bt=B.TEXTURE_2D_ARRAY):(Fe.setTexture2D(se,0),Bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,se.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,se.unpackAlignment);let vt=B.getParameter(B.UNPACK_ROW_LENGTH),Wn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ls=B.getParameter(B.UNPACK_SKIP_PIXELS),qn=B.getParameter(B.UNPACK_SKIP_ROWS),ca=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Lt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,tt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Je);let zt=F.isDataArrayTexture||F.isData3DTexture,Qn=se.isDataArrayTexture||se.isData3DTexture;if(F.isDepthTexture){let ei=Te.get(F),In=Te.get(se),kn=Te.get(ei.__renderTarget),xl=Te.get(In.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,kn.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,xl.__webglFramebuffer);for(let Ar=0;Ar<qe;Ar++)zt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,oe,Je+Ar),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.get(se).__webglTexture,Oe,Ht+Ar)),B.blitFramebuffer(Qe,tt,Ge,Ye,ft,Tt,Ge,Ye,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(oe!==0||F.isRenderTargetTexture||Te.has(F)){let ei=Te.get(F),In=Te.get(se);ue.bindFramebuffer(B.READ_FRAMEBUFFER,$t),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,cs);for(let kn=0;kn<qe;kn++)zt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ei.__webglTexture,oe,Je+kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ei.__webglTexture,oe),Qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,In.__webglTexture,Oe,Ht+kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,In.__webglTexture,Oe),oe!==0?B.blitFramebuffer(Qe,tt,Ge,Ye,ft,Tt,Ge,Ye,B.COLOR_BUFFER_BIT,B.NEAREST):Qn?B.copyTexSubImage3D(Bt,Oe,ft,Tt,Ht+kn,Qe,tt,Ge,Ye):B.copyTexSubImage2D(Bt,Oe,ft,Tt,Qe,tt,Ge,Ye);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Qn?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(Bt,Oe,ft,Tt,Ht,Ge,Ye,qe,Rt,$e,Lt.data):se.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,Oe,ft,Tt,Ht,Ge,Ye,qe,Rt,Lt.data):B.texSubImage3D(Bt,Oe,ft,Tt,Ht,Ge,Ye,qe,Rt,$e,Lt):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Oe,ft,Tt,Ge,Ye,Rt,$e,Lt.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Oe,ft,Tt,Lt.width,Lt.height,Rt,Lt.data):B.texSubImage2D(B.TEXTURE_2D,Oe,ft,Tt,Ge,Ye,Rt,$e,Lt);B.pixelStorei(B.UNPACK_ROW_LENGTH,vt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Wn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ls),B.pixelStorei(B.UNPACK_SKIP_ROWS,qn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ca),Oe===0&&se.generateMipmaps&&B.generateMipmap(Bt),ue.unbindTexture()},this.initRenderTarget=function(F){Te.get(F).__webglFramebuffer===void 0&&Fe.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Fe.setTextureCube(F,0):F.isData3DTexture?Fe.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Fe.setTexture2DArray(F,0):Fe.setTexture2D(F,0),ue.unbindTexture()},this.resetState=function(){C=0,_=0,R=null,ue.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Qa(i){let e=new Set;return i.traverse(t=>{if(t.isMesh)for(let n of[].concat(t.material))e.add(n)}),[...e]}function Xd({toast:i,sound:e,changed:t,shadows:n,random:r=Math.random}={}){let s=[],a=new Pt,o=!1,c=!1;function l(d,{floatXZ:g,ceilingY:v,radius:m,surface:p="wood",room:x}){let b=d.position.clone(),y=d.quaternion.clone(),M=v-m-.08-b.y;if(!(M>0))return;let C=r()*2*Math.PI,_=new H(Math.cos(C),0,Math.sin(C)).normalize(),R=[];d.traverse(w=>{w.isMesh&&w.castShadow&&R.push(w)});let S={node:d,home:b,rest:y,axis:_,phase:C,top:M,dx:g?g[0]-b.x:0,dz:g?g[1]-b.z:0,room:x,surface:p,casters:R,lift:Qa(d).map(w=>w.uDynamicLift).filter(Boolean),speed:.35+r()*.65,angle:0,y:0,v:0,t:0,contact:!1,delay:r()*.6,landed:!1,done:!o};s.push(S),o&&(c=!0,h(S,!1),n?.())}function h(d,g){for(let v of d.casters)v.castShadow=g}function f(d){if(o!==d){o=d,c=!!s.length;for(let g of s)g.delay=r()*(d?.6:.32),g.done=g.contact=g.landed=!1,g.v=0,g.startY=g.y,g.startAngle=Math.atan2(Math.sin(g.angle),Math.cos(g.angle)),h(g,!1);n?.(),t?.(d),i?.(d?"Gravity Inverted \xB7 Touch the blue box again to restore":"Gravity Restored"),e?.(d?"antigrav_on":"antigrav_off",null,.14)}}function u(d){if(!c)return!1;let g=!1;for(let v=0;v<s.length;v++){let m=s[v],p=m.node;if(m.done||(g=!0,p.userData.inspecting))continue;let x=d;if(m.delay>0){if(m.delay-=x,m.delay>0)continue;x=-m.delay}m.t+=x;let b=m.phase+m.t*.81;if(o&&m.contact){let _=Math.max(0,m.top-.026-.015*Math.sin(b*2));m.v+=((_-m.y)*45-m.v*9)*x,m.y=ke.clamp(m.y+m.v*x,0,m.top)}else{let _=o?1.85:-4.6;if(m.y+=(m.v+.5*_*x)*x,m.v+=_*x,o&&m.y>=m.top)m.y=m.top,m.v*=-.17,m.contact=!0;else if(!o&&m.y<=0&&(m.y=0,!m.landed&&m.startY>.04&&e?.({fabric:"rug",ceramic:"tile"}[m.surface]??"wood",p,.044,m.room),m.landed=!0,m.v*=.13,m.v<.11)){m.done=!0,p.position.copy(m.home),p.quaternion.copy(m.rest),m.angle=0;for(let R of m.lift)R.value=0;continue}}let y=Math.min(1,m.y/.65);o?m.angle=Math.PI*ke.smoothstep(m.y/m.top,0,.94):m.angle=m.startY?m.startAngle*ke.smoothstep(m.y,0,m.startY):0;let M=ke.smoothstep(m.y,0,Math.min(1.3,m.top));p.position.set(m.home.x+M*m.dx+.04*y*Math.sin(b),m.home.y+m.y,m.home.z+M*m.dz+.035*y*Math.cos(.83*b)),p.quaternion.copy(m.rest).multiply(a.setFromAxisAngle(m.axis,m.angle)),p.rotateY(y*(.47*Math.sin(b)+.68*Math.sin(m.t*m.speed)));let C=ke.smoothstep(Math.hypot(m.y,p.position.x-m.home.x,p.position.z-m.home.z),0,.25);for(let _=0;_<m.lift.length;_++)m.lift[_].value=C}if(!g){c=!1;for(let v of s)h(v,!0);n?.()}return!0}return{register:l,update:u,set:f,toggle:()=>f(!o),get inverted(){return o},get active(){return c}}}function jd({camera:i,onActive:e,shadows:t}){let n=new H,r=new H,s=new H,a=new Pt,o=new Pt,c=new wn,l,h,f,u,d,g,v,m,p,x,b=new Map,y=(A,I)=>{f+=A*.009,u=ke.clamp(u+I*.009,-Math.PI/2,Math.PI/2)},M=A=>{d=ke.clamp(d*A,.62,1.65)};function C(A,I){if(typeof document>"u")return;let U=h=document.createElement("div");U.setAttribute("role","dialog"),U.setAttribute("aria-modal","true"),U.setAttribute("aria-label",A),U.tabIndex=-1,U.style.cssText="position:fixed;inset:0;z-index:9999;touch-action:none;user-select:none;cursor:grab;outline:none;background:radial-gradient(ellipse,transparent 30%,#05050770);display:flex;align-items:flex-end;justify-content:center";let E=document.createElement("div");E.style.cssText="margin:0 14px max(6vh,env(safe-area-inset-bottom));padding:12px 26px;border:1px solid #ffffff30;border-radius:36px;background:#121214cf;backdrop-filter:blur(16px);color:white;text-align:center;font:500 14px/1.5 system-ui;pointer-events:none",E.textContent=[A,I].filter(Boolean).join(" \xB7 ");let j=document.createElement("div");j.style.cssText="font-size:12px;color:#fffc;font-weight:400",j.textContent="Drag to rotate \xB7 ESC or Click to put back",E.append(j),U.append(E),document.body.append(U),document.exitPointerLock?.(),U.focus({preventScroll:!0}),window.addEventListener("keydown",_,!0);let W=0;function L(){let[k,N]=b.values();return Math.max(1,Math.hypot(k.clientX-N.clientX,k.clientY-N.clientY))}U.onpointerdown=k=>{U.setPointerCapture(k.pointerId),b.set(k.pointerId,k),W=b.size>1?1/0:0,U.style.cursor="grabbing"},U.onpointermove=k=>{let N=b.get(k.pointerId);if(!N)return;let O=b.size===2&&L();if(b.set(k.pointerId,k),O)return M(L()/O);let X=k.clientX-N.clientX,ae=k.clientY-N.clientY;W+=Math.hypot(X,ae),y(X,ae)},U.onpointercancel=U.onpointerup=k=>{b.delete(k.pointerId)&&(b.size||(U.style.cursor="grab"),k.type==="pointerup"&&W<5&&S())},U.onwheel=k=>{k.preventDefault(),M(Math.exp(-k.deltaY*.0015))}}function _(A){A.stopImmediatePropagation(),A.code==="Escape"&&(A.preventDefault(),S())}function R(A,{title:I=A?.name,subtitle:U,scale:E=1,rotation:j=[0,0,0]}={}){if(l||!A)return!1;A.updateWorldMatrix(!0,!0);let W=new ut().setFromObject(A,!0);if(W.isEmpty())return!1;W.getCenter(n);let L=W.getSize(s).length()*.5;A.worldToLocal(n);let k=[];A.traverse(O=>{O.isMesh&&O.castShadow&&(k.push(O),O.castShadow=!1)});let N=Qa(A).map(O=>[O,O.uDynamicLift?.value??0]);return l={node:A,mats:N,casters:k,scale:E,radius:L,position:A.position.clone(),q:A.quaternion.clone(),s:A.scale.clone(),closing:!1,orient:new Pt().setFromEuler(new wn(...j))},A.userData.inspecting=!0,p=x=g=v=f=u=0,d=m=1,e?.(!0),t?.(),C(I,U),!0}function S(){l&&(l.closing=!0)}function w(A){if(!l)return;let{node:I,q:U,s:E,position:j,radius:W,mats:L,closing:k,orient:N}=l,O=k?0:1,X=17,ae=x+X*(p-O),Ee=Math.exp(-X*A);if(p=O+(p-O+ae*A)*Ee,x=(x-X*ae*A)*Ee,k&&p<5e-4){I.position.copy(j),I.quaternion.copy(U),I.scale.copy(E);for(let[Y,pe]of L)Y.uDynamicLift&&(Y.uDynamicLift.value=pe),Y.uInspect&&(Y.uInspect.value=0);for(let Y of l.casters)Y.castShadow=!0;delete I.userData.inspecting,l=null,b.clear(),h&&(window.removeEventListener("keydown",_,!0),h.remove(),h=null),t?.(),e?.(!1);return}g=ke.damp(g,u,18,A),v=ke.damp(v,f,18,A),m=ke.damp(m,d,16,A);let Re=.66,ge=Re*Math.tan(i.getEffectiveFOV()*Math.PI/360)*Math.min(1,i.aspect),Q=Math.min(Re*.74,ge*.7*l.scale*m)/Math.max(W,1e-4);i.localToWorld(r.set(0,0,-Re)),i.getWorldQuaternion(o),I.parent&&(I.parent.worldToLocal(r),o.premultiply(I.parent.getWorldQuaternion(a).invert())),o.multiply(a.setFromEuler(c.set(g,v,0,"YXZ"))).multiply(N),I.scale.copy(E).multiplyScalar(ke.lerp(1,Q,p)),I.quaternion.copy(U).slerp(o,p),s.copy(n).multiply(E).applyQuaternion(U).add(j),I.position.lerpVectors(s,r,p).sub(s.copy(n).multiply(I.scale).applyQuaternion(I.quaternion));let G=ke.smoothstep(I.position.distanceTo(j),0,.25);for(let[Y,pe]of L)Y.uDynamicLift&&(Y.uDynamicLift.value=Math.max(pe,G)),Y.uInspect&&(Y.uInspect.value=p)}return{open:R,close:S,update:w,rotate:y,magnify:M,get active(){return!!l}}}function Yd(i,e,t){let n=new ut().setFromObject(i),r=new bt({uniforms:{t,center:{value:n.getCenter(new H)},span:{value:n.getSize(new H).x}},transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0,vertexShader:`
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
      }`});i.traverse(s=>{s.isMesh&&(s.material=r,s.castShadow=!1,s.userData.glass=!0)})}function Kd(i,e,t){let n=new Va,r=new Tn(1,1);n.index=r.index,n.attributes=r.attributes,n.instanceCount=12;let s=new bt({uniforms:{t},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`)},i.needsUpdate=!0}function Zd(i,e){let t=i?.masterNode?.();if(!t||!e)return;let n=t.context,r=n.currentTime,s=n.createGain(),a=n.createPanner(),o=e.getWorldPosition(new H);a.positionX.value=o.x,a.positionY.value=o.y,a.positionZ.value=o.z,s.connect(a).connect(t),s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(.022,r+.65),s.gain.exponentialRampToValueAtTime(1e-5,r+7.9);for(let c of[50,57,61,64,69])for(let l of[-4,4]){let h=n.createOscillator();h.frequency.value=440*2**((c-69)/12),h.detune.value=l,h.connect(s),h.start(r),h.stop(r+8)}}function $d(i){let e=i.onBeforeCompile,t=i.customProgramCacheKey(),n=i.metalness>.7;if(i.userData.cavity==="bunny"&&i.name.endsWith("_obsidian")){i.envMapIntensity=1.1,i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
          (vec3(.58,.71,.88)*rim+vec3(.38,.35,.30)*pow(keyLight,8.));`)}}var sx="water_tap fridge_chime microwave_hum microwave_ding toaster_pop simmer_loop fan_hum printer_step shredder antigrav_on antigrav_off globe_spin gift_chime vinyl_drop tardis_warp";function tp(i,e="audio/"){for(let t of sx.split(" "))i.audio.clips[t]=[e+t+".wav"]}var Qd={hallEasterBunny:["Golden Collectible Bunny","A gift from the Hall"],officeGlobeSpin:["Vintage World Globe","23.5\xB0 axial tilt"],printerPostcard:["Greetings from New York","Apartment postcard"],zerog_kitchen_enamel_pot:["Enamel Dutch Oven","Kitchen"],zerog_living_pillow_geo:["Mid-Century Pillow","Mid-century textile"],zerog_music_piano_bowl:["Turned Piano Bowl","Music room"],zerog_office_binoculars:["Vintage Binoculars","Manhattan"],zerog_office_bull:["Desk Bull","Office"]},Ys={faucetHandle:"Turn On Faucet",fridgeDoor:"Open Fridge",microwaveDoor:"Open Microwave",microwaveStart:"Run Microwave \xB7 10s",toasterLever:"Pop Toast",stoveBurner:"Simmer Pot",potLid:"Lift Lid",xmas_tree_fairy_lights:"Cycle Tree Lights",hallGiftLid:"Open Gift Box",hallCredenzaL:"Open Credenza",hallCredenzaR:"Open Credenza",pianoDemo:"Play Satie Demo",tardisPoster:"Touch the Blue Box",daw:"Play Studio Loop",bedroomFanBlades:"Cycle Fan Speed",printer:"Print NYC Postcard",closetDoorL:"Open Closet",closetDoorR:"Open Closet",bedroomShadeL:"Roll Shade",bedroomShadeR:"Roll Shade",officeFanBlades:"Toggle Desk Fan",officeGlobeSpin:"Spin Globe \xB7 F Inspect",shredderPaper:"Shred Memo",zerog_office_binoculars:"Telephoto \xB7 F Inspect"},ep={deskFanPick:"officeFanBlades",fanHub:"bedroomFanBlades",treePick:"xmas_tree_fairy_lights",potPick:"stoveBurner",tapPick:"faucetHandle",hallGiftBase:"hallGiftLid",zerog_kitchen_toaster_body:"toasterLever",toasterToast:"toasterLever",potSimmer:"stoveBurner",studioMidi:"daw",studioMonitor:"daw",printerSlot:"printer",xmas_tree_star:"xmas_tree_fairy_lights"},ax={nyc_office:[["deskFanPick","officeFanBlades",[-2.051,.79,4.361],[.23,.23,.21]]],nyc_living_room:[["treePick","xmas_tree_fairy_lights",[-5.13,1.19,-2.12],[.59,1.49,.62]]],nyc_music_bedroom:[["tardisPoster","tardisGlow",[-7.757,2.012,3.553],[.008,.817,.545]],["pianoDemo","pianoKeyGlow",[-4.899,.902,2.649],[.035,.069,1.36]]],nyc_kitchen_dining:[["potPick","potLid",[-13.33,.997,.368],[.235,.116,.235]],["tapPick","faucetHandle",[-13.08,1.014,1.806],[.11,.18,.09]],["microwaveStart","microwaveDoor",[-13.464,1.598,.242],[.032,.37,.138]]],nyc_bedroom:[["fanHub","bedroomFanBlades",[1.78,2.537,-5.284],[.29,.27,.29]],["printer","printerPostcard",[3.678,.621,-4.014],[.345,.397,.423]]]},ox=["Warm Classic","Starlight Twinkle","Cozy Candle Flicker","Off"],cx={nyc_living_room:3.09764,nyc_office:2.7685,nyc_bedroom:2.78964,nyc_music_bedroom:2.99453,nyc_kitchen_dining:2.9046},np=[0,1,0],lx=new H(...np),Vu=2*Math.PI,Ks=(i,e=0,t=1)=>ke.smoothstep(i,e,t),xr=[];for(let i=0;i<10;i++){let e=i*3,t=i%2===0;xr.push([e,t?43:38,.41]),(t?[59,62,66]:[57,61,66]).forEach((r,s)=>xr.push([e+1+s*.019,r,.32+s*.038]))}[78,81,79,78,73,71,73,74,69].forEach((i,e)=>xr.push([13+e,i,.59-.014*e]));xr.sort((i,e)=>i[0]-e[0]);function ux(i,e,t){let n=new pi(1,1,1),r=new Wi(n,new fn({color:16760169,transparent:!0,opacity:.76,depthWrite:!1}),16);r.userData.glass=r.userData.eggDynamic=!0,r.frustumCulled=!1,r.visible=!1,i.add(r);let s=new je,a=new Map,[o,c]=e;return{play(l){a.set(l,0)},update(l){if(!a.size)return;let h=0;for(let[f,u]of a){if(u>.57){a.delete(f);continue}a.set(f,u+l);let d=f-21,g=d%12,v=Math.floor(d/12)*7+[0,.5,1,2,2.5,3,3.5,4,5,5.5,6,6.5][g],m=v%1!==0,p=o+(v+.5)*(c-o)/52,x=(m?.092:.135)*(1-Ks(u,.26,.57)),b=t?.[f-21];if(b?(s.makeScale(...b.size).setPosition(...b.center),s.elements[0]*=1-Ks(u,.26,.57)):(s.makeScale(x,.001,m?.012:.019),s.setPosition(-5.028+(p-o)*.021+(m?.021:0),m?.711:.693,p)),r.setMatrixAt(h++,s),h===16)break}r.count=h,r.visible=h>0,r.instanceMatrix.needsUpdate=!0}}}function ip({camera:i,audio:e,lights:t,screens:n,player:r,input:s,toast:a,shadows:o,invalidate:c,manifest:l=[],piano:h,keyPositions:f,setFov:u,random:d}={}){let g=new Map,v=new Map,m=new Map,p={value:0},x={value:0},b={tree:0,fan:0,deskFan:!1,microwave:0,toaster:0,printed:!1,demo:!1,zoom:!1,water:!1,simmer:!1,gift:!1,fridge:!1},y=0,M,C,_,R,S,w,A=0,I=0,U=0,E=0,j=0,W=!1,L=0,k=0,N=0,O=0,X=he=>g.get(he),ae=he=>X(he)?.node;function Ee(he,P,T=.12,J,z=!1){let $=typeof P=="string"?ae(P):P;if(!(!$&&!i))return e?.play?.(he,$??i,new H,{room:J,volume:T,loop:z})}function Re(he,P,T,J=.075,z=1){let $=v.get(he);if($)T?($.rate=z,$.voice?.source.playbackRate.setTargetAtTime(z,$.voice.source.context.currentTime,.2)):(v.delete(he),$.voice&&ge($.voice));else if(T){let D={rate:z};v.set(he,D),Promise.resolve(Ee(P,he,J,X(he)?.room,!0)).then(le=>{if(le){if(v.get(he)!==D)return ge(le);D.voice=le,le.source.playbackRate.value=D.rate}})}}function ge(he){he.volume=0,he.source.stop(he.source.context.currentTime+.4)}let Q=Xd({toast:a,sound:Ee,shadows:o,random:d,changed:he=>{R&&(R.checked=he)}}),G=jd({camera:i,shadows:o,onActive:he=>{he&&(r?.interrupt(),r?.keys.clear(),s?.reset()),c?.()}});function Y(he,P){P.updateWorldMatrix(!0,!0);let T=new Map,J=new Map,z=[],$=[];P.traverse(D=>{if(D.parent?.name.startsWith("zerog_")&&!D.userData.part)return;D.name&&T.set(D.name,D);let le=D.material?.name;le==="Xmas Fairy Glow"&&T.set("xmas_tree_fairy_lights",D),le==="Xmas Star Glow"&&T.set("xmas_tree_star",D),(le==="Evergreen"||le==="Evergreen.001")&&z.push(D);let q=D.userData.egg??D.name;q==="pianoKeyGlow"&&(D.visible=!1,D.userData.glass=!0,g.set(q,{node:D})),(Ys[q]||Qd[q]||ep[q]||D.userData.inspectable||D.userData.zerog||q.startsWith("zerog_")||/^(faucetWater|faucetRipple|fridgeInterior|fridgeLight|microwaveLight|microwavePlate|toasterCoils|toasterToast|xmas_tree_star|turntableArm|turntableLed|tardisGlow)$/.test(q))&&J.set(q,{id:q,node:D.name,...D.userData})});for(let D of["xmas_tree_fairy_lights","xmas_tree_star"])T.has(D)&&!J.has(D)&&J.set(D,{id:D});for(let[D,le,q,ce]of ax[he]??[]){if(!T.has(le)||T.has(D))continue;let be=new gt(new pi(...ce),new fn({visible:!1}));be.name=D,be.position.fromArray(q),P.add(be),T.set(D,be),J.set(D,{id:D})}for(let D of l){if(D.room&&D.room!==he)continue;let le=D.id??D.node;le!==D.node&&J.delete(D.node),J.set(le,{...J.get(le),...D,id:le})}for(let[D,le]of J){let q=T.get(le.node??D)??T.get(yt.sanitizeNodeName(le.node??D));if(!q||g.has(D)||D==="pianoKeyGlow")continue;let ce=new ut().setFromObject(q);if(ce.isEmpty())continue;let be=ce.getCenter(new H),Z=new mn;P.add(Z),Z.position.copy(be),le.pivot||le.restCenter?Z.position.fromArray(le.pivot??le.restCenter):q.userData.part===D&&q.position.lengthSq()&&Z.position.copy(q.position),Z.attach(q);let te=le.zerog??D.startsWith("zerog_"),me=Qa(Z),[ye,Se]=Qd[D]??[],De=le.inspectable??!!ye,V=De?{title:ye??le.label??D,subtitle:Se,...De===!0?le:De}:null;if(V||te||le.travel||le.displacement)for(let fe of me)fe.uDynamicLift={value:0},fe.uInspect={value:0},V&&!fe.lightMap&&fe.isMeshStandardMaterial&&$d(fe);D==="printerPostcard"&&(V.scale=1.38),D==="zerog_living_pillow_geo"&&(V.rotation=[0,-1.42,0]),D==="hallEasterBunny"&&(V.rotation=[.4,-.25,0]),D==="officeGlobeSpin"&&(V.scale=1.67),D==="hallEasterBunny"&&(V.title="Golden Bunny");let ie=le.action??ep[D]??D,de=Ys[ie]??(V?"Inspect \xB7 "+V.title:null);de&&(Z.userData.action={kind:"egg",id:D,room:he,label:de});let Ae=le.axis??(D==="officeGlobeSpin"?[.39875,.91706,0]:D==="officeFanBlades"?[0,0,1]:np),_e={...le,id:D,node:Z,room:he,mats:me,info:V,action:ie,axis:new H(...Ae).normalize(),home:Z.position.clone(),value:0,angle:0};if(g.set(D,_e),Z.traverse(fe=>{fe.isMesh&&(fe.userData.eggDynamic=!0,fe.userData.glass=!de)}),te){let fe=le.radius??ce.getSize(new H).length()*.5,Ue=le.surface??(/pillow|throw|towel|plush/.test(D)?"fabric":/mug|pot|plate|glass/.test(D)?"ceramic":"wood"),re=le.ceilingY??(D.startsWith("zerog_hall_")?2.90461:cx[he]);$.push({n:Z,room:he,radius:fe,ceilingY:re,surface:Ue,carry:le.carry,floatXZ:le.floatXZ})}if((D==="faucetWater"||D==="faucetRipple")&&(Yd(Z,D==="faucetRipple",p),Z.visible=b.water),D==="xmas_tree_fairy_lights"){let fe=me.filter(Ue=>/fairy glow/i.test(Ue.name));for(let Ue of fe.length?fe:me)Jd(Ue,p,x)}if(D==="stoveBurner"){let fe=le.steamOrigin?new H(...le.steamOrigin):be.clone().addScaledVector(lx,.17);C=Kd(P,fe,p)}if(["fridgeLight","microwaveLight","toasterCoils","stoveBurner","turntableLed","tardisGlow"].includes(D)&&ee(D,0),D==="microwaveDoor"){let fe=new gt(new Tn(.42,.21),new mi({color:3221798,roughness:.23,transparent:!0,opacity:1,side:Nt,forceSinglePass:!0}));fe.rotation.y=Math.PI/2,fe.position.set(.006,-.021,-.3055),fe.userData.glass=fe.userData.eggDynamic=!0,Z.add(fe),_e.pane=fe.material;for(let Ue of me){if(Ue.name==="MetalChrome")continue;let re=Ue.customProgramCacheKey(),Ce=Ue.onBeforeCompile;Ue.customProgramCacheKey=()=>re+"/microwaveWindow",Ue.onBeforeCompile=(Ie,Pe)=>{Ce.call(Ue,Ie,Pe),Ie.vertexShader=`varying vec3 atDoor;
`+Ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
atDoor=position;`),Ie.fragmentShader=`varying vec3 atDoor;
`+Ie.fragmentShader.replace("void main() {",`void main() {
              if(abs(atDoor.z-.617)<.209&&abs(atDoor.y-1.579)<.104)discard;`)}}}if(D==="toasterCoils"&&(Z.position.y+=.006,Z.visible=!1),D==="tardisGlow"){let fe=new gt(new Tn(.59,.87),new bt({uniforms:{strength:{value:0}},transparent:!0,depthWrite:!1,blending:Wr,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float strength;
          void main(){vec2 d=(.5-abs(v-.5))*vec2(.59,.87);
          float edge=min(d.x,d.y);
          gl_FragColor=vec4(.02,.59,1.,strength*smoothstep(0.,.026,edge)*(.09+.9*exp(-32.*abs(edge-.03))));}`}));fe.rotation.y=Math.PI/2+.006,fe.position.set(.009,0,0),fe.userData.glass=!0,Z.add(fe),M=fe.material.uniforms.strength,Z.visible=!1,q.visible=!0;for(let Ue of me)Ue.opacity=.82,Ue.depthWrite=!1,Ue.transparent=!0}D==="hallEasterBunny"&&pe(D,!0),D==="turntableLed"&&Z.scale.setScalar(1.45),["fridgeInterior","fridgeLight","hallCredenzaInterior","microwavePlate","printerPostcard"].includes(D)&&(Z.visible=!1)}for(let D of $){if(D.carry)for(let le of D.carry){let q=X(le);q&&(D.n.attach(q.node),q.home.copy(q.node.position))}Q.register(D.n,D)}if(ae("xmas_tree_fairy_lights"))for(let D of z)D.userData.action=ae("xmas_tree_fairy_lights").userData.action;h?.room===he&&!_&&(_=ux(P,h.keyRange,f))}function pe(he,P){ae(he)?.traverse(T=>{T.isMesh&&(T.visible=!P)}),c?.()}function ee(he,P,T=16755288){let J=X(he);if(J)for(let z of J.mats)z.emissive&&(z.emissive.set(T),z.emissiveIntensity=P)}function Me(he,P){!he||he.node.userData.inspecting||(he.angle=P%Vu,he.node.quaternion.setFromAxisAngle(he.axis,he.angle))}function Le(he,P,T=0,J=0){let z=X(he);if(!z||z.node.userData.inspecting)return;z.value=P;let $=z.displacement??z.travel??J;if(z.scaleY!=null){z.node.scale.y=ke.lerp(1,z.scaleY,P);return}Array.isArray($)?z.node.position.copy(z.home).addScaledVector(z.delta??=new H(...$),P):$&&z.node.position.copy(z.home).addScaledVector(z.axis,$*P);if(he==="hallGiftLid")z.node.position.y+=.229*Math.sin(Math.PI*P);let D=z.openAngle??T;D&&Me(z,D*P);let le=z.node.position.distanceTo(z.home);if((le||$)&&!(Q.active&&z.node.parent===ae("zerog_kitchen_toaster_body")))for(let q of z.mats)q.uDynamicLift&&(q.uDynamicLift.value=Ks(le,0,.25))}function B(he,P,T,J=0){let z=X(he);z&&m.set(he,{from:z.value,to:Number(P),angle:T,travel:J,t:0})}function we(he){b.microwave=he,X("microwaveDoor").pane.opacity=he?.26:1,ae("microwavePlate").visible=!!he||b.door,Re("microwaveDoor","microwave_hum",he>0,.054)}function K(){b.zoom=!b.zoom,b.zoom&&(w=r?.fov??i?.fov??68);let he=b.zoom?24:w;u?u(he):i&&(i.fov=he,i.updateProjectionMatrix()),!(typeof document>"u")&&(S||(S=document.createElement("div"),S.style.cssText="position:fixed;inset:0;pointer-events:none;background:#020207ca;mask:radial-gradient(circle at 37% 50%,transparent 30vmin,black 48vmin),radial-gradient(circle at 63% 50%,transparent 30vmin,black 48vmin);mask-composite:intersect;transition:opacity .24s;opacity:0",document.body.append(S)),S.style.opacity=b.zoom?"1":"0",b.zoom&&a?.("Telephoto \xB7 ESC to exit"))}function ne(he,P=!1){let T=X(he);if(!T||G.active||(y++,he==="hallEasterBunny"&&!b.gift))return!1;if(he==="printerPostcard"&&!b.printed&&ae("printer"))return ne("printer");if(T.info&&(P||!Ys[T.action])&&(he!=="printerPostcard"||b.printed))return G.open(T.node,T.info);switch(T.action){case"faucetHandle":b.water=!b.water,B("faucetHandle",b.water,-.67);for(let J of["faucetWater","faucetRipple"])ae(J)&&(ae(J).visible=b.water);Re("faucetHandle","water_tap",b.water,.15);break;case"fridgeDoor":b.fridge=!b.fridge,ae("fridgeInterior").visible=ae("fridgeLight").visible=!0,B(he,b.fridge,1.55),Re(he,"microwave_hum",b.fridge,.035,.66),Ee(b.fridge?"fridge_chime":"cabinet_close",he,.095);break;case"microwaveDoor":case"microwaveStart":b.door=T.action==="microwaveDoor"&&!b.door,B("microwaveDoor",b.door,-1.56),we(b.door?0:10);break;case"toasterLever":b.toaster||(L=0,b.toaster=4,B("toasterLever",!0,0,-.036),B("toasterToast",!1,0,.055),ae("toasterCoils").visible=!0,ee("toasterCoils",9,16726277),ee("toasterToast",.17,16729860),Ee("click",he));break;case"potLid":b.lid=!b.lid,B(he,b.lid,-.32,.096);break;case"stoveBurner":b.simmer=!b.simmer,b.lid=b.simmer,B("potLid",b.lid),ee("stoveBurner",b.simmer?2.6:0,16729360),C&&(C.visible=b.simmer),Re("stoveBurner","simmer_loop",b.simmer,.11);break;case"xmas_tree_fairy_lights":{b.tree=x.value=(b.tree+1)%4;let J=t?.fixtures?.xmas;J?J.override=[null,.93,.66,0][b.tree]:ee("xmas_tree_fairy_lights",[3,4,3,0][b.tree]),J||ee("xmas_tree_star",[2.4,3,1.8,0][b.tree]),a?.(ox[b.tree]),Ee("gift_chime",he,.067);break}case"hallGiftLid":b.gift=!b.gift,B("hallGiftLid",b.gift,-.52,T.openAngle==null?.21:0),pe("hallEasterBunny",!b.gift),Ee(b.gift?"gift_chime":"cabinet_close",he);break;case"hallCredenzaL":case"hallCredenzaR":case"closetDoorL":case"closetDoorR":{let J=T.action.slice(0,-1);b[J]=!b[J],J==="hallCredenza"&&(ae("hallCredenzaInterior").visible=!0),B(J+"L",b[J],1.44),B(J+"R",b[J],-1.44),Ee(b[J]?"cabinet":"cabinet_close",he);break}case"bedroomShadeL":case"bedroomShadeR":b[he]=!b[he],B(he,b[he],0,1.05);break;case"pianoDemo":b.demo=!b.demo,A=I=0;break;case"tardisPoster":O=1.65,ae("tardisGlow")&&(ae("tardisGlow").visible=!0),Ee("tardis_warp",he,.15),Q.toggle();break;case"daw":n?.startDAW?.(),Zd(e,T.node);break;case"bedroomFanBlades":b.fan=(b.fan+1)%4,Re("bedroomFanBlades","fan_hum",!!b.fan,.082,[0,.64,.96,1.31][b.fan]),a?.(["Off","Gentle","Medium","High"][b.fan]);break;case"printerPostcard":case"printer":if(b.printed)return ne("printerPostcard");k||(ae("printerPostcard").visible=!0,k=2.5,Re("printerPostcard","printer_step",!0,.09));break;case"officeFanBlades":b.deskFan=!b.deskFan,Re("officeFanBlades","fan_hum",b.deskFan,.07,1.32);break;case"officeGlobeSpin":j=Math.min(10,j+5.8),Ee("globe_spin",he,.08);break;case"shredderPaper":N||(N=.78,Ee("shredder",he));break;case"zerog_office_binoculars":K();break;default:return!1}return!0}function ue(he,P){_?.play(he),n?.notifyPianoNote?.(he,P)}function Ne(he,P,T,J){if(!P&&!T)return 0;P=ke.damp(P,T,T?2.1:1.34,J);let z=X(he);return z&&Me(z,z.angle+P*J),P<.005?0:P}function Te(he){(Q.active||G.active||m.size||k||N||L||b.toaster||b.microwave||U||E)&&y++,p.value+=he;let P=p.value,T=Q.active&&Q.update(he);G.active&&G.update(he);let J=!!e?.musicState?.().playing;if(J!==W&&(W=J,B("turntableArm",J,-.46),ee("turntableLed",J?3:0,16728609),J&&ae("turntableArm")&&Ee("vinyl_drop","turntableArm",.12)),W&&ee("turntableLed",2.4+1.3*Math.sin(23*P),16747551),m.size){for(let[$,D]of m){D.t=Math.min(1,D.t+he/($.startsWith("bedroomShade")?1.05:.58));let le=Ks(D.t);Le($,ke.lerp(D.from,D.to,le),D.angle,D.travel),D.t===1&&(m.delete($),$==="fridgeDoor"&&!b.fridge&&(ae("fridgeInterior").visible=ae("fridgeLight").visible=!1),$==="hallCredenzaL"&&!b.hallCredenza&&(ae("hallCredenzaInterior").visible=!1))}c?.(),o?.(!0)}else(T||k||N||L)&&c?.();let z=X("fridgeInterior")?.mats[0].cavity.power.value;if(z){let $=X("fridgeDoor").value,D=b.microwave?1.28:X("microwaveDoor").value;z.x!==$&&(z.x=$,ee("fridgeLight",$*2.6,16774362)),z.y!==D&&(z.y=Math.abs(z.y-D)<.003?D:ke.damp(z.y,D,12,he),ee("microwaveLight",z.y*2,16768422),c?.())}if(b.microwave){let $=X("microwavePlate");$&&Me($,$.angle+Math.min(he,b.microwave)*Vu/10),b.microwave-=he,b.microwave<1e-8&&(we(0),Ee("microwave_ding","microwaveDoor",.14),a?.("DING!"))}if(b.toaster)b.toaster-=he,b.toaster<1e-8&&(b.toaster=0,ee("toasterCoils",0),ee("toasterToast",0),ae("toasterCoils").visible=!1,B("toasterLever",!1,0,-.036),Ee("toaster_pop","toasterLever",.16),Le("toasterToast",1,0,.055),L=.48);else if(L){L=Math.max(0,L-he);let $=.48-L;Le("toasterToast",1+.42*Math.sin($*29)*Math.exp(-9*$)*Ks(L,0,.12),0,.055)}if(U=Ne("bedroomFanBlades",U,[0,3.8,7.9,13.8][b.fan],he),E=Ne("officeFanBlades",E,b.deskFan?23:0,he),j&&!ae("officeGlobeSpin")?.userData.inspecting){let $=X("officeGlobeSpin");$&&Me($,$.angle+j*he),j*=Math.exp(-.86*he),j<.013&&(j=0)}if(k){k=k-he<1e-8?0:k-he;let $=1-k/2.5;Le("printerPostcard",$-.002*Math.sin(Vu*24*$),0,[0,0,.18]),k||(b.printed=!0,Re("printerPostcard","printer_step",!1))}if(N&&(N=Math.max(0,N-he),Le("shredderPaper",N?Ks(1-N/.78):0,0,-.214)),O&&(O=Math.max(0,O-he),M.value=2*Math.sin(Math.PI*O/1.65),ee("tardisGlow",Math.sin(Math.PI*O/1.65)*(3.4+1.1*Math.sin(25*P)),2740223),!O&&ae("tardisGlow")&&(ae("tardisGlow").visible=!1)),_?.update(he),b.demo){for(A+=he*76/60;I<xr.length&&xr[I][0]<=A;){let[,$,D]=xr[I++];e?.piano?.($,D),ue($,D)}I===xr.length&&(b.demo=!1)}}function Fe(he,P=()=>!1){R=he;let T=new AbortController,{signal:J}=T;return R&&(R.checked=Q.inverted,R.addEventListener("change",()=>Q.set(R.checked),{signal:J})),window.addEventListener("keydown",z=>{if(!(z.repeat||z.altKey||z.ctrlKey||z.metaKey||z.defaultPrevented||G.active||P()||z.target.matches?.("input,select,textarea,[contenteditable=true]"))){if(z.code==="Escape"&&b.zoom)K();else return;z.preventDefault()}},{capture:!0,signal:J}),()=>T.abort()}function Ke(he){let{action:P,info:T}=X(he);return P==="printerPostcard"||P==="printer"?b.printed?"Inspect \xB7 NYC Postcard":Ys.printer:P==="faucetHandle"&&b.water?"Turn Off Faucet":P==="fridgeDoor"&&b.fridge?"Close Fridge":P==="microwaveDoor"&&b.door?"Close & Run \xB7 10s":P==="hallGiftLid"&&b.gift?"Close Gift Box":P==="stoveBurner"&&b.simmer?"Stop Simmering":P==="potLid"&&b.lid?"Lower Lid":P==="tardisPoster"&&Q.inverted?"Restore Gravity":P==="pianoDemo"&&b.demo?"Stop Satie Demo":P==="zerog_office_binoculars"&&b.zoom?"Exit Telephoto \xB7 ESC":b[P.slice(0,-1)]&&/^(closetDoor|hallCredenza)/.test(P)?Ys[P].replace("Open","Close"):Ys[P]??"Inspect \xB7 "+T.title}return{get revision(){return y},manifest:l,bind:Y,activate:ne,prompt:Ke,controls:Fe,update:Te,inspect:G,gravity:Q,state:b,note:ue,node:ae,highlight:he=>_?.play(he)}}var Gu=[[-.1095,3.9696,-.091,3.9694],[-.3603,3.9719,-.404,3.9723],[-.2536,4.0147,-.254,3.971],[-.2628,2.9658,-.254,3.971],[-.0896,4.1194,-.0956,4.1195],[.0597,4.0372,.0604,4.118],[-.3603,3.9719,-.254,3.971],[-.1095,3.9696,-.254,3.971],[-.0956,4.1195,-.2526,4.121],[-.404,3.9723,-.4254,1.5285],[-.4254,1.5285,-.4311,.88],[-.2843,.522,-.2628,2.9658],[-.328,.5223,-.2843,.522],[-.328,.5223,-.408,.523],[4.6673,2.9103,4.578,2.911],[4.7261,2.6753,4.728,2.9098],[4.5767,2.7514,4.5748,2.517],[4.6355,2.5165,4.7248,2.5158],[4.6446,.1424,4.5554,.1431],[-.2532,4.0517,-.2536,4.0147],[-.2526,4.121,-.2532,4.0517],[.0597,4.0372,.059,3.968],[4.728,2.9098,4.6673,2.9103],[4.578,2.911,4.5767,2.7514],[4.7248,2.5158,4.7261,2.6753],[4.5748,2.517,4.6355,2.5165],[4.7054,.1419,4.6446,.1424],[-.2945,-.6419,-.2943,-.618],[-.3387,-.6996,-.295,-.7],[-.2943,-.618,-.3864,-.6172],[-.2945,-.6419,-.295,-.7],[4.5536,-.074,4.551,-.393],[4.7028,-.1771,4.7054,.1419],[4.6117,-.3935,4.701,-.3942],[-.3387,-.6996,-.396,-.6991],[-.396,-.6171,-.3864,-.6172],[4.5554,.1431,4.5536,-.074],[4.7028,-.1771,4.701,-.3942],[4.6117,-.3935,4.551,-.393],[-2.66,-2.86,-2.7108,-2.86],[-2.76,-2.96,-2.76,-3.6417],[-2.66,-4.3,-2.66,-3.6183],[-2.76,-4.4,-2.7092,-4.4],[-2.7108,-2.86,-2.76,-2.86],[-2.66,-3.6183,-2.66,-2.86],[-2.76,-3.6417,-2.76,-4.4],[-2.7092,-4.4,-2.66,-4.4],[-1.309,-3.381,-1.309,-3.2673],[-1.386,-3.381,-1.3587,-3.381],[-1.309,-3.2207,-1.309,-3.2661],[-1.41,-2.86,-1.41,-3.1244],[-1.309,-2.86,-1.3603,-2.86],[-1.309,-3.2661,-1.309,-3.2673],[-1.41,-3.381,-1.4094,-3.381],[-1.4094,-3.381,-1.386,-3.381],[-1.3587,-3.381,-1.309,-3.381],[-1.41,-3.1244,-1.41,-3.381],[-1.309,-3.1166,-1.309,-3.2207],[-1.3603,-2.86,-1.41,-2.86],[-1.309,-2.96,-1.309,-3.1166],[-.0896,4.1219,-.0896,4.1194],[-.0082,4.1866,-.089,4.1874],[-.0217,3.9687,.059,3.968],[.0607,4.1491,.0604,4.118],[-.0082,4.1866,.0111,4.1865],[-.089,4.1874,-.0896,4.1219],[.061,4.186,.0607,4.1491],[.0111,4.1865,.061,4.186],[-.091,3.9694,-.0217,3.9687],[4.6039,4.1424,4.535,4.143],[4.6791,3.4789,4.685,4.1417],[4.5299,3.5747,4.524,2.912],[4.5299,3.5747,4.5313,3.7333],[4.5932,2.9114,4.674,2.9107],[4.6157,4.1423,4.6039,4.1424],[4.685,4.1417,4.6157,4.1423],[4.5313,3.7333,4.535,4.143],[4.674,2.9107,4.6791,3.4789],[4.5932,2.9114,4.578,2.9115],[4.4637,-.5423,4.4872,-.5425],[4.4421,-.3921,4.315,-.391],[4.5504,-.462,4.551,-.393],[4.4421,-.3921,4.4726,-.3923],[4.4872,-.5425,4.5497,-.543],[4.5503,-.4737,4.5504,-.462],[4.4726,-.3923,4.551,-.393],[4.5497,-.543,4.5503,-.4737],[-.2102,-1.0092,-.2105,-1.09],[2.2234,-.9481,-.21,-.94],[1.8761,-1.0969,4.3095,-1.105],[4.3097,-1.0358,4.31,-.955],[-.2102,-1.0092,-.21,-.94],[-.2105,-1.09,1.8761,-1.0969],[2.2234,-.9481,4.31,-.955],[4.3095,-1.105,4.3097,-1.0358],[-2.66,-4.4,-1.9748,-4.4],[-1.41,-4.3,-1.9952,-4.3],[-1.31,-4.3492,-1.31,-4.3487],[-1.31,-4.4,-1.31,-4.3492],[-1.9952,-4.3,-2.66,-4.3],[-1.9748,-4.4,-1.31,-4.4],[-1.31,-4.3,-1.31,-4.3487],[-.295,-.7002,-.295,-.7003],[-.2696,-.7003,-.295,-.7],[-.295,-.7002,-.295,-.7],[-.2482,-.7005,-.2696,-.7003],[-.208,-.701,-.2482,-.7005],[-5.5132,.92,-5.6253,.92],[-5.509,.8247,-5.509,.8609],[-5.88,.908,-5.88,.9],[-5.86,.8,-5.6917,.8],[-5.509,.92,-5.5132,.92],[-5.509,.9194,-5.509,.92],[-5.509,.8609,-5.509,.9194],[-5.5132,.8,-5.509,.8],[-5.509,.8,-5.509,.8247],[-5.6253,.92,-5.6973,.92],[-5.6917,.8,-5.5132,.8],[-5.88,.92,-5.88,.908],[-5.6973,.92,-5.88,.92],[-1.961,.8915,-1.961,.8591],[-1.9566,.8,-1.5486,.8],[-1.9566,.92,-1.961,.92],[-1.961,.92,-1.961,.8915],[-1.961,.8591,-1.961,.8007],[-1.961,.8,-1.9566,.8],[-1.961,.8007,-1.961,.8],[-.45,.92,-1.2169,.92],[-1.2169,.92,-1.9566,.92],[-1.5486,.8,-1.1941,.8],[-1.1941,.8,-.45,.8],[-.45,.8895,-.45,.92],[-.45,.88,-.45,.8895],[-5.86,-2.9473,-5.86,-2.96],[-5.86,-2.96,-4.2358,-2.96],[-2.76,-2.86,-4.2842,-2.86],[-4.2842,-2.86,-5.86,-2.86],[-5.86,-2.94,-5.86,-2.9473],[-2.76,-2.96,-4.2358,-2.96],[-1.309,-2.96,-.9227,-2.96],[-.45,-2.86,-.9373,-2.86],[-.9227,-2.96,-.45,-2.96],[-1.309,-2.86,-.9373,-2.86],[-1.333,-4.097,-1.3603,-4.097],[-1.41,-4.0992,-1.41,-4.154],[-1.309,-4.3,-1.309,-4.197],[-1.3095,-4.3,-1.309,-4.3],[-1.41,-4.097,-1.41,-4.0992],[-1.3603,-4.097,-1.41,-4.097],[-1.3093,-4.097,-1.333,-4.097],[-1.309,-4.097,-1.3093,-4.097],[-1.309,-4.0992,-1.309,-4.097],[-1.41,-4.2,-1.41,-4.154],[-1.309,-4.197,-1.309,-4.0992],[-1.41,-4.3,-1.41,-4.2],[-1.3095,-4.3,-1.31,-4.3],[.0619,4.275,.061,4.186],[.6246,4.3306,.0624,4.336],[.4458,4.1823,1.008,4.1769],[1.0085,4.2378,1.0094,4.3269],[3.2797,4.2441,3.2789,4.1551],[4.026,4.2979,3.2803,4.3051],[3.7893,4.1502,4.535,4.143],[4.5356,4.2039,4.5364,4.293],[.0624,4.336,.0619,4.275],[.4458,4.1823,.061,4.186],[1.0094,4.3269,.6246,4.3306],[1.008,4.1769,1.0085,4.2378],[3.2803,4.3051,3.2797,4.2441],[3.2789,4.1551,3.7893,4.1502],[4.5364,4.293,4.026,4.2979],[4.5356,4.2039,4.535,4.143],[4.5531,2.9115,4.578,2.911],[4.578,2.911,4.578,2.9114],[4.5531,2.9115,4.5489,2.9115],[4.5489,2.9115,4.524,2.912],[4.578,2.9115,4.578,2.9114],[4.4627,-.6554,4.4637,-.5423],[4.3127,-.6514,4.31,-.955],[4.3792,-.9556,4.46,-.9563],[4.4623,-.696,4.4627,-.6554],[4.46,-.9563,4.4623,-.696],[4.315,-.391,4.3127,-.6514],[4.3792,-.9556,4.31,-.955],[-.295,-.7003,-.3079,-.7002],[-.3589,-.8101,-.36,-.9387],[-.2091,-.8297,-.208,-.701],[-.2907,-.9393,-.21,-.94],[-.3079,-.7002,-.358,-.6997],[-.358,-.6997,-.3589,-.8101],[-.36,-.9387,-.2907,-.9393],[-.2091,-.8297,-.21,-.94],[-5.9489,.465,-5.9142,.465],[-5.88,.9,-5.9158,.9],[-5.86,.465,-5.86,.6203],[-5.97,.9,-5.97,.6792],[-5.97,.465,-5.9697,.465],[-5.9697,.465,-5.9489,.465],[-5.97,.4677,-5.97,.465],[-5.9142,.465,-5.86,.465],[-5.86,.6203,-5.86,.6225],[-5.97,.6792,-5.97,.4677],[-5.9158,.9,-5.97,.9],[-5.86,.6225,-5.86,.6858],[-5.86,.6858,-5.86,.8],[-5.8811,-.465,-5.9158,-.465],[-5.97,-.4691,-5.97,-1.2499],[-5.97,-.465,-5.97,-.4691],[-5.9158,-.465,-5.97,-.465],[-5.8605,-.465,-5.8811,-.465],[-5.86,-.465,-5.8605,-.465],[-5.86,-.4691,-5.86,-.465],[-5.86,-2.86,-5.86,-1.6837],[-5.97,-2.94,-5.9142,-2.94],[-5.9142,-2.94,-5.9002,-2.94],[-5.86,-1.6837,-5.86,-.4691],[-5.97,-1.2499,-5.97,-1.7213],[-5.97,-1.7213,-5.97,-2.94],[-5.9002,-2.94,-5.86,-2.94],[-.45,.8,-.45,.6937],[-.4409,.513,-.4287,.513],[-.408,.513,-.408,.5165],[-.4311,.88,-.4396,.88],[-.45,.6937,-.45,.513],[-.408,.5165,-.408,.523],[-.45,.513,-.4409,.513],[-.4287,.513,-.4267,.513],[-.4267,.513,-.4257,.513],[-.4257,.513,-.408,.513],[-.4396,.88,-.4417,.88],[-.4417,.88,-.45,.88],[-.4077,-.612,-.4234,-.612],[-.45,-.612,-.45,-1.3114],[-.396,-.6166,-.396,-.612],[-.4459,-.612,-.45,-.612],[-.4234,-.612,-.4459,-.612],[-.396,-.612,-.4077,-.612],[-.396,-2.96,-.396,-1.7682],[-.396,-1.4754,-.396,-1.7682],[-.45,-2.96,-.4226,-2.96],[-.396,-.6171,-.396,-.6166],[-.45,-1.3114,-.45,-1.8038],[-.396,-.6991,-.396,-1.4754],[-.45,-1.8038,-.45,-2.86],[-.4226,-2.96,-.396,-2.96],[-4.721,.8953,-4.721,.8591],[-4.7168,.8,-4.1211,.8],[-2.7534,.92,-3.2859,.92],[-4.7168,.92,-4.721,.92],[-4.721,.92,-4.721,.8953],[-4.721,.8591,-4.721,.8006],[-4.721,.8,-4.7168,.8],[-4.721,.8006,-4.721,.8],[-2.749,.8285,-2.749,.8609],[-2.749,.92,-2.7534,.92],[-2.749,.9193,-2.749,.92],[-2.749,.8609,-2.749,.9193],[-2.749,.8,-2.749,.8285],[-2.7534,.8,-2.749,.8],[-3.7499,.92,-4.7168,.92],[-4.1211,.8,-3.7201,.8],[-3.2859,.92,-3.7499,.92],[-3.7201,.8,-2.7534,.8],[-13.9862,2.0066,-14.0052,2.0066],[-13.9862,2.0067,-13.9862,2.0066],[-14.0783,1.9328,-14.0782,1.8566],[-13.9101,2.0067,-13.9862,2.0067],[-13.8362,1.9305,-13.8362,2.0067],[-14.0782,1.8566,-14.0029,1.8566],[-14.0783,2.0066,-14.0052,2.0066],[-14.0783,1.9328,-14.0783,2.0066],[-13.8362,2.0067,-13.9101,2.0067],[-13.8362,1.8567,-13.8362,1.9305],[-13.9862,1.8566,-14.0029,1.8566],[-13.836,.5945,-13.8362,1.8567],[-13.986,.6368,-13.9861,1.3802],[-13.986,.6368,-13.9857,-.7754],[-13.9119,-.7754,-13.8357,-.7754],[-13.8357,-.8492,-13.8357,-.9254],[-12.7053,-.7751,-13.8357,-.7754],[-12.7391,-.9252,-11.6087,-.9249],[-11.6087,-.8511,-11.6087,-.7749],[-13.9861,1.3802,-13.9862,1.8566],[-13.8357,-.7754,-13.836,.5945],[-13.9857,-.7754,-13.9119,-.7754],[-13.8357,-.7754,-13.8357,-.8492],[-13.8357,-.9254,-12.7391,-.9252],[-12.7053,-.7751,-11.6087,-.7749],[-11.6087,-.9249,-11.6087,-.8511],[-14.1527,4.3815,-14.2288,4.3815],[-14.1527,4.3815,-14.1304,4.3815],[-14.0786,3.2869,-14.0788,4.3816],[-14.2285,3.2121,-14.2283,2.0066],[-14.1544,2.0066,-14.0783,2.0066],[-14.1304,4.3815,-14.0788,4.3816],[-14.0785,3.176,-14.0786,3.2869],[-14.2288,4.3815,-14.2285,3.2121],[-14.0785,3.176,-14.0783,2.0066],[-14.2283,2.0066,-14.1544,2.0066],[-11.5867,4.3279,-11.5867,4.2721],[-11.5867,4.3279,-11.5867,4.3442],[-11.5867,4.3821,-11.5868,4.3821],[-11.5867,4.3442,-11.5868,4.3821],[-11.2957,4.2722,-11.2957,4.2721],[-11.2196,4.4652,-11.2958,4.4651],[-11.1458,4.4446,-11.1458,4.4222],[-11.2218,4.2722,-11.1457,4.2722],[-11.2196,4.4652,-11.1969,4.4652],[-11.2958,4.4651,-11.2958,4.4321],[-11.1458,4.4652,-11.1458,4.4446],[-11.2957,4.2721,-11.2218,4.2722],[-11.1969,4.4652,-11.1458,4.4652],[-11.2958,4.4222,-11.2958,4.4321],[-9.2747,4.4656,-9.3438,4.4656],[-9.1934,2.5829,-9.1938,4.4656],[-9.3434,2.6393,-9.3435,3.202],[-9.3433,1.9397,-9.343,.7566],[-9.2676,4.4656,-9.2747,4.4656],[-9.1938,4.4656,-9.2676,4.4656],[-9.3435,3.202,-9.3438,4.4656],[-9.3434,2.6393,-9.3433,1.9397],[-9.1934,2.5829,-9.1931,.9066],[-5.9921,.7572,-6.04,.7572],[-6.04,.5699,-6.0399,.4822],[-5.89,.6695,-5.89,.7572],[-5.9378,.4822,-5.8899,.4822],[-5.89,.7572,-5.9921,.7572],[-6.04,.5699,-6.04,.7572],[-5.8899,.4822,-5.89,.6695],[-6.0399,.4822,-5.9378,.4822],[-5.992,-.4828,-6.0398,-.4828],[-5.8898,-.5293,-5.8898,-.4828],[-5.9376,-.6288,-5.8898,-.6288],[-6.0398,-.5822,-6.0398,-.6288],[-6.0398,-.4828,-6.0398,-.5822],[-5.8898,-.4828,-5.992,-.4828],[-5.8898,-.6288,-5.8898,-.5293],[-5.9376,-.6288,-6.0047,-.6288],[-11.1996,-1.042,-11.1996,-1.0898],[-11.1996,-1.042,-11.1996,-.9398],[-9.9113,-.9396,-11.1996,-.9398],[-8.449,-1.0893,-7.1606,-1.089],[-11.1996,-1.0898,-8.449,-1.0893],[-7.1607,-.939,-9.9113,-.9396],[-7.1607,-.9869,-7.1607,-.939],[-6.3045,-.9389,-6.3747,-.9389],[-6.3746,-1.041,-6.3746,-1.0889],[-6.1547,-.9867,-6.1547,-.9388],[-6.2248,-1.0888,-6.1546,-1.0888],[-7.1606,-1.089,-7.1607,-.9869],[-6.3747,-.9389,-6.3746,-1.041],[-6.3746,-1.0889,-6.2248,-1.0888],[-6.3045,-.9389,-6.1547,-.9388],[-6.1546,-1.0888,-6.1547,-.9867],[-11.1997,-.6409,-11.1997,-.5648],[-11.4011,-.5648,-11.6087,-.5648],[-11.4073,-.7148,-11.3497,-.7148],[-11.4587,-.7148,-11.4073,-.7148],[-11.1997,-.7148,-11.1997,-.6409],[-11.4011,-.5648,-11.3497,-.5648],[-14.0788,4.4734,-14.0788,4.3816],[-13.8106,4.5316,-14.0788,4.5316],[-13.909,4.3816,-13.6408,4.3817],[-13.6408,4.4398,-13.6408,4.5317],[-12.2358,4.4738,-12.2358,4.382],[-11.8383,4.5321,-12.2358,4.532],[-11.9842,4.382,-11.5868,4.3821],[-11.5868,4.4403,-11.5868,4.5321],[-14.0788,4.5316,-14.0788,4.4734],[-13.6408,4.5317,-13.8106,4.5316],[-13.909,4.3816,-14.0788,4.3816],[-13.6408,4.3817,-13.6408,4.4398],[-12.2358,4.532,-12.2358,4.4738],[-12.2358,4.382,-11.9842,4.382],[-11.5868,4.5321,-11.8383,4.5321],[-11.5868,4.4403,-11.5868,4.3821],[-11.3695,4.2721,-11.2957,4.2722],[-11.1457,4.4222,-11.1458,4.4222],[-11.1457,4.3461,-11.1457,4.4222],[-11.5867,4.4221,-11.5867,4.3944],[-11.3629,4.4221,-11.5867,4.4221],[-11.5867,4.2721,-11.3695,4.2721],[-11.1457,4.3461,-11.1457,4.2722],[-11.5867,4.3821,-11.5867,4.3944],[-11.3629,4.4221,-11.2958,4.4222],[-11.1458,4.5577,-11.1458,4.4652],[-10.9702,4.6153,-11.1458,4.6152],[-10.8608,4.5229,-10.8608,4.6153],[-11.0364,4.4653,-10.8608,4.4653],[-11.1458,4.6152,-11.1458,4.5577],[-11.0364,4.4653,-11.1458,4.4652],[-10.8608,4.6153,-10.9702,4.6153],[-10.8608,4.4653,-10.8608,4.5229],[-9.4029,4.6156,-9.4978,4.6156],[-9.4978,4.558,-9.4978,4.4656],[-9.3438,4.5232,-9.3438,4.6156],[-9.4387,4.4656,-9.3438,4.4656],[-9.4978,4.6156,-9.4978,4.558],[-9.4978,4.4656,-9.4387,4.4656],[-9.3438,4.6156,-9.4029,4.6156],[-9.3438,4.5232,-9.3438,4.4656],[-8.5785,.9067,-9.1931,.9066],[-7.7106,.7569,-9.343,.7566],[-7.7106,.7569,-6.946,.757],[-6.9461,.8592,-6.9461,.907],[-6.167,.805,-6.167,.7572],[-6.1265,.9072,-6.1671,.9072],[-6.04,.8594,-6.04,.9072],[-6.0805,.7572,-6.04,.7572],[-6.9461,.907,-8.5785,.9067],[-6.946,.757,-6.9461,.8592],[-6.1671,.9072,-6.167,.805],[-6.04,.9072,-6.1265,.9072],[-6.04,.8594,-6.04,.7572],[-6.167,.7572,-6.0805,.7572],[-6.1547,-.8399,-6.1547,-.9388],[-6.0047,-.7277,-6.0047,-.6288],[-6.0808,-.9388,-6.0047,-.9388],[-6.0786,-.6288,-6.1547,-.6288],[-6.0047,-.745,-6.0047,-.7277],[-6.0047,-.7861,-6.0047,-.745],[-6.1547,-.7815,-6.1547,-.8399],[-6.0808,-.9388,-6.1547,-.9388],[-6.1547,-.6288,-6.1547,-.7815],[-6.0786,-.6288,-6.0398,-.6288],[-6.0047,-.9388,-6.0047,-.7861],[-11.1997,-.7148,-11.1997,-.7552],[-11.2475,-.9399,-11.1996,-.9398],[-11.2736,-.5648,-11.3497,-.5648],[-11.3497,-.7495,-11.3496,-.9399],[-11.1997,-.7552,-11.1996,-.9398],[-11.2758,-.9399,-11.2475,-.9399],[-11.2736,-.5648,-11.1997,-.5648],[-11.3497,-.7495,-11.3497,-.7148],[-11.3496,-.9399,-11.2758,-.9399],[-11.6087,-.6683,-11.6087,-.7749],[-11.5349,-.7749,-11.4587,-.7749],[-11.4587,-.7749,-11.4587,-.7268],[-11.6087,-.5648,-11.6087,-.6683],[-11.5349,-.7749,-11.6087,-.7749],[-11.4587,-.7148,-11.4587,-.7268],[-7.8763,4.5558,-7.9546,4.5563],[-7.115,4.7282,-7.115,4.637],[-7.8154,2.7773,-7.8046,4.5554],[-6.9338,4.787,-7.115,4.787],[-6.9982,4.637,-6.817,4.637],[-6.817,4.6958,-6.817,4.787],[-7.8763,4.5558,-7.8046,4.5554],[-7.115,4.787,-7.115,4.7282],[-7.9546,4.5563,-7.9645,2.931],[-7.115,4.637,-6.9982,4.637],[-6.817,4.787,-6.9338,4.787],[-6.817,4.637,-6.817,4.6958],[-7.9645,2.931,-7.9752,1.1529],[-7.8713,1.1522,-7.8253,1.152],[-7.8264,1.1173,-7.8269,1.102],[-7.8264,1.1173,-7.8253,1.152],[-7.1194,1.1281,-7.8253,1.152],[-6.2322,1.0481,-5.5264,1.0243],[-7.8269,1.102,-6.2322,1.0481],[-5.5247,1.0742,-7.1194,1.1281],[-7.8154,2.7773,-7.8253,1.152],[-7.9036,1.1524,-7.8713,1.1522],[-7.9752,1.1529,-7.9036,1.1524],[-5.405,4.7282,-5.405,4.637],[-5.2931,4.787,-5.405,4.787],[-5.221,4.6958,-5.221,4.787],[-5.314,4.637,-5.221,4.637],[-5.405,4.787,-5.405,4.7282],[-5.405,4.637,-5.3329,4.637],[-5.221,4.6958,-5.221,4.637],[-5.221,4.787,-5.2931,4.787],[-5.3329,4.637,-5.314,4.637],[-5.5252,1.0589,-5.5247,1.0742],[-5.5264,1.0243,-5.5252,1.0589],[-4.7143,1.0122,-4.7149,.9968],[-4.6647,1.0452,-4.7132,1.0468],[-4.6054,.9931,-4.557,.9915],[-4.5558,1.0261,-4.5553,1.0415],[-4.7132,1.0468,-4.7143,1.0122],[-4.7149,.9968,-4.6054,.9931],[-4.6647,1.0452,-4.5553,1.0415],[-4.557,.9915,-4.5558,1.0261],[-7.1152,4.637,-7.1152,4.6445],[-7.8048,4.6338,-7.8046,4.5554],[-7.4446,4.7061,-7.8049,4.7054],[-7.4753,4.5561,-7.115,4.5568],[-7.8049,4.7054,-7.8048,4.6338],[-7.4753,4.5561,-7.8046,4.5554],[-7.1152,4.6445,-7.1153,4.7068],[-7.1153,4.7068,-7.4446,4.7061],[-5.221,4.5953,-5.221,4.57],[-5.1277,4.57,-5.071,4.57],[-5.071,4.6117,-5.071,4.637],[-5.221,4.5953,-5.221,4.6039],[-5.1643,4.637,-5.221,4.637],[-5.221,3.471,-5.221,3.434],[-5.221,3.471,-5.221,3.5015],[-5.1277,3.434,-5.071,3.434],[-5.071,4.637,-5.1643,4.637],[-5.221,4.57,-5.1277,4.57],[-5.071,4.57,-5.071,4.6117],[-5.221,4.6039,-5.221,4.637],[-5.221,3.434,-5.1277,3.434],[-5.221,3.532,-5.221,3.5015],[-7.1151,4.637,-7.1152,4.637],[-7.115,4.5985,-7.115,4.637],[-7.115,4.637,-7.1151,4.637],[-7.115,4.5985,-7.115,4.5951],[-7.115,4.5951,-7.115,4.5568],[-5.221,3.584,-5.221,3.5482],[-4.8694,3.584,-5.1277,3.584],[-4.5374,3.5056,-4.5374,3.584],[-4.8945,3.434,-4.5374,3.434],[-5.1323,3.584,-5.221,3.584],[-5.1277,3.584,-5.1323,3.584],[-4.8645,3.584,-4.8694,3.584],[-4.8638,3.584,-4.8645,3.584],[-5.221,3.532,-5.221,3.5482],[-4.8945,3.434,-5.071,3.434],[-4.5374,3.584,-4.8638,3.584],[-4.5374,3.434,-4.5374,3.5056],[-4.459,3.4334,-4.5374,3.434],[-4.3874,3.4329,-4.459,3.4334],[-4.3967,2.1829,-4.3874,3.4329],[-4.5498,1.7755,-4.5553,1.0415],[-4.4836,1.0409,-4.4053,1.0403],[-4.5374,3.434,-4.5459,2.2914],[-4.5459,2.2914,-4.5498,1.7755],[-4.3967,2.1829,-4.4053,1.0403],[-4.4836,1.0409,-4.5553,1.0415],[-1.1654,-3.1747,-1.165,-3.2153],[-.3901,-3.0585,-1.1663,-3.0653],[-1.1663,-3.0653,-1.1654,-3.1747],[.9257,-3.1969,-1.165,-3.2153],[.9257,-3.1969,1.7019,-3.1901],[-.3901,-3.0585,1.7006,-3.0401],[1.7009,-3.0807,1.7006,-3.0401],[2.3915,-3.1435,2.3919,-3.1841],[1.7019,-3.1901,1.7009,-3.0807],[2.3905,-3.0341,2.3915,-3.1435],[2.8544,-3.03,2.3905,-3.0341],[4.104,-3.0596,4.1037,-3.019],[3.6412,-3.1731,4.105,-3.169],[2.3919,-3.1841,3.6412,-3.1731],[4.1037,-3.019,2.8544,-3.03],[4.104,-3.0596,4.1042,-3.0762],[4.1911,-3.169,4.105,-3.169],[4.105,-3.2146,4.105,-3.276],[4.255,-3.2304,4.255,-3.169],[4.1689,-3.276,4.255,-3.276],[4.105,-5.18,4.0945,-5.18],[4.105,-5.0697,4.105,-5.18],[4.2,-5.18,4.218,-5.18],[4.1911,-4.787,4.105,-4.787],[4.255,-5.0127,4.255,-4.787],[4.1042,-3.0762,4.105,-3.169],[4.105,-3.2146,4.105,-3.169],[4.105,-3.276,4.1689,-3.276],[4.255,-3.169,4.1911,-3.169],[4.255,-3.276,4.255,-3.2304],[4.0945,-5.18,4.05,-5.18],[4.105,-4.9543,4.105,-5.0697],[4.218,-5.18,4.255,-5.18],[4.255,-4.787,4.1911,-4.787],[4.105,-4.787,4.105,-4.9543],[4.255,-5.18,4.255,-5.0127],[4.2,-5.2846,4.2,-5.18],[4.05,-5.4158,4.05,-5.64],[4.2,-5.4042,4.2,-5.4284],[4.2,-5.4284,4.2,-5.4614],[4.05,-5.64,4.1175,-5.64],[4.2,-5.3864,4.2,-5.2846],[4.2,-5.4614,4.2,-5.64],[4.05,-5.18,4.05,-5.4158],[4.2,-5.398,4.2,-5.3864],[4.2,-5.398,4.2,-5.4042],[4.122,-5.64,4.1175,-5.64],[-.5869,-5.23,-.65,-5.23],[-.51,-5.23,-.5869,-5.23],[-.66,-5.5169,-.66,-5.625],[-.66,-5.5091,-.66,-5.5169],[-.51,-5.4225,-.51,-5.23],[-.5831,-5.625,-.51,-5.625],[-.66,-5.4325,-.66,-5.5091],[-.66,-5.4325,-.66,-5.23],[-.65,-5.625,-.5831,-5.625],[-.51,-5.4225,-.51,-5.625],[-.6502,-7.3604,-.6504,-7.4335],[1.6756,-7.2904,-.65,-7.2835],[-.65,-7.2835,-.6502,-7.3604],[-.6504,-7.4335,1.796,-7.4408],[1.796,-7.4408,4.1216,-7.4477],[1.6756,-7.2904,2.269,-7.2922],[2.269,-7.2922,2.2691,-7.2922],[4.1218,-7.365,4.122,-7.2977],[2.2691,-7.2922,4.122,-7.2977],[4.1218,-7.3708,4.1218,-7.365],[4.1216,-7.4477,4.1218,-7.3708],[-.8,-5.6722,-.8,-5.69],[-.6911,-5.69,-.65,-5.69],[-.7589,-6.28,-.8,-6.28],[-.7589,-5.625,-.8,-5.625],[-.65,-5.6428,-.65,-5.625],[-.8,-5.625,-.8,-5.6722],[-.66,-5.625,-.7589,-5.625],[-.8,-5.69,-.6911,-5.69],[-.65,-5.69,-.65,-5.6428],[-.65,-6.28,-.7589,-6.28],[-.8,-6.4906,-.8,-6.57],[-.65,-6.3594,-.65,-6.28],[-.6911,-6.57,-.65,-6.57],[-.7589,-7.16,-.8,-7.16],[-.8,-7.2497,-.8,-7.2835],[-.65,-7.1938,-.65,-7.16],[-.6911,-7.2835,-.65,-7.2835],[-.8,-6.28,-.8,-6.4906],[-.65,-6.57,-.65,-6.3594],[-.8,-6.57,-.6911,-6.57],[-.65,-7.16,-.7589,-7.16],[-.8,-7.16,-.8,-7.2497],[-.8,-7.2835,-.6911,-7.2835],[-.65,-7.2835,-.65,-7.1938],[-1.0235,-4.275,-1.165,-4.275],[-1.165,-4.3519,-1.165,-4.425],[-.65,-4.3481,-.65,-4.275],[-.901,-4.425,-.8,-4.425],[-1.165,-4.3519,-1.165,-4.275],[-.914,-4.275,-1.0235,-4.275],[-1.165,-4.425,-.901,-4.425],[-.65,-4.425,-.65,-4.3481],[-.65,-4.275,-.914,-4.275],[4.2081,-5.64,4.2,-5.64],[4.272,-5.9679,4.272,-5.64],[4.122,-5.8831,4.122,-6.211],[4.1859,-6.211,4.272,-6.211],[4.2081,-7.174,4.122,-7.174],[4.122,-7.2267,4.122,-7.2977],[4.272,-7.245,4.272,-7.174],[4.1859,-7.2977,4.272,-7.2977],[4.272,-5.64,4.2081,-5.64],[4.122,-5.8831,4.122,-5.6814],[4.272,-6.211,4.272,-5.9679],[4.122,-6.211,4.1859,-6.211],[4.122,-5.6814,4.122,-5.64],[4.122,-7.174,4.122,-7.2267],[4.122,-7.2977,4.1859,-7.2977],[4.272,-7.174,4.2081,-7.174],[4.272,-7.2977,4.272,-7.245],[-.65,-4.425,-.65,-4.7404],[-.7231,-5.23,-.66,-5.23],[-.8,-4.7646,-.8,-5.23],[-.8,-4.7646,-.8,-4.425],[-.65,-4.7404,-.65,-5.23],[-.8,-5.23,-.7231,-5.23],[-1.2738,-3.2153,-1.315,-3.2153],[-1.165,-3.2558,-1.165,-3.2153],[-1.315,-3.3239,-1.315,-3.365],[-1.2062,-3.365,-1.165,-3.365],[-1.2738,-4.107,-1.315,-4.107],[-1.315,-3.2153,-1.315,-3.3239],[-1.2738,-3.2153,-1.165,-3.2153],[-1.165,-3.2564,-1.165,-3.2558],[-1.315,-3.365,-1.2062,-3.365],[-1.165,-3.365,-1.165,-3.2564],[-1.165,-4.107,-1.2738,-4.107],[-1.315,-4.2288,-1.315,-4.275],[-1.165,-4.1532,-1.165,-4.107],[-1.2062,-4.275,-1.165,-4.275],[-1.315,-4.107,-1.315,-4.2288],[-1.165,-4.1532,-1.165,-4.275],[-1.315,-4.275,-1.2062,-4.275],[-4.3465,4.225,-4.419,4.225],[-4.269,4.2975,-4.269,4.225],[-3.919,4.375,-4.269,4.375],[-3.895,4.225,-3.695,4.225],[-4.269,2.7045,-4.269,4.225],[-3.895,4.225,-4.269,4.225],[-4.269,4.375,-4.269,4.2975],[-4.3465,4.225,-4.269,4.225],[-3.919,4.375,-3.695,4.375],[-4.419,4.225,-4.419,2.6005],[-4.419,2.6005,-4.419,1.08],[-4.3415,1.08,-4.269,1.08],[-4.269,2.7045,-4.269,1.08],[-4.419,1.08,-4.3415,1.08],[-.757,4.38,-.757,4.3907],[-.8261,4.283,-.757,4.283],[-.8372,4.433,-.9,4.433],[-.9,4.3555,-.9,4.283],[-.8349,4.433,-.8372,4.433],[-.757,4.3907,-.757,4.433],[-.8309,4.433,-.8349,4.433],[-.9,4.283,-.8261,4.283],[-.757,4.433,-.8309,4.433],[-.9,4.3555,-.9,4.38],[-1.942,1.0478,-1.942,1.0075],[-1.942,.93,-1.834,.93],[-1.54,1.08,-1.7344,1.08],[-1.942,1.08,-1.942,1.0478],[-1.942,1.0075,-1.942,.93],[-1.54,.93,-1.54,1.0025],[-1.7344,1.08,-1.942,1.08],[-1.834,.93,-1.7476,.93],[-1.7476,.93,-1.54,.93],[-1.54,1.0025,-1.54,1.08],[-3.6225,4.38,-3.695,4.38],[-3.6175,4.225,-3.545,4.225],[-3.695,4.38,-3.695,4.377],[-3.6225,4.38,-3.6032,4.38],[-3.545,4.312,-3.545,4.38],[-3.695,4.225,-3.6175,4.225],[-3.545,4.3051,-3.545,4.312],[-3.6032,4.38,-3.545,4.38],[-3.695,4.375,-3.695,4.377],[-3.545,4.225,-3.545,4.3051],[-.7556,4.38,-.757,4.38],[-.75,4.3331,-.75,4.38],[-.75,4.38,-.7556,4.38],[-.75,4.3331,-.75,4.283],[-1.1614,2.242,-1.54,2.242],[-1.54,2.1645,-1.54,2.092],[-.757,2.1695,-.757,2.242],[-1.1356,2.092,-.757,2.092],[-1.54,2.242,-1.54,2.1645],[-1.1356,2.092,-1.39,2.092],[-1.1614,2.242,-.757,2.242],[-.757,2.092,-.757,2.1695],[-3.5325,4.53,-3.545,4.53],[-3.545,4.4653,-3.545,4.38],[-3.523,4.4447,-3.523,4.53],[-3.5355,4.38,-3.523,4.38],[-3.523,4.53,-3.5325,4.53],[-3.545,4.53,-3.545,4.4653],[-3.523,4.38,-3.523,4.4447],[-3.5355,4.38,-3.545,4.38],[-1.067,4.4653,-1.067,4.38],[-.9721,4.53,-1.067,4.53],[-.9949,4.38,-.9,4.38],[-.9,4.4447,-.9,4.53],[-1.067,4.53,-1.067,4.4653],[-1.067,4.38,-.9949,4.38],[-.9,4.53,-.9721,4.53],[-.9,4.4447,-.9,4.433],[-.6845,4.283,-.75,4.283],[-.607,3.2962,-.607,4.283],[-.757,3.2288,-.757,2.242],[-.607,4.283,-.6845,4.283],[-.757,4.283,-.757,3.2288],[-.607,3.2962,-.607,2.242],[-.6795,2.242,-.607,2.242],[-.6795,2.242,-.757,2.242],[-1.39,1.6802,-1.39,2.092],[-1.54,1.08,-1.54,1.6418],[-1.4625,1.08,-1.39,1.08],[-1.39,1.08,-1.39,1.6802],[-1.54,1.6418,-1.54,2.092],[-1.4625,1.08,-1.54,1.08],[-4.269,1.08,-4.269,1.0075],[-4.269,.93,-3.5419,.93],[-2.765,1.08,-3.1692,1.08],[-2.765,.9622,-2.765,1.0025],[-2.765,1.0025,-2.765,1.08],[-2.765,.93,-2.765,.9622],[-4.269,1.0075,-4.269,.93],[-3.4921,1.08,-4.269,1.08],[-3.4921,1.08,-3.1692,1.08],[-3.5419,.93,-2.765,.93]];function fx(i,e,t){let n=e-i.x,r=t-i.z;for(let s=0;s<Gu.length;s++){let a=Gu[s],o=a[2]-a[0],c=a[3]-a[1],l=n*c-r*o;if(Math.abs(l)<1e-8)continue;let h=a[0]-i.x,f=a[1]-i.z,u=(h*c-f*o)/l;if(u<.001||u>.999)continue;let d=(h*r-f*n)/l;if(d>=0&&d<=1)return!1}return!0}function sp(i,e){let t=new Map(i.rooms.map((_,R)=>[_.id,1<<R])),n=t.get(i.rooms[0].id),r=i.props.filter(_=>_.rooms).map(_=>{let R=new H(..._.pivot),S=R.clone().add(new H(_.leaf[0],2.07,_.leaf[1])),w=new ut().setFromPoints([R,S]);return{id:_.id,bit:t.get(_.rooms[1]),a:R,b:S,opening:w,box:w.clone().expandByScalar(.035)}}),s=i.rooms.flatMap(_=>_.windows.map(R=>{let S=R.normal,w=new H(Math.abs(S[2])*R.size[0]/2,R.size[1]/2,Math.abs(S[0])*R.size[0]/2),A=new H(...R.center);return{bit:t.get(_.id),box:new ut(A.clone().sub(w),A.clone().add(w)).expandByScalar(.28)}})),a=new Bn,o=new je;function c(_,R){if(!(e.get(_.id)?.value>.005))return!1;if(_.box.distanceToPoint(R)<.18)return!0;if(!a.intersectsBox(_.box))return!1;let{a:S,b:w}=_;for(let A=0;A<17;A++){let I=(A+.5)/17;if(fx(R,S.x+I*(w.x-S.x),S.z+I*(w.z-S.z)))return!0}return!1}function l(_,R,S){let w=S??_.position;a.setFromProjectionMatrix(o.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let A=t.get(R)??n,I=A;if(A!==n)for(let U of r)U.bit===A&&c(U,w)&&(I|=n);if(I&n)for(let U of r)A!==U.bit&&c(U,w)&&(I|=U.bit);return I}for(let _ of r)_.cone=rp(_.box),_.meshes=[];for(let _ of s)_.cone=rp(_.box),_.door=r.find(R=>R.bit===_.bit);let h=i.rooms.map((_,R)=>({bit:1<<R,door:r.find(S=>S.bit===1<<R),items:[]}));function f(_,R){let{items:S}=h.find(A=>t.get(_)===A.bit),w=A=>{if(A.isMesh&&A.userData.eggDynamic&&A.geometry.boundingBox)S.push({o:A,box:new ut,dynamic:!0});else if(A.isMesh&&!A.userData.eggDynamic&&!A.userData.screenId&&!A.userData.surrounds&&!A.userData.reflectionPanel){let I=A.geometry.boundingBox.clone().applyMatrix4(A.matrixWorld).expandByScalar(.025);S.push({o:A,box:I})}};R.traverseVisible(w);for(let{p:A,group:I}of e.values())A.room===_&&(A.kind==="switch"||A.kind==="piano"||A.eye)&&I.traverseVisible(w)}let u=[],d=[],g=[],v=0;function m(_,R,S,w){let A=0;for(let I of h){if(!(_&I.bit))continue;let U=I.bit!==R&&I.door?.cone;U&&U.set(S);for(let E of I.items)E.o.visible&&(E.dynamic&&(E.revision!==i.eggs.revision||E.geo!==E.o.geometry)&&(E.revision=i.eggs.revision,E.geo=E.o.geometry,E.o.updateWorldMatrix(!0,!1),E.box.copy(E.geo.boundingBox).applyMatrix4(E.o.matrixWorld)),(!a.intersectsBox(E.box)||U&&!U.sees(E.box))&&(w[A++]=E.o))}return A}function p(_,R,S){let w=m(_,t.get(R),S,d);d.length=w;for(let A=0;A<w;A++)d[A].visible=!1}function x(){for(let _=0;_<d.length;_++)d[_].visible=!0}function b(_,R,S){let w=t.get(S),A=R.position;v=m(_,w,A,u),g.length=0;let I=0;for(let U=0;U<s.length;U++){let E=s[U];!(_&E.bit)||!a.intersectsBox(E.box)||E.bit!==w&&E.door&&!E.door.cone.sees(E.box)||(E.cone.set(A),I|=1<<U,g.push(E.cone))}return g.length&&i.exterior.select(R,g,a,I),g.length>0}function y(_){for(let R=0;R<v;R++)u[R].visible=_}function M(_){if(_&n)return!0;for(let R of r)if(_&R.bit&&a.intersectsBox(R.surround))return!0;return!1}for(let _ of r)_.surround=_.box.clone().expandByScalar(.45);function C(_){let R=1/0,S;for(let w of i.rooms)for(let A of w.walk)for(let I=0;I<A.length;I++){let[U,E]=A[I],[j,W]=A[(I+1)%A.length],L=j-U,k=W-E,N=ke.clamp(((_.x-U)*L+(_.z-E)*k)/(L*L+k*k||1),0,1),O=(_.x-U-N*L)**2+(_.z-E-N*k)**2;O<R&&(R=O,S=w.id)}return S}return{bind:f,reveal:y,mirror:p,restoreMirror:x,bits:t,mask:l,exterior:b,doors:r,surrounds:M,closest:C}}function rp(i){let e=i.min,t=i.max,n=i.getCenter(new H),r=t.x-e.x>t.z-e.z,s=[e.clone(),e.clone(),t.clone(),t.clone()];s[1].y=t.y,s[3].y=e.y;for(let l of s)l[r?"z":"x"]=r?n.z:n.x;let a=s.map(()=>new ni),o=new H,c;return{set(l){c=Math.abs(r?l.z-n.z:l.x-n.x)<.25;for(let h=0;h<4;h++){let f=a[h].setFromCoplanarPoints(l,s[h],s[(h+1)%4]);f.distanceToPoint(n)<0&&f.negate()}},sees(l){if(c)return!0;let h=l.min,f=l.max;for(let u=0;u<4;u++){let d=a[u],g=d.normal;if(o.set(g.x>0?f.x:h.x,g.y>0?f.y:h.y,g.z>0?f.z:h.z),d.distanceToPoint(o)<-.04)return!1}return!0}}}var ap={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function op(i){let e,t,n,r,s=!1,a=()=>i?.musicState?.()??{},o=()=>s||!!(i?.isMuted?.()??a().muted);function c(){if(!e){r=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=r?.context??new AudioContext,t=e.createGain(),t.gain.value=o()?0:.65,t.connect(r??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let d=n.getChannelData(0);for(let g=0;g<d.length;g++)d[g]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function h(){if(!e)return;let d=o()?0:.65*(r?1:a().volume??1);d!==l&&t.gain.setTargetAtTime(l=d,e.currentTime,.009)}function f(d,g=.09,v=.12,m="sine",p=0,x=0){if(!e||o()||v<=0)return;let b=e.currentTime+x,y=e.createGain(),M;if(m==="noise"){M=e.createBufferSource(),M.buffer=n;let C=e.createBiquadFilter();C.type=d>3e3?"highpass":"bandpass",C.frequency.value=d,M.connect(C).connect(y)}else M=e.createOscillator(),M.type=m,M.frequency.setValueAtTime(d,b),p&&M.frequency.exponentialRampToValueAtTime(p,b+g*.72),M.connect(y);y.gain.setValueAtTime(1e-5,b),y.gain.linearRampToValueAtTime(v,b+.004),y.gain.exponentialRampToValueAtTime(1e-5,b+g),y.connect(t),M.start(b),M.stop(b+g+.01)}function u(d,g=.12,v=0){let m=440*2**((d-69)/12);f(m,.95,g,"sine",0,v),f(m*2.003,.34,g*.32,"triangle",0,v),f(m*4.01,.11,g*.17,"sine",0,v)}return{piano:d=>i.piano(d,.8),unlock:c,play:f,note:u,update:h,muted:o,status:a,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():s=!s,h()},dispose(){t?.disconnect(),r||e?.close()}}}var Yt="#5c7a67",ri="#f3ede2",Jn="#766353",Kt="#b8563c",Vn="#c6994b",pt="#2b2520",Un="#6e4e37",Jt=(i,e,t)=>Math.min(t,Math.max(e,i));function Be(i,e,t,n,r,s,a=0){if(i.fillStyle=s,!a)return i.fillRect(e,t,n,r);i.beginPath(),i.roundRect(e,t,n,r,a),i.fill()}function at(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function It(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[r,s]of e)i.lineTo(r,s);i.stroke()}function nt(i,e,t,n,r=22,s=pt,a=500,o="left",c=!1,l=1200){i.font=a+" "+r+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=o,i.fillStyle=s,i.fillText(e,t,n,l)}function Qi(i,e,t,n,r=Jn,s="left",a=17){nt(i,e,t,n,a,r,600,s,!1)}function Zn(i,e,t,n,r){let s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),Be(i,e-n,t-n,n*2,n*2,s)}function il(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),Be(i,0,0,1200,720,n)}var px=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});function eo(){return px.format(Date.now())}function Hu(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function Gn(i,e,t,n,r,s=pt,a="left",o=1200){i.font="bold "+r+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=a,i.fillStyle=s,i.fillText(e,t,n,o)}function Hn(i,e,t,...n){let r=i.createLinearGradient(0,e,0,e+t);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),r}function to(i,e,t,n,r){Be(i,e,t,n,r,Hn(i,t,r,"#935937","#673824","#925635","#562e1e"));for(let s=0;s<r;s+=2){let a=Math.sin(s*.31);It(i,Array.from({length:13},(o,c)=>[e+n*c/12,t+s+a*2*Math.sin(c*.72+s/20)]),s%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+a*.67)}}function cp(i,e,t){il(i),Be(i,0,79,1200,1,"#bfae95"),e.forEach((n,r)=>{let s=600+(r-(e.length-1)/2)*206;r===t&&Be(i,s-80,75,160,5,Kt),nt(i,n,s,42,26,r===t?pt:Jn,r===t?700:400,"center")})}function no(i,e){Be(i,0,80,1200,640,"#f3ede2e5"),Gn(i,e,600,365,70,pt,"center"),Qi(i,"Restart to play again",600,445,Kt,"center",24)}var mx=2*Math.PI;function gx(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var Cn=gx(65536);function es(i,e){let t=Math.floor(i),n=Math.floor(e),r=(n&255)*256,s=(n+1&255)*256,a=t&255,o=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(Cn[r+a]*(1-i)+Cn[r+o]*i)*(1-e)+(Cn[s+a]*(1-i)+Cn[s+o]*i)*e}function lp(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),r=n.createImageData(e,t),s=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function a(o,c,l,h,f,u,d){o.save(),o.translate(c,l),o.rotate(f);let g=o.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((v,m)=>g.addColorStop(m/5,v)),Be(o,0,-60,h,120,g,38);for(let v=0;v<360;v++){let m=26+Cn[v+300]*(h-60),p=Cn[v+128]*108-54,x=es(m*.014,d+p*.061+u*.15)>.58&&v%4===0,b=[[m-14,p],[m,p+4],[m+Cn[v+55]*33,p-2]];x&&Zn(o,m,p,29,"#ff480984"),It(o,b,x?v%3?"#ff5e0a":"#ffcb53":v%2?"#08050994":"#8e39182e",2+Cn[v]*6)}for(let v=0;v<9;v++)o.beginPath(),o.ellipse(19,1,30-v*3,56-v*6,0,0,mx),o.fillStyle=v%2?"#160907":"#2b0b07",o.fill();o.restore()}return(o,c)=>{for(let f=0,u=0;f<t;f++)for(let d=0;d<e;d++){let g=d/e,v=1-f/t,m=es(6*g,3*v-c*1.7)-.5,p=g*11+m*(v*3+.28),x=3*v-c*3,b=es(p,x)+.45*es(2*p,x*2.5),y=es(p+b,x+.6*m)+.5*es(2*p+b*2,2*x)+.24*es(5*p,x*5),M=1-Math.abs(g-.5)*1.64,_=Jt((y*.65+.26*b+M*.39-v*1.04-.135)*Math.min(1,M*2),0,.999)*8,R=_|0;_-=R;for(let S=0;S<3;S++)r.data[u++]=s[R][S]*(1-_)+s[R+1][S]*_;r.data[u++]=255}n.putImageData(r,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),Be(n,0,t*.8,e,t*.2+1,l),o.drawImage(i,0,0,1200,720),a(o,281,560,797,-.071,c,30),a(o,34,512,704,.221,c,20),a(o,591,645,610,-.286,c,10);for(let f=0;f<360;f++){let u=1200*Cn[2*f],d=652+74*Cn[2*f+1],g=Cn[f+153]*8;at(o,u,d,g,f%4?"#2b0c06":"#fe4a08"),f%6===0&&Zn(o,u,d,25+13*Math.sin(c*4+f),"#ff6609e0")}o.globalCompositeOperation="lighter",o.globalAlpha=.46,o.drawImage(i,0,365,1200,365),o.globalAlpha=1;for(let f=0;f<128;f++){let u=(c*(.17+Cn[f]*.41)+Cn[f+211])%1,d=100+Cn[f+431]*1e3+Math.sin(u*14+f)*25,g=703-710*u;o.globalAlpha=1-u,Zn(o,d,g,12,"#ff621a9a"),It(o,[[d,g],[d+1,g+11*Cn[f+10]]],"#ffb03e",1+3*Cn[f])}o.globalAlpha=1,o.globalCompositeOperation="source-over";let h=o.createRadialGradient(600,420,285,600,420,679);h.addColorStop(0,"transparent"),h.addColorStop(1,"#100205bd"),Be(o,0,0,1200,720,h)}}var rl=["#78edd8","#ed97aa","#e8bb77","#a2baff"];function vn(i,e,t,n,r,s){i.fillStyle=e,i.fillRect(t,n,r,s)}function er(i,e,t,n,r,s="#fffbef"){i.fillStyle=s,i.font=r,i.fillText(e,t,n)}function up(i,e,t){let n=i.createLinearGradient(0,0,0,650);n.addColorStop(0,t?"#0a1830":"#283760"),n.addColorStop(1,t?"#4c677a":"#fe9673"),vn(i,n,0,0,1200,720);for(let r=0;r<2;r++)for(let s=0;s<24;s++){let a=s*52-12*r,o=145+215*Math.sin(s*8.3+r)**2,c=706-o+r*94;s===16&&!r&&(vn(i,"#253251",a+5,c-75,40,80),vn(i,"#253251",a+17,c-121,15,52),vn(i,"#ffdea1",a+23,c-185,3,66)),vn(i,r?"#0a1120":"#253251",a,c,51,o+20);for(let l=0;l<39;l++)Math.sin(l*34+s*9+r)>.29&&vn(i,"#ffcd8590",a+7+10*(l%4),c+12+14*(l>>2),4,6)}if(t)for(let r=0;r<160;r++){let s=(r*139+e*(287+r%4*81))%760;vn(i,"#bbdeff55",r*157%1200,s-22,1.5,15+r%9)}}var hp=i=>1-Math.abs(1-i%2);function fp({sound:i,audio:e,onTvModeChange:t},n){let r=0,s=0,a=0,o;function c(){r=(r+1)%5,s=0,t?.(!!r)}function l(f,u,d){r&&(u.color.set([0,16740910,9681662,11369712,16763040][r]),u.intensity=r===1?.34+.09*Math.sin(f*13)+.045*Math.sin(f*31):.17,!(f<s||!d)&&(r===1?(s=f+.04+Math.random()*.14,e.play(380,.42,.05*d,"noise"),e.play(1800+Math.random()*1900,.03+Math.random()*.08,.12*d*Math.random(),"noise")):r===2&&!e.status().playing&&(s=f+1.62,[[45,60,64,67,71],[50,60,64,66,69],[43,59,62,66,69],[40,59,62,65,68]][a++%4].forEach((v,m)=>e.note(v,.055*d,m*.032)))))}function h(f,u){if(r){if(f.save(),f.textAlign="left",f.textBaseline="alphabetic",r===1&&n(f,u),r===2){up(f,u,!0),er(f,"MANHATTAN   /   FM  92.9",62,96,"600 25px system-ui","#9de9e5"),er(f,"Rain & Jazz",55,211,"italic 102px Georgia");let d=i.getAnalyser?.();d&&(o?.length!==d.frequencyBinCount&&(o=new Uint8Array(d.frequencyBinCount)),d.getByteFrequencyData(o));for(let g=0;g<78;g++){let v=4+(o?.[Math.floor(2**(1+g/10))]??0)*.53;vn(f,"#a4f2e9",58+g*14,666-v,8,v)}}if(r===3){vn(f,"#040509",0,0,1200,720);let d=u*.128,g=u*.17,v=12+927*hp(d),m=76+587*hp(g),p=rl[(Math.floor(d)+Math.floor(g))%4];er(f,"AHA-3D",v,m,"italic 900 54px system-ui",p),f.beginPath(),f.ellipse(v+113,m+21,104,11,0,0,Math.PI*2),f.fill(),vn(f,"#040509",v+85,m+19,55,4)}if(r===4){up(f,u,!1),vn(f,"#c03832",58,50,150,56),er(f,"NY   /   7",76,89,"bold 32px system-ui"),vn(f,"#121d38ee",0,465,1200,157),er(f,"Evening Edition",58,571,"bold 85px Georgia"),vn(f,"#ffefd8",0,621,1200,99);let d="CITY DESK     \u2022     Winter lights return to the park     /     Late set at the Blue Room     /     East River ferry at sunset     \u2022     ";f.font="600 35px system-ui";let g=f.measureText(d).width;for(let v=-(u*117%g);v<1200;v+=g)er(f,d,v,684,f.font,"#152446")}f.restore()}}return{cycle:c,update:l,draw:h,get channel(){return r},state:()=>({channel:r,peak:o?.reduce((f,u)=>Math.max(f,u),0)??0,forecast:!1})}}function dp(i,e){i.save(),vn(i,"#121821",0,0,1200,720),er(i,"HUDSON   /   STUDIO",49,77,"600 32px system-ui"),er(i,"120 BPM     4 / 4     Dmaj9",752,77,"27px monospace",rl[0]);for(let t=0;t<16;t++)vn(i,t%4?"#2b3440":"#536175",240+t*57,119,2,536);["Velvet","Glass","Reed","Sub"].forEach((t,n)=>{let r=138+n*132;er(i,t,48,r+64,"500 30px system-ui",rl[n]);for(let s=0;s<16;s+=n+1)vn(i,rl[n],243+s*57,r+14+28*((s+n)%3),Math.min(16-s,n+1)*57-8,20)}),vn(i,"#fff",240+e*114,115,4,550),i.restore()}var tr=Math.PI,Wu=10,qu=.414,bx=-.52,Xu=[[159,252],[336,252],[248,349]],pp=[[93,433,151,550],[403,433,345,550]],io=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*tr/48),255-171*Math.sin(t*tr/48)];io.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)io.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;io.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var mp=[179,249,319],gp=[142,354],bp=["ArrowDown","Space"],vp=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function _p(i){let e,t,n,r,s,a,o,c,l,h,f,u,d,g,v,m,p,x,b,y,M;function C(){e=503,t=604,n=r=h=0,c=!0,l=!1,u=[!1,!1,!1],f=1}function _(){s=0,a=1,o=!1,v=[qu,qu],m=[!1,!1],p=[0,0],d=[0,0,0],g=[0,0],x={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},b=M=0,C()}_();function R(E){if(E==="KeyR")return _();o||(c&&bp.includes(E)&&(l=!0),vp.forEach((j,W)=>{j.includes(E)&&(p[W]=.075)}))}function S(E){i.play(E,.65,.17),i.play(E*2.74,.24,.047),i.play(950,.038,.16,"noise")}function w(E,j,W,L,k,N,O=0,X=0){let ae=W-E,Ee=L-j,Re=Jt(((e-E)*ae+(t-j)*Ee)/(ae*ae+Ee*Ee||1),0,1),ge=e-E-Re*ae,Q=t-j-Re*Ee,G=Math.hypot(ge,Q);if(G>=Wu+k)return!1;let Y=ge/(G||1),pe=Q/(G||1);e+=Y*(Wu+k-G),t+=pe*(Wu+k-G);let ee=Y*(n+O*Re*Ee)+pe*(r-O*Re*ae);if(ee>=0)return!1;let Me=-(1+N)*ee+X;return n+=Y*Me,r+=pe*Me,ee<-18}function A(E,j){let W=v.map((N,O)=>{let X=vp[O].some(ae=>j.has(ae))||p[O]>0;return p[O]-=E,X!==m[O]&&(i.play(X?1300:800,.046,.25,"noise"),i.play(X?242:172,.081,.15,"triangle",69),m[O]=X),v[O]=Jt(N+(X?-15:10)*E,bx,qu),(v[O]-N)/E*(O?-1:1)});if(o)return;if(c){if(!l)return;if(bp.some(N=>j.has(N))){h=Math.min(1,h+E*1.18),t=604+h*39;return}c=l=!1,b=985+h*440,r=-b,h=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let L=t;r+=850*E;let k=Math.min(1-.085*E,1550/Math.hypot(n,r));n*=k,r*=k,e+=n*E,t+=r*E;for(let N of io)w(...N,4,.58);if(e>486&&t>604&&r>0){C();return}L<169&&t>=169&&mp.forEach((N,O)=>{Math.abs(N-e)>35||u[O]||(x.rollover++,u[O]=!0,s+=250*f,S(660+O*110),u.filter(Boolean).length>=2&&(f=u.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Xu.forEach(([N,O],X)=>{d[X]-=E,w(N,O,N,O,36,.67,0,d[X]<=0?530:0)&&d[X]<=0&&(x.bumper++,d[X]=.19,s+=100*f,S([784,988,1175][X]))}),pp.forEach((N,O)=>{g[O]-=E,w(...N,6,.64,0,g[O]<=0?390:0)&&g[O]<=0&&(x.sling++,g[O]=.15,s+=50*f,i.play(154,.13,.17,"triangle",52))}),gp.forEach((N,O)=>{let X=v[O],ae=O?-1:1;w(N,609,N+ae*87*Math.cos(X),609+87*Math.sin(X),10,.36,W[O])&&(x.flipper++,W[O]*ae<0&&x.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),a===3?o=!0:(a++,C()))}function I(E,j){for(M+=E*360;M>=1;)A(1/360,j),M--}function U(E,j){if(!y){y=document.createElement("canvas"),y.width=1920,y.height=1152;let L=y.getContext("2d");L.scale(1.6,1.6),xx(L)}E.drawImage(y,0,0,1200,720),E.save(),E.translate(330,0),E.lineCap="round",xp(E,109,String(s).padStart(6,"0").slice(-6)),xp(E,449,String(a)),mp.forEach((L,k)=>$s(E,L,168,u[k],10)),[2,3].forEach((L,k)=>{let N=211+74*k;$s(E,N,485,f>=L,22),nt(E,L+"\xD7",N,486,20,f>=L?yn:Zt,700,"center")}),Xu.forEach(([L,k],N)=>vx(E,L,k,N===2?Ii:_r,d[N])),pp.forEach(([L,k,N,O],X)=>{g[X]>0&&Zn(E,(L+N)/2,490,102,"#ffbd39"),It(E,[[L,k],[N,O]],g[X]>0?"#fff5af":_r,10);for(let[ae,Ee]of[[L,k],[N,O]])Js(E,ae,Ee)}),gp.forEach((L,k)=>{E.save(),E.translate(L,609),E.scale(k?-1:1,1),E.rotate(v[k]);for(let[N,O,X]of[[4,"#43200e70",26],[1,yn,24],[0,_r,22],[-1,Zt,15]])It(E,[[0,N],[87,N]],O,X);Js(E,0,0),E.restore()});let W=c?t+11:615;It(E,[[503,W],[503,692]],yn,7);for(let L=0;L<10;L++)It(E,[[493,W+(684-W)*L/10],[513,W+(684-W)*(L+.7)/10]],xn,3);Be(E,489,W,28,10,_r,4);for(let L=0;L<6;L++)$s(E,503,556-28*L,h*6>L||c&&!l&&Math.floor(j*5)%6===L,6);if(o)Be(E,45,294,406,123,Zt,10),Gn(E,"Game over",248,337,50,yn,"center"),nt(E,"Restart to play again",248,385,22,_r,600,"center");else{at(E,e+3,t+5,12,"#4220057a");let L=E.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((k,N)=>L.addColorStop(N/5,k)),at(E,e,t,11,L),at(E,e-3,t-5,3,"white")}E.restore()}return{key:R,draw:U,update:I,state:()=>({x:e,y:t,vx:n,vy:r,score:s,ball:a,over:o,ready:c,charge:h,launchSpeed:b,mult:f,lights:[...u],angles:[...v],hits:{...x}})}}var Zt="#fff0cb",yn="#372219",_r="#a93626",Ii="#30594b",xn="#ca9448";function Zs(i,e,t){It(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function yr(i,e,t,n,r,s=4){Zs(i,Array.from({length:2*s},(a,o)=>{let c=o*tr/s,l=o%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),r)}function Js(i,e,t){at(i,e,t+1,7,yn),at(i,e,t,6,Hn(i,t-6,12,Zt,xn,"#845026")),It(i,[[e-3,t+2],[e+3,t-2]],yn,1.3)}function $s(i,e,t,n,r){at(i,e,t,r+3,xn),at(i,e,t,r+1,yn),at(i,e,t,r,Hn(i,t-r,2*r,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Zn(i,e,t,r*3.3,"#ffcf45cc"),at(i,e-r*.25,t-r*.48,r*.19,"#fff8d586")}function xp(i,e,t){Be(i,e-5,10,t.length*37+7,55,yn,6);for(let n=0;n<t.length;n++){let r=e+n*37;Be(i,r,14,34,47,Hn(i,14,47,"#a38960",Zt,"#fff9de","#e8d3a5","#846340"),3),nt(i,t[n],r+17,39,38,yn,700,"center",!0),Be(i,r,38,34,1,"#31160844")}}function vx(i,e,t,n,r){let s=r>0;at(i,e+2,t+6,41,"#45160d60");for(let[a,o]of[[40,yn],[38,xn],[36,Zt],[32,n],[26,yn],[24,xn],[21,s?"#fff9ae":Zt]])at(i,e,t,a,o);for(let a=0;a<12;a++)at(i,e+29*Math.sin(a*tr/6),t+29*Math.cos(a*tr/6),1.6,Zt);yr(i,e,t,18,n,8),$s(i,e,t,!0,5),s&&Zn(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function yp(i,e,t){i.save(),i.translate(e,0);for(let[r,s]of[[-8,xn],[-5,yn],[-2,Zt],[0,Ii]])Be(i,r,43+r,250-2*r,634-2*r,s,[125-r,125-r,22,22]);i.clip();let n=t?96:151;for(let r=0;r<32;r++){let s=a=>[n+760*Math.cos(a*tr/16),231+760*Math.sin(a*tr/16)];Zs(i,[[n,231],s(r),s(r+.49)],"#ffffff0c")}at(i,n,231,88,xn),at(i,n,231,84,Ii),at(i,n,231,79,"#efb851");for(let r=0;r<10;r++)Be(i,n-79,228+r*8,158,1+r*.55,Ii);for(let[r,s,a]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])yr(i,r,s,a,Zt);for(let r=0;r<3;r++)for(let s=0;s<10;s++){let a=s*34-12-r*7,o=330+r*78+Math.sin(s*23+r*4)*51;Be(i,a,o,34,600-o,["#d3854b","#98452e","#5c3427"][r]),Be(i,a+6,o-8,22,10,["#d3854b","#98452e","#5c3427"][r]);for(let c=0;c<18;c++)(c*47+s*7)%13<6&&Be(i,a+5+c%3*9,o+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let r=0;r<2;r++){let s=37+r*128,a=380-145*r,o=31+r*44;for(let c=-1;c<=1;c+=2){let l=[];for(let h=0;h<26;h++){let f=h/25,u=s+c*170*f,d=a+12+(2*f-f*f)*(132+35*r);l.push([u,d]),h%2===0&&Be(i,u,d,1.8,512-d-u*.27,Zt)}It(i,l,yn,6),It(i,l,Zt,2)}Be(i,s-o/2,a,o,599-a,"#213e37");for(let c=0;c<3;c++)Be(i,s-o/2-3,a+6*c,o+6,3,xn);for(let c=-1;c<=1;c+=2){let l=s+o*c*.21;Zs(i,[[l-o*.14,501],[l-o*.14,a+61],[l,a+31],[l+o*.14,a+61],[l+o*.14,501]],"#de8b45")}}It(i,[[0,510],[250,443]],yn,19),It(i,[[0,501],[250,434]],xn,4)}else for(let[r,s]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){Be(i,101-s/2,r,s,588-r,"#213e37"),Be(i,101-s/2,r,s*.35,588-r,"#497160");for(let a=1;a<s/7;a++)Be(i,101-s/2+a*7,r+6,1.5,Math.min(50,582-r),xn)}Be(i,0,576,250,110,Ii);for(let r=0;r<38;r++)Be(i,r*79%238,580+r*23%75,14+13*Math.cos(r),2,r%3?xn:Zt,1);i.restore()}function xx(i){to(i,0,0,1200,720),yp(i,38,!1),yp(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){Be(i,e-10,0,20,720,Hn(i,0,720,xn,Zt,xn)),Be(i,e-8,0,16,720,yn);for(let t=0;t<16;t++)$s(i,e,22+t*45,t%3!==1,5)}Be(i,0,73,540,647,yn,10),Be(i,6,78,528,635,Hn(i,78,635,"#edcf91",Zt,"#f1cf93"),8),nt(i,"SCORE",54,39,20,Zt,700,"center"),nt(i,"BALL",397,39,20,Zt,700,"center"),Js(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*tr/18),349+223*Math.sin(n*tr/18)];Zs(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Xu)at(i,e,t,57,xn),at(i,e,t,55,Zt),yr(i,e,t,52,e===248?_r:Ii,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let r=8*n;It(i,[[t(124+r),301],[t(83+r),378],[t(18+r),442]],[Ii,xn,_r][n],6)}for(let n=0;n<3;n++)yr(i,t(40+n*24),532+n*13,10,Ii);Zs(i,[[t(155),433],[t(169),510],[t(97),550]],Ii),yr(i,t(142),502,18,Zt),Zs(i,[[t(225),567],[t(225),690],[t(52),690]],Ii);for(let n=0;n<3;n++)yr(i,t(189-n*35),627+n*17,10,Zt);for(let n=0;n<5;n++)$s(i,t(201),404+25*n,n%2===0,6)}yr(i,248,241,28,xn,8),yr(i,248,241,15,_r),Be(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)It(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],Zt,4);for(let[e,t]of[[13,"#491a0a50"],[10,yn],[8,xn],[3,"#ffe3a1"]])for(let[n,r,s,a]of io)It(i,[[n,r],[s,a]],t,e);for(let e of[68,428])for(let t of[279,343])Js(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Js(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Js(i,e,t)}function Mp(i,e,t,n){for(let[r,s,a]of[[56,"Score",e],[56+n/2,"Best",t]])nt(i,s,r,405,23,Jn),Gn(i,a,r,464,59,pt,"left",n/2-10);for(let r of[357,521])Be(i,56,r,n,1,"#bba98b")}var Sp=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],ju=[-1,0,1,0],Yu=[0,-1,0,1];function wp(i){let e=Hu("snake"),t=26,n=20,r,s,a,o,c,l,h,f,u=!0;function d(){let x=[];for(let b=0;b<t*n;b++)r.includes(b)||x.push(b);o=x[Math.floor(Math.random()*x.length)],x.length||(h=!0)}function g(){r=Array.from({length:7},(x,b)=>t*10+12-b),a=[],s=2,l=h=!1,f=c=0,d()}g();function v(x){if(x==="KeyR")return g();if(x==="KeyB"){u=!u;return}if(h)return;let b=Sp.indexOf(x);x==="Space"&&(l=!l),!(b<0)&&(l=!0,(a.at(-1)??s)%2!==b%2&&a.length<2&&a.push(b))}function m(x){if(!l||h)return;f+=x;let b=Math.max(.065,.153-c*55e-5);for(;f>=b&&!h;){f-=b,s=a.shift()??s;let y=r[0]%t+ju[s],M=Math.floor(r[0]/t)+Yu[s],C=(M+n)%n*t+(y+t)%t;if(!u&&(y<0||y>=t||M<0||M>=n)||r.slice(0,-1).includes(C)){h=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}r.unshift(C),C===o?(c+=10,e(c),d(),i.play(790,.15)):r.pop()}}function p(x,b,y){let M=_=>451+_%t*28,C=_=>134+Math.floor(_/t)*28;x.save(),y?(nt(x,"Score   "+c,258,119,26,pt,600),nt(x,u?"Wrap edges":"Solid walls",938,119,26,Yt,600,"right"),x.translate(-201,40),x.scale(1,.96)):(Gn(x,"Snake",50,225,98),nt(x,"Collect the apples.",56,301,27,Jn),Mp(x,c,e(),314),nt(x,u?"Wrap edges":"Solid walls",56,615,25,pt,600),Be(x,295,595,74,40,u?Yt:"#c7b9a2",20),at(x,u?349:315,615,15,"#fffaf2")),Be(x,431,113,740,574,u?"#b9b297":Un,13),Be(x,435,117,732,566,"#efe9da",10);for(let _=0;_<t*n;_++)(_%t+Math.floor(_/t))%2&&Be(x,M(_)-14,C(_)-14,28,28,"#886c4510");if(o!=null){let _=M(o),R=C(o);at(x,_,R,11+Math.sin(b*5),Kt),at(x,_-4,R-3,2.5,"#ffcf9f"),It(x,[[_,R-9],[_+4,R-16]],Un,2),x.fillStyle=Yt,x.beginPath(),x.ellipse(_-3,R-13,6,2.7,.55,0,Math.PI*2),x.fill()}r.forEach((_,R)=>{let S=M(_),w=C(_);if(Be(x,S-13,w-13,26,26,R?"hsl(146 19% "+(34+R/r.length*23)+"%)":"#284b38",R?6:11),!R)for(let A of[-1,1])at(x,S+ju[s]*6+A*Yu[s]*6,w+Yu[s]*6+A*ju[s]*6,2.9,ri)}),x.restore(),h&&no(x,r.length===t*n?"Grid full":"Game over")}return{key:v,draw:p,update:m,tap(x,b){x>262&&x<400&&b>570&&v("KeyB")},state:()=>({head:r[0],dir:s,fruit:o,score:c,best:e(),wrap:u,over:h,running:l})}}function Tp(i){let e=Hu("merge"),t,n,r,s,a,o,c;function l(){let d=t.flatMap((g,v)=>g?[]:[v]);a=d[Math.floor(Math.random()*d.length)],t[a]=Math.random()<.9?2:4}function h(){t=Array(16).fill(0),n=c=0,r=!1,s=[],o=1,l(),l()}h();function f(d){if(d==="KeyR")return h();let g=Sp.indexOf(d);if(g<0||r)return;let v=Array(16).fill(0),m=[],p=0;for(let x=0;x<4;x++){let b=C=>{let _=g<2?C:3-C;return g%2?x+_*4:_+x*4},y=[0,1,2,3].map(b).filter(C=>t[C]),M=0;for(;y.length;){let C=y.shift(),_=b(M++);v[_]=t[C],m.push({from:C,to:_,v:t[C]}),t[y[0]]===t[C]&&(m.push({from:y.shift(),to:_,v:t[C]}),v[_]*=2,p+=v[_])}}m.every(x=>x.from===x.to)||(o=0,s=m,t=v,c++,n+=p,e(n),l(),i.play(p?380+Math.log2(p)*55:190,.14,.09,"triangle"),r=t.every((x,b)=>x&&x!==t[b+4]&&(b%4===3||x!==t[b+1])))}function u(d,g,v){d.save(),v?(nt(d,"Score   "+n,317,117,26,pt,600),nt(d,"Best   "+e(),883,117,26,Yt,600,"right"),d.translate(-250,45),d.scale(1,.96)):(Gn(d,"2048",51,211,132,Un),nt(d,"Slide matching tiles together.",56,301,27,Jn),Mp(d,n,e(),413),nt(d,t.some(b=>b>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,Yt,600)),Be(d,553,108,594,584,"#a18a72",20),Be(d,553,108,594,579,"#b59e85",20);let m=b=>637+b%4*142,p=b=>184+Math.floor(b/4)*142;function x(b,y,M,C=1){let _=Math.log2(M),R=M?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",Yt,"#355649",Un,"#843e25","#633125",pt][_]??pt:"#d3c1a9";Be(d,b-66*C,y-63*C,132*C,132*C,M?"#72533c99":"#a78d72",12),Be(d,b-66*C,y-66*C,132*C,132*C,R,12),M&&(Be(d,b-58*C,y-65*C,116*C,2,"#fff7",1),nt(d,M,b,y+4,(M>999?43:M>99?53:66)*C,_>3?"#fff7e7":pt,700,"center"))}for(let b=0;b<16;b++)x(m(b),p(b),0);if(o<.122){let b=1-(1-o/.122)**3;for(let y of s)x(m(y.from)*(1-b)+m(y.to)*b,p(y.from)*(1-b)+p(y.to)*b,y.v)}else t.forEach((b,y)=>{b&&x(m(y),p(y),b,y===a?Math.min(1,.45+(o-.122)*6):1)});d.restore(),r&&no(d,"No moves left")}return{key:f,update(d){o+=d},draw:u,state:()=>({score:n,best:e(),cells:[...t],over:r,moves:c})}}function Ap(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});Gn(i,"New York",64,209,60),nt(i,eo(),61,330,95,Un,500,"left",!0),nt(i,e,67,439,31,Jn),Be(i,67,553,421,3,Kt),Be(i,605,161,525,481,"#77503320",8),Be(i,600,154,525,481,Hn(i,154,481,"#fffcf3","#fff9e8"),8),Be(i,786,137,151,38,"#dfc59299"),Gn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let r=344+t*91;Be(i,650,r+37,427,1,"#cfbea0"),at(i,667,r,6,[Kt,Yt,Vn][t]),nt(i,n,696,r,27,pt)}}var yx=[Kt,"#ce7950",Vn,Yt,"#39584b"],Ep=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],sl="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),Ku=i=>sl[i%12]+(Math.floor(i/12)-1);function Rp(i){let e=!1,t=104,n=-1,r=0,s=0,a=[0,0],o=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],h=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function f(m,p=0){m===0&&i.play(156,.37,.55*c,"sine",36,p),m===1&&(i.play(1700,.22,.42*c,"noise",0,p),i.play(196,.12,.24*c,"triangle",125,p)),m===2&&i.play(6400,.083,.21*c,"noise",0,p),m===3&&Ep[s%4].forEach(x=>i.note(x,.129*c,p))}function u(m){let[p,x]=a;m==="Space"?(e=!e,r=i.now,n=-1,s=0):m==="Minus"||m==="Equal"?t=Jt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(h[x][p]^=1,h[x][p]&&f(x)):m.startsWith("Arrow")&&(a=[(p+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(x+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],o=!0)}function d(m,p){if(p<204&&m>930)return u("Space");if(p<202&&m>=655&&m<=914)return u(m<775?"Minus":"Equal");p>=340&&p<660&&m>=202&&m<1162&&(a=[Math.floor((m-202)/60),Math.floor((p-340)/80)],u("Enter"),o=!1)}function g(m){if(c=m,!!e)for(r<i.now-.15&&(r=i.now);r<=i.now+.032;)n===15&&s++,n=(n+1)%16,h.forEach((p,x)=>{p[n]&&f(x,Math.max(0,r-i.now))}),r+=15/t}function v(m,p){Be(m,0,80,1200,640,Hn(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let b=80;b<720;b+=2)Be(m,0,b,1200,1,b%6?"#ffffff1a":"#3628150d");for(let b of[0,1170])to(m,b,80,30,640);for(let b of[53,1147])for(let y of[106,696])at(m,b,y,8,Jn),at(m,b,y-1,6,ri),It(m,[[b-4,y+2],[b+4,y-4]],Jn,2);for(let b=0;b<2;b++){let y=196+b*260;Be(m,y-120,119,240,157,pt,11),Be(m,y-112,127,224,141,Hn(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let M=(_,R)=>[y+R*Math.sin(_),283-R*Math.cos(_)];for(let _=0;_<=40;_++){let R=(_-20)*.037;It(m,[M(R,122),M(R,_%5?128:134)],_>30?Kt:pt,2)}nt(m,"VU",y,221,20,Jn,700,"center");let C=e?.23+.12*Math.sin(p*18+b)+.57*h[b][Math.max(0,n)]:0;It(m,[[y,266],M(-.74+1.46*C,126)],Kt,3),Be(m,y-22,251,44,17,pt,6)}let x=(b,y,M,C)=>{Be(m,b,129,y,69,pt,9),Be(m,b+2,131,y-4,60,C,7),Be(m,b+7,133,y-14,3,"#ffffff80",2),nt(m,M,b+y/2,163,27,C===ri?pt:ri,700,"center")};x(661,55,"\u2212",ri),x(858,55,"+",ri),nt(m,t,788,152,42,pt,700,"center",!0),Qi(m,"BPM",788,187,Jn,"center"),x(946,180,e?"Stop":"Play",e?Kt:"#425f4f"),nt(m,["Cmaj7","Am7","Fmaj7","G7"][s%4],668,251,28,pt,600),nt(m,"Bar "+(s+1),1121,251,23,pt,500,"right"),Be(m,57,295,1086,2,"#72695777"),l.forEach((b,y)=>{let M=346+y*80;at(m,65,M+34,6,e&&h[y][n]?"#ffb02c":Un),nt(m,b,81,M+35,24,pt,600),h[y].forEach((C,_)=>{let R=205+_*60;y||(_===n&&Zn(m,R+27,321,32,"#ffae23"),Qi(m,String(_+1),R+27,321,_===n?Kt:pt,"center",19)),o&&a[0]===_&&a[1]===y&&Be(m,R-3,M-3,60,74,Kt,10),Be(m,R,M,54,68,"#42382f",8),Be(m,R+2,M+1,50,65,C?"#ad5923":"#928571",6);let S=_===n;Be(m,R+2,M+1,50,59,Hn(m,M,59,...C?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),Be(m,R+13,M+11,28,6,S?"#fff5c0":C?"#9c461c":"#b6a890",3),S&&Zn(m,R+27,M+13,35,"#ffb339e0")})});for(let b=0;b<4;b++)Be(m,206+b*240,674,232,5,[Kt,Vn,Yt,Un][b],2)}return{key:u,tap:d,update:g,draw:v,get animated(){return e},state:()=>({playing:e,bpm:t,step:n,bar:s,pattern:h.map(m=>m.join(""))})}}function Cp(i){let e=[],t=[],n=0;function r(u,d=1){if(Number.isFinite(u)&&(u=Jt(Math.round(u),0,127),e=e.filter(g=>g.m!==u),d>0)){let g={m:u,v:Math.min(1,d),t:n};e.push(g),t.push(g),t=t.slice(-14)}}function s(){let u=Array.from(new Set(e.map(d=>d.m%12)));for(let d of u)for(let[g,v]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(u.length===v.length&&v.every(m=>u.includes((d+m)%12)))return sl[d]+g;return e.map(d=>Ku(d.m)).join("  ")}let a=[],o=0;for(let u=48;u<=83;u++){let d=sl[u%12].length>1;a.push({m:u,black:d,x:54+52*o-(d?16:0),w:d?31:49,h:d?106:172}),d||o++}a.sort((u,d)=>u.black-d.black);function c(u){i.piano(u),r(u)}function l(u,d){let g=a.findLast(v=>u>=v.x&&u<v.x+v.w&&d>=495&&d<495+v.h);g&&c(g.m)}function h(u){let d=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(u);d>=0&&Ep[d].forEach(g=>c(g+12))}function f(u,d){Gn(u,s()||"Piano",51,204,81,pt,"left",730),nt(u,e.map(v=>Ku(v.m)).slice(-5).join("  "),1148,208,28,Yt,600,"right");for(let v=0;v<5;v++)Be(u,57,329+22*v,1085,2,"#958670");nt(u,"4",72,351,45,Vn,600),nt(u,"4",72,396,45,Vn,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(v=>({m:v}))).forEach(({m:v,t:m,v:p},x)=>{let b=163+x*71,y=Math.floor((v-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][v%12],M=Jt(440-y*11,306,462),_=m!=null&&n-m<1.3?Kt:pt;(M>=439||M<=307)&&Be(u,b-23,M-1,46,2,Jn),sl[v%12].length>1&&nt(u,"\u266F",b-32,M,22,Vn),u.beginPath(),u.ellipse(b,M,14,10,-.4,0,Math.PI*2),u.fillStyle=_,u.fill(),Be(u,b+(M<370?-13:10),M,3,M<370?52:-52,_)}),Be(u,48,489,1104,185,Un,8);for(let v of a){let m=e.find(p=>p.m===v.m);Be(u,v.x,495,v.w,v.h,m?v.black?Kt:Vn:v.black?pt:"#fffaf0",6),m&&at(u,v.x+v.w/2,495+v.h-18,6*m.v,pt),v.m%12===0&&Qi(u,Ku(v.m),v.x+24,635,pt,"center")}}return{notify:r,key:h,tap:l,draw:f,get animated(){return e.length>0||n-t.at(-1)?.t<1.35},update(u){n+=u,e=e.filter(d=>n-d.t<1.35)},state:()=>({active:e.map(u=>u.m),chord:s(),notes:t.map(u=>u.m)})}}function Ju(i,e=!1){let t,n,r,s,a,o,c,l,h,f,u,d,g,v,m,p,x,b=()=>g>0?244:158;function y(){t=e?600:a,n=e?400:627,r=e?495:203,s=e?177:-391,v=!1,p=[],f=0}function M(){a=e?400:600,o=400,c=null,l=g=x=0,h=e?0:3,m=!1,d=[],u=Array.from({length:e?0:60},(I,U)=>({x:50+U%12*92,y:186+Math.floor(U/12)*43,row:Math.floor(U/12),alive:!0})),y()}M();function C(I){if(I==="KeyR")return M();if(!m){if(I==="Space"){v=!v;return}I.startsWith("Arrow")&&(c=null,a+=(["ArrowLeft","ArrowUp"].includes(I)?-1:1)*21,_())}}function _(){a=e?Jt(a,189,611):Jt(a,39+b()/2,1161-b()/2)}function R(I,U){c=e?U:I}function S(I,U){x+=I;let E=Number(U.has("ArrowRight")||U.has("ArrowDown"))-Number(U.has("ArrowLeft")||U.has("ArrowUp"));if(a+=E?E*I*724:c!=null?Jt(c-a,-1400*I,1400*I):0,g-=I,_(),!v||m){!e&&!m&&(t=a);return}let j=t,W=n;if(t+=r*I,n+=s*I,e){let L=r>0?n+s*Jt((1110-t)/r,0,.28):400;o=Jt(o+Jt(L+Math.sin(x*5)*38-o,-355*I,355*I),189,611),(n<125||n>675)&&(n=Jt(n,125,675),s=-s);let k=r<0,N=k?a:o;(k?j>=90&&t<=90:j<=1110&&t>=1110)&&Math.abs(n-N)<82&&(r=(k?1:-1)*Math.min(940,Math.abs(r)*1.055),s=(n-N)*6.8,i.play(k?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?h++:l++,i.note(t<20?43:70),y(),m=Math.max(l,h)>=5);return}if((t<48||t>1152)&&(r=-r,t=Jt(t,48,1152)),n<175&&(s=Math.abs(s),n=175),s>0&&W<=633&&n>=633&&Math.abs(t-a)<b()/2+8){let L=(t-a)/b()*2.07,k=Math.min(690,Math.hypot(r,s)+10);r=Math.sin(L)*k,s=-Math.cos(L)*k,f=0,i.play(264)}if(n>708){h--,g=0,d=[],y(),m=!h;return}for(let L of u)if(L.alive&&t>L.x-9&&t<L.x+98&&n>L.y-9&&n<L.y+45){if(L.alive=!1,W<=L.y-9||W>=L.y+45?s=-s:r=-r,l+=10*++f,i.note(60+[0,3,5,7,10,12,15,17][(f-1)%8]),!u.some(k=>k.alive)){m=!0,v=!1;return}(l===10||Math.random()<.16)&&d.push({x:L.x+44,y:L.y+38});break}d=d.filter(L=>(L.y+=182*I,L.y>=635&&L.y<665&&Math.abs(L.x-a)<b()/2+13?(g=9,i.note(81),!1):L.y<670))}function w(I,U){for(let E=I;E>0;E-=1/160)S(Math.min(E,1/160),U);v&&(p.push([t,n]),p.length>10&&p.shift())}function A(I,U){I.save();let E=e?110:164;if(to(I,31,E-7,1138,710-E),Be(I,38,E,1124,696-E,e?"#ece2cc":"#e4ceb0",9),e){for(let j=118;j<690;j+=34)Be(I,598,j,4,17,"#b39f7d");Qi(I,"YOU",300,156,Yt,"center",21),Qi(I,"CPU",900,156,Kt,"center",21),nt(I,l,300,246,106,Yt,600,"center",!0),nt(I,h,900,246,106,Kt,600,"center",!0);for(let[j,W,L]of[[62,a,Yt],[1120,o,Kt]])Be(I,j,W-73,18,146,L,9)}else{nt(I,"Score   "+l,48,120,26,pt,600),nt(I,"Combo   \xD7"+f,600,120,24,Un,600,"center");for(let j=0;j<3;j++)at(I,1064+j*36,120,10,j<h?Kt:"#c9bca7");for(let j of u)j.alive&&(Be(I,j.x,j.y,87,35,yx[j.row],8),Be(I,j.x+6,j.y+4,75,4,"#ffffff70",3),Be(I,j.x+3,j.y+28,81,6,"#4824164d",3));for(let j of d)at(I,j.x,j.y,17,Vn),nt(I,"+",j.x,j.y,27,pt,700,"center");Be(I,a-b()/2,643,b(),18,g>0?Vn:Yt,9),g>0&&Be(I,a-b()/2,665,b()*g/9,3,Vn)}p.forEach(([j,W],L)=>at(I,j,W,L*.94,"#7c402018")),at(I,t,n+3,13,"#5e3b2540"),at(I,t,n,12,pt),at(I,t-3,n-4,3,ri),I.restore(),m?no(I,e?l>h?"You win":"CPU wins":h?"Stage clear":"Game over"):v||Qi(I,"Tap or press Space",600,538,Un,"center",23)}return{key:C,pointer:R,draw:A,update:w,tap(I,U){R(I,U),v||C("Space")},state:()=>({running:v,over:m,x:t,y:n,pad:a,ai:o,score:l,lives:h,combo:f,wide:g>0,bricks:u.filter(I=>I.alive).length})}}var Zu=["Daylight","Golden hour","Tree lights","Lights out"];function Pp(i,e){let t=0,n=!1,r=!1;function s(c){r||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function a(c=!1){s(t/2),r=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:Zu[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function o(c,l,h){s(h),il(c),nt(c,"Lighting",62,87,39,Un,600),Gn(c,Zu[t],54,216,92,pt,"left",655),nt(c,eo(),62,334,51,Yt);for(let f=0;f<3;f++){let u=104+f*87,d=91+f*38;It(c,[[935-d,u+134],[935,u],[935+d,u+134]],Yt,14)}for(let f=0;f<15;f++){let u=935+Math.sin(f*23)*(f*8),d=125+18*f;n&&Zn(c,u,d,41,"#ffb233be"),at(c,u,d,9,n?Vn:"#587370")}["Room preset","Christmas tree"].forEach((f,u)=>{let d=56+u*553,g=u?n:t===1||t===2;Be(c,d,476,533,186,"#fffaf0",31),nt(c,f,d+38,531,41,pt,600),nt(c,u?g?"On":"Off":"Next preset  \u2192",d+38,609,34,Un),u&&(Be(c,d+367,574,124,64,g?Yt:"#d8cdbc",32),at(c,d+(g?458:400),606,23,ri))})}return{cycle:a,draw:o,state:()=>({mode:t,preset:Zu[t],tree:n})}}var _x=Object.fromEntries(Object.entries(ap).map(([i,e])=>[i,{...e,id:i}])),ts={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},Mx={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},Sx={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},wx={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},Qs=i=>new H(...i);function Tx(i,e,t){let n=e;e.traverse(f=>{f.isMesh&&(f.name===i.name||f.name===yt.sanitizeNodeName(i.name))&&(n=f)});let r=document.createElement("canvas");r.width=i.id==="tablet"?960:1536,r.height=Math.round(r.width*i.height/i.width);let s=r.getContext("2d",{alpha:!1});s.scale(r.width/1200,r.height/720);let a=new Da(r);a.colorSpace=Ft,a.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let o=new gt(new Tn(i.width,i.height),new fn({map:a,toneMapped:!1}));o.geometry.computeBoundingBox(),o.name="NYC.display."+i.id,o.userData.screenId=i.id,o.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=Qs(i.right).normalize(),l=c.clone().cross(Qs(i.up)).normalize(),h=l.clone().cross(c);return o.matrix.makeBasis(c,h,l).setPosition(Qs(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),o.matrix.premultiply(new je().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),o.matrixAutoUpdate=!1,n.add(o),o.updateWorldMatrix(!0,!1),{b:i,mesh:o,c:s,map:a,roomRoot:e,age:1/0,frames:0}}function $u(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function Ip({scene:i,camera:e,gl:t,cfg:n={},sound:r,onFocusChange:s,onTvModeChange:a,onLightAction:o}){let c=new AbortController,{signal:l}=c,h=op(r),f=new Map,u=fp({sound:r,audio:h,onTvModeChange:a},lp()),d=-1/0,g=Pp(n,o),v={pinball:_p(h),snake:wp(h),merge:Tp(h),breakout:Ju(h),pong:Ju(h,!0),sequencer:Rp(h),piano:Cp(h)},m=new Yi(16740389,0,1.7,2),p=new Set,x=new Map,b=new Bn,y=new je,M={t:0,timeOfDay:n.time??0},C=document.createElement("link");C.rel="stylesheet",C.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(C);let _=document.createElement("div");_.id="nyc-screen-focus",_.setAttribute("role","dialog"),_.setAttribute("aria-label","Screen controls");let R=new Hr,S=new H,w=new Pt,A=null,I=0,U,E,j=!1,W=!1,L=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,k=()=>A?ts[A][1][I]:null,N=()=>v[k()];function O(){p.clear(),x.clear(),E=null}function X(){let{mesh:K,b:ne}=f.get(A);K.updateWorldMatrix(!0,!1),K.getWorldPosition(S),K.getWorldQuaternion(w),j=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(k());let ue={pinball:556,snake:754,merge:648}[k()],Ne=innerHeight-(L()?innerHeight<550?116:204:119),Te=Jt(Ne/innerHeight,.34,.9),Fe=Math.min(Te,.94*e.aspect*ne.height/ne.width*(j?1200/ue:1)),Ke=ne.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*Fe);e.position.set(0,0,Ke).applyQuaternion(w).add(S),e.quaternion.copy(w),e.near=Math.max(.01,Ke-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function ae(){if(!A)return;ts[A][2]=I,A=null,O(),_.remove(),e.position.copy(U.position),e.quaternion.copy(U.quaternion),e.near=U.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let K=f.get(U.id);K.age=1/0,K.map.generateMipmaps=!0,K.map.minFilter=jt,s?.(null)}function Ee(K){O(),I=K,X(),Q(),f.get(A).age=1/0}function Re(K,ne){K=K?.userData?.screenId??K?.id??K;let ue=f.get(K);return!ue||W?!1:(h.unlock(),A&&ae(),ue.age=1/0,K==="tv"?(u.cycle(),ue.mesh.material.visible=!!u.channel,u.channel||(m.intensity=0)):K==="tablet"?(g.cycle(ne&&ne.x>.5&&ne.y<.36),h.play(540)):(U={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:K},A=K,ue.map.generateMipmaps=L(),ue.map.minFilter=L()?jt:St,document.pointerLockElement&&document.exitPointerLock(),s?.(K),document.body.append(_),Ee(K==="desktop"||K==="right"?1:0)),!0)}function ge(K){if(K==="Escape")return ae();let ne=ts[A][0].length;if(K==="Tab")return ne>1&&Ee((I+1)%ne);if(K==="KeyM"&&k()!=="pinball"){h.toggle(),Q();return}N()?.key(K)}function Q(){let K=k();_.dataset.app=K,_.replaceChildren();function ne(T,J,z="",$="div"){let D=document.createElement($);return D.className=J,D.textContent=z,T.append(D),D}let ue=(T,J,z,$="")=>{let D=ne(T,$,J,"button");return D.type="button",z&&(D.onclick=z,D.ontouchend=le=>{le.preventDefault(),z()}),D},Ne=ne(_,"sf-bar sf-top");ue(Ne,"\u2039   Back to Room",ae,"sf-back"),["pinball","snake","merge","breakout","pong"].includes(K)&&ue(Ne,"Restart",()=>ge("KeyR"));let Te=ue(Ne,"",()=>{h.toggle(),Q()},"sf-mute");Te.setAttribute("aria-label",h.muted()?"Unmute":"Mute"),Te.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(h.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let Fe=ne(_,"sf-bar sf-bottom");ne(Fe,"sf-hint",Mx[K]+" \xB7 Esc Exit");let Ke=ne(Fe,"sf-pad"),he=ne(Fe,"sf-pad sf-actions");function P(T,J){T.dataset.key=J,T.onpointerdown=z=>G(z,J)}if(["snake","merge","breakout","pong"].includes(K)){let T=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];K==="breakout"&&(T=[T[0],T[2]]),K==="pong"&&(T=[T[1],T[3]]),T.length===2&&(Ke.style.gridTemplateColumns="repeat(2,60px)");for(let[J,z]of T){let $=ue(Ke,z);J==="ArrowDown"&&T.length===4&&($.style.gridColumn="2"),P($,J)}}for(let[T,J]of Sx[K]??[])P(ue(he,J),T);!Ke.children.length&&!he.children.length&&L()&&(Fe.hidden=!0)}function G(K,ne){K.preventDefault(),K.target.setPointerCapture(K.pointerId),x.set(K.pointerId,ne),p.add(ne),ge(ne)}_.onlostpointercapture=K=>{let ne=x.get(K.pointerId);x.delete(K.pointerId),[...x.values()].includes(ne)||p.delete(ne)};function Y(K){R.setFromCamera({x:K.clientX/innerWidth*2-1,y:1-K.clientY/innerHeight*2},e);let ne=R.intersectObject(f.get(A).mesh,!1)[0]?.uv;return ne?[1200*ne.x,720*(1-ne.y)]:null}_.onpointerdown=K=>{if(K.target!==_)return;let ne=Y(K);if(!ne)return;let[ue,Ne]=ne,Te=ts[A][0];if(k()==="pinball")return G(K,ue>810&&ue<870&&v.pinball.state().ready?"Space":ue<578?"ArrowLeft":"ArrowRight");if(Ne<=80){let Fe=Math.floor((ue-600+Te.length*103)/206);Fe>=0&&Fe<Te.length&&Ee(Fe);return}_.setPointerCapture(K.pointerId),E={id:K.pointerId,x:K.clientX,y:K.clientY},N()?.tap?.(ue,Ne)},_.onpointermove=K=>{if(K.target!==_||!N()?.pointer)return;let ne=Y(K);ne&&ne[1]>80&&N().pointer(...ne)},_.onpointerup=K=>{if(K.pointerId!==E?.id)return;let ne=K.clientX-E.x,ue=K.clientY-E.y;["merge","snake"].includes(k())&&Math.max(Math.abs(ne),Math.abs(ue))>15&&ge(Math.abs(ne)>Math.abs(ue)?ne>0?"ArrowRight":"ArrowLeft":ue>0?"ArrowDown":"ArrowUp"),E=null};for(let K of["keydown","keyup"])window.addEventListener(K,ne=>{if(!A||ne.metaKey||ne.ctrlKey||ne.altKey)return;ne.stopImmediatePropagation(),ne.preventDefault();let ue=wx[ne.code]??ne.code;K==="keyup"?p.delete(ue):ne.repeat||(p.add(ue),ge(ue))},{capture:!0,signal:l});window.addEventListener("blur",O,{signal:l}),window.addEventListener("resize",()=>{A&&(X(),Q())},{signal:l});function pe(K){K.mesh.removeFromParent(),K.map.dispose(),K.mesh.geometry.dispose(),K.mesh.material.dispose(),K.b.id==="tv"&&m.removeFromParent()}function ee(K,ne){if(!W){for(let ue of Object.values(_x))if(ue.room===K){let Ne=f.get(ue.id);if(Ne?.roomRoot===ne)continue;Ne&&pe(Ne);let Te=Tx(ue,ne,t);f.set(ue.id,Te),ue.id!=="tv"&&(Me(Te),t.initTexture(Te.map)),ue.id==="tv"&&(m.position.copy(Qs(ue.center)).addScaledVector(Qs(ue.right).cross(Qs(ue.up)),.31),m.position.y-=.21,i.add(m),Te.mesh.material.visible=!!u.channel)}}}function Me(K){let{c:ne,b:{id:ue}}=K;if(ue==="tv")u.draw(ne,M.t);else if(ue==="desktop"&&!A&&M.t-d<8)dp(ne,M.t-d);else if(ue==="tablet")g.draw(ne,M.t,M.timeOfDay);else{let[Ne,Te,Fe]=ts[ue],Ke=ue===A?I:Fe,he=Te[Ke];Ne.length&&cp(ne,Ne,Ke),he==="dashboard"?Ap(ne,M):v[he].draw(ne,M.t,j&&A===ue)}K.map.needsUpdate=!0,K.age=0,K.frames++}function Le(K,ne=M.timeOfDay){if(!W){M.t+=K,M.timeOfDay=Jt(ne,0,1),h.update(),A?X():e.updateMatrixWorld(),v.piano.update(K),A&&!["piano","sequencer"].includes(k())&&N()?.update(Math.min(K,.1),p);for(let[ue,Ne]of f){Ne.age+=K;let Te=Ne.mesh;Te.material.color.setScalar(1.36-.58*M.timeOfDay),Te.getWorldPosition(S);let Fe=S.distanceTo(e.position),Ke=$u(Te)?Jt((5-Fe)/3,0,1):0;ue==="desktop"&&v.sequencer.update(Ke),ue==="tv"&&u.update(M.t,m,Ke),ue===A&&Me(Ne)}}}function B(){let K=!1;b.setFromProjectionMatrix(y.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[ne,ue]of f){if(ne===A||!ue.mesh.material.visible||!$u(ue.mesh)||!b.intersectsObject(ue.mesh))continue;let Ne=ts[ne]?.[1][ts[ne][2]];if(Ne==="pinball"&&ue.age!==1/0)continue;let Te=ne==="tv"?15:Ne==="sequencer"?18:Ne==="dashboard"||ne==="tablet"?1:6;if(!(ue.age<1/Te-.001)){if(Ne==="sequencer"||Ne==="piano"){let Fe=v[Ne].animated||ne==="desktop"&&M.t-d<8;if(!Fe&&!ue.moving&&ue.age!==1/0)continue;ue.moving=Fe}if((Ne==="dashboard"||ne==="tablet")&&ue.age!==1/0){if(K)continue;K=!0}Me(ue)}}}function we(){return{focus:A,app:k(),muted:h.muted(),tv:u.state(),tablet:g.state(),screens:Object.fromEntries([...f].map(([K,ne])=>[K,ne.frames])),...Object.fromEntries(Object.entries(v).map(([K,ne])=>[K,ne.state()]))}}return{bindRoom:ee,paintVisible:B,interact:Re,exitFocus:ae,isFocused:()=>!!A,update:Le,getState:we,startDAW(){d=M.t},pickables:()=>Array.from(f.values(),K=>K.mesh).filter($u),notifyPianoNote(K,ne){v.piano.notify(K,ne);let ue=f.get("laptop");ue&&(ue.age=1/0)},dispose(){W||(ae(),W=!0,c.abort(),C.remove(),u.channel&&a?.(!1),f.forEach(pe),f.clear(),h.dispose())}}}var Ax=`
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
}`,Ex=Dp+`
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
`+Lp,Rx=Dp+`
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
`+Lp;function Cx(i){let e=new Float32Array(i*i).fill(200);function t(c,l,h){let f=l.x-c.x,u=l.y-c.y,d=h.x-c.x,g=h.y-c.y,v=f*g-u*d;if(Math.abs(v)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,h.x))),p=Math.min(i-1,Math.max(c.x,l.x,h.x)),x=Math.max(0,Math.ceil(Math.min(c.y,l.y,h.y))),b=Math.min(i-1,Math.max(c.y,l.y,h.y));for(let y=x;y<=b;y++)for(let M=m;M<=p;M++){let C=((M-c.x)*g-(y-c.y)*d)/v,_=((y-c.y)*f-(M-c.x)*u)/v;if(C>=0&&_>=0&&C+_<=1){let R=y*i+M;e[R]=Math.min(e[R],c.z+C*(l.z-c.z)+_*(h.z-c.z))}}}let n=Array.from({length:8},()=>new H),r=new H(-1,.76,-1),s=new H;function a(c){for(let l=0;l<8;l++){let h=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),f=h.x+h.z;h.set(((h.x-h.z)/106+.5)*i-.5,(h.y+.38*f+28)/70*i-.5,f)}for(let l=0;l<3;l++){let h=s.setFromMatrixColumn(c,l).dot(r)>0?1<<l:0,f=h|1<<(l+1)%3,u=h|1<<(l+2)%3;t(n[h],n[f],n[u]),t(n[f|u],n[f],n[u])}}let o=new On(e,i,i,br,pn);return o.needsUpdate=!0,{box:a,map:o}}function Fp({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new mn;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=(q,ce)=>q+(ce-q)*r(),a=H,o=new a(0,1,0),c=new Ri().setPath(String(i).replace(/\/?$/,"/")),l=new Map,h=Cx(e?1024:2048);function f(q){if(!l.has(q)){let ce=c.load(q+".webp",be=>{if(!e||q==="plane_tree"||q==="rooms")return;let Z=document.createElement("canvas");Z.width=Z.height=512,Z.getContext("2d").drawImage(be.image,0,0,512,512),be.image=Z});ce.wrapS=ce.wrapT=hn,ce.anisotropy=e?2:4,/nor_gl|nrm/.test(q)||(ce.colorSpace=Ft),l.set(q,ce)}return l.get(q)}let u=Array.from({length:9},()=>new a),d={sun:{value:new a},sky:{value:new Ve},tint:{value:new Ve},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:h.map},lampPositions:{value:u}},g=[];function v(q,ce,be={},Z,te=1){let me={...d,scale:{value:te}};if(Z){let De=!!be.PBR,V=Z==="bark";me.baseMap={value:f(Z+(De?V?"_col":"_diff":""))},De&&(me.relief={value:f(Z+(V?"_nrm":"_nor_gl"))})}let ye=new bt({name:q,defines:be,uniforms:me,vertexShader:Ax,fragmentShader:Rx,side:be.LEAF?Nt:gn}),Se=[];return g.push({name:q,geo:ce,material:ye,rows:Se}),Se}let m=()=>new pi,p=v("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),x=v("Buff brick",m(),{PBR:1},"yellow_brick",2.3),b=v("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),y=v("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),M=v("Paint and steel",m()),C=v("Road paint",m(),{GROUND:1}),_=v("Sash",m()),R=v("Apartments",new Tn,{GLASS:1},"rooms"),S=v("Cedar staves",new dr(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),w=v("Slate",new Fa(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),A=v("Pipework",new dr(.5,.5,1,10)),I=v("Tank bands",new Ua(.5,.004,4,e?18:28)),U=v("Platanus",new dr(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),E=v("Canopy",new Tn,{LEAF:1},"plane_tree"),j=v("Light sources",new Ns(.5,10,8),{BULB:1}),W=v("Lamp halos",new Tn),L=g.at(-1).material;L.uniforms.elapsed={value:0},L.onBeforeRender=()=>{L.uniforms.elapsed.value=performance.now()*.001},Object.assign(L,{transparent:!0,depthWrite:!1,blending:Wr,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let k=[.024,.023,.023],N=[.061,.067,.072],O=[1.49,1.62,1.74],X=[.72,.8,.89],ae=[1.2,.58,.36],Ee=(q,ce)=>q.map(be=>be*ce),Re=new a,ge=new Pt;function Q(q,ce,be){Re.set(q,0,ce),ge.setFromAxisAngle(o,be)}function G(q,ce,be,Z,te,me,ye,Se,De,V=!0){let ie=new je().compose(new a(ce,be,Z).applyQuaternion(ge).add(Re),De?ge.clone().multiply(De):ge,new a(te,me,ye));q.push([ie,Se]),V&&(q===M||q===b||q===p||q===x||q===_)&&h.box(ie)}function Y(q,ce,be,Z,te){let me=be.clone().sub(ce),ye=ce.clone().lerp(be,.5),Se=me.length();G(q,ye.x,ye.y,ye.z,Z,Se,Z,te,new Pt().setFromUnitVectors(o,me.normalize()))}function pe(q,ce,be,Z){for(let me of[-1,1]){for(let ye of[-1,1])G(M,q+ye*Z,ce+1.32,be+me*Z,.145,2.64,.145,k),Y(M,new a(q+Z*ye,ce,be+me*Z),new a(q-Z*ye,ce+2.56,be+me*Z),.068,N),Y(M,new a(q+Z*ye,ce,be+me*Z),new a(q+Z*ye,ce+2.56,be-me*Z),.068,N);G(M,q,ce+2.62,be+Z*me,3.44*Z,.24,.19,k)}G(A,q,ce+1.35,be,.31,2.7,.31,N),G(M,q,ce+2.79,be,Z*3.4,.12,Z*3.4,N);let te=ce+2.85+Z*3.72;G(S,q,te-Z*1.86,be,3.2*Z,Z*3.72,3.2*Z,[2.1,1.43,.95]);for(let me of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])G(I,q,ce+2.85+me*Z,be,Z*3.23,Z*3.23,Z*3.23,k,new Pt().setFromAxisAngle(new a(1,0,0),Math.PI/2));G(w,q,te+.89,be,3.66*Z,1.78,3.66*Z,[.28,.37,.51]),G(A,q,te+1.79,be,.13,.31,.13,k),G(A,q+1.05*Z,te-1.7,be+1.35*Z,.085,5.1,.085,N)}function ee(q,ce,be,Z,te){for(let me=1;me<Z;me++){let ye=ce+me*te;G(M,q,ye,.68,be,.13,1.34,k);for(let De of[.18,.83,1.02])G(M,q,ye+De,1.33,be,.045,.045,k);let Se=Math.ceil(be/.155);for(let De=0;De<=Se;De++)G(M,q-be/2+De*be/Se,ye+.53,1.33,De%5?.023:.045,1.04,.032,k);for(let De of[-1,1]){let V=q+De*be/2;for(let de of[.18,.83,1.02])G(M,V,ye+de,.67,.04,.045,1.36,k);for(let de=1;de<8;de++)G(M,V,ye+.52,de*.16,.027,1,.027,k);if(Y(M,new a(V,ye-.89,.01),new a(V,ye,1.25),.064,k),me===1)continue;let ie=De===1?1.02:.39;if(Y(M,new a(q-.91,ye-te,ie),new a(q+.91,ye,ie),.09,k),De===1){Y(M,new a(q-.91,ye-te+.8,ie),new a(q+.91,ye+.8,ie),.045,k);for(let de=0;de<=13;de++){let Ae=q-.91+de/13*1.82,_e=ye-te+de/13*te;(de%3===0||de===13)&&G(M,Ae,_e+.4,ie,.035,.82,.035,k),de<13&&G(M,Ae,_e,.704,.18,.043,.64,k)}}}}for(let me=0;me<2;me++)G(M,q+.72*me,ce+te-.96,1.41,.05,3.9,.05,k);for(let me=0;me<13;me++)G(M,q+.36,ce+te-2.9+.31*me,1.41,.74,.034,.04,k)}function Me(q,ce,be,Z,te,me,ye,Se,De){if(G(R,q,ce,-.232,be,Z,1,[r(),r(),r()]),!!De){for(let V of[-1,1])G(_,q+V*(be-.074)/2,ce,-.153,.084,Z,.16,me),G(_,q,ce+V*(Z-.077)/2,-.144,be,.086,.16,me);if(G(_,q,ce+.024,-.134,be,.076,.17,me),ye!==1&&G(_,q,ce+(ye===0?Z*.25:0),-.17,.043,ye===0?Z*.5:Z,.09,me),ye===0&&G(_,q,ce+Z*.29,-.17,be,.033,.091,me),G(b,q,ce-Z/2-.074,.05,be+.29,.148,.4,te),G(b,q,ce+Z/2+.127,.018,be+.34,.254,.24,te),ye===1||Se===1){G(b,q,ce+Z/2+.29,.046,be+.52,.085,.36,te),G(b,q,ce+Z/2+.17,.11,.25,.34,.2,Ee(te,1.12));for(let V of[-1,1])G(b,q+V*be*.45,ce-Z/2-.23,.056,.13,.22,.21,te)}if(r()<.16&&Se>0){G(M,q,ce-Z/2+.192,.114,.75,.41,.68,[.5,.48,.4]),G(M,q-.06,ce-Z/2+.204,.46,.53,.28,.02,N);for(let V=0;V<6;V++)G(M,q-.06,ce-Z/2+.09+V*.046,.476,.54,.014,.024,X)}}}function Le(q,ce,be,Z,te,me,ye,Se,De,V=12){Q(q,ce,be);let ie=[3.18,3.36,3.05][ye],de=-13.82,Ae=de+ie*te,_e=ye===1?x:p,fe=ye===0?[1.18,.95,.85]:ye===1?[.84,.77,.65]:[.73,.69,.65],Ue=[O,[1.37,1.41,1.46],ae][ye],re=[N,[.46,.426,.341],k][ye],Ce=(Z-1.16)/me,Ie=Math.min(Ce*.62,ye===1?1.63:1.38),Pe=ie*.63,Xe=We=>(We+.5-me/2)*Ce;G(_e,0,(Ae+de)/2,-V/2-.27,Z,Ae-de,V,fe);for(let We=0;We<te;We++){let mt=de+We*ie,lt=mt+ie*.54,_t=We===0||ye===1&&We===1,Gt=_t?b:_e,ln=_t?X:fe,oi=(Ct,sn)=>G(Gt,0,(Ct+sn)/2,-.16,Z,sn-Ct,.32,ln);oi(mt,lt-Pe/2),oi(lt+Pe/2,mt+ie);for(let Ct=0;Ct<=me;Ct++){let sn=Ct===0?-Z/2:Xe(Ct-1)+Ie/2,$t=Ct===me?Z/2:Xe(Ct)-Ie/2;G(Gt,(sn+$t)/2,lt,-.16,$t-sn,Pe,.32,ln),Ct<me&&Me(Xe(Ct),lt,Ie,Pe,Ue,re,ye,We,!e||We>1)}(We===0||We===te-2||ye===1&&We===1)&&(G(b,0,mt+ie,.02,Z+.11,.2,.39,Ue),G(b,0,mt+ie-.18,.03,Z+.07,.073,.3,Ue))}for(let We of[-1,1]){let mt=We*(Z/2-.31);if(G(_e,mt,(Ae+de)/2,.053,.53,Ae-de,.145,fe),ye===1)for(let lt=0;lt<te*4;lt++)G(b,mt,de+(lt+.5)*ie/4,.12,lt%2?.53:.81,ie/4-.03,.14,Ue)}if(ye===0){G(M,0,Ae-.43,.033,Z+.26,.088,.3,N);for(let We=.22;We<Z;We+=.253)G(M,We-Z/2,Ae-.34,.217,.104,.149,.108,N)}let it=ye===0?[.26,.35,.39]:Ue;for(let[We,mt,lt]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){G(b,0,Ae+We,lt/2-.14,Z+lt*.67,mt,lt+.28,it);for(let _t of[-1,1])G(b,_t*(Z/2-.12+lt*.17),Ae+We,-V/2-.28,.24+lt*.34,mt,V,it)}for(let We=.32;We<Z;We+=ye===2?.39:.57)G(b,We-Z/2,Ae-.052,.28,.19,.47,.43,it);G(_e,0,Ae+.47,-.38,Z,1,.44,fe),G(b,0,Ae+1,-.38,Z+.09,.16,.57,X),G(y,0,Ae,-V/2-.25,Z,.1,V,X);let ot=Se>0?-Z*.23:Z*.25;G(_e,ot,Ae+1.27,-4.7,4.4,2.55,4.35,fe),G(M,ot,Ae+2.61,-4.7,4.67,.16,4.57,N),G(M,ot+.4,Ae+1,-2.51,1.1,2,.12,k);for(let We=0;We<3;We++){let mt=(We-1)*(Z/2-.73),lt=s(1.6,3.35),_t=-s(1.3,2.1);G(_e,mt,Ae+lt/2,_t,.94,lt,.86,fe),G(b,mt,Ae+lt,_t,1.12,.19,1.01,X);for(let Gt of[-.23,.23])G(A,mt+Gt,Ae+lt+.27,_t,.28,.42,.28,[.25,.087,.041])}let Dt=be===B?Math.sign(q):-Math.sign(ce),Ot=new a(Dt*Z/2,0,-V*.5).applyQuaternion(ge).add(Re);Q(Ot.x,Ot.z,be+Dt*Math.PI/2);for(let We=0;We<3;We++){let mt=(We-1)*2.55;for(let lt=0;lt<te;lt++){let _t=de+(lt+.53)*ie,Gt=(lt*37+We*7+Z)*.618;G(R,mt,_t,.022,1.12,1.81,1,[Gt%1,Gt*33%1,Gt*3.7%1]),G(_,mt,_t,.043,1.2,.084,.092,re),G(b,mt,_t-.96,.059,1.38,.136,.235,X),G(b,mt,_t+.98,.03,1.35,.17,.12,X)}}Q(q,ce,be);let rn=Xe(me-2);G(M,rn,de+1.18,.055,1.94,2.36,.24,k);for(let We of[-1,1])G(R,rn+We*.372,de+1.3,.191,.69,1.81,1,[.24,.44,.32]),G(b,rn+We*.99,de+1.16,.205,.24,2.32,.38,Ue),G(M,rn+We*.094,de+1.12,.236,.04,.37,.071,[.46,.228,.054]);G(M,rn,de+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),G(M,rn,de+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let We of[-1,1])G(A,rn+We*1.21,de+1.22,2.42,.072,2.44,.072,N);for(let We=0;We<3;We++)G(b,rn,de+.06+We*.125,.56-.16*We,2.25,.125,1.37-We*.32,X);Se&&pe(Se*Z*.211,Ae,-4,1),De!==null&&ee((Xe(De)+Xe(De+1))/2,de+.42,Ce+Ie+.62,te,ie)}let B=Math.PI,we=-Math.PI/2;Le(-8.8,24.85,B,16,6,6,0,-1,2),Le(-24.98,26,B,16.24,9,6,1,0,null),Le(-41.85,25.3,B,17.3,8,7,2,1,4),Le(12.8,27.5,B,15,7,6,1,0,null),Le(25.6,11.4,we,17,8,6,2,-1,1),Le(27,-5.47,we,16.6,6,6,1,1,null),Le(24.67,-22.7,we,17.7,7,7,0,0,3),Le(26,-39.64,we,16,9,6,1,0,null);function K(q,ce,be,Z,te,me,ye){let Se=[p,x,b,p][me],De=[[.91,.8,.78],[.77,.8,.86],O,[.67,.59,.56]][me],V=-14,ie=Z;function de(Ae){Q(q,ce,be);let _e=Ae*3.18;G(Se,0,V+_e/2,0,ie,_e,ie,De,null,!1),G(b,0,V+_e,0,ie+.45,.38,ie+.45,X,null,!1);for(let fe of[0,Math.PI/2,-Math.PI/2]){Q(q,ce,be+fe);let Ue=Math.floor(ie/2.57),re=ie/Ue;for(let Ce=0;Ce<Ue;Ce++){let Ie=(Ce+.5)*re-ie/2;(me===2||Ce%3===0&&me===1)&&G(b,Ie-re*.45,V+_e/2,ie/2,.42,_e,.51,O,null,!1);for(let Pe=0;Pe<Ae;Pe++){let Xe=V+(Pe+.5)*3.18;if(!(e&&Math.abs(fe)>0&&Math.abs(q)+Math.abs(ce)>93)){if(Xe<-3){let it=Math.abs(Math.sin(Ie*156.41+Xe*21.2+q+ce*24.1));G(R,Ie,Xe,ie/2+.042,1.44,1.91,1,[it,it*21%1,it*9%1]);continue}G(R,Ie,Xe,ie/2+.035,me===3?1.82:1.33,1.93,1,[r(),r(),r()]),e||(G(M,Ie,Xe-.98,ie/2+.064,1.56,.117,.22,X,null,!1),G(_,Ie,Xe+.04,ie/2+.06,me===3?1.82:1.33,.073,.084,k,null,!1))}}}}V+=_e}if(de(te),te>=9&&(ie*=.71,de(ye?4:2)),Q(q,ce,be),G(Se,0,V+1,0,ie*.56,2,ie*.56,De,null,!1),me===3||me===1){for(let Ae of[0,Math.PI/2,-Math.PI/2]){Q(q,ce,be+Ae),G(M,0,V-.16,ie/2+.08,ie,.116,.18,N,null,!1),G(b,0,V-.32,ie/2+.078,ie,.139,.24,X,null,!1);let _e=Math.floor(ie/2.57);for(let fe=0;fe<=_e;fe++)G(Se,ie*(fe/_e-.5),V-3.04,ie/2+.12,.38,6.7,.31,De,null,!1)}Q(q,ce,be)}if(ye){for(let Ae=0;Ae<5;Ae++)G(b,0,V+2+Ae*1.23,0,6.3-Ae*1.18,1.47,6.3-Ae*1.18,O,null,!1);G(A,0,V+10,0,.21,7,.21,N),G(j,0,V+13.48,0,.34,.34,.34,[1,.023,.006]),G(W,0,V+13.48,0,3.5,3.5,1,O)}else me===0&&pe(-ie*.32,V,1,.76)}for(let[q,ce,be,Z,te,me]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])K(q,ce,q>ce&&q>0?we:B,be,Z,te,me);Q(0,0,0),G(y,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[q,ce,be,Z,te]of[[0,21.6,B,-20,53],[21.42,0,we,-50,20]]){Q(q,ce,be);for(let me=Z;me<te;me+=2)G(b,me+1,-13.937,-2.18,1.982,.195,5,Ee(X,s(.82,1.04))),G(b,me+1,-13.91,.447,1.985,.24,.26,O),(me-Z)%6===0&&G(C,me+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}Q(0,0,0);for(let q=0;q<8;q++)G(C,15,-13.984,9.8+q*1.13,3.2,.024,.55,[.68,.65,.58]);let ne=0;function ue(q,ce){let be=[.039,.061,.053];G(A,q,-10.96,ce,.147,5.96,.147,be),G(A,q,-13.46,ce,.37,.96,.37,be),G(A,q,-8.08,ce,.34,.18,.34,N),G(j,q,-7.72,ce,.48,.66,.48,[1,.53,.19]),G(A,q,-7.36,ce,.59,.11,.59,be),G(A,q,-7.23,ce,.096,.25,.096,be),G(W,q,-7.72,ce,6,6,1,O),u[ne++].set(q,-7.72,ce)}for(let q of[-35,-19,-4,10])ue(q,20.64);for(let q of[-37,-22,-8,5,17])ue(20.52,q);function Ne(q,ce,be,Z,te){let me=new a(q,-13.94,ce),ye=new a(q+.31,-13.94+be*.4,ce-.27);G(M,q,ce>23||q>23?-13.98:-13.814,ce,1.42,.055,1.4,k),Y(U,me,ye,.64,O);let Se=te?[1.54,.78,.39]:[.66,.91,.61];for(let De=0;De<8;De++){let V=De*2.4,ie=Z*(De<5?.73:.41),de=new a(q+ie*Math.cos(V),me.y+be-(De<5?s(2.1,4.6):s(.6,1.8)),ce+ie*Math.sin(V)),Ae=ye.clone().lerp(me,.19*(1+Math.sin(De*9.25))),_e=Ae.clone().lerp(de,.48);_e.x+=s(-.56,.56),Y(U,Ae,_e,.25,X),Y(U,_e,de,.16,X);for(let fe=0;fe<7;fe++){let Ue=s(0,6.28),re=s(-.9,1.28),Ce=de.clone().add(new a(Math.cos(Ue)*Math.cos(re),Math.sin(re),Math.sin(Ue)*Math.cos(re)).multiplyScalar(Z*.48));Y(U,_e.clone().lerp(de,.52),Ce,.064,X);for(let Ie=0;Ie<5;Ie++){let Pe=s(.46,.79)*Z,Xe=Ue+Ie*2.4,it=s(-1.15,1.15),ot=new Pt().setFromEuler(new wn(it,Xe,s(-1.6,1.6),"YXZ")),Dt=Ce.clone().add(new a(0,Pe*.29,0).applyQuaternion(ot)),Ot=Ee(Se,s(.4,1.2)*(.36+.51*(Dt.y-me.y)/be+.27*Math.sin(Xe)));(!e||Ie<3)&&G(E,Dt.x,Dt.y,Dt.z,Pe,Pe,1,Ot,ot)}}}}for(let q of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])Ne(...q);let Te=[];for(let{name:q,geo:ce,material:be,rows:Z}of g){let te=new Wi(ce,be,Z.length);te.name=q,te.userData.exterior=!0;let me=new Map,ye=new ut;ce.computeBoundingBox();for(let[Se,De]of Z){let V=Se.elements,ie=[V[12],V[13],V[14]].map(Ae=>Math.floor(Ae/2)).join();me.has(ie)||me.set(ie,{box:new ut,rows:[],visible:!1});let de=me.get(ie);de.box.union(ye.copy(ce.boundingBox).applyMatrix4(Se)),de.rows.push({m:Se,color:new Ve().fromArray(De)})}te.frustumCulled=!1,te.setColorAt(0,new Ve),te.visible=!1,te.count=0,te.renderOrder=1,Te.push({mesh:te,cells:[...me.values()]}),t.add(te),Z.length=0}let Fe=new a(1/0,0,0),Ke=new Pt,he=new Bn,P=0,T,J;function z(q,ce,be,Z){if(!(Z===P&&T===q.fov&&J===q.aspect&&Fe.distanceToSquared(q.position)<.0064&&Math.abs(Ke.dot(q.quaternion))>.99995)){P=Z,T=q.fov,J=q.aspect,Fe.copy(q.position),Ke.copy(q.quaternion),he.copy(be);for(let te of he.planes)te.constant+=2.5;for(let te of Te){let{mesh:me,cells:ye}=te,Se=!1;for(let V of ye){let ie=!1;if(he.intersectsBox(V.box)){for(let de=0;de<ce.length;de++)if(ce[de].sees(V.box)){ie=!0;break}}ie!==V.visible&&(Se=!0,V.visible=ie)}if(!Se)continue;let De=0;for(let V of ye)if(V.visible)for(let ie of V.rows)me.setMatrixAt(De,ie.m),me.setColorAt(De++,ie.color);me.visible=De>0,me.count=De,De&&(me.instanceMatrix.needsUpdate=!0,me.instanceColor.needsUpdate=!0)}}}let $=new gt(new Ns(113,48,24),new bt({uniforms:d,side:bn,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:Ex}));$.userData.exterior=!0,$.name="Atmosphere",$.renderOrder=2,t.add($);function D(q,ce,be,Z){let te=ke.clamp(q,0,1),me=ke.smoothstep(te,0,.5),ye=ke.smoothstep(te,.5,1);d.clockTime.value=te,d.dusk.value=me,d.night.value=ye;let Se=1.85+1.1*te,De=ke.degToRad((32-18*me)*(1-ye)+5*ye);ce?d.sun.value.copy(ce).normalize():d.sun.value.set(Math.sin(Se)*Math.cos(De),Math.sin(De),-Math.cos(Se)*Math.cos(De));let V=(ie,de,Ae,_e,fe)=>de?ie.value.copy(de):ie.value.setRGB(...Ae).lerp(new Ve(..._e),me).lerp(new Ve(...fe),ye);V(d.sky,be,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),V(d.tint,Z,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function le(){t.removeFromParent();for(let q of t.children)q.dispose?.(),q.geometry.dispose(),q.material.dispose();t.clear(),h.map.dispose(),l.forEach(q=>q.dispose()),l.clear()}return D(0),{group:t,select:z,update:D,dispose:le}}function Np(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new qt,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in s){let f=Up(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let g=Up(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Up(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new At(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function Qu(i,e){if(e===bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gs||e===Za){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Gs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kp(i,e,t,n){let r=new Map,s=new Map(i.objects.map((d,g)=>[d,g])),a=(d,g,v)=>{if(!g||!g.visible||/^(microwaveDoor|pianoKeyGlow|tardisGlow|turntable|xmas|officeGlobe|printerPostcard|faucetWater|faucetRipple)/.test(d))return;let m=d.startsWith("officeDrawer")?"entry":d.startsWith("zerog_hall")||d.startsWith("hall")?"hall":d.includes("kitchen")||i.id==="nyc_kitchen_dining"?g.position.z>3?"counter":"range":i.id;g.updateWorldMatrix(!0,!0),g.traverseVisible(p=>{if(v?.some(M=>p.parent===n.node(M)||p.parent.parent===n.node(M))||!p.isMesh||!p.castShadow||p.material.transparent||!p.geometry.index)return;let x=p.material,b=x.userData.nativePBR;if(!b&&(!x.lightMap||x.map||x.sheen||x.userData.optical==="Evergreen")||b&&(x.map||x.emissiveMap))return;let y=m+"/"+(b?"native":[x.ior,x.clearcoat,x.clearcoatRoughness,x.specularIntensity,x.side,x.envMapIntensity].join("/"));r.has(y)||r.set(y,[]),r.get(y).push({o:p,base:p.matrixWorld.clone(),index:s.get(p),node:g})})};for(let d of n.manifest)d.room===i.id&&a(d.id,n.node(d.id),d.carry);for(let{p:d,group:g}of t.values())d.room===i.id&&d.id.startsWith("officeDrawer")&&a(d.id,g);let o=new Map;for(let d of i.objects)d.name.includes("_static_")&&d.geometry.index.count<9e4&&d.parent&&d.visible&&d.castShadow&&d.material.lightMap&&!d.material.map&&!d.material.emissiveMap&&!d.material.transparent&&!d.material.sheen&&!d.material.userData.ratedGlow&&o.set(d.material.name,d);let c=[];i.plans=[];for(let d of r.values()){for(let{o:_}of d.slice()){let R=o.get(_.material.name);!R||R.material.userData.optical!==_.material.userData.optical||(o.delete(_.material.name),d.unshift({o:R,base:R.matrixWorld.clone(),index:s.get(R),node:e}))}if(d.length<2)continue;for(let{o:_}of d)_.userData.restBatched=!0;let g=d[0].o.material,v=g.userData.nativePBR,m=g;v&&(m=new mi({vertexColors:!0,side:Nt,envMap:g.envMap}),m.onBeforeCompile=_=>{_.vertexShader=`varying vec2 finish;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finish=uv;`),_.fragmentShader=`varying vec2 finish;
`+_.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.y;")});let p=v&&d.find(_=>_.o.material.cavity)?.o.material.cavity;p&&p.attach(m);let x={native:v,cavity:!!p,entries:d.map(({o:_,index:R,base:S})=>({index:R,base:S.toArray(),color:_.material.color.toArray(),metalness:_.material.metalness,roughness:_.material.roughness,zone:_.material.cavity?.zone}))},b=d.every(_=>_.index!==void 0)?i.plans.push(x)-1:-1,y=Px(x,d.map(_=>_.o.geometry)),M=new gt(y,m);M.name="Rest "+d[0].o.name,M.userData.eggDynamic=!0,M.userData.room=i.id,M.receiveShadow=M.castShadow=!0,e.add(M);let C=[...new Set(d.map(_=>_.node).filter(_=>_!==e))].map(_=>({n:_,matrix:_.matrix.clone()}));c.push(()=>{let _=!n.gravity.active&&!n.inspect.active&&C.every(({n:R,matrix:S})=>(R.updateMatrix(),R.visible&&S.equals(R.matrix)))&&d.every(({o:R})=>!R.material.emissiveIntensity||R.material.emissive.getHex()===0);M.visible=_,_&&(M.geometry=b>=0&&i.high&&i.bound===i.high?i.merged[b]:y);for(let{o:R}of d)R.visible=!_,R.userData.restHidden=_})}let l,h,f,u=[...t.values()].filter(({p:d})=>d.room===i.id&&d.id.startsWith("officeDrawer"));return()=>{let d=u.some(g=>g.value!==0);if(!(l===i.bound&&h===n.revision&&f===d)){l=i.bound,h=n.revision,f=d;for(let g of c)g()}}}function Px({entries:i,native:e,cavity:t},n){let r=Np(i.map(({index:s,base:a,color:o,metalness:c,roughness:l,zone:h},f)=>{let u=n[f].clone().applyMatrix4(new je().fromArray(a));if(e){let d=u.attributes.position.count,g=new Float32Array(d*3),v=new Float32Array(d*2);for(let m=0;m<d;m++)g.set(o,m*3),v[2*m]=l,v[2*m+1]=c;if(u.setAttribute("color",new At(g,3)),u.setAttribute("uv",new At(v,2)),t){let m=h!=null,p=m?u.attributes.uv1.clone():new At(new Float32Array(d*2),2);for(let x=0;x<d;x++)p.setX(x,m?p.getX(x)+2*h:-1);u.setAttribute("uv1",p)}}for(let d of Object.keys(u.attributes))!(t&&d==="uv1")&&!["position","normal",...e?["color","uv"]:["uv1"]].includes(d)&&u.deleteAttribute(d);return u}));return r.computeBoundingBox(),r.computeBoundingSphere(),r}var al=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new yh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);a=Ji.resolveURL(l,this.path)}else a=Ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new zr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Gp){try{a[ht.KHR_BINARY_GLTF]=new _h(e)}catch(f){r&&r(f);return}s=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case ht.KHR_MATERIALS_UNLIT:a[f]=new rh;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[f]=new Mh(s,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[f]=new Sh;break;case ht.KHR_MESH_QUANTIZATION:a[f]=new wh;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Ix(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ih=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],an);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yi(h),l.distance=f;break;case"spot":l=new Vr(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},rh=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let r=[];e.color=new Ve(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new et(o,o)}return Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ft)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(o[0],o[1],o[2],an),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ft)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},bh=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},vh=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xh=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,f=r.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,r.mode,r.filter),d})})}else return null}},yh=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==si.TRIANGLES&&l.mode!==si.TRIANGLE_STRIP&&l.mode!==si.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let g of f){let v=new je,m=new H,p=new Pt,x=new H(1,1,1),b=new Wi(g.geometry,g.material,u);for(let y=0;y<u;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,v.compose(m,p,x));for(let y in c)if(y==="_COLOR_0"){let M=c[y];b.instanceColor=new fr(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Vt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Gp="glTF",ro=12,Op={JSON:1313821514,BIN:5130562},_h=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ro,s=new DataView(e,ro),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Op.JSON){let l=new Uint8Array(e,ro+a,o);this.content=n.decode(l)}else if(c===Op.BIN){let l=ro+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let f=Ah[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Ah[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=ea[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}f(d)},o,l,an,u)})})}},Sh=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wh=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},ol=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=r-t,f=(n-t)/h,u=f*f,d=u*f,g=e*l,v=g-l,m=-2*d+3*u,p=d-u,x=1-m,b=p-u+f;for(let y=0;y!==o;y++){let M=a[v+y+o],C=a[v+y+c]*h,_=a[g+y+o],R=a[g+y]*h;s[y]=x*M+b*C+m*_+p*R}return s}},Dx=new Pt,Th=class extends ol{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Dx.fromArray(s).normalize().toArray(s),s}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bp={9728:en,9729:St,9984:gc,9985:Bs,9986:Yr,9987:jt},zp={33071:ii,33648:Ts,10497:hn},eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lx={CUBICSPLINE:void 0,LINEAR:Ur,STEP:Fr},th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gn})),i.DefaultMaterial}function ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ux(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(r){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(s){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Nx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kx(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nh(t.attributes):e=i.indices+":"+nh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+nh(i.targets[n]);return e}function nh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ox(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Bx=new je,Rh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ix,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Ri(this.options.manager):this.textureLoader=new Ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return ns(s,o,r),Di(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Ji.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=eh[r.type],o=ea[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new At(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=eh[r.type],l=ea[r.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,m;if(d&&d!==f){let p=Math.floor(u/d),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,b=t.cache.get(x);b||(v=new l(o,p*d,r.count*d/h),b=new ur(v,d/h),t.cache.add(x,b)),m=new hr(b,c,u%d/h,g)}else o===null?v=new l(r.count*c):v=new l(o,u,r.count*c),m=new At(v,c,g);if(r.sparse!==void 0){let p=eh.SCALAR,x=ea[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,M=new x(a[1],b,r.sparse.count*p),C=new l(a[2],y,r.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,R=M.length;_<R;_++){let S=M[_];if(m.setX(S,C[_*c]),c>=2&&m.setY(S,C[_*c+1]),c>=3&&m.setZ(S,C[_*c+2]),c>=4&&m.setW(S,C[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Bp[u.magFilter]||St,h.minFilter=Bp[u.minFilter]||jt,h.wrapS=zp[u.wrapS]||hn,h.wrapT=zp[u.wrapT]||hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==en&&h.minFilter!==St,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,d){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){let m=new tn(v);m.needsUpdate=!0,u(m)}),t.load(Ji.resolveURL(f,s.path),g,void 0,d)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),Di(f,a),f.userData.mimeType=a.mimeType||Ox(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Us,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fs,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return mi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){let f=r[ht.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Ve(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],an),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Nt);let h=s.alphaMode||th.OPAQUE;if(h===th.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===th.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==fn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new et(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==fn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==fn){let f=s.emissiveFactor;o.emissive=new Ve().setRGB(f[0],f[1],f[2],an)}return s.emissiveTexture!==void 0&&a!==fn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(l).then(function(){let f=new a(o);return s.name&&(f.name=s.name),Di(f,s),t.associations.set(f,{materials:e}),s.extensions&&ns(r,f,s),f})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Vp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=kx(l),f=r[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Vp(new qt,l,t),r[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Fx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=a[d],p,x=l[d];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Aa(v,x):new gt(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===si.TRIANGLE_STRIP?p.geometry=Qu(p.geometry,Za):m.mode===si.TRIANGLE_FAN&&(p.geometry=Qu(p.geometry,Gs));else if(m.mode===si.LINES)p=new Ra(v,x);else if(m.mode===si.LINE_STRIP)p=new Or(v,x);else if(m.mode===si.LINE_LOOP)p=new Ca(v,x);else if(m.mode===si.POINTS)p=new Pa(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Nx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Di(p,s),m.extensions&&ns(r,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return s.extensions&&ns(r,f[0],s),f[0];let u=new mn;s.extensions&&ns(r,u,s),t.associations.set(u,{meshes:e});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(ke.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let f=a[l];if(f){o.push(f);let u=new je;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ea(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=r.channels.length;f<u;f++){let d=r.channels[f],g=r.samplers[d.sampler],v=d.target,m=v.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,x=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],g=f[2],v=f[3],m=f[4],p=[];for(let b=0,y=u.length;b<y;b++){let M=u[b],C=d[b],_=g[b],R=v[b],S=m[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,C,_,R,S);if(w)for(let A=0;A<w.length;A++)p.push(w[A])}let x=new Oa(s,void 0,p);return Di(x,r),x})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Bx)});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Ls:l.length>1?h=new mn:l.length===1?h=l[0]:h=new Vt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=a),Di(h,s),s.extensions&&ns(n,h,s),s.matrix!==void 0){let f=new je;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let f=r.associations.get(h);r.associations.set(h,{...f})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new mn;n.name&&(s.name=r.createUniqueName(n.name)),Di(s,n),n.extensions&&ns(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++)s.add(c[h]);let l=h=>{let f=new Map;for(let[u,d]of r.associations)(u instanceof Ln||u instanceof tn)&&f.set(u,d);return h.traverse(u=>{let d=r.associations.get(u);d!=null&&f.set(u,d)}),f};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];Mr[s.path]===Mr.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(Mr[s.path]){case Mr.weights:l=Ti;break;case Mr.rotation:l=Ai;break;case Mr.translation:case Mr.scale:l=Ei;break;default:n.itemSize===1?l=Ti:l=Ei;break}let h=r.interpolation!==void 0?Lx[r.interpolation]:Ur,f=this._getArrayFromAccessor(n);for(let u=0,d=c.length;u<d;u++){let g=new l(c[u]+"."+Mr[s.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ai?Th:ol;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zx(i,e,t){let n=e.attributes,r=new ut;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),o.normalized){let h=Eh(ea[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new H,c=new H;for(let l=0,h=s.length;l<h;l++){let f=s[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,g=u.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),u.normalized){let v=Eh(ea[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Sn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Vp(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ah[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return dt.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Di(i,e),zx(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ux(i,e.targets,t):i})}var Ch=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),b=0;b<p.length;++b){var y=p.charCodeAt(b);x[b]=y>96?y-97:y>64?y-39:y+4}for(var M=0,b=0;b<p.length;++b)x[M++]=x[b]<60?n[x[b]]:(x[b]-60)*64+x[++b];return x.buffer.slice(0,M)}function c(p,x,b,y,M,C,_){var R=p.exports.sbrk,S=y+3&-4,w=R(S*M),A=R(C.length),I=new Uint8Array(p.exports.memory.buffer);I.set(C,A);var U=x(w,y,M,A,C.length);if(U==0&&_&&_(w,S,M),b.set(I.subarray(w,w+y*M)),R(w-R(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(b){var y=b.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),b=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(b),M=f.length;M<p;++M)f[M]=d(y);for(var M=p;M<f.length;++M)f[M].object.postMessage({});f.length=p,URL.revokeObjectURL(y)}function v(p,x,b,y,M){for(var C=f[0],_=1;_<f.length;++_)f[_].pending<C.pending&&(C=f[_]);return new Promise(function(R,S){var w=new Uint8Array(b),A=++u;C.pending+=p,C.requests[A]={resolve:R,reject:S},C.object.postMessage({id:A,count:p,size:x,source:w,mode:y,filter:M},[w.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(b){try{var y=new Uint8Array(x.count*x.size);c(b,b.exports[x.mode],y,x.count,x.size,x.source,b.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,b,y,M){c(s,s.exports.meshopt_decodeVertexBuffer,p,x,b,y,s.exports[l[M]])},decodeIndexBuffer:function(p,x,b,y){c(s,s.exports.meshopt_decodeIndexBuffer,p,x,b,y)},decodeIndexSequence:function(p,x,b,y){c(s,s.exports.meshopt_decodeIndexSequence,p,x,b,y)},decodeGltfBuffer:function(p,x,b,y,M,C){c(s,s.exports[h[M]],p,x,b,y,s.exports[l[C]])},decodeGltfBufferAsync:function(p,x,b,y,M){return f.length>0?v(p,x,b,h[y],l[M]):a.then(function(){var C=new Uint8Array(p*x);return c(s,s.exports[h[y]],C,p,x,b,s.exports[l[M]]),C})}}})();var Hp=()=>new Promise(requestAnimationFrame);function Vx(i){let e=[];return i.traverse(t=>{t.isMesh&&e.push(t)}),e}var Wp=i=>i.reduce((e,t)=>e+t.geometry.index.count/3,0);function qp(i,e,t,n,r){let s=i.rooms.map((N,O)=>({id:N.id,bit:1<<O,activeLod:"hidden",lod0Tris:0,lod1Tris:0})),a=new Map(s.map(N=>[N.id,N])),o=()=>!e.isTouchDevice&&e.settings.mode!=="Low"&&e.settings.tier!=="Low";Ch.useWorkers(e.isTouchDevice?1:3);let c=new al().setMeshoptDecoder(Ch),l=new fn,h;function f(N){h??=new Worker("./lod-worker.js?v=37",{type:"module"}),h.postMessage({url:"assets/"+N.id+".glb?v=38"})}function u(N){return new Promise((O,X)=>{h.onerror=X,h.onmessage=({data:ae})=>{if(ae.error){X(Error(ae.error));return}function Ee({name:Re,index:ge,attributes:Q,box:G,sphere:Y,pick:pe}){let ee=new qt;ee.setIndex(new At(ge,1));for(let[Me,Le]of Object.entries(Q))ee.setAttribute(Me,Le.stride?new hr(new ur(Le.array,Le.stride),Le.itemSize,Le.offset,Le.normalized):new At(Le.array,Le.itemSize,Le.normalized));return ee.boundingBox=new ut().copy(G),ee.boundingSphere=new Sn().copy(Y),ee.userData.pick=pe,{name:Re,geometry:ee}}N.merged=ae.merged.map(Re=>Ee(Re).geometry),O(ae.meshes.map(Ee))},h.postMessage({plans:N.plans})})}let d=s.map(N=>c.loadAsync("assets/"+N.id+"-lod1.glb?v=38")),g=o();g&&f(s[0]);let v={mirror:0,shadow:0,ao:0,violations:0},m,p=!1,x=0,b=0,y=0;i.prioritize=N=>{m=N;let O=a.get(N);O&&(b|=O.bit)};function M(N,O){let X=a.get(N);X.objects=Vx(O),X.low=X.objects.map(ae=>ae.geometry),X.lod1Tris=Wp(X.objects)}let C=new kr;l.visible=!1;async function _(N){let O=e.gl,X=0;for(let ae of N){let Ee=new gt(ae,l);Ee.frustumCulled=!1,C.add(Ee);for(let Q of Object.values(ae.attributes))X+=Q.array.byteLength;if(X<4e6&&ae!==N.at(-1))continue;await Hp();let Re=O.autoClear,ge=O.shadowMap.needsUpdate;O.autoClear=!1,O.shadowMap.needsUpdate=!1;try{O.render(C,t)}finally{O.autoClear=Re,O.shadowMap.needsUpdate=ge,C.clear()}X=0}}async function R(N,O){let X=await O,ae=X.map(Ee=>Ee.geometry);if(X.length!==N.objects.length||X.some((Ee,Re)=>Ee.name!==N.objects[Re].name))throw Error("Mismatched LOD primitives in "+N.id);n.indexHigh(N.objects,ae),await _([...ae.filter((Ee,Re)=>!N.objects[Re].userData.restBatched),...N.merged]),N.lod0Tris=Wp(X),N.high=ae,y|=N.bit}function S(N){if(N.id===m)return-2;if(N.bit&x)return-1;let O=r.doors.find(X=>X.bit===N.bit);return O?O.box.distanceToPoint(t.position):0}async function w(){if(!(p||!o())){p=!0;try{for(;o();){let N=s.filter(O=>!O.high&&b&O.bit).sort((O,X)=>S(O)-S(X))[0];if(!N||(await Hp(),!o()))return;f(N),await R(N,u(N))}}finally{h?.terminate(),h=null,p=!1}}}function A(N){for(let O of s){let X=N&O.bit&&O.high?O.high:O.low;if(!(O.bound===X||!X)){O.bound=X;for(let ae=0;ae<X.length;ae++)O.objects[ae].geometry=X[ae];O.updateRest?.()}}}function I(N,O){let X=r.bits.get(N)??1;for(let ae of r.doors)ae.opening.distanceToPoint(t.position)<=1.35&&i.openDoor(ae.id)&&(X|=ae.bit|1);b|=X&O,x=o()?r.bits.get(N)&O:0,A(x);for(let ae of s)ae.updateRest?.();for(let ae of s){let Ee=O&ae.bit?ae.high&&ae.bound===ae.high?"lod0":"lod1":"hidden";ae.activeLod!==Ee&&n.invalidatePick(),ae.activeLod=Ee}!p&&o()&&b&~y&&i.streamReady&&w()}function U(N){A(0),v[N]++;for(let O of s)O.low&&O.objects.some((X,ae)=>X.geometry!==O.low[ae])&&v.violations++}let E=e.gl.shadowMap,j=E.render.bind(E);E.render=(N,O,X)=>{if(!E.needsUpdate||!N.length)return j(N,O,X);U("shadow"),r.reveal(!0);try{return j(N,O,X)}finally{r.reveal(!1),A(x)}};function W(){return Object.fromEntries(s.map(N=>[N.id,{lod0Loaded:!!N.high,activeLod:N.activeLod,lod0Tris:N.lod0Tris,lod1Tris:N.lod1Tris}]))}async function L(N){let O=await c.loadAsync("assets/"+i.hallEggs+"?v=37");for(let X of[...N.children])(X.name==="xmas_tree_present_1"||X.name==="hall_cabinet_hp_reeded"||X.name.startsWith("zerog_hall_"))&&N.remove(X);N.add(O.scene)}function k(N,O,X){let ae=a.get(N);ae.updateRest=kp(ae,O,X,i.eggs)}return{low:d,bind:M,batch:k,mountHall:L,entry:async()=>{g&&await R(s[0],u(s[0]))},stream:w,select:I,state:W,passes:v,mirror:()=>U("mirror"),ao:()=>U("ao"),restore:()=>A(x)}}var cl=["Low","Medium","High","Ultra"],Xp=[85e4,145e4,21e5,33e5],Gx=[1,.85,.72,.62];function jp(i,e,t,n,r){return/swiftshader|llvmpipe/i.test(i)||t<4||n<4?0:e?t>=6&&n>=6?1:0:/RTX|Radeon RX [67]/i.test(i)&&!/Apple|Intel|Iris|UHD/i.test(i)&&t>=8&&n>=8?2:(/Apple M[1-9]/i.test(i)||/Intel|Iris|Vega|UHD/i.test(i)||t<6||r>84e5,1)}function Yp(i,e){let t=new Float32Array(1024),n=new Uint16Array(201),r="Auto",s=i,a=0,o=0,c=0,l=0,h=0,f=0,u=0;function d(){n.fill(0),o=c=l=u=h=f=0}function g(){e(r,s,Gx[a]),d()}function v(p){r=p,s=p==="Auto"?i:cl.indexOf(p),a=0,g()}function m(p){if(r!=="Auto"||p<=0)return;if(p>1200){d();return}let x=Math.min(200,p);if(u+=x,u<400)return;for(h=h?h+(x-h)*(1-Math.exp(-x/1400)):x;c&&(l+x>2e3||c===t.length);){let y=t[o];n[Math.round(y)]--,l-=y,c--,o=(o+1)%t.length}if(t[(o+c)%t.length]=x,c++,l+=x,n[Math.round(x)]++,u>=1200&&h>32&&s>0){s--,a=0,g();return}if(u<2200||l<1500)return;let b=Math.ceil(c*.95);for(f=0;f<200&&(b-=n[f])>0;)f++;if(h>20&&f>24){if(a<3)a++;else if(s>0)s--,a=0;else return;g()}else if(u>=6e3&&h<17&&f<=20){if(a>0)a--;else if(s<i)s++;else return;g()}}return{sample:m,select:v,reset:d}}var Ph=i=>new H(...i),ta=i=>({value:i});function Hx(i,e,t){let n=Ph(i.center),r=Ph(i.normal).normalize(),s=Ph(i.up??[0,1,0]).cross(r).normalize(),a=r.clone().cross(s),o=new ut;for(let b of[-.5,.5])for(let y of[-.5,.5])o.expandByPoint(n.clone().addScaledVector(s,i.width*b).addScaledVector(a,i.height*y));o.expandByScalar(.009);let c=new Wt;c.quaternion.setFromRotationMatrix(new je().makeBasis(s.clone().negate(),a,r.clone().negate()));let h=(e?384:768)/Math.max(i.width,i.height),f=new nn(Math.round(h*i.width),Math.round(h*i.height),{type:Xt,samples:0,generateMipmaps:!!i.television,minFilter:i.television?jt:St}),u=ta(!1),d=new H,g=new H,v,m;function p(b){m=b===1?.0025:4e-4;let y=b===0?0:e?384:[0,384,512,768][b];if(!y)return;let M=y/Math.max(i.width,i.height);f.setSize(Math.round(M*i.width),Math.round(M*i.height)),v=void 0}function x(b,y,M,C,_,R,S,w){let A=(i.maxDistance??(e?5:9))+(u.value?.06:0);if(u.value=!1,_&&_!==i.room||R&&i.television||!C.intersectsBox(o))return;d.subVectors(M,n);let I=d.dot(r);if(I<.012||d.length()>A)return;if(v===w&&g.distanceToSquared(M)<=m)return u.value=!0,!1;c.position.copy(M).addScaledVector(r,-2*I),c.updateMatrixWorld();let U=d.dot(s),E=-d.dot(a);c.near=I+.001,c.far=I+80;let j=c.near/I;c.projectionMatrix.makePerspective((U-i.width/2)*j,(U+i.width/2)*j,(E+i.height/2)*j,(E-i.height/2)*j,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),b.setRenderTarget(f),t.mirrorLOD.mirror();let W=t.reflectRooms(c,i.room,n),L=b.shadowMap.needsUpdate;b.shadowMap.needsUpdate=!1;try{b.render(y,c)}finally{t.mirrorLOD.restore(),W(),b.shadowMap.needsUpdate=L}return g.copy(M),v=w,u.value=!0,!0}return{quality:p,capture:x,target:f,enabled:u,center:n,right:s,up:a,normal:r,spec:i}}function Wx(i){let e={},t="",n="";return i.forEach(({center:r,right:s,up:a,normal:o,spec:c,enabled:l,target:h},f)=>{let u=String(f);e["image"+u]=ta(h.texture),e["activePlane"+u]=l,e["center"+u]=ta(r),e["right"+u]=ta(s.clone().divideScalar(c.width)),e["up"+u]=ta(a.clone().divideScalar(c.height)),e["face"+u]=ta(o),t+=`uniform sampler2D image${u}; uniform bool activePlane${u};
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
`}),new bt({uniforms:e,side:Nt,vertexShader:`varying vec3 world; void main(){
      vec4 p=modelMatrix*vec4(position,1.); world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`varying vec3 world; void main(){
      vec3 rgb=vec3(.006,.008,.012);
      ${n}
      gl_FragColor=vec4(rgb,1.);}`})}function qx(i,e){let t=!1;for(let n=0,r=i.length-1;n<i.length;r=n++){let[s,a]=i[n],[o,c]=i[r];a>e.z!=c>e.z&&e.x<(o-s)*(e.z-a)/(c-a)+s&&(t=!t)}return t}function Kp(i,e,t,n,r){let s=r.mirrors,a=new Map,o=new Bn,c=new je,l=new H,h=!1,f=0;function u(v){let m=s.filter(x=>x.room===v.userData.room&&x.material===v.userData.reflectionPanel);if(!m.length||a.has(v))return;let p=m.map(x=>Hx(x,t,r));for(let x of p)x.quality(f);a.set(v,{planes:p,material:Wx(p),fallback:v.material})}function d(v,m){if(!a.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),m??=r.rooms.find(b=>b.walk?.some(y=>qx(y,l)))?.id,o.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let p=i.getRenderTarget(),x=0;for(let[b,y]of a)b.material=y.fallback;if(!f)return 0;try{for(let[b,y]of a){y.active=!1;let M=b;for(;M&&M.visible&&M!==v;)M=M.parent;if(M===v){b.visible=!1;try{for(let C of y.planes)C.capture(i,v,l,o,m,h,e,r.reflectionState)&&x++,C.enabled.value&&(y.active=!0)}finally{b.visible=!0}}}}finally{i.setRenderTarget(p);for(let[b,y]of a)y.active&&(b.material=y.material)}return x}function g(){for(let[v,m]of a){v.material=m.fallback,m.material.dispose();for(let p of m.planes)p.target.dispose()}a.clear()}return{register:u,render:d,dispose:g,setTvOn:v=>{h=!!v,r.reflectionState++},quality(v){f=v;for(let m of a.values())for(let p of m.planes)p.quality(f)}}}var ll=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xx=new Ki(-1,1,1,-1,0,1),Ih=class extends qt{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},jx=new Ih,Sr=class{constructor(e){this._mesh=new gt(jx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var so={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new et},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new je},cameraProjectionMatrixInverse:{value:new je},cameraWorldMatrix:{value:new je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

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
		}`},ao={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ul={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Jp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Yx(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new H(Math.cos(c),Math.sin(c),0).normalize();r[a*4]=(l.x*.5+.5)*255,r[a*4+1]=(l.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}let s=new On(r,e,e);return s.wrapS=hn,s.wrapT=hn,s.needsUpdate=!0,s}function Yx(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}var oo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Dh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new et},cameraProjectionMatrixInverse:{value:new je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Dh(i,e,t){let n=Kx(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function Kx(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new H(Math.cos(s),Math.sin(s),a))}return n}var hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),h=(3-Math.sqrt(3))/6,f=(c+l)*h,u=c-f,d=l-f,g=e-u,v=t-d,m,p;g>v?(m=1,p=0):(m=0,p=1);let x=g-m+h,b=v-p+h,y=g-1+2*h,M=v-1+2*h,C=c&255,_=l&255,R=this.perm[C+this.perm[_]]%12,S=this.perm[C+m+this.perm[_+p]]%12,w=this.perm[C+1+this.perm[_+1]]%12,A=.5-g*g-v*v;A<0?n=0:(A*=A,n=A*A*this._dot(this.grad3[R],g,v));let I=.5-x*x-b*b;I<0?r=0:(I*=I,r=I*I*this._dot(this.grad3[S],x,b));let U=.5-y*y-M*M;return U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[w],y,M)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),u=Math.floor(n+l),d=1/6,g=(h+f+u)*d,v=h-g,m=f-g,p=u-g,x=e-v,b=t-m,y=n-p,M,C,_,R,S,w;x>=b?b>=y?(M=1,C=0,_=0,R=1,S=1,w=0):x>=y?(M=1,C=0,_=0,R=1,S=0,w=1):(M=0,C=0,_=1,R=1,S=0,w=1):b<y?(M=0,C=0,_=1,R=0,S=1,w=1):x<y?(M=0,C=1,_=0,R=0,S=1,w=1):(M=0,C=1,_=0,R=1,S=1,w=0);let A=x-M+d,I=b-C+d,U=y-_+d,E=x-R+2*d,j=b-S+2*d,W=y-w+2*d,L=x-1+3*d,k=b-1+3*d,N=y-1+3*d,O=h&255,X=f&255,ae=u&255,Ee=this.perm[O+this.perm[X+this.perm[ae]]]%12,Re=this.perm[O+M+this.perm[X+C+this.perm[ae+_]]]%12,ge=this.perm[O+R+this.perm[X+S+this.perm[ae+w]]]%12,Q=this.perm[O+1+this.perm[X+1+this.perm[ae+1]]]%12,G=.6-x*x-b*b-y*y;G<0?r=0:(G*=G,r=G*G*this._dot3(this.grad3[Ee],x,b,y));let Y=.6-A*A-I*I-U*U;Y<0?s=0:(Y*=Y,s=Y*Y*this._dot3(this.grad3[Re],A,I,U));let pe=.6-E*E-j*j-W*W;pe<0?a=0:(pe*=pe,a=pe*pe*this._dot3(this.grad3[ge],E,j,W));let ee=.6-L*L-k*k-N*N;return ee<0?o=0:(ee*=ee,o=ee*ee*this._dot3(this.grad3[Q],L,k,N)),32*(r+s+a+o)}noise4d(e,t,n,r){let s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,u,d,g,v=(e+t+n+r)*c,m=Math.floor(e+v),p=Math.floor(t+v),x=Math.floor(n+v),b=Math.floor(r+v),y=(m+p+x+b)*l,M=m-y,C=p-y,_=x-y,R=b-y,S=e-M,w=t-C,A=n-_,I=r-R,U=S>w?32:0,E=S>A?16:0,j=w>A?8:0,W=S>I?4:0,L=w>I?2:0,k=A>I?1:0,N=U+E+j+W+L+k,O=a[N][0]>=3?1:0,X=a[N][1]>=3?1:0,ae=a[N][2]>=3?1:0,Ee=a[N][3]>=3?1:0,Re=a[N][0]>=2?1:0,ge=a[N][1]>=2?1:0,Q=a[N][2]>=2?1:0,G=a[N][3]>=2?1:0,Y=a[N][0]>=1?1:0,pe=a[N][1]>=1?1:0,ee=a[N][2]>=1?1:0,Me=a[N][3]>=1?1:0,Le=S-O+l,B=w-X+l,we=A-ae+l,K=I-Ee+l,ne=S-Re+2*l,ue=w-ge+2*l,Ne=A-Q+2*l,Te=I-G+2*l,Fe=S-Y+3*l,Ke=w-pe+3*l,he=A-ee+3*l,P=I-Me+3*l,T=S-1+4*l,J=w-1+4*l,z=A-1+4*l,$=I-1+4*l,D=m&255,le=p&255,q=x&255,ce=b&255,be=o[D+o[le+o[q+o[ce]]]]%32,Z=o[D+O+o[le+X+o[q+ae+o[ce+Ee]]]]%32,te=o[D+Re+o[le+ge+o[q+Q+o[ce+G]]]]%32,me=o[D+Y+o[le+pe+o[q+ee+o[ce+Me]]]]%32,ye=o[D+1+o[le+1+o[q+1+o[ce+1]]]]%32,Se=.6-S*S-w*w-A*A-I*I;Se<0?h=0:(Se*=Se,h=Se*Se*this._dot4(s[be],S,w,A,I));let De=.6-Le*Le-B*B-we*we-K*K;De<0?f=0:(De*=De,f=De*De*this._dot4(s[Z],Le,B,we,K));let V=.6-ne*ne-ue*ue-Ne*Ne-Te*Te;V<0?u=0:(V*=V,u=V*V*this._dot4(s[te],ne,ue,Ne,Te));let ie=.6-Fe*Fe-Ke*Ke-he*he-P*P;ie<0?d=0:(ie*=ie,d=ie*ie*this._dot4(s[me],Fe,Ke,he,P));let de=.6-T*T-J*J-z*z-$*$;return de<0?g=0:(de*=de,g=de*de*this._dot4(s[ye],T,J,z,$)),27*(h+f+u+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var na=class i extends ll{constructor(e,t,n=512,r=512,s,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new nn(this.width,this.height,{type:Xt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new bt({defines:Object.assign({},so.defines),uniforms:vr.clone(so.uniforms),vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Na,this.normalMaterial.blending=dn,this.pdMaterial=new bt({defines:Object.assign({},oo.defines),uniforms:vr.clone(oo.uniforms),vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new bt({defines:Object.assign({},ao.defines),uniforms:vr.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new bt({uniforms:vr.clone(hl.uniforms),vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Wa,blendDst:qr,blendEquation:Yn,blendSrcAlpha:Ha,blendDstAlpha:qr,blendEquationAlpha:Yn}),this.blendMaterial=new bt({uniforms:vr.clone(ul.uniforms),vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:sc,blendSrc:Wa,blendDst:qr,blendEquation:Yn,blendSrcAlpha:Ha,blendDstAlpha:qr,blendEquationAlpha:Yn}),this._fsQuad=new Sr(null),this._originalClearColor=new Ve,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Br,this.depthTexture.format=gr,this.depthTexture.type=mr,this.normalRenderTarget=new nn(this.width,this.height,{minFilter:en,magFilter:en,type:Xt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Dh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new fl,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;r[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new On(r,e,e,Fn,Kn);return s.wrapS=hn,s.wrapT=hn,s.needsUpdate=!0,s}};na.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Lh=class extends na{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function Zp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=navigator.maxTouchPoints>0||n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),s=new tl({canvas:i,powerPreference:r?"default":"high-performance"});s.toneMapping=dc,s.shadowMap.enabled=!0,s.shadowMap.type=rc,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let a=s.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES),c=o.includes(2)?2:0,l=new nn(1,1,{samples:c,type:Xt}),h=new nn(1,1,{type:Xt,depthBuffer:!1}),f=new nn(1,1,{type:Xt,depthBuffer:!1,generateMipmaps:!0,minFilter:jt}),u=new nn(1,1,{type:Xt,depthBuffer:!1});f.texture.name="UnrealBloom.bright",u.texture.name="UnrealBloom.glow";let d={value:null},g="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",v=new Sr(new bt({vertexShader:g,uniforms:{source:{value:null}},fragmentShader:`
    varying vec2 v;
    uniform sampler2D source;
    void main(){
      vec3 c=texture2D(source,v).rgb;
      gl_FragColor=vec4(c*smoothstep(1.22,1.23,luminance(c)),1.);
    }`})),m=new Sr(new bt({vertexShader:g,uniforms:{source:{value:f.texture},strength:{value:t.bloom??.012}},fragmentShader:`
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
    }`})),p={value:.0039},x={value:0},b={value:!1},y={detail:b,grain:p,vignette:x,gold:{value:0},gtao:!r,exposureScale:{value:1},bloom:!0},M={value:1},C={value:l.texture},_={value:null},R=fetch("assets/agx.bin?v=29").then(we=>we.arrayBuffer()).then(we=>{let K=new Ps(new Uint16Array(we),64,64,64);K.type=Xt,K.minFilter=K.magFilter=St,K.needsUpdate=!0,_.value=K}),S=new Sr(new bt({uniforms:{resolutionScale:M,grain:p,vignette:x,gold:y.gold,frame:C,agx:_,bloomMap:d,useBloom:{value:!1}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;
 uniform sampler2D frame,bloomMap;
 uniform bool useBloom;
 uniform highp sampler3D agx;
 uniform float grain,vignette,resolutionScale,gold;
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
 vec3 peak=max(gl_FragColor.rgb-.94,vec3(0.));
 gl_FragColor.rgb-=mix(.69,1.,gold)*peak*peak/(peak+.05);

 }`})),w,A,I,U,E=a.getExtension("WEBGL_debug_renderer_info"),j=a.getParameter(E?E.UNMASKED_RENDERER_WEBGL:a.RENDERER),W=jp(j,r,navigator.hardwareConcurrency||4,navigator.deviceMemory||8,innerWidth*innerHeight*devicePixelRatio**2),L=Kp(s,e,r,c,t);function k(){let we=U==="Ultra"&&A===3&&!r?1:2;return[Math.ceil(l.width/we),Math.ceil(l.height/we)]}function N(){let we=innerWidth,K=innerHeight,ne=Math.min(Xp[A],r?96e4:1/0),ue=Math.min(devicePixelRatio,r?1.5:2,Math.sqrt(ne/(we*K)))*I;s.setPixelRatio(ue),s.setSize(we,K,!1),l.setSize(i.width,i.height),h.setSize(l.width,l.height);let[Ne,Te]=k().map(Fe=>Math.ceil(Fe/2));f.setSize(Ne,Te),u.setSize(Ne,Te),w?.setSize(...k()),e.aspect=we/K,e.updateProjectionMatrix(),y.status=(U==="Auto"?"Auto \xB7 ":"")+cl[A]+" \xB7 "+i.width+"\xD7"+i.height,y.tier=cl[A],y.scale=I}function O(we,K,ne){if(A!==K||U!==we||I!==ne){let ue=K===0||K===1&&ne<1?0:we==="Ultra"&&K>=3&&!r&&o.includes(4)?4:c;l.samples!==ue&&(l.dispose(),l.samples=ue),b.value=K>=2,y.gtao=!r&&K>=3,y.bloom=K>0,A!==K&&L.quality(K)}y.mode=we,U=we,A=K,I=ne,N()}let X=Yp(W,O),ae=X.select;ae("Auto"),document.addEventListener("visibilitychange",X.reset);function Ee(we){document.hidden||X.sample(we)}let Re;addEventListener("resize",()=>{if(!r)return N();clearTimeout(Re),Re=setTimeout(N,160)});let ge=136e6/t.rooms.length,Q=0,G=0;function Y(we){if(!r)return;let K=we.image;for(;K.width>64&&3*Math.max(K.width/4,112)*K.width*8>4e6;){let ne=Math.floor(K.width/2),ue=Math.floor(K.height/2),Ne=new K.data.constructor(ne*ue*4);for(let Te=0;Te<ue;Te++)for(let Fe=0;Fe<ne;Fe++){let Ke=(Te*K.width+Fe)*8,he=(Te*ne+Fe)*4;for(let P=0;P<4;P++)Ne[he+P]=K.data[Ke+P]}Object.assign(K,{data:Ne,width:ne,height:ue})}}function pe(we){Q+=we.image.width*we.image.height*8}function ee(we,K){let ne=K.id==="nyc_living_room"||K.id==="nyc_kitchen_dining",ue=r?{reflection:768,base:1024,day:1024,detail:1024,light:512,pbr:512}:{reflection:W>=2?2048:1024,base:2048,day:ne&&W>=2?3072:2048,detail:1024,light:768,pbr:W>=2?1536:1280},Ne=new Map,Te={reflection:0,base:0,day:0,detail:0,light:0,pbr:0};for(let[he,P]of we){let{width:T,height:J}=he.image,z=he.isCompressedTexture?1/0:P==="pbr"&&W>=2&&s.extensions.has("EXT_texture_compression_bptc")?2048:ue[P],$=Math.min(1,z/Math.max(T,J));Ne.set(he,$),Te[P]+=T*J*$**2*4*4/3}let Fe=ge-Q/t.rooms.length,Ke=Math.min(1,Math.sqrt((Fe-Te.day)/(Te.base+Te.light+Te.detail+Te.pbr+Te.reflection)));for(let[he,P]of Ne){let{width:T,height:J}=he.image,z=P*(r&&we.get(he)!=="day"?Ke:1);if(z<1){let $=document.createElement("canvas");$.width=Math.max(1,Math.floor(T*z)),$.height=Math.max(1,Math.floor(J*z));let D=$.getContext("2d");D.imageSmoothingQuality="high",D.drawImage(he.image,0,0,$.width,$.height),he.image=$}he.anisotropy=Math.min(W>=2?8:4,s.capabilities.getMaxAnisotropy()),G+=he.isCompressedTexture?he.mipmaps.reduce(($,D)=>$+D.data.byteLength,0):he.image.width*he.image.height*4*4/3}}function Me(we,K){let ne=s.getRenderTarget();s.setRenderTarget(l);try{return s.compileAsync(we,e,K)}finally{s.setRenderTarget(ne)}}function Le(we){let K=[];we.traverseVisible(ne=>{ne.isMesh&&ne.frustumCulled&&(K.push(ne),ne.frustumCulled=!1)}),s.setRenderTarget(l),s.setScissor(0,0,1,1),s.setScissorTest(!0),s.shadowMap.needsUpdate=!1;try{s.render(we,e)}finally{s.shadowMap.needsUpdate=!0,s.setScissorTest(!1),s.setScissor(0,0,s.domElement.width,s.domElement.height),s.setRenderTarget(null);for(let ne of K)ne.frustumCulled=!0}}function B(we,K){y.reflectionPasses=L.render(we,K),s.setRenderTarget(l),t.reveal(!1);try{s.render(we,e)}finally{t.reveal(!0)}if(y.gtao){if(!w){w=new Lh(we,e,...k()),w.output=na.OUTPUT.Default,w.blendIntensity=t.gtaoStrength??.16;let ue=r?6:8;w.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:ue}),w.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:ue})}t.mirrorLOD?.ao?.();try{w.render(s,h,l)}finally{t.mirrorLOD?.restore?.()}}let ne=y.gtao?h:l;S.material.uniforms.useBloom.value=y.bloom,y.bloom&&(v.material.uniforms.source.value=ne.texture,s.setRenderTarget(f),v.render(s),s.setRenderTarget(u),m.render(s),d.value=u.texture),C.value=ne.texture,s.setRenderTarget(null),S.render(s)}return{gl:s,warm:Le,compile:Me,ready:R,registerPanel:L.register,setTvOn:L.setTvOn,disposePanels:L.dispose,settings:y,setQuality:ae,render:B,fitProbe:Y,countProbe:pe,fitRoom:ee,isTouchDevice:r,isAppleTouch:n,monitor:Ee,get samples(){return l.samples},textureBytes:()=>Math.ceil(Q+G)}}async function $p(i){let e=await new ks().loadAsync("assets/cavity-"+i+".webp?v=37"),t=document.createElement("canvas"),n=t.getContext("2d",{willReadFrequently:!0});function r(s,a){t.width=t.height=s,n.imageSmoothingQuality="high",n.drawImage(e,0,0,s,s);let o=n.getImageData(0,0,s,s).data,c=new Uint8Array(s*s*(a?1:2));for(let h=0,f=0;h<o.length;h+=4)a?c[f++]=o[h]:(c[f++]=o[h+1],c[f++]=o[h+2]);let l=new On(c,s,s,a?br:Xa);return l.channel=1,l.generateMipmaps=!0,l.magFilter=St,l.minFilter=jt,l.needsUpdate=!0,l}return[r(e.width,!0),i==="bunny"?null:r(e.width/4,!1)]}async function Qp(i,e,t){let n={nyc_living_room:"hall",nyc_office:"office",nyc_bedroom:"bedroom",nyc_kitchen_dining:"kitchen"}[i];if(!n)return;let[[r,s],a]=await Promise.all([$p(n),n==="hall"?$p("bunny"):null]),o={value:new Ve},c={value:new et},l={office:.32,hall:.64,bedroom:.67,kitchen:.41}[n],h=new Ve;e.push(()=>o.value.setRGB(1,.74,.52).multiplyScalar(.64).lerp(h,ke.smoothstep(t.value.g,.07,.88)).multiplyScalar(l));function f(u,d=-1){u.cavity={attach:f,zone:d,power:c},u.lightMap=r;let g=u.onBeforeCompile,v=u.customProgramCacheKey();u.customProgramCacheKey=()=>v+"/cavity",u.onBeforeCompile=function(m,p){g.call(this,m,p),Object.assign(m.uniforms,{bounceColor:{value:s},balance:o,power:c,zone:{value:d}}),m.fragmentShader=`uniform sampler2D bounceColor; uniform vec3 balance; uniform vec2 power; uniform float zone;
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
          }`)}}return u=>{let d=u.userData.cavity;d==="bunny"?(u.aoMap=a[0],u.envMapIntensity=1.21):f(u,d==="fridge"?1:d==="micro"?2:0)}}var ia=class extends Ba{constructor(e){super(e),this.type=Xt}parse(e){let a=function(R,S){switch(R){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},f=function(R,S,w){S=S||1024;let I=R.pos,U=-1,E=0,j="",W=String.fromCharCode.apply(null,new Uint16Array(R.subarray(I,I+128)));for(;0>(U=W.indexOf(`
`))&&E<S&&I<R.byteLength;)j+=W,E+=W.length,I+=128,W+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(I,I+128)));return-1<U?(w!==!1&&(R.pos+=E+U+1),j+W.slice(0,U)):!1},u=function(R){let S=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},j,W;for((R.pos>=R.byteLength||!(j=f(R)))&&a(1,"no header found"),(W=j.match(S))||a(3,"bad initial token"),E.valid|=1,E.programtype=W[1],E.string+=j+`
`;j=f(R),j!==!1;){if(E.string+=j+`
`,j.charAt(0)==="#"){E.comments+=j+`
`;continue}if((W=j.match(w))&&(E.gamma=parseFloat(W[1])),(W=j.match(A))&&(E.exposure=parseFloat(W[1])),(W=j.match(I))&&(E.valid|=2,E.format=W[1]),(W=j.match(U))&&(E.valid|=4,E.height=parseInt(W[1],10),E.width=parseInt(W[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||a(3,"missing format specifier"),E.valid&4||a(3,"missing image size specifier"),E},d=function(R,S,w){let A=S;if(A<8||A>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);A!==(R[2]<<8|R[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*S*w);I.length||a(4,"unable to allocate buffer space");let U=0,E=0,j=4*A,W=new Uint8Array(4),L=new Uint8Array(j),k=w;for(;k>0&&E<R.byteLength;){E+4>R.byteLength&&a(1),W[0]=R[E++],W[1]=R[E++],W[2]=R[E++],W[3]=R[E++],(W[0]!=2||W[1]!=2||(W[2]<<8|W[3])!=A)&&a(3,"bad rgbe scanline format");let N=0,O;for(;N<j&&E<R.byteLength;){O=R[E++];let ae=O>128;if(ae&&(O-=128),(O===0||N+O>j)&&a(3,"bad scanline data"),ae){let Ee=R[E++];for(let Re=0;Re<O;Re++)L[N++]=Ee}else L.set(R.subarray(E,E+O),N),N+=O,E+=O}let X=A;for(let ae=0;ae<X;ae++){let Ee=0;I[U]=L[ae+Ee],Ee+=A,I[U+1]=L[ae+Ee],Ee+=A,I[U+2]=L[ae+Ee],Ee+=A,I[U+3]=L[ae+Ee],U+=4}k--}return I},g=function(R,S,w,A){let I=R[S+3],U=Math.pow(2,I-128)/255;w[A+0]=R[S+0]*U,w[A+1]=R[S+1]*U,w[A+2]=R[S+2]*U,w[A+3]=1},v=function(R,S,w,A){let I=R[S+3],U=Math.pow(2,I-128)/255;w[A+0]=lr.toHalfFloat(Math.min(R[S+0]*U,65504)),w[A+1]=lr.toHalfFloat(Math.min(R[S+1]*U,65504)),w[A+2]=lr.toHalfFloat(Math.min(R[S+2]*U,65504)),w[A+3]=lr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=u(m),x=p.width,b=p.height,y=d(m.subarray(m.pos),x,b),M,C,_;switch(this.type){case pn:_=y.length/4;let R=new Float32Array(_*4);for(let w=0;w<_;w++)g(y,w*4,R,w*4);M=R,C=pn;break;case Xt:_=y.length/4;let S=new Uint16Array(_*4);for(let w=0;w<_;w++)v(y,w*4,S,w*4);M=S,C=Xt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:b,data:M,header:p.string,gamma:p.gamma,exposure:p.exposure,type:C}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(a,o){switch(a.type){case pn:case Xt:a.colorSpace=an,a.minFilter=St,a.magFilter=St,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,r)}};var Fh=.88;function Uh(i,e){let t=ke.clamp(i,0,1),n=t<.5?ke.lerp(.13,.5,t*2):t,r=ke.smoothstep(n,0,.5),s=ke.smoothstep(n,.5,1),a=(u,d,g)=>ke.lerp(ke.lerp(u,d,r),g,s),o=(u,d,g)=>new Ve(...u).lerp(new Ve(...d),r).lerp(new Ve(...g),s),c=ke.smoothstep(t,0,.5),l=c*(1-s),h=e.azimuth+n*e.sweep,f=ke.degToRad(a(32,14,5));return{direction:new H(Math.sin(h)*Math.cos(f),Math.sin(f),-Math.cos(h)*Math.cos(f)),sun:new Ve(1,.80155872,.54311744).lerp(new Ve(1,.63,.24),c).lerp(new Ve(1,.48,.25),s),strength:ke.lerp(e.intensity*1.4358848,17.5,c)*(1-s),sky:o([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:new Ve(.91952896,.88351408,.81432288).lerp(new Ve(.477,.424,.364),c).lerp(new Ve(.032,.071,.175),s),gold:l,neutralFill:.8*l,reflection:a(.72,.78,.35),exposure:a(e.exposure??1,.71,.67)+.092*l,auto:ke.smoothstep(n,.2,.5)*ke.lerp(.26,Fh,s)}}var Jx=i=>new H(...i),nr=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",Nn=i=>({value:i}),em=`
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
`;async function tm(i,e,t,n){await e.ready;let{gl:r,fitRoom:s,countProbe:a,isTouchDevice:o}=e,c=!o&&e.settings.detail.value&&r.capabilities.maxTextures>=16,l=new Xs(r),h={};await Promise.all(t.rooms.map(async E=>{let j=await(await fetch("assets/"+E.id+".json?v=29")).json(),W=[[2.16,1.5,1.99],[-11.19,1.51,2.34],[-6.19,1.52,2.87],[1.37,1.58,-4.97],[-2.47,1.52,2.77]][t.rooms.indexOf(E)],L=E.id==="nyc_living_room"?[-.13,0,-.98]:E.id==="nyc_kitchen_dining"?[-14.1,0,-1.1]:j.min,k=E.id==="nyc_kitchen_dining"?[-9.29,2.91,4.91]:j.max;h[E.id]={windowBox:[L,k,W].map(nr).join(","),args:[j.min,j.max,j.center].map(nr).join(","),waiters:[]}}));let f=t.rooms.length,u=!1;async function d(E){let j=await new ia().loadAsync("assets/"+E.id+".hdr");e.fitProbe(j);let W=h[E.id];if(W.map=l.fromEquirectangular(j).texture,W.local=[],W.fixtures={},c)for(let L of t.fixtures.filter(k=>k.room===E.id&&k.id!=="gallery")){let k=await new ia().loadAsync("assets/"+E.id+"-"+L.id+".hdr"),N=l.fromEquirectangular(k).texture;a(N),W.fixtures[L.id]=N,k.dispose()}if(c)for(let[L,k]of(E.localProbes??[]).entries()){let N=await new ia().loadAsync("assets/"+E.id+"-local"+L+".hdr"),O=l.fromEquirectangular(N).texture;a(O),W.local.push({map:O,spec:k}),N.dispose()}if(!u){u=!0;for(let L of t.rooms)a(W.map)}for(let L of W.waiters)L.value=W.map;W.waiters.length=0,j.dispose(),--f||l.dispose()}let g=new Gr;g.castShadow=!0,g.shadow.mapSize.setScalar(o?1024:2048);let v=11.75;g.target.position.set(-4.75,1.55,-1.275),Object.assign(g.shadow.camera,{left:-v,right:v,bottom:-v,top:v,near:.1,far:4*v}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.012,i.add(g,g.target);let m=Nn(new Ve),p=Nn(new H),x={};for(let E of t.fixtures){let j=new Yi(E.color,0);j.position.fromArray(E.position),i.add(j),x[E.id]={f:E,point:j,power:Nn(0),override:null,bulbs:[]}}const T={MeshBasicMaterial:fn,BoxGeometry:pi,Group:mn,Mesh:gt};const updateStops=(function(scene,cfg,lights) {
  const trim = new T.MeshBasicMaterial(), edge = new T.MeshBasicMaterial()
  const unit=new T.BoxGeometry(1,1,1)
  const heights={bedroomDoor:1.94,officeDoor:1.939,kitchenDoor:2.068,musicDoor:2.03}
  for (const door of cfg.props.filter(p=>p.rooms)){
    const [dx,dz]=door.leaf
    const w=Math.hypot(dx,dz), h=heights[door.id]
    const frame=new T.Group()
    frame.position.fromArray(door.pivot)
    frame.rotation.y=Math.atan2(-dz,dx)
    scene.add(frame)
    const rail=(x,y,width,height,mat)=>{
      const mesh=new T.Mesh(unit,mat)
      mesh.scale.set(width,height,.031)
      mesh.position.set(x,y,Math.sign(door.angle)*.034)
      frame.add(mesh)
    }
    rail(-.016,h/2,.057,h,trim)
    rail(w+.016,h/2,.057,h,trim)
    rail(w/2,h+.019,w+.09,.062,trim)
    rail(w/2,.005,w+.024,.01,edge)
  }
  return t=>{
    const power=lights.fixtures.gallery.power.value
    const day=1-t
    trim.color.setRGB(.032+.34*day+.48*power,.037+.30*day+.27*power,.058+.25*day+.136*power)
    edge.color.copy(trim.color).multiplyScalar(.135)
  }
}
)(i,t,{fixtures:x});let evening=Nn(0),b=[],y=Nn(0),M=Nn(new Ve);async function C(E,j,W){let L=E.id==="nyc_living_room"&&!o&&r.extensions.has("EXT_texture_compression_bptc")&&typeof OffscreenCanvas<"u"?new Worker("./atlas.js?v=29"):null;async function k(z,$){if(L&&$){let D=await new Promise(le=>{L.onmessage=q=>le(q.data),L.onerror=()=>le(null),L.postMessage({url:z})});if(D){let le=new Ia(D,D[0].width,D[0].height,Vs);return le.needsUpdate=!0,le}}return new Ri().loadAsync(z)}let N=[],O=new Map;
    // Pack the independent Cycles pass after resizing. Keeping RGB and alpha
    // separate until this step prevents premultiplication in the browser.
    const extraName = {nyc_living_room:'uplight',nyc_kitchen_dining:'nook'}[E.id]
    const extra = extraName && new Ri().loadAsync('assets/'+E.id+'-'+extraName+'.webp?v=37')
    async function packEvening() {
      const index = N.findIndex(item=>item.f.id===(extraName==='uplight'?'living':'kitchen'))
      const slot = pe['mapGI'+index], original=slot.value
      const {width,height}=original.image
      const canvas=document.createElement('canvas')
      canvas.width=width
      canvas.height=height
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      ctx.imageSmoothingQuality='high'
      ctx.drawImage((await extra).image,0,0,width,height)
      const mask=ctx.getImageData(0,0,width,height).data
      ctx.drawImage(original.image,0,0)
      const pixels=ctx.getImageData(0,0,width,height).data
      for(let i=0;i<pixels.length;i+=4) pixels[i+3]=mask[i]
      const packed=new On(new Uint8Array(pixels.buffer),width,height)
      for(const key of ['anisotropy','generateMipmaps','minFilter','magFilter','channel','userData']) packed[key]=original[key]
      packed.needsUpdate=true
      O.delete(original)
      O.set(packed,'light')
      slot.value=packed
    }
async function X(z){let $=false,D=await k("assets/"+E.id+"-"+z+".webp?v=37",$);return D.userData.label=E.id+"-"+z,O.set(D,["base","pbr","day"].includes(z)?z:"light"),D.flipY=!1,D.channel=1,D}let ae=new Ri().loadAsync("assets/"+E.id+"-glass.jpg?v=37"),Ee=d(E),Re=Qp(E.id,b,m),ge=new Map;for(let{f:z}of Object.values(x))(z.room===E.id||E.spill?.[z.id])&&ge.set(z.id,X(z.id));let[Q,G]=await Promise.all(["base","pbr"].map(X)),Y=await X("day");Q.colorSpace=Ft;let pe={solar:p,tint:m,reflection:M,neutralFill:y,highDetail:e.settings.detail,pbrMap:Nn(G),dayGI:Nn(Y)},ee=`uniform float neutralFill; uniform bool highDetail; vec3 daylightGI, lampGI; uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,Me={nyc_kitchen_dining:.53,nyc_living_room:.98,nyc_music_bedroom:.87,nyc_bedroom:.78,nyc_office:.72}[E.id],Le="("+(E.dayGain??1).toFixed(5)+"*mix(1.,"+Me.toFixed(3)+",smoothstep(.43,.88,tint.g)))",B=E.id==="nyc_living_room"?"mix(vec3(1.),vec3(.51,.46,.41),smoothstep(-.68,-.12,worldAt.x))":E.id==="nyc_kitchen_dining"?"vec3(1.13,1.,.82)*(1.+.40*smoothstep(1.65,4.1,worldAt.z)*smoothstep(.43,.88,tint.g))*(1.+1.9*smoothstep(-10.4,-6.5,worldAt.x))*mix(1.,1.+.69*smoothstep(-10.8,-9.2,worldAt.x)*(1.-smoothstep(.55,1.4,worldAt.z)),smoothstep(.43,.88,tint.g))":"vec3(1.)",we=E.id==="nyc_bedroom"?"dayBounce/=1.+max(dayBounce.g-2.,0.)*mix(.44,.04,smoothstep(.07,.38,tint.g));":"",K="",ne="vec3(0.)",ue="vec3(0.)";for(let z of Object.values(x)){let $=z.f,D=E.spill?.[$.id];if(!D&&$.room!==E.id)continue;let le=N.length;N.push(z),pe["mapGI"+le]=Nn(await ge.get($.id)),pe["power"+le]=D?Nn(0):z.power,D&&b.push(()=>pe["power"+le].value=z.power.value*(n.get(D)?.open??0)),ee+=`uniform sampler2D mapGI${le}; uniform float power${le};
`,D||!c||$.id==="gallery"?ne+=`+lamp${le}`:(ee+=`uniform sampler2D lampProbe${le};
`,ue+=`+(power${le}>.005?power${le}*textureCubeUV(lampProbe${le},projected,roughness).rgb:vec3(0.))`),ee+=`vec3 lamp${le};
`,K+=`lamp${le}=vec3(0.);if(power${le}>.005)lamp${le}=power${le}*decodeGI(mapGI${le});lampGI+=lamp${le};
`;
      if (!D && ($.id==='living'||$.id==='kitchen')) {
        ee+='uniform float evening;\n'
        pe.evening=evening
        K+=`
          if(power${le}>.005){
            float field=texture2D(mapGI${le},vLightMapUv).a;
            field*=16.*field;
            float level=power${le};
            ${$.id==='living'?`
              // The gallery shares this UV set. Stop at the living room jamb.
              lampGI+=level*smoothstep(-.14,.04,worldAt.x)*vec3(.78,.415,.185)*field;
            `:`
              // Limit the pair's attenuation in deep shadows and feather toward the range.
              float nook=smoothstep(1.56,2.98,worldAt.z);
              float share=clamp(field/(.008+lamp${le}.r/power${le}),.32,1.);
              lampGI-=lamp${le}*(evening*nook*(.51+.19*share)*vec3(.96,1.,1.06));
              if(worldAt.y>2.78 && worldAt.z>2.) totalEmissiveRadiance*=1.-.70*evening;
            `}
          }`
      }
}await Ee;let Ne=await ae;Ne.flipY=!1,Ne.wrapS=hn,O.set(Ne,"reflection");let Te=await Re,Fe=h[E.id];N.forEach(({f:z},$)=>{Fe.fixtures[z.id]&&(pe["lampProbe"+$]=Nn(Fe.fixtures[z.id]))});let Ke=`vec3 projected=boxRay(reflectVec,${Fe.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);
                     vec3 bounce=lampGI*(.22+.28*roughness);
                     if(highDetail && roughness<.72){`;for(let[z,$]of t.props.filter(D=>D.rooms?.includes(E.id)).entries()){let D=h[$.rooms.find(q=>q!==E.id)];if(!c||!D||z+N.length+Fe.local.length+Object.keys(Fe.fixtures).length+7>=16)continue;let le=Jx($.pivot).add(new H($.leaf[0],0,$.leaf[1]).multiplyScalar(.5));ee+=`uniform sampler2D neighbor${z}; uniform float opened${z};
`,pe["neighbor"+z]=Nn(D.map??h[E.id].map),D.map||D.waiters.push(pe["neighbor"+z]),pe["opened"+z]=Nn(0),b.push(()=>pe["opened"+z].value=n.get($.id)?.open??0),Ke+=`if(opened${z}>.005 && distance(worldAt.xz,${nr(le.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${z},boxRay(reflectVec,${D.args}),roughness),.5*opened${z}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${nr(le.toArray())}.xz))));`}for(let[z,{map:$,spec:D}]of h[E.id].local.entries()){let le=nr(D.center),q=D.radius.toFixed(5);ee+=`uniform sampler2D local${z};
`,pe["local"+z]=Nn($);let ce=D.min&&D.max?`boxRay(reflectVec,${nr(D.min)},${nr(D.max)},${le})`:"reflectVec";Ke+=`if(distance(worldAt,${le})<${q})result=mix(result,textureCubeUV(local${z},${ce},roughness),
        1.-smoothstep(.45*${q},${q},distance(worldAt,${le})));`}let he=E.windows.map(z=>`aperture(${nr(z.center)},${nr(z.normal)},vec2(${z.size.map($=>($/2).toFixed(6)).join(",")}))`).join("+")||"0.";ee+=`vec3 decodeGI(sampler2D tex);
`;let P=Ze.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );","").replace("return envMapColor.rgb * envMapIntensity;",Ke+`bounce=(${ne})*(.22+.28*roughness)+(${ue});}
        return envMapIntensity*(result.rgb*reflection*${Le}*mix(.23,1.,smoothstep(.02,.85,dot(daylightGI,vec3(.3333))))+bounce);`),T=/^(upholstery_|wool_felt|velvet_nap|cotton_bands|linen_arcs|pillow_)/;if(L&&E.id==="nyc_living_room"){let z=new Map;j.traverse($=>{let D=$.material?.map;D&&T.test(D.name)&&z.set(D.name,D)});for(let $ of W.json.images){let D=$.name,le=z.get(D);if(!le)continue;let q=await k(new URL("assets/"+$.uri+"?v=37",location.href).href,!0);q.name=D,q.colorSpace=le.colorSpace,q.flipY=!1,q.wrapS=le.wrapS,q.wrapT=le.wrapT,z.set(D,q)}j.traverse($=>{let D=$.material?.map;D&&z.has(D.name)&&($.material.map=z.get(D.name))})}let J=Ze.lights_fragment_begin.replace("pointLight = pointLights[ i ];","pointLight = pointLights[ i ]; if(any(greaterThan(pointLight.color,vec3(0.)))) {").replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint; }").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${Le}*min(1.,${he});directLight.visible=any(greaterThan(directLight.color,vec3(0.)));`);j.traverse(z=>{if(!z.isMesh||z.userData.exterior)return;z.castShadow=z.receiveShadow=!0;let $=z.material,D=$.userData,le=D.optical;if(z.userData.room=E.id,D.nativePBR){let ie=z.material=$.clone();ie.envMap=h[E.id].map,ie.forceSinglePass=ie.transparent,D.cavity&&Te(ie),D.china&&(ie.envMapIntensity=.29,ie.onBeforeCompile=de=>{de.uniforms.tint=m,de.uniforms.lamp=x.kitchen.power,de.fragmentShader=`uniform vec3 tint; uniform float lamp;
`+de.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
                vec3 n=inverseTransformDirection(normal,viewMatrix);
                float key=.32+.68*max(0.,dot(n,normalize(vec3(-1.,.55,.6))));
                reflectedLight.indirectDiffuse=material.diffuseColor*key*(.48*tint+vec3(.44,.32,.24)*lamp);
                reflectedLight.directDiffuse*=.12;
                reflectedLight.indirectSpecular*=.45;`)});for(let de of[ie.map,ie.emissiveMap])de&&O.set(de,"detail");return}if(le==="WindowPane"){z.castShadow=z.receiveShadow=!1,z.userData.exterior=!0,z.userData.pane=!0,z.userData.glass=!0;let ie=N.find(({f:Ae})=>Fe.fixtures[Ae.id]),de={panorama:Nn(Ne),tint:m,solar:p,level:ie?.power??Nn(0)};z.material=new bt({transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0,uniforms:de,vertexShader:`varying vec3 worldAt,N;
            void main(){
              worldAt=(modelMatrix*vec4(position,1.)).xyz;
              N=mat3(modelMatrix)*normal;
              gl_Position=projectionMatrix*viewMatrix*vec4(worldAt,1.);
            }`,fragmentShader:`#include <common>

            varying vec3 worldAt,N;
            uniform sampler2D panorama;
            uniform float level;
            uniform vec3 tint,solar;
            ${em}
            void main(){
              vec3 ray=normalize(worldAt-cameraPosition);
              vec3 n=normalize(N);
              float f=pow(1.-clamp(abs(dot(ray,n)),0.,1.),5.);
              vec3 dir=boxRay(reflect(ray,n),${Fe.windowBox});
              vec2 uv=vec2(.5+atan(dir.z,dir.x)/(2.*PI),acos(clamp(dir.y,-1.,1.))/PI);
              vec3 sampleRGB=textureLod(panorama,uv,0.).rgb;
              vec3 diffuse=sampleRGB*sampleRGB;
              vec3 light=tint*vec3(.87,.99,1.13)+vec3(.21,.14,.086)*level;
              vec3 reflected=diffuse*diffuse*light*4.2+vec3(.009,.016,.019);
              float fresnel=mix(.094,.95,f);
              gl_FragColor=vec4(reflected,fresnel);
            }`});return}(le==="PanelTV"||le==="Mirror")&&(z.userData.reflectionPanel=le==="PanelTV"?"tv":D.sourceName);let q=z.userData.part||z.parent.userData.part,ce={musicDoor:.105,officeDoor:.42}[q]??1,be=le==="MuseumGlass",Z=le==="ClearGlass",te=z.material=new An;te.name=$.name,te.userData=D,te.ior=D.eta??1.5;let me=D.coatRough>=0;if(te.clearcoat=me?1:0,te.clearcoatRoughness=me?D.coatRough:0,te.specularIntensity=me?2*D.specLevel:1,D.sheenWeight&&(te.sheen=D.sheenWeight,te.sheenRoughness=D.sheenRoughness,te.sheenColor.setRGB(1,1,1)),D.gain&&$.map){te.map=$.map,te.color.fromArray(D.gain);let ie={Garnet:[.59,.67,.69],Parquet:le==="SatinFloor"?[.71,.91,1.13]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]};if(E.id==="nyc_living_room"){let Ae={velvet_nap:[[.7,.89,1.14],[.07,.115,.19],1.28],wool_felt:[[.68,.78,.89],[.31,.4,.5],1.42],upholstery_wool_tweed:[[.64,.74,.83],[.39,.47,.56],1.43],pillow_white_scandi:[[.96,.97,.99],[.55,.55,.55],1.43],pillow_dark_mcm:[[.92,.95,1],[.42,.42,.46],1.43],cotton_bands:[[.95,.98,1],[.56,.55,.51],1.43],linen_arcs:[[.88,.94,1],[.44,.47,.5],1.43],Stripe:[[.81,.88,.98],[.44,.49,.56],1.43]}[te.map.name];Ae&&(te.color.multiply(new Ve(...Ae[0])),te.sheenColor.fromArray(Ae[1]),te.ior=Ae[2])}let de=ie[te.map.name];de&&te.color.multiply(new Ve(...de)),D.bumpHeight&&(c||E.id==="nyc_living_room"&&(T.test($.map.name)||$.map.name==="Stripe")&&r.capabilities.maxTextures>=20)&&(te.bumpMap=$.map,te.bumpScale=D.bumpHeight)}$.emissive&&(te.emissive.copy($.emissive),te.emissiveMap=$.emissiveMap,te.emissiveIntensity=$.emissiveIntensity);for(let ie of Object.values(te))ie?.isTexture&&!O.has(ie)&&O.set(ie,ie.name==="vintage_globe_atlas"?"base":"detail");D.weave&&(te.defines.USE_UV="",te.transparent=!0,te.depthWrite=!1,z.castShadow=!1),be&&(z.userData.glass=!0,z.castShadow=!1,te.transparent=!0,te.depthWrite=!1,te.polygonOffset=!0,te.polygonOffsetFactor=te.polygonOffsetUnits=-1,te.opacity=.048),Z&&(z.userData.glass=!0,z.castShadow=!1,te.transparent=!0,te.depthWrite=!1,te.forceSinglePass=!0,te.opacity=Math.max(.075,1-D.transmissionWeight));let ye=N.find(ie=>ie.f.emitters.includes(D.sourceName||te.name));ye&&(te.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:4.2,fan_opal:3.2,lamp_task:3.3,sill_bulb:3.5}[te.name]??ye.f.glow??3,ye.bulbs.push(te),te.emissive.set(ye.f.color),te.name==="galleryOpal"&&te.emissive.setRGB(1,.79,.6)),te.side=D.sheet||D.weave||Z||be||le==="Evergreen"?Nt:gn,te.envMap=h[E.id].map,te.envMapIntensity=(E.reflection??1)*(le==="SatinFloor"?.36:te.map?.name==="Parquet"?.91:1),te.lightMap=Q;let Se=te.map?.name==="Tabriz",De=E.id==="nyc_living_room"&&te.map?.name==="upholstery_oatmeal_linen",V=/^(drawer|cabinet)/.test(q)?"openWood":ye||te.map?.name==="Garnet"?te.name:le==="Jacquard"||le==="Evergreen"?le:"";te.customProgramCacheKey=()=>De+"/"+Se+"/"+E.id+"/"+V+"/"+me+"/"+(D.weave??"")+"/"+!!D.modulated+"/"+ce+(te.uDynamicLift?"/lift":""),te.onBeforeCompile=ie=>{if(Object.assign(ie.uniforms,pe),ie.vertexShader=`varying vec3 worldAt;
`+ie.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),D.weave){let[de,Ae]=D.weave.map(_e=>_e.toFixed(7));ie.fragmentShader=ie.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${de},${Ae})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}ie.fragmentShader=ee+ie.fragmentShader.replace("#include <envmap_physical_pars_fragment>",em+P).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${De?"if(vMapUv.y < -15.) discard;":""}
                ${Se?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${D.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               ${ye&&/^(galleryOpal|SatinDiffuser|sconce_|fan_opal)/.test(te.name)?"diffuseColor.rgb=vec3(.78,.746,.698);":""}
               ${te.map?.name==="Garnet"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.24);":""}
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${te.name==='lamp_task'?'if(distance(worldAt,vec3(3.6813,1.6945,-6.7207))>.031)totalEmissiveRadiance=vec3(0.);':''}
               ${te.name==='sill_lamp_right'?'totalEmissiveRadiance*=.10+.74*smoothstep(.07,.51,diffuseColor.r);':''}
               ${te.name.startsWith('sconce_')?'totalEmissiveRadiance*=.54+.72*smoothstep(1.65,1.79,worldAt.y);finish=vec3(.78,0.,.08);':''}
               ${le==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",Ze.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>",`bool crown=${E.id==="nyc_living_room"?"true":"false"} && worldAt.x<-.42 && worldAt.x>-5.91 && worldAt.z<.83 && worldAt.z>-4.34 && worldAt.y>2.729 && worldAt.y<2.904 && (worldAt.x<-5.70||worldAt.x>-.60||worldAt.z>.637||worldAt.z< -2.715); bool plasterTop=worldAt.y>2.63 && abs(dot(normalize(vNormal),viewMatrix[1].xyz))>.97 && finish.g<.08; if(plasterTop||crown)finish=vec3(.96,0.,0.); float roughnessFactor=finish.r;`).replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",Ze.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",me?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",`daylightGI=decodeGI(dayGI);
               // Neutral paint charts have identical channels. Average the
               // dithered brightness with a coarser mip away from UV seams.
               float plasterBounce=0.;
               if((plasterTop || (diffuseColor.g>.39 && finish.g<.02 && finish.r>.41)) && daylightGI.g>.001){
                 vec3 low=textureLod(dayGI,vLightMapUv,2.30).rgb;
                 low*=16.*low;
                 float edge=abs(low.g-daylightGI.g)/daylightGI.g;
                 daylightGI=mix(low,daylightGI,smoothstep(.045,.19,edge));
               }
               if(daylightGI.r==daylightGI.g && daylightGI.g==daylightGI.b){
                 vec3 coarse=textureLod(dayGI,vLightMapUv,2.45).rgb;
                 float filtered=16.*coarse.g*coarse.g;
                 float edge=abs(daylightGI.g-filtered)/max(.004,daylightGI.g);
                 daylightGI=mix(vec3(filtered),daylightGI,smoothstep(.10,.26,edge));
                 // Light, matte, vertical paint only. Hall and Living share an atlas.
                 if(abs(dot(normal,viewMatrix[1].xyz))<.1 && diffuseColor.g>.46 && finish.r>.47 && finish.g<.01){
                   plasterBounce=${({nyc_living_room:"mix(1.28,1.,smoothstep(-.68,-.12,worldAt.x))",nyc_kitchen_dining:"1.",nyc_bedroom:".96",nyc_music_bedroom:".90",nyc_office:".73"})[E.id]};
                 }
               }
               lampGI=vec3(0.);${K}
`+J).replace("#include <normal_fragment_maps>",Ze.normal_fragment_maps.replace("normal = perturbNormalArb","if(highDetail || dot(vViewPosition,vViewPosition)<6.25)normal = perturbNormalArb")).replace("#include <lights_fragment_maps>",Ze.lights_fragment_maps.slice(Ze.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
               if(plasterTop||crown){reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=vec3(0.);}
               vec3 dayBounce=daylightGI;
               // Small cornice returns average to black in the low-resolution lamp mip.
               if(worldAt.y>2.65 && diffuseColor.g>.37 && finish.g<.03){
                 if(crown)lampGI=max(lampGI,power1*vec3(.102,.060,.031));
                 else if(worldAt.y>${({nyc_living_room:'2.924',nyc_bedroom:'2.69',nyc_music_bedroom:'2.85',nyc_office:'2.65',nyc_kitchen_dining:'3.1'})[E.id]})
                   lampGI=max(lampGI,power${E.id==="nyc_living_room"?0:1}*vec3(.145,.091,.047));
               }
               if(worldAt.y>2.924 && worldAt.y<3.098 && worldAt.x>-.24 && worldAt.x<4.72 && worldAt.z>-.97 && worldAt.z<4.76){
                 float relief=1.-.16*dot(normal,viewMatrix[1].xyz);
                 material.diffuseColor=mix(material.diffuseColor,vec3(.83,.774,.69),.79);
                 lampGI=mix(lampGI,clamp(lampGI,power0*vec3(.39,.245,.145),power0*vec3(.68,.46,.29)+vec3(.105))*relief,.83);
               }
               if(crown){
                 lampGI=max(lampGI,power1*vec3(.224,.133,.076));
                 material.diffuseColor=vec3(.79,.738,.654);
                 dayBounce=clamp(dayBounce,vec3(.068,.05,.035),vec3(.33,.26,.20));
                 lampGI=min(lampGI,vec3(.46,.28,.15));
                 reflectedLight.directDiffuse=vec3(0.);
               }
               ${we}
               // Apply near-constant-luma wood bounce after decoding, fading out by golden hour.
               dayBounce*=1.+plasterBounce*smoothstep(.43,.88,tint.g)*vec3(.111,-.019,-.154);
               vec3 bakedIrradiance=${ce.toFixed(4)}*${Le}*${B}*tint*dayBounce+lampGI;
               ${/^(drawer|cabinet)/.test(q)?'bakedIrradiance=max(bakedIrradiance,vec3(.55,.43,.33)*sqrt(tint)+vec3(.04,.025,.014));':''}
               bakedIrradiance=mix(bakedIrradiance,vec3(1.095,.998,.874)*dot(bakedIrradiance,vec3(.244,.68,.076)),neutralFill);
               ${le==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`),te.uDynamicLift&&(ie.uniforms.uDynamicLift=te.uDynamicLift,ie.uniforms.uInspect=te.uInspect,ie.fragmentShader=`uniform float uDynamicLift, uInspect;
`+ie.fragmentShader.replace("reflectedLight.directDiffuse=beforePoint;","reflectedLight.directDiffuse=mix(beforePoint,reflectedLight.directDiffuse,uDynamicLift);").replace("dot(daylightGI,vec3(.3333))","dot(mix(daylightGI,vec3(1.),uDynamicLift),vec3(.3333))").replace("vec3 bounce=lampGI*","vec3 bounce=(1.-uDynamicLift)*lampGI*").replace("bounce=(vec3(0.)","bounce=(1.-uDynamicLift)*(vec3(0.)").replace("reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;",`
              if(uDynamicLift>0.){
                vec3 live=getIBLIrradiance(geometryNormal)*RECIPROCAL_PI*reflection*${Le};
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
              reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;`))}}),j.traverse(z=>{z.userData.reflectionPanel&&e.registerPanel(z)}),s(O,E);if(extra)await packEvening();for(let z of O.keys())await new Promise(requestAnimationFrame),r.initTexture(z);L?.terminate()}let _=Object.values(x),R,S=Uh(t.time,t.day).auto,w=()=>ke.clamp(S*2.5,.15,1),A={living:.88,gallery:.53,kitchen:.48,music:.71,bedroom:1.1,office:.75,xmas:1.12};function I(E){let j=x[E],W=(j.override??(E==="xmas"?w():S))>=.1;j.override=W?0:A[E]}function U(E,j){if(E!==R){let L=Uh(E,t.day);R=E,S=L.auto,e.settings.gold.value=L.gold,y.value=L.neutralFill,p.value.copy(L.direction),m.value.copy(L.tint),g.position.copy(g.target.position).addScaledVector(L.direction,2*v),g.color.copy(L.sun),g.intensity=L.strength,i.background=L.sky,M.value.copy(L.tint).multiplyScalar(L.reflection),t.exterior?.update?.(E,L.direction,L.sky,L.tint),r.toneMappingExposure=L.exposure,r.shadowMap.needsUpdate=!0}let W=ke.smoothstep(E,.5,1);evening.value=W;updateStops(E);for(let L of _){let k=L.f.id,N=k==="xmas"?w():Math.min(k==="gallery"?.2:.26,S),autoValue=ke.lerp(k==="kitchen"?N*A[k]/.88:N,A[k],W),gain=.24+.76*ke.smoothstep(E,0,1),O=L.override==null?autoValue:L.override*gain;L.power.value=ke.damp(L.power.value,O,9,j),!O&&L.power.value<.005&&(L.power.value=0),L.point.intensity=L.power.value>.005?L.power.value*L.f.intensity:0;for(let X of L.bulbs)X.emissiveIntensity=L.power.value/(L.override==null?1:gain)*X.userData.ratedGlow}for(let L of b)L()}return{patch:C,update:U,toggle:I,fixtures:x}}var Nh=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],Zx=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],$x={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},AS=Nh.map(i=>i.name),co=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),nm=i=>Math.atan2(Math.sin(i),Math.cos(i));function im(i,e,t,n,r){let s=new Map;for(let g of Zx){let v;for(let[m,p,x]of g){s.has(m)||s.set(m,{id:m,x:p,z:x,edges:[]});let b=s.get(m);if(v){let y=$x[v.id+" "+m]||(v.id==="musicDoor"&&m==="music"?"musicDoor":void 0);v.edges.push({node:b,gate:y}),b.edges.push({node:v,gate:y})}v=b}}let a=[],o=0,c=0,l=0;function h(){a=[],o=c=l=0}function f(g){let v=Math.ceil(co(i,g)/.028);for(let m=1;m<=v;m++)if(!e({x:ke.lerp(i.x,g.x,m/v),z:ke.lerp(i.z,g.z,m/v)}))return!1;return!0}function u(g){h();let m=Array.from(s.values()).sort((x,b)=>co(i,x)-co(i,b)).find(f);if(!m)return!1;a.push({node:m});let p=g===void 0?[0,1,2,4,3,0]:[g];for(let x of p){let b=s.get(Nh[x].at),y=[{node:m,route:[]}],M=new Set([m]);for(let{node:C,route:_}of y){if(C===b){a.push(..._);for(let[R,S,w]of Nh[x].views)a.push({yaw:R,pitch:S,time:w});x===2&&a.push({node:s.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:b}),x===4&&a.push({node:s.get("officeTurn")},{node:s.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:s.get("officeTurn")},{node:b}),x===1&&a.push({node:s.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:b}),m=b;break}for(let R of C.edges)M.has(R.node)||(M.add(R.node),y.push({node:R.node,route:[..._,R]}))}}return!0}function d(g,v,m,p){let x=a[0],{node:b,gate:y}=x;if(!b){let w=nm(x.yaw-v);return v+=ke.clamp(w*(1-Math.exp(-2.4*g)),-1.65*g,1.65*g),m=ke.damp(m,x.pitch,3,g),Math.abs(w)<.5&&(c+=g),c>=x.time&&(c=0,a.shift()),[v,m]}let M=co(i,b);if(M<.007)return a.shift(),[v,m];let C=b.x-i.x,_=b.z-i.z,R=nm(Math.atan2(-C,-_)-v);if(v+=ke.clamp(R*(1-Math.exp(-4*g)),-2.15*g,2.15*g),m=ke.damp(m,-.125,3,g),y){let w=t.get(y);if(!w||w.p.rooms.some(A=>!r.has(A)))return[v,m];if(w.target||n(w.p),w.open<.965)return[v,m]}o=ke.damp(o,Math.max(0,Math.cos(R))*1.32,6,g);let S=Math.min(o*g,M);return p(C/M*S,_/M*S),S>.001&&co(i,b)>M-1e-4?l+=g:l=0,l>.5&&h(),[v,m]}return{start:u,update:d,cancel:h,get active(){return a.length>0}}}function rm(i,e){return lo(i[0],i[1],e)}function lo(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let[a,o]=t[r],[c,l]=t[s];o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function bi(i,e){for(let t of i.rooms)for(let n of t.walk)if(lo(e.x,e.z,n))return t;for(let t of i.props){if(!t.rooms||!lo(e.x,e.z,t.corridor))continue;let n=t.leaf[0]*(e.z-t.pivot[2])-t.leaf[1]*(e.x-t.pivot[0]),r;for(let o of i.rooms)o.id===t.rooms[1]&&(r=o.probe);let s=r&&t.leaf[0]*(r[2]-t.pivot[2])-t.leaf[1]*(r[0]-t.pivot[0]),a=t.rooms[n*s>0?1:0];for(let o of i.rooms)if(o.id===a)return o}for(let t of i.seats)if(Math.hypot(t.eye[0]-e.x,t.eye[2]-e.z)<.45){for(let n of i.rooms)if(n.id===t.room)return n}}function sm(i,e,t,n,r,s,a){let o=new H(...t.start),c=new Set,l=t.props.filter(Y=>Y.leaf),h=t.radius??.16,f=t.yaw??0,u=-.185,d=2,g=0,v=0,m=null,p=null,x=new H,b=new H,y={x:0,z:0,u:0,v:0,distance(Y){let{x:pe,z:ee,u:Me,v:Le}=this,B=ke.clamp(((Y.x-pe)*Me+(Y.z-ee)*Le)/(Me*Me+Le*Le),0,1);return Math.hypot(Y.x-pe-B*Me,Y.z-ee-B*Le)}};function M(Y,pe){let[ee,,Me]=Y.pivot,[Le,B]=Y.leaf,we=Y.angle*pe,K=Math.cos(we),ne=Math.sin(we),ue=Le*K+B*ne,Ne=B*K-Le*ne;return y.x=ee,y.z=Me,y.u=ue,y.v=Ne,y}function C(Y,pe=!1){let ee=!1;for(let Me of t.rooms){if(!ee&&a.has(Me.id)){for(let Le of Me.walk)if(lo(Y.x,Y.z,Le)){ee=!0;break}}if(Me.walkExclusions){for(let Le of Me.walkExclusions)if(Math.hypot(Y.x-Le[0],Y.z-Le[1])<Le[2]+h)return!1}}for(let Me of l)if(!ee&&n.has(Me.id)&&a.has(Me.rooms[0])&&a.has(Me.rooms[1])&&lo(Y.x,Y.z,Me.corridor)&&(ee=!0),pe){if(Math.hypot(Y.x-Me.pivot[0],Y.z-Me.pivot[2])<=Math.hypot(...Me.leaf)+h)return!1}else if(M(Me,n.get(Me.id)?.value??0).distance(Y)<=h)return!1;return ee}function _(Y,pe){return b.set(o.x+Y,o.y,o.z+pe),C(b)?(o.copy(b),!0):!1}function R(Y,pe){let ee=Math.ceil(Math.hypot(Y,pe)/(.4*h));if(ee){Y/=ee,pe/=ee;for(let Me=0;Me<ee;Me++)if(!(_(Y,pe)||Y&&_(Y,0)||pe&&_(0,pe)))for(let Le of l){let B=M(Le,n.get(Le.id)?.value??0),{u:we,v:K}=B,ne=(Y*we+pe*K)/(we*we+K*K);if(B.distance(o)<h*1.6&&_(we*ne,K*ne))break}}}let S="walk",w,A,I,U=!0,E=e.fov;function j(){e.fov=E=ke.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}j(),addEventListener("resize",j);function W(Y){I=null,E=ke.clamp(E+.035*Y,29,85)}let L=im(o,C,n,Y=>A(Y,!0),a);function k(Y,pe){(Y!==S||Y==="tour")&&(c.clear(),L.cancel(),S=Y,I=null,S!=="free"&&j(),w=S==="tour"?{index:pe}:null,S!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function N(){I=null,S==="tour"&&k("walk")}function O(Y){if(Y&&N(),p||(m&&(Y=null),!Y&&!m))return;let pe=new H(...(Y??m).exitPos);if(!C(pe,!0))throw Error("Seat exit intersects a wall or door sweep");let ee=Y??m;s(Y?ee.clip:ee.standClip,n.get(ee.id).group,ee),v=0,p={from:o.clone(),to:Y?new H(...Y.eye):pe,t:0,target:Y,yaw:f,pitch:u},m=Y??m}let X=1;function ae(Y,pe,ee=X){if(p)return;(Y||pe)&&N(),f-=Y*ee;let Me=S==="free"?1.45:1.25;u=ke.clamp(u-pe*ee,-Me,Me),m&&(f=ke.clamp(f,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{d=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",Y=>{if(document.pointerLockElement!==i)return;if(d>0){d--;return}let{movementX:pe,movementY:ee}=Y;!Number.isFinite(pe+ee)||Math.max(Math.abs(pe),Math.abs(ee))>120||ae(ke.clamp(pe,-60,60)*.0018,ke.clamp(ee,-60,60)*.0018)}),addEventListener("keydown",Y=>{Y.ctrlKey||Y.altKey||Y.metaKey||Y.code==="Space"&&Y.target.matches?.("input,button")||Y.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(Y.code)&&(Y.target.matches?.("input,select,[role=slider]")||(m?(Y.preventDefault(),Y.repeat||O(null)):Y.code!=="Space"&&S!=="free"&&(Y.preventDefault(),c.add(Y.code))))}),addEventListener("keyup",Y=>c.delete(Y.code)),addEventListener("blur",()=>c.clear());function Ee(Y,pe,ee,Me){let[Le,B]=Y.leaf,we=Math.hypot(Le,B);if(Y.id==="musicDoor"&&ee>pe&&pe<.01&&o.z>1.05&&o.z<1.71&&o.x>-5.65&&o.x<-4.9)return R(-Math.min(1.18*Me,Math.max(0,o.x+5.67)),ke.clamp(1.46-o.z,-Me,Me)),!1;if(Math.hypot(o.x-Y.pivot[0],o.z-Y.pivot[2])>we+h)return!0;let K=Math.ceil(Math.abs(ee-pe)*we*Math.abs(Y.angle)/.04);for(let ne=1;ne<=K;ne++)if(!(M(Y,ke.lerp(pe,ee,ne/K)).distance(o)>h)){if(ee>pe&&!m&&!p){let Ne=Math.sign(Y.angle)*Me*1.08/we,Te=n.get(Y.id);Te.value=pe;let Fe=o.x,Ke=o.z;R(B*Ne,-Le*Ne),Fe===o.x&&Ke===o.z&&R(Le*Math.abs(Ne),B*Math.abs(Ne)),Te.value=ee}return!1}return!0}let Re=(Y,pe)=>Number(c.has(Y)||c.has(pe));function ge(Y,pe){let ee=pe.x+Re("KeyD","ArrowRight")-Re("KeyA","ArrowLeft"),Me=pe.z+Re("KeyS","ArrowDown")-Re("KeyW","ArrowUp");if((ee||Me)&&N(),w&&!p&&(m?O(null):(L.start(w.index)||k("walk"),w=null)),I){let K=I;K.t=Math.min(1,K.t+Y/1.65);let ne=ke.smoothstep(K.t,0,1);o.lerpVectors(K.from,K.to,ne),f=K.yaw+K.delta*ne,u=ke.lerp(K.pitch,K.endPitch,ne),K.t===1&&(I=null)}else if(p){let K=p;K.t=Math.min(1,K.t+Y/.65);let ne=ke.smoothstep(K.t,0,1);if(o.lerpVectors(K.from,K.to,ne),u=ke.lerp(K.pitch,-.12,ne),K.target){let ue=K.target.yaw-K.yaw;f=K.yaw+Math.atan2(Math.sin(ue),Math.cos(ue))*ne}K.t===1&&(m=K.target,m&&(f=m.yaw),p=null)}else if(m)(ee||Me)&&O(null);else{let K=x.copy(o),ne=Y*1.28/Math.max(1,Math.hypot(ee,Me));if(L.active){let Fe=L.update(Y,f,u,R);f=Fe[0],u=Fe[1],L.active||k("walk")}else S==="walk"&&R((Math.cos(f)*ee+Math.sin(f)*Me)*ne,(Math.cos(f)*Me-Math.sin(f)*ee)*ne);let ue=K.distanceTo(o),Ne=Y?Math.min(1,ue/(1.28*Y)):0;g+=Math.PI*1.85*Ne*Y;let Te=bi(t,o);o.y=(Te?.floor??0)+t.eye,ue&&r(o,Te,ue),v=U?ke.damp(v,Ne,11,Y):0}let Le=Math.sin(g)*v;e.position.copy(o),e.position.x+=.005*Le*Math.cos(f),e.position.z-=.005*Le*Math.sin(f),e.position.y+=.015*v*Math.sin(2*g);let B=S==="free"&&!I&&!p?1-Math.exp(-12*Y):1,we=f-e.rotation.y;e.rotation.set(ke.lerp(e.rotation.x,u,B),e.rotation.y+Math.atan2(Math.sin(we),Math.cos(we))*B,.0035*Le,"YXZ"),e.fov!==E&&(e.fov=ke.damp(e.fov,E,12,Y),Math.abs(e.fov-E)<.001&&(e.fov=E),e.updateProjectionMatrix()),e.updateMatrixWorld()}function Q({position:Y,yaw:pe,pitch:ee}){let Me=new H(...Y),Le=o.distanceTo(Me),B=!m&&Le<2.6&&bi(t,o)===bi(t,Me);for(let K=.05;B&&K<Le;K+=.05)B=C(o.clone().lerp(Me,K/Le));let we=S;if(!B){G(Y,pe,ee),e.rotation.set(ee,pe,0,"YXZ"),we==="free"&&k("free");return}N(),c.clear(),v=0,I={from:o.clone(),to:Me,yaw:f,pitch:u,endPitch:ee,delta:Math.atan2(Math.sin(pe-f),Math.cos(pe-f)),t:0}}function G(Y,pe=0,ee=0){k("walk"),I=null,o.fromArray(Y),f=pe,u=ee,m=p=null,v=0,c.clear()}return{keys:c,turn:ae,zoom:W,viewpoint:Q,setFov(Y){E=Y},get fov(){return E},get bob(){return U},set bob(Y){U=Y,Y||(v=0)},get sensitivity(){return X},get standing(){return p?.target===null},set sensitivity(Y){X=Y},move:R,allowed:C,clearSwing:Ee,sit:O,update:ge,pos:o,place:G,get mode(){return S},get touring(){return S==="tour"},setMode:k,interrupt:N,onDoor(Y){A=Y},get pitch(){return u},get yaw(){return f},get seat(){return m},get moving(){return!!p}}}var om=new Uint16Array(32);for(let i=0;i<32;i++)for(let e=0;e<5;e++)om[i]|=(i>>e&1)<<3*e;var am=()=>new Promise(requestAnimationFrame);async function cm(i,e,t=i.geometry){let n=t.attributes.position,r=t.index;t.boundingBox||t.computeBoundingBox();let s=(r?.count??n.count)/3,a={mesh:i,box:t.boundingBox,ix:r?.array,pos:n,order:null,tree:null,count:s};if(s<96)return a;let o=new H,c=t.boundingBox.getSize(new H),l=t.boundingBox.min,h=new Uint16Array(s),f=new Uint32Array(32768),u=new Uint32Array(s),d=(v,m,p)=>om[Math.min(31,Math.max(0,(v/3-m)*32/(p||1)|0))];for(let v=0;v<s;v++){let m=v*3,p=r?r.getX(m):m,x=r?r.getX(m+1):m+1,b=r?r.getX(m+2):m+2,y=d(n.getX(p)+n.getX(x)+n.getX(b),l.x,c.x)|d(n.getY(p)+n.getY(x)+n.getY(b),l.y,c.y)<<1|d(n.getZ(p)+n.getZ(x)+n.getZ(b),l.z,c.z)<<2;h[v]=y,f[y]++,e&&!(v&2047)&&performance.now()>e.until&&(await am(),e.until=performance.now()+4)}for(let v=0,m=0;v<f.length;v++){let p=f[v];f[v]=m,m+=p}for(let v=0;v<s;v++)u[f[h[v]]++]=3*v;a.order=u;let g=[];for(let v=0;v<s;v+=32){let m=Math.min(v+32,s),p=new ut;for(let x=v;x<m;x++)for(let b=0;b<3;b++){let y=u[x]+b;p.expandByPoint(o.fromBufferAttribute(n,r?r.getX(y):y))}g.push({box:p,start:v,end:m,children:null}),e&&!(v&1023)&&performance.now()>e.until&&(await am(),e.until=performance.now()+4)}for(;g.length>1;){let v=[];for(let m=0;m<g.length;m+=8){let p=g.slice(m,m+8),x=new ut;for(let b of p)x.union(b.box);v.push({box:x,start:0,end:0,children:p})}g=v}return a.tree=g[0],a}function lm(i){let e=new wi,t=new je,n=new H,r=new H,s=new H,a=new H,o=new H,c={action:null,uv:new et,point:new H,distance:1/0},l,h,f;function u(p,x){let{mesh:b,pos:y,ix:M,order:C,action:_}=h;for(let R=p;R<x;R++){let S=C?C[R]:3*R,w=M?M[S]:S,A=M?M[S+1]:S+1,I=M?M[S+2]:S+2;if(n.fromBufferAttribute(y,w),r.fromBufferAttribute(y,A),s.fromBufferAttribute(y,I),!e.intersectTriangle(n,r,s,b.material.side===gn,a))continue;let U=e.origin.distanceTo(a);if(!(U>=l)){if(f)return!0;if(l=c.distance=U,c.action=_,c.point.copy(a).applyMatrix4(b.matrixWorld),_.kind==="screen"){let E=b.geometry.attributes.uv;Mi.getBarycoord(a,n,r,s,o),c.uv.set(E.getX(w)*o.x+E.getX(A)*o.y+E.getX(I)*o.z,E.getY(w)*o.x+E.getY(A)*o.y+E.getY(I)*o.z)}}}return!1}function d(p){if(!e.intersectsBox(p.box))return!1;if(!p.children)return u(p.start,p.end);for(let x=0;x<p.children.length;x++)if(d(p.children[x]))return!0;return!1}let g=new ut;function v(p){for(let x=0;x<p.length;){if(g.min.fromArray(p,x),g.max.fromArray(p,x+3),!e.intersectsBox(g)){x=p[x+8];continue}if(p[x+6]>=0&&u(p[x+6],p[x+7]))return!0;x+=9}return!1}function m(p){for(let x=0;x<p.length;x++){h=p[x];let b=h.mesh;if(h.high?.pos===b.geometry.attributes.position&&(h=h.high),!(!b.visible&&!b.userData.restHidden)&&(h.action&&b.updateWorldMatrix(!0,!1),e.copy(i.ray).applyMatrix4(t.copy(b.matrixWorld).invert()),!!e.intersectsBox(h.box)&&(h.nodes?v(h.nodes):h.tree?d(h.tree):u(0,h.count))))return!0}return!1}return(p,x)=>{if(l=i.far,c.action=null,f=!1,m(p),!!c.action){f=!0,l-=.001;for(let b=0;b<x.length;b++){let y=x[b];if(i.ray.intersectsBox(y.bounds)&&m(y.fixed))return}return c}}}function um(i,e,t,n,r,s,a,o,c,l){let h=new Hr;h.far=n.reach??3;let f=[],u=[],d=lm(h),g=new et,v=new H,m=new H,p=new H,x=[0,1,0],b=new WeakMap,y=!1,M,C;async function _(L,k){y=!1;let N=[];k.traverse(Re=>{Re.isMesh&&!Re.userData.exterior&&!Re.userData.glass&&N.push(Re)});for(let Re of[...n.props,...n.seats]){if(Re.room!==L)continue;let ge=new mn;ge.position.fromArray(Re.pivot??Re.eye),e.add(ge);let Q=[];if(e.traverse(Y=>{Y.userData.part===Re.id&&Q.push(Y)}),!Q.length)throw Error("Missing part "+Re.id);for(let Y of Q)ge.attach(Y);ge.userData.action=Re;let G=Re.defaultOpen?1:0;G&&(ge.rotation.y=Re.angle),r.set(Re.id,{group:ge,p:Re,value:G,velocity:0,target:G,open:G})}e.updateMatrixWorld();let O=[],X=new ut,ae=new ut,Ee={until:performance.now()+4};for(let Re of N){let ge=Re;for(;ge&&!ge.userData.action;)ge=ge.parent;let Q=await cm(Re,Ee);if(b.set(Re,Q),ge){let G=Q.action=ge.userData.action;if(f.push(Q),!G.pickResult){let Y=G.rooms?G.id.replace("Door"," door"):G.label?.toLowerCase();Object.defineProperty(G,"pickResult",{value:{...G,openLabel:"Open "+Y,closeLabel:"Close "+Y}})}}else O.push(Q),X.union(ae.copy(Q.box).applyMatrix4(Re.matrixWorld));performance.now()>Ee.until&&(await new Promise(requestAnimationFrame),Ee.until=performance.now()+4)}u.push({fixed:O,bounds:X}),y=!1}function R(L,k){for(let N=0;N<L.length;N++){let O=b.get(L[N]),X=k[N];O&&(O.high={mesh:L[N],action:O.action,box:X.boundingBox,ix:X.index.array,pos:X.attributes.position,count:X.index.count/3,...X.userData.pick})}}function S(){y=!1,A=-1/0}function w(L=innerWidth/2,k=innerHeight/2){if(h.setFromCamera(g.set(L/innerWidth*2-1,1-k/innerHeight*2),t),y&&v.equals(h.ray.origin)&&m.equals(h.ray.direction))return M;y=!0,v.copy(h.ray.origin),m.copy(h.ray.direction);let N=d(f,u);if(!N)return M=void 0;let O=N.action,X=O.pickResult;if(X.kind==="egg"&&(X.label=n.eggs.prompt(X.id)),X.kind==="screen"&&(X.uv=N.uv),X.kind==="piano"&&(X.hit=N.point),X.rooms||X.kind==="cabinet"||X.kind==="drawer"){let ae=X.rooms&&(!c.has(X.rooms[0])||!c.has(X.rooms[1]));X.label=ae?"Opening soon\u2026":r.get(X.id).target?X.closeLabel:X.openLabel}return M=X}let A=-1/0,I;function U(L,k){let N=performance.now();return N-A>=50&&(A=N,I=w(L,k)),I}function E(L,k=!1,N=!1){if(!L)return;if(k||a.interrupt(),y=!1,L.kind==="egg")return n.eggs.activate(L.id,N);if(L.kind==="screen")return l.interact(L.id,L.uv);if(L.kind==="piano"){let[X,ae]=L.keyRange,Ee=60;if(L.hit&&L.hit.y<.79&&L.hit.y>.62){let Re=ke.clamp((L.hit.z-X)/(ae-X)*52,0,51.99),ge=Math.floor(Re);if(Ee=21+12*Math.floor(ge/7)+[0,2,3,5,7,8,10][ge%7],L.hit.y>.694){let Q=Math.round(Re),G=[0,2,3,5,7,8,10][(Q+6)%7];Q>0&&Q<52&&![2,7].includes(G)&&(Ee=22+12*Math.floor((Q-1)/7)+G)}}C?C(Ee):o.piano(Ee,.8);return}let O=r.get(L.id);if(L.eye)return a.sit(L);if(!L.rooms?.some(X=>!c.has(X))){if(L.kind==="player")return o.onMusicControl("toggle");L.fixture?s.toggle(L.fixture):O.target=1-O.target,o.onInteract(!O.target&&L.closeClip?L.closeClip:L.clip,O.group,L)}}function j(L){let k=!1,N=!1;for(let O of r.values()){let{p:X,group:ae}=O;if(X.eye||X.kind==="player"&&!X.speed)continue;X.kind==="player"&&(O.target=Number(o.musicState().playing));let Ee=O.value;if(X.fixture&&(O.target=s.fixtures[X.fixture].power.value),X.kind==="motor"||X.kind==="player")O.velocity=ke.damp(O.velocity,O.target*X.speed,O.target?3:1.5,L),Math.abs(O.velocity)<.001&&!O.target&&(O.velocity=0),O.value+=O.velocity*L,X.kind==="motor"&&o.motor(X,ae,Math.abs(O.velocity/X.speed));else{let Re=X.frequency??9,ge=Math.exp(-Re*L),Q=O.value-O.target,G=O.velocity+Re*Q;O.value=ke.clamp(O.target+(Q+G*L)*ge,0,1),O.velocity=(O.velocity-Re*G*L)*ge,Math.abs(O.value-O.target)+Math.abs(O.velocity)<1e-4&&(O.value=O.target,O.velocity=0),X.rooms&&!a.clearSwing(X,Ee,O.value,L)&&(O.value=Ee,O.velocity=0,O.target||(O.target=1)),O.open=Math.sin(Math.min(Math.PI/2,Math.abs(O.value*(X.angle??Math.PI/2))))}Math.abs(Ee-O.value)<1e-7||(k=!0,(X.rooms||X.kind==="drawer"||X.kind==="cabinet")&&(N=!0),X.rooms&&o.onDoorAngle(X.id,X.angle*O.value),X.displacement?ae.position.fromArray(X.pivot).addScaledVector(p.fromArray(X.displacement),O.value):ae.setRotationFromAxisAngle(p.fromArray(X.axis??x),O.value*(X.angle??1)),!O.velocity&&Ee!==O.target&&o.onInteract(X.stopClip,ae,X))}return k&&(y=!1),N}a.onDoor(E),i.addEventListener("wheel",L=>{a.mode==="free"&&(L.preventDefault(),a.zoom(L.deltaY))},{passive:!1});let W;return i.addEventListener("pointerdown",L=>{if(!(L.pointerType!=="mouse"||L.button!==0)){if(a.interrupt(),document.pointerLockElement===i){let k=w();if(k?.kind!=="egg")return E(k);W={locked:k,time:L.timeStamp};return}W={time:L.timeStamp,x:L.clientX,y:L.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(L.pointerId)}}),i.addEventListener("pointermove",L=>{if(!W||W.locked)return;let k=L.clientX-W.x,N=L.clientY-W.y;!W.moved&&Math.hypot(k,N)<5||(W.moved=!0,a.turn(k-W.dx,N-W.dy,.0028*a.fov/60),W.dx=k,W.dy=N)}),i.addEventListener("pointerup",L=>{if(!W||L.pointerType!=="mouse"||L.button!==0)return;let k=L.timeStamp-W.time>=460;if(W.locked){let X=W.locked;return W=null,E(X,!1,k)}let N=!W.moved&&Math.hypot(L.clientX-W.x,L.clientY-W.y)<5;if(W=null,!N)return;let O=w(L.clientX,L.clientY);O?E(O,!1,k):a.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{W=null}),i.addEventListener("pointercancel",()=>{W=null}),document.addEventListener("pointerlockchange",()=>{W=null}),{register:_,indexHigh:R,invalidateMotion(){y=!1},invalidatePick:S,activate:E,pick:w,hover:U,update:j,onPiano(L){C=L}}}function Qx(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let r=n.shift(),s=t.get(r);for(let{p:a,open:o}of i.values()){if(!a.rooms?.includes(r))continue;let c=a.rooms.find(u=>u!==r),l=s.hops+1,h=l===1?o:.2*(s.through+o)+.6*s.through*o,f=l===1?.3+.38*o:(.18+.24*h)*.6**(l-2);f>(t.get(c)?.gain??0)&&(t.set(c,{gain:f,through:h,hops:l}),n.push(c))}}return t}function hm(i,e,t){let{clips:n,ir:r,stride:s,player:a,playlist:o}=i.audio,c=i.props.find(re=>re.kind==="piano"),l=i.props.find(re=>re.id==="vinyl"),h={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},f=.8,u=.72,d=1,g=i.audio.ambience?.accents,v=[],m=[],p,x,b,y=0,M=new Map,C=new Map,_=new Set,R=new Map,S=[],w=[],A=new H(...i.start),I,U,E,j,W,L,k,N,O,X,ae,Ee=bi(i,A).irSends,Re=0,ge=!1,Q=0,G=i.time,Y=i.audio.musicVolume,pe=0,ee=!1,Me=0,Le=0,B,we;function K(){for(;Re<(t?2:4)&&S.length;){let{url:re,request:Ce,buf:Ie,resolve:Pe,reject:Xe}=S.shift();if(M.get(re)!==Ce){Pe();continue}Re++,new Promise((it,ot)=>U.decodeAudioData(Ie.slice(0),it,ot)).then(Pe,Xe).finally(()=>{Re--,K()})}}function ne(re,Ce=!0){if(!M.has(re)){let Ie=fetch(re).then(Pe=>{if(!Pe.ok)throw Error(Pe.statusText);return Pe.arrayBuffer()}).then(Pe=>new Promise((Xe,it)=>{let ot={url:re,request:Ie,buf:Pe,resolve:Xe,reject:it};Ce?S.unshift(ot):S.push(ot),K()})).catch(Pe=>{M.get(re)===Ie&&(w.push(re+": "+Pe),M.delete(re))});M.set(re,Ie)}return M.get(re)}function ue(){!document.hidden&&["suspended","interrupted"].includes(U.state)&&U.resume().catch(()=>{})}
// Prepare desktop audio while loading. Resume and connect only on a user gesture.
if(!t && window.AudioContext)try{
  U=new AudioContext({latencyHint:"interactive"});
  U.suspend().catch(()=>{});
}catch{}
function Ne(re){if(!re.target.closest?.("#scenesBtn, #sceneSwitcher")){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!N&&["touchstart","touchend","click"].includes(re.type))try{N=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),N.setAttribute("playsinline",""),N.play()?.catch(()=>{N=null})}catch{}if(!E||U?.state!=="running")try{let it=function(){for(let ot of Xe.splice(0,4))ne(ot,!1);Xe.length&&requestAnimationFrame(it)},Ce=window.AudioContext||window.webkitAudioContext;U??=new Ce({latencyHint:"interactive"}),U.resume().catch(()=>{});let Ie=U.createBufferSource();if(Ie.buffer=U.createBuffer(1,1,U.sampleRate),Ie.connect(U.destination),Ie.start(),E)return;U.addEventListener("statechange",ue),document.addEventListener("visibilitychange",ue),E=U.createGain(),E.gain.value=ge?0:u,p=U.createGain(),p.gain.value=d,p.connect(E),j=U.createAnalyser(),E.connect(j).connect(U.destination),W=U.createConvolver(),W.connect(E),L=U.createBiquadFilter(),L.type="lowpass",L.frequency.value=4500,L.connect(W),k=U.createDelay(.1),k.delayTime.value=.018;let Pe=U.createBiquadFilter();Pe.type="highshelf",Pe.frequency.value=3800,Pe.gain.value=-3,I=U.createConvolver(),k.connect(Pe).connect(I).connect(E),ne(r).then(ot=>{ot&&(W.buffer=ot)});let Xe=Object.values(n).flat();requestAnimationFrame(()=>{T(),requestAnimationFrame(it)})}catch(Ce){w.push(String(Ce))}}}for(let re of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(re,Ne,{capture:!0,passive:!0});let Te=new H,Fe=new H,Ke=new H;function he(re,Ce=!1){let{group:Ie,anchor:Pe,pan:Xe,lp:it,hp:ot,level:Dt,foot:Ot,key:rn,send:We}=re,mt=Ie?Ie.localToWorld(Te.copy(Pe)):Pe,lt=Ot?X:re.room??bi(i,mt)?.id;O??=Qx(e,X);let{gain:_t,through:Gt,hops:ln}=O.get(lt)??{gain:.12,through:0,hops:2},oi=A.distanceTo(mt),Ct=ke.clamp((oi-1)/4.5,0,1),sn=U.currentTime;Xe.positionX.value=mt.x,Xe.positionY.value=mt.y,Xe.positionZ.value=mt.z;let $t=ln===0?18e3-6e3*Ct:ln===1?900+3300*Gt:520+1080*Gt,cs=ln===0?32+38*Ct:ln===1?65+10*Ct+10*(1-Gt):105+10*Ct+15*(1-Gt),F=_t*re.volume;if(re.piano&&($t=Math.min($t,re.cutoff),ln||(cs=20)),re.platter&&($t=Math.min($t,670)),re.window&&($t=ln?420+240*Gt:1050-300*Ct,re.trim.gain.setTargetAtTime(rn==="exterior_day"?1-G:G,sn,.15)),re.detail&&(F*=1-ke.smoothstep(oi,.6,2.5)),re.music){ln?ln===1&&($t=1050+7150*Gt):($t=18e3,cs=22);let se=.105+.055*Ct+.06*(1-_t);We.gain.setTargetAtTime(se,sn,.08)}Ce&&!re.window&&!re.music&&!re.detail&&(Ot||(it.frequency.value=$t),ot.frequency.value=cs,Dt.gain.value=F),Ot||it.frequency.setTargetAtTime($t,sn,.08),ot.frequency.setTargetAtTime(cs,sn,.08),Dt.gain.setTargetAtTime(F,sn,re.window?.15:re.detail?.045:.08)}async function P(re,Ce,Ie,Pe={}){if(!E)return;let{loop:Xe=!1,foot:it=!1,volume:ot=.5}=Pe,Dt=Pe.music?[o[pe].url]:Pe.piano?[Pe.sample.url]:n[re];if(!Dt?.length)return;let Ot=Math.floor(Math.random()*Dt.length);C.get(re)===Ot&&(Ot=(Ot+1)%Dt.length),C.set(re,Ot);let rn=Pe.buffer??await ne(Dt[Ot]);if(!rn||Pe.id!=null&&Pe.id!==Me)return;let We=U.createBufferSource(),mt=U.createBiquadFilter(),lt=U.createBiquadFilter(),_t=U.createPanner(),Gt=U.createGain(),ln=U.createGain();We.buffer=rn,We.loop=Xe,Pe.piano&&(We.playbackRate.value=Pe.rate),Pe.platter&&(We.playbackRate.value=.18,We.playbackRate.setTargetAtTime(.47,U.currentTime,.18)),it&&(We.playbackRate.value=.96+.08*Math.random()),mt.type="lowpass",mt.frequency.value=Pe.window?1050:it?re==="rug"?170:re==="tile"?470:220:18e3,mt.Q.value=it?.6:.707,lt.type="highpass",lt.frequency.value=32,_t.panningModel="HRTF",_t.distanceModel="inverse",_t.refDistance=Pe.detail?.35:1.1,_t.rolloffFactor=Pe.music?.62:1.3;let oi=!Pe.window&&!Pe.detail&&!Pe.music&&!Pe.piano;ln.gain.value=oi?Ee[it?0:1]:Pe.detail?.04:Pe.piano?.17:.105,Gt.gain.value=Xe||Pe.music?0:ot;let Ct=U.createGain();if(Ct.gain.value=Pe.window?0:Pe.music?Y/f:1,Pe.piano){let $t=U.createBiquadFilter();$t.type="peaking",$t.frequency.value=235,$t.Q.value=.76,$t.gain.value=1.65,We.connect($t).connect(Ct)}else We.connect(Ct);Ct.connect(lt).connect(mt).connect(Gt).connect(_t),_t.connect(Pe.window?p:E),Pe.window||_t.connect(ln).connect(oi?L:Pe.music?k:W);let sn={...Pe,contact:oi,trim:Ct,source:We,pan:_t,lp:mt,hp:lt,level:Gt,group:Ce,anchor:Ie,foot:it,volume:ot,key:re,send:ln,started:U.currentTime};return he(sn,!0),_.add(sn),We.onended=()=>{_.delete(sn),_t.disconnect(),ln.disconnect(),B===sn&&(B=null,D("next"))},We.start(0,(Pe.offset??0)%rn.duration),sn}async function T(){if(g)for(let Xe of n[g.clip])ne(Xe).then(it=>{it&&m.push(it)});let re=0;for(let Xe of i.rooms)for(let it of Xe.windows){let ot=new H(...it.center),Dt={loop:!0,window:!0,volume:.105,room:Xe.id,offset:re++*3.71};P("exterior_day",null,ot,Dt).then(Ot=>{Ot&&g&&v.push(Ot.hp)}),P("exterior_night",null,ot,Dt)}let Ce=await ne(n.room_tone[0]);if(!Ce)return;let Ie=U.createGain(),Pe=U.createBufferSource();Ie.gain.value=0,Pe.buffer=Ce,Pe.loop=!0,Pe.connect(Ie).connect(p),Pe.start(),Ie.gain.setTargetAtTime(.032,U.currentTime,.15)}function J(){return 1-ke.smoothstep(G,g.fadeStart,g.fadeEnd)}function z(){if(!v.length||!m.length||!J())return;let re=U.currentTime;if(b??=re+9+Math.random()*9,re<b||x)return;b=null;let Ce=U.createBufferSource();Ce.buffer=m[y++%m.length],x=U.createGain(),x.gain.value=J(),Ce.connect(x).connect(v[Math.floor(Math.random()*v.length)]),Ce.onended=()=>{x.disconnect(),x=null},Ce.start()}function $(re){re&&(_.delete(re),re.platter&&re.source.playbackRate.setTargetAtTime(.1,U.currentTime,.22),re.level.gain.setTargetAtTime(0,U.currentTime,re.platter?.135:.025),re.source.stop(U.currentTime+(re.platter?.81:.15)))}async function D(re){if(!E||!o.length)return;let Ce=++Me;if(re==="toggle"?(ee=!ee,B&&(Le=U.currentTime-B.started+B.offset)):(M.delete(o[pe].url),pe=Number.isInteger(re)?re:(pe+(re==="next"?1:-1)+o.length)%o.length,ee=!0,Le=0),$(B),$(we),B=we=null,!ee)return;I.buffer||ne(i.audio.musicIR).then(ot=>{ot&&!I.buffer&&(I.buffer=ot)});let Ie=new H(...a.position),Pe=await P("music",null,Ie,{id:Ce,music:!0,offset:Le,volume:.68,room:a.room});if(Me!==Ce||(B=Pe,ee=!!Pe,!ee))return;let Xe=l?new H(...l.pivot):Ie,it=await P(a.motor,null,Xe,{id:Ce,detail:!0,platter:!0,loop:!0,volume:.022,room:a.room});Me===Ce&&(we=it)}function le(re){Y=ke.clamp(re,0,1),B?.trim.gain.setTargetAtTime(Y/f,U.currentTime,.04)}function q(re){d=ke.clamp(re,0,1),p?.gain.setTargetAtTime(d,U.currentTime,.04)}function ce(re){u=ke.clamp(re,0,1),ge||E?.gain.setTargetAtTime(u,U.currentTime,.025)}function be(){return ge=!ge,E?.gain.setTargetAtTime(ge?0:u,U.currentTime,.025),ge}function Z(re,Ce,Ie){if(Q+=Ie,Q<s||!Ce)return;Q%=s;let Xe=Ce.zones?.find(it=>rm([re.x,re.z],it.polygon))?.surface??Ce.surface;P(Xe,null,new H(re.x,(Ce.floor??0)+.04,re.z),{foot:!0,volume:Xe==="rug"?.112:.158})}function te(re,Ce,Ie){if(!re)return;let Pe=Ie.eye?[0,-.61,0]:Ie.kind==="cabinet"?[.21,.21,0]:[0,0,0];return P(re,Ce,new H(...Ie.anchor??Pe),{room:Ie.room,volume:h[re]})}let me=!1;function ye(){if(!(me||!E||U.state!=="running")){me=!0;for(let{midi:re,url:Ce}of i.audio.piano)(re===48||re>=57&&re<=84)&&ne(Ce,!1)}}function Se(re,Ce=!1){if(!re||!_.has(re))return;let Ie=U.currentTime,Pe=re.trim.gain,Xe=Ce?Ie:Math.max(Ie,re.started+.085);if(Pe.cancelScheduledValues(Ie),Pe.setValueAtTime(Pe.value,Ie),Ce)_.delete(re),Pe.linearRampToValueAtTime(0,Ie+.04),re.source.stop(Ie+.041);else{let it=re.midi>=89?.48:ke.lerp(.24,.09,(re.midi-21)/87);Pe.setTargetAtTime(0,Xe,it),re.source.stop(Xe+it*8)}}async function De(re,Ce=.8,Ie=!1){if(!E||!c||!Number.isFinite(re)||!(Ce>0))return;re=ke.clamp(Math.round(re),21,108),Ce=Math.min(1,Ce);let Pe=i.audio.piano[Math.round((re-21)/3)];i.eggs?.highlight(re);let Xe=ne(Pe.url);ye();let it=await Xe;if(!it)return;let ot=[..._].filter(rn=>rn.piano);ot.length>=16&&Se(ot[0],!0);let Dt=new H(...c.pivot);Dt.z=ke.lerp(...c.keyRange,(re-21)/87);let Ot=await P("piano",null,Dt,{piano:!0,buffer:it,room:c.room,sample:Pe,midi:re,rate:2**((re-Pe.midi)/12),cutoff:ke.lerp(1800,14e3,Ce**1.5),volume:.89*Ce**1.3});return Ie||setTimeout(()=>Se(Ot),1150),Ot}function V(re,Ce,Ie){if(!re.loop||!E)return;!R.has(re.id)&&Ie>.01&&(R.set(re.id,null),P(re.loop,Ce,new H(...re.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:re.room}).then(Xe=>R.set(re.id,Xe)));let Pe=R.get(re.id);Pe&&(Pe.source.playbackRate.setTargetAtTime(.4+.6*Ie,U.currentTime,.07),Pe.volume=Ie*.45,Ie===0&&($(Pe),R.delete(re.id)))}function ie(re,Ce){O=null}function de(re){if(G=re,g&&!J()&&(b=null),x){let Ce=x.gain;Ce.cancelScheduledValues(U.currentTime),Ce.setValueAtTime(Ce.value,U.currentTime),Ce.linearRampToValueAtTime(J(),U.currentTime+.04)}}function Ae(re){A.copy(re.position);let Ce=bi(i,A),Ie=Ce?.id??X;if(Ce&&Ie!==X){Ee=Ce.irSends;for(let Xe of _)Xe.contact&&Xe.send.gain.setTargetAtTime(Ee[Xe.foot?0:1],U.currentTime,.08)}if((Ie!==X||e.size!==ae)&&(X=Ie,ae=e.size,O=null),!E)return;!me&&X===c?.room&&ye(),g&&z(),re.getWorldDirection(Fe),Ke.copy(re.up).applyQuaternion(re.quaternion);let Pe=U.listener;Pe.positionX.value=A.x,Pe.positionY.value=A.y,Pe.positionZ.value=A.z,Pe.forwardX.value=Fe.x,Pe.forwardY.value=Fe.y,Pe.forwardZ.value=Fe.z,Pe.upX.value=Ke.x,Pe.upY.value=Ke.y,Pe.upZ.value=Ke.z;for(let Xe of _)he(Xe)}let _e;function fe(){return(!_e||pe!==_e.track||ee!==_e.playing||u!==_e.volume||Y!==_e.musicVolume||d!==_e.ambienceVolume||ge!==_e.muted)&&(_e={track:pe,playing:ee,volume:u,musicVolume:Y,ambienceVolume:d,muted:ge}),_e}function Ue(){let re=new Float32Array(j?.fftSize??1);return j?.getFloatTimeDomainData(re),{...fe(),musicGain:B?.trim.gain.value??0,irLoaded:!!W?.buffer,errors:w,context:U?.state??"inactive",masterGain:E?.gain.value??(ge?0:u),rms:Math.sqrt(re.reduce((Ce,Ie)=>Ce+Ie*Ie,0)/re.length),voices:[..._].map(Ce=>({low:Ce.lp.frequency.value,high:Ce.hp.frequency.value,position:["X","Y","Z"].map(Ie=>Ce.pan["position"+Ie].value),gain:Ce.level.gain.value*(Ce.window?Ce.trim.gain.value:1),send:Ce.window?0:Ce.send.gain.value,foot:Ce.foot,key:Ce.key,...Ce.piano&&{midi:Ce.midi,sample:Ce.sample.url,rate:Ce.source.playbackRate.value}}))}}return{masterNode:()=>E,getAnalyser:()=>j,onMute:be,onInteract:te,motor:V,onStep:Z,onTimeChange:de,onDoorAngle:ie,setVolume:ce,setAmbienceVolume:q,onMusicVolume:le,onMusicControl:D,musicState:fe,update:Ae,state:Ue,play:P,piano:De,dampNote:Se}}function fm(i,e,t,n){let r=i("keysPad"),s=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],a="AWSEDFTGYHUJK",o=[],c=60,l=p=>s[p%12]+(Math.floor(p/12)-1),h=new Map;function f(p){h.get(p)?.then(e.dampNote),h.delete(p)}function u(){for(let p of h.keys())f(p)}addEventListener("blur",u),addEventListener("keyup",p=>f(p.code));function d(){u(),r.hidden=!0,document.body.classList.remove("piano")}function g(p){c=Math.max(24,Math.min(96,p)),i("note").value=l(c),o.forEach((x,b)=>x.setAttribute("aria-label",l(c+b)))}function v(p,x){r.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),r.hidden=!1,g(12*Math.floor(p/12))),i("note").value=l(p);let b=e.piano(p,.8,x!=null);x!=null&&h.set(x,b),n.notifyPianoNote(p,.8);let y=o[p-c];y&&(y.classList.add("pressed"),clearTimeout(y.timer),y.timer=setTimeout(()=>y.classList.remove("pressed"),170))}let m=0;for(let[p,x]of[...a].entries()){let b=document.createElement("button");b.innerHTML="<span>"+x+"</span>",s[p%12].includes("\u266F")?(b.className="sharp",b.style.left=100*m/8+"%"):m++,b.onpointerdown=y=>{y.preventDefault(),b.setPointerCapture(y.pointerId),v(c+p,y.pointerId)},b.onlostpointercapture=y=>f(y.pointerId),b.onclick=y=>{!y.detail&&!y.pointerType&&v(c+p)},i("octave").append(b),o.push(b)}return i("up").onclick=()=>g(c+12),i("down").onclick=()=>g(c-12),i("closePiano").onclick=d,addEventListener("keydown",p=>{if(document.querySelector("dialog[open]")||r.hidden||p.altKey||p.ctrlKey||p.metaKey)return;if(p.code==="Escape")return p.preventDefault(),d();if(!p.code.startsWith("Key"))return;let x=a.indexOf(p.code.slice(3));x<0||(p.preventDefault(),p.repeat||v(c+x,p.code))},!0),{play:v,hide:d}}var He=i=>document.getElementById(i),ra=(i,e)=>He(i).setAttribute("aria-pressed",e);function uo(i,e){let t=He(i);t.hidden!==e&&(t.hidden=e)}function kh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,He(i).append(n),n}var dm;function sa(i){let e=He("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(dm),dm=setTimeout(()=>e.hidden=!0,1500)}function ey(i,e){let t=Array.from(document.querySelectorAll("#time button"),p=>p.title);t.forEach((p,x)=>kh("moods",p,()=>c(x)));let n=He("scrub"),r=document.querySelectorAll("#moods button,#time button"),s=document.createElement("input");Object.assign(s,{type:"range",min:0,max:1,step:.001,value:i});let a,o;function c(p){e(),o={from:+s.value,to:p/2,elapsed:0}}function l(p){let x=(o?.to??+s.value)*2,b=((p>0?Math.floor(x):Math.ceil(x))+p+3)%3;c(b),sa(t[b])}function h(p){o=null,e(),s.value=p}function f(p){if(o){o.elapsed+=p;let x=Math.min(1,o.elapsed/.65);s.value=o.from+(o.to-o.from)*x*x*(3-2*x),x===1&&(o=null)}m()}let u=He("time"),d=Array.from(u.querySelectorAll("button")),g=null;d.forEach((p,x)=>{p.onclick=b=>{b.detail||c(x)}});let v=p=>{let x=He("rail").getBoundingClientRect();h(Math.max(0,Math.min(1,(p.clientX-x.left)/x.width)))};u.onpointerdown=p=>{if(g||p.button!==0)return;let x=d.indexOf(p.target.closest("button"));g={id:p.pointerId,x:p.clientX,stop:x},u.setPointerCapture(p.pointerId),x<0&&v(p)},u.onpointermove=p=>{g?.id===p.pointerId&&(g.stop>=0&&Math.abs(p.clientX-g.x)<5||(g.stop=-1,v(p)))},u.onpointerup=p=>{g?.id===p.pointerId&&(g.stop>=0?c(g.stop):v(p),g=null)},u.onpointercancel=u.onlostpointercapture=p=>{g?.id===p.pointerId&&(g=null)},n.onkeydown=p=>{let x={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[p.key];x&&(p.preventDefault(),p.stopPropagation(),h(Math.max(0,Math.min(1,+s.value+x))))};function m(){a!==s.value&&(a=s.value,n.setAttribute("aria-valuenow",a),He("thumb").style.setProperty("--position",a*100+"%"),r.forEach((p,x)=>p.setAttribute("aria-pressed",Math.abs(+a-x%3/2)<.01)))}return m(),{slider:s,update:f,step:l,set:h}}function pm(i,e,t,n){let r=e.isTouchDevice;document.body.classList.toggle("touch",r),He("touch").hidden=!r,He("keys").hidden=r;let s=He("settings"),a={},o=ey(i.time,()=>{for(let ge of Object.values(a))ge.override=null}),c=He("playlist"),l=He("musicTrack"),h=t.musicState(),f=[0,0],u,d,g,v;function m(ge){c.inert=!ge,He("playlistToggle").setAttribute("aria-expanded",ge),ge&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}He("playlistToggle").onclick=()=>m(c.inert),document.addEventListener("pointerdown",ge=>{!c.inert&&!ge.target.closest("#nowPlaying")&&m(!1)},!0),i.audio.playlist.forEach(({title:ge},Q)=>{l.add(new Option(ge)),kh("playlist",ge,()=>{t.onMusicControl(Q),m(!1),He("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let ge of document.querySelectorAll("[data-music]"))ge.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(ge.dataset.music)+1]);He("playlistToggle").title=r?"":"J / K \xB7 Prev / Next \xB7 N Next",He("quickMute").onclick=()=>t.onMute(),He("flash").onclick=He("light").onclick=()=>{n.visible=!n.visible,ra("flash",n.visible),ra("light",n.visible),sa(n.visible?"Flashlight on":"Flashlight off")},ra("flash",!1),ra("light",!1);function p(ge,Q,G,Y,pe,ee=1,Me=.01,Le=0){let B=document.createElement("label");B.className="row",B.htmlFor=Q,B.textContent=G;let we=document.createElement("input");if(we.id=Q,He(ge).append(B),typeof Y=="boolean")we.type="checkbox",we.checked=Y,we.onchange=()=>pe(we.checked),B.append(we);else{let K=document.createElement("output");K.id=Q+"Out",B.append(K),Object.assign(we,{type:"range",min:Le,max:ee,step:Me,value:Y});let ne=()=>{K.value=Q==="grain"?Number(we.value).toFixed(3):Math.round(100*we.value)+"%"};we.oninput=()=>{ne(),pe(+we.value)},ne(),He(ge).append(we)}}let x=e.settings;p("adjust","exposure","Exposure",x.exposureScale.value,ge=>x.exposureScale.value=ge,2,.01,.45),p("adjust","vignette","Vignette",x.vignette.value,ge=>x.vignette.value=ge),p("adjust","grain","Film Grain",x.grain.value,ge=>x.grain.value=ge,.05,.001),p("adjust","gtao","Contact AO",x.gtao,ge=>x.gtao=ge),p("adjust","bloom","Bloom",x.bloom,ge=>x.bloom=ge),p("adjust","treeLights","Christmas Tree",!1,ge=>a.xmas.override=Number(ge)),p("input","bob","Head Bob",!0,ge=>u.bob=ge),p("input","sensitivity",r?"Look Sensitivity":"Mouse Sensitivity",1,ge=>u.sensitivity=ge,1.65,.05,.35),p("input","volume","Sound Volume",h.volume,t.setVolume),p("input","musicVolume","Music Volume",h.musicVolume,ge=>{He("pillVolume").value=ge,t.onMusicVolume(ge)}),p("input","ambienceVolume","Ambience",h.ambienceVolume,t.setAmbienceVolume),p("input","mute","Mute",h.muted,t.onMute),He("pillVolume").value=h.musicVolume,He("pillVolume").oninput=ge=>{He("musicVolume").value=ge.target.value,He("musicVolume").oninput()},He("quality").onchange=ge=>{e.setQuality(ge.target.value),He("gtao").checked=x.gtao,He("bloom").checked=x.bloom};let b=He("room");function y(){s.close(),He("touch").before(He("quick")),He("menu").setAttribute("aria-expanded",!1),b.focus()}function M(){if(s.open)return y();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),m(!1),v=null,s.prepend(He("quick")),s.showModal(),He("sheet").scrollTop=0,He("menu").setAttribute("aria-expanded",!0)}He("menu").onclick=M,s.oncancel=ge=>{ge.preventDefault(),y()},s.onclick=ge=>{ge.target===s&&y()};let C=["walk","free","tour"],{living:_,gallery:R,kitchen:S,bedroom:w,office:A}=i.qa.views,I={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},U=[_,R,S,I,w,A],E=-1;function j(){return v&&!document.pointerLockElement?g.pick(...v):g.pick()}function W(ge,Q,G,Y){a=G.fixtures,g=Q,u=ge,d=fm(He,t,u,Y),g.onPiano(d.play);function pe(ee){d.hide(),E=-1,u.setMode(ee),y(),ee==="walk"&&!r&&b.requestPointerLock?.()?.catch(()=>{}),sa({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[ee])}for(let ee of C)He(ee).onclick=()=>pe(ee);He("resume").onclick=()=>pe("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((ee,Me)=>{let Le=kh("views",ee,()=>{d.hide(),u.setMode("free"),i.prioritize?.(i.rooms[Math.max(0,Me-1)].id),u.viewpoint(U[Me]),E=Me,y()});Le.disabled=!0}),He("stand").onclick=()=>u.sit(null),He("interact").onclick=()=>g.activate(g.pick()),b.addEventListener("pointermove",ee=>{v=!r&&!ee.buttons&&!document.pointerLockElement?f:null,f[0]=ee.clientX,f[1]=ee.clientY,ee.buttons&&(E=-1)}),b.addEventListener("pointerleave",()=>{v=null}),document.addEventListener("pointerlockchange",()=>{v=null}),addEventListener("keydown",ee=>{if(!(ee.defaultPrevented||ee.repeat||ee.altKey||ee.metaKey||ee.ctrlKey)){if(ee.code==="Escape"){ee.preventDefault(),c.inert?s.open?y():document.pointerLockElement?document.exitPointerLock():u.touring?u.interrupt():M():(m(!1),He("playlistToggle").focus());return}ee.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(ee.code)&&He("flash").click(),!s.open&&(ee.key==="?"&&M(),ee.code==="KeyH"&&document.body.classList.toggle("nohud"),ee.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(ee.code)&&t.onMusicControl("next"),(ee.code==="KeyQ"||ee.code==="KeyE")&&o.step(ee.code==="KeyE"?1:-1),ee.code==="KeyT"&&pe(u.touring?"free":"tour"),/^Digit[1-6]$/.test(ee.code)&&!document.pointerLockElement&&He("views").children[Number(ee.key)-1]?.click(),ee.code==="KeyF"&&(u.seat?u.sit(null):g.activate(j(),!1,!0)))}})}let L={},k,N,O,X,ae;function Ee(ge){let{track:Q,playing:G,muted:Y}=ge;Q!==L.track&&(He("piece").textContent=i.audio.playlist[Q].title,L.track!==void 0&&sa(He("piece").textContent),l.selectedIndex=Q,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[Q].setAttribute("aria-current","true")),G!==L.playing&&(He("playMusic").textContent=G?"\u275A\u275A":"\u25B6",He("playMusic").setAttribute("aria-label",G?"Pause music":"Play music")),Y!==L.muted&&(L.muted!==void 0&&sa(Y?"Muted":"Unmuted"),He("mute").checked=Y,ra("quickMute",Y),He("quickMute").title=Y?"Unmute":"Mute",He("quickMute").setAttribute("aria-label",He("quickMute").title)),L=ge;let pe=x.status;if(X!==pe&&(He("qualityStatus").textContent=X=pe,He("gtao").checked=x.gtao,He("bloom").checked=x.bloom),!u)return;!He("keysPad").hidden&&bi(i,u.pos)?.id!==i.rooms[2].id&&d.hide();let ee=i.getLightState().tree;He("treeLights").checked!==ee&&(He("treeLights").checked=ee);let{mode:Me,seat:Le,moving:B}=u,we=!!document.pointerLockElement,K=i.eggs?.inspect.active||!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(uo("touch",!r||K),uo("keys",r||K||u.touring),Me!==k&&(k=Me,C.forEach(Ne=>ra(Ne,Me===Ne)),He("joystick").hidden=Me!=="walk"),E!==ae&&(ae=E,Array.from(He("views").children).forEach((Ne,Te)=>Ne.setAttribute("aria-pressed",Te===E))),K){Re(null),uo("reticle",!0);return}let ne=!B&&!u.touring&&(r||we||v)?v&&!we?g.hover(v[0],v[1]):g.hover():null;Re(Le&&ne?.kind!=="screen"?null:ne),uo("reticle",!we&&!(r&&Me==="walk")),uo("stand",!Le||B);let ue=Le?B?u.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(Me==="free"?"Drag to look":we?"ESC Cursor":"Click room to look"):Me==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":we?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";ue!==N&&(He("keys").textContent=N=ue)}function Re(ge){let Q=v&&ge?"pointer":"";He("room").style.cursor!==Q&&(He("room").style.cursor=Q);let G=ge?.eye?"Sit on "+ge.label.split(" \xB7 ").at(-1):ge?.label??"",Y=He(r?"interact":"action");if(G!==O&&(O=G,Y.hidden=!G,Y.textContent=r?G.replace(" \xB7 F Inspect"," \xB7 Hold to inspect"):(G.includes("F Inspect")?"Click \xB7 ":"Click / F \xB7 ")+G),!G||r)return;let pe=v?.[0]??innerWidth/2,ee=v?.[1]??innerHeight/2,Me=Y.offsetWidth/2+4;Y.style.left=Math.max(Me,Math.min(innerWidth-Me,pe))+"px",Y.style.top=ee+(ee>innerHeight-55?-42:18)+"px"}return{notice:sa,connect:W,sync:Ee,update:o.update,setTime:o.set,slider:o.slider,clearFocus(){v=null,d.hide(),Re(null),m(!1)}}}function mm(i,e,t,n){let r=document.getElementById("joystick"),s=document.getElementById("nub"),a={x:0,z:0,reset:l};if(n){for(let u of["gesturestart","gesturechange","gestureend"])document.addEventListener(u,d=>d.preventDefault(),{passive:!1});for(let u of document.querySelectorAll("button:not(#playlist button,#octave button)"))u.onpointerup=d=>{d.pointerType==="touch"&&!d.isPrimary&&document.elementFromPoint(d.clientX,d.clientY)?.closest("button")===u&&u.click()}}let o=null,c=null;function l(){o=null,c=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform="")}function h(u,d,g,v){!r||!s||(r.classList.add("active"),r.style.transform=`translate3d(${u-r.offsetWidth/2}px,${d-r.offsetHeight/2}px,0)`,s.style.transform=`translate3d(${g}px,${v}px,0)`)}i.addEventListener("pointerdown",u=>{if(u.pointerType!=="touch")return;let d=i.getBoundingClientRect(),g=Math.min(d.width,d.height),v=u.clientX-d.left<d.width*.5;if(v&&e.mode!=="free"&&!o){let m=Math.max(40,Math.min(78,g*.14));o={id:u.pointerId,x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,time:u.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(u.pointerId),r.style.setProperty("--diameter",2*m+"px"),h(o.x,o.y,0,0),u.preventDefault();return}(!v||e.mode==="free")&&!c&&(c={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,g)},i.setPointerCapture(u.pointerId),u.preventDefault())}),i.addEventListener("pointermove",u=>{if(o&&u.pointerId===o.id){let d=u.clientX-o.x,g=u.clientY-o.y,v=Math.hypot(d,g);o.distanceMoved+=Math.hypot(u.clientX-o.startX,u.clientY-o.startY),o.startX=u.clientX,o.startY=u.clientY;let m=Math.min(1,Math.max(0,(v/o.radius-.085)/.915)),p=d/(v||1),x=g/(v||1);a.x=m*p,a.z=m*x,v>o.radius&&(o.x=u.clientX-p*o.radius,o.y=u.clientY-x*o.radius);let b=Math.min(v,o.radius);h(o.x,o.y,p*b,x*b);return}if(c&&u.pointerId===c.id){let d=u.clientX-c.x,g=u.clientY-c.y;c.x=u.clientX,c.y=u.clientY,c.distanceMoved+=Math.hypot(d,g),Math.abs(d)<=160&&Math.abs(g)<=160&&(d||g)&&e.turn(d*c.scale,g*c.scale)}});function f(u){if(o&&u.pointerId===o.id){let d=u.type==="pointerup"&&o.distanceMoved<12&&u.timeStamp-o.time>=460,g=u.type==="pointerup"&&o.distanceMoved<12&&u.timeStamp-o.time<300;if(o=null,a.x=a.z=0,r&&(r.classList.remove("active"),r.style.transform=""),s&&(s.style.transform=""),t&&(g||d)){let v=t.pick(u.clientX,u.clientY);(g||v?.kind==="egg")&&t.activate(v,!1,d)}return}if(c&&u.pointerId===c.id){let d=u.type==="pointerup"&&c.distanceMoved<12&&u.timeStamp-c.time>=460,g=u.type==="pointerup"&&c.distanceMoved<12&&u.timeStamp-c.time<300;if(c=null,t&&(g||d)){let v=t.pick(u.clientX,u.clientY);(g||v?.kind==="egg")&&t.activate(v,!1,d)}}}return i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),i.addEventListener("lostpointercapture",u=>{(o?.id===u.pointerId||c?.id===u.pointerId)&&f(u)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),a}var aa=i=>document.getElementById(i);function os(i){aa("progress").textContent="Loading NYC Apartment... "+i+"%",aa("bar").style.width=i+"%"}os(5);var st=await(await fetch("./showcase_manifest.json?v=38")).json(),vi=document.querySelector("canvas"),$n=new kr,Et=new Wt(68,1,.1,115),kt=Zp(vi,Et,st);vi.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});vi.addEventListener("webglcontextrestored",()=>location.reload());var ss=new Vr(16774109,14,14,.46,.65);ss.visible=!1;ss.target.position.z=-1;Et.add(ss,ss.target);$n.add(Et);$n.matrixAutoUpdate=!1;tp(st,"assets/audio/");var _i=new Map,ai=hm(st,_i,kt.isTouchDevice);st.audio.ambienceVolume!=null&&ai.setAmbienceVolume(st.audio.ambienceVolume);var wr=pm(st,kt,ai,ss);wr.sync(ai.musicState());os(15);st.exterior=Fp({isTouch:kt.isTouchDevice});$n.add(st.exterior.group);var Fi=await tm($n,kt,st,_i),mo=wr.slider,zh=Fi.fixtures.xmas,Oh={},ty=Object.values(Fi.fixtures);function ny(i){return i.override===0}st.getLightState=()=>(Oh.tree=(zh.override??zh.power.value)>=.1,Oh.mode=+mo.value<.25?0:+mo.value<.75?1:ty.every(ny)?3:2,Oh);var is,ho;function Sm(){return{position:Et.position.clone(),rotation:Et.quaternion.clone(),near:Et.near}}var yi=Ip({scene:$n,camera:Et,gl:kt.gl,cfg:st,sound:ai,onTvModeChange:kt.setTvOn,onFocusChange(i){is={start:i?Sm():ho,near:i?null:Et.near,elapsed:0},Li.keys.clear(),gl.reset(),wr.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||vi.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){zh.override=t?1:0;return}wr.setTime(e),!n&&e===1&&Object.values(Fi.fixtures).forEach(r=>r.override=0)}});addEventListener("pagehide",i=>{i.persisted||(yi.dispose(),kt.disposePanels(),st.exterior.dispose())});var Vh,as=new Set,wm=new Map,Li=sm(vi,Et,st,_i,ai.onStep,ai.onInteract,as),Tr=um(vi,$n,Et,st,_i,Fi,Li,ai,as,yi);wr.connect(Li,Tr,Fi,yi);var gl=mm(vi,Li,Tr,kt.isTouchDevice),dl=st.eggs=ip({camera:Et,audio:ai,lights:Fi,screens:yi,player:Li,input:gl,toast:wr.notice,manifest:st.eggProps,piano:st.props.find(i=>i.kind==="piano"),keyPositions:st.eggKeys,invalidate:Tr.invalidateMotion,setFov:Li.setFov,shadows:i=>{i?fo=!0:kt.gl.shadowMap.needsUpdate=!0}});dl.controls(null,()=>yi.isFocused()||document.querySelector("dialog[open]")||document.body.classList.contains("piano"));Zc.setURLModifier(i=>i.startsWith("assets/nyc_")&&!i.includes("?")?i+"?v=37":i);var Pn=sp(st,_i);st.openDoor=i=>_i.get(i)?.value>.005;var xi=qp(st,kt,Et,Tr,Pn);async function Tm(i){let{scene:e,parser:t}=await xi.low[st.rooms.indexOf(i)];return xi.low[st.rooms.indexOf(i)]=null,xi.bind(i.id,e),i.id==="nyc_living_room"&&st.hallEggs&&await xi.mountHall(e),i===bl&&os(50),await Fi.patch(i,e,t),e.traverse(n=>{n.updateMatrix(),n.matrixAutoUpdate=!1}),dl.bind(i.id,e),e}async function Am(i){let e=await(vl.get(i)??Tm(i));wm.set(i.id,e),$n.add(e),yi.bindRoom(i.id,e),await Tr.register(i.id,e),xi.batch(i.id,e,_i),Pn.bind(i.id,e),i===bl&&(e.traverse(n=>{n.userData.surrounds&&(Vh=n)}),$n.attach(Vh)),as.add(i.id);let t=st.rooms.indexOf(i);aa("views").children[t?t+1:0].disabled=!1,t||(aa("views").children[1].disabled=!1),kt.gl.shadowMap.needsUpdate=!0}var[bl,...gm]=st.rooms;os(25);var vl=new Map;if(!kt.isTouchDevice)for(let i of st.rooms)vl.set(i,Tm(i));await Am(bl);vl.delete(bl);var iy=xi.entry();os(90);var fo=!1,Bh=0,bm;function oa(i){wr.update(i);let e=+mo.value;bm!==e&&(ai.onTimeChange(e),bm=e),Fi.update(e,i);let t=Tr.update(i);if(Bh+=i,fo||=t,fo&&Bh>=.1&&(kt.gl.shadowMap.needsUpdate=!0,Bh=0,fo=!1),!dl.inspect.active&&!yi.isFocused()&&!document.querySelector("dialog[open]")&&Li.update(i,gl),dl.update(i),yi.update(i,e),is?.start){let n=is.start;is.elapsed+=i;let r=ke.smoothstep(is.elapsed,0,.32);Et.position.lerp(n.position,1-r),Et.quaternion.slerp(n.rotation,1-r),Et.near=ke.lerp(n.near,is.near??Et.near,r),Et.updateProjectionMatrix(),Et.updateMatrixWorld(),r===1&&(is=null)}yi.isFocused()&&(ho??=Sm(),ho.position.copy(Et.position),ho.rotation.copy(Et.quaternion),ho.near=Et.near),ai.update(Et),wr.sync(ai.musicState())}var pl=location.search==="?qa",ry=Array.from({length:1<<st.rooms.length},(i,e)=>new Set(st.rooms.filter(t=>e&Pn.bits.get(t.id)).map(t=>t.id))),Gh=Object.values(Fi.fixtures),vm=new Float64Array(Gh.length),xm=new Float64Array(Pn.doors.length),Hh=0,ym,_m,Mm,Wh,qh;st.reflectionState=0;function sy(){let i=+mo.value,e=ym!==ss.visible||_m!==i||Mm!==as.size;ym=ss.visible,_m=i,Mm=as.size;for(let t=0;t<Gh.length;t++){let n=Math.round(Gh[t].power.value*1e4);vm[t]!==n&&(e=!0,vm[t]=n)}for(let t=0;t<Pn.doors.length;t++){let n=Math.round(_i.get(Pn.doors[t].id).value*1e4);xm[t]!==n&&(e=!0,xm[t]=n)}e&&st.reflectionState++}function ml(i,e,t=!0){Vh.visible=t;for(let n=0;n<st.rooms.length;n++){let r=wm.get(st.rooms[n].id);r&&(r.visible=!!(i&1<<n))}for(let n of _i.values()){let r=n.p;n.group.visible=!!(i&Pn.bits.get(r.room))||!!(r.rooms&&(t||i&Pn.bits.get(r.rooms[1])))}st.exterior.group.visible=e}function ay(){Pn.restoreMirror(),ml(Hh,Wh,qh)}st.reveal=Pn.reveal;st.mirrorLOD=xi;st.reflectRooms=(i,e,t)=>{let n=Pn.mask(i,e,t);return ml(n,!1),Pn.mirror(n,e,t),ay};function rs(){let i=Li.seat?.room??bi(st,Et.position)?.id??Pn.closest(Et.position);Et.updateMatrixWorld();let e=Pn.mask(Et,i);xi.select(i,e),st.visibleRooms=ry[e],Wh=Pn.exterior(e,Et,i),qh=Pn.surrounds(e),ml(e,Wh,qh),yi.paintVisible(),Hh!==e&&!fo&&(kt.gl.shadowMap.needsUpdate=!0),Hh=e,sy();let t=kt.gl.toneMappingExposure;kt.gl.toneMappingExposure=t*kt.settings.exposureScale.value;try{kt.render($n,i)}finally{kt.gl.toneMappingExposure=t,ml(-1,!0)}}var Xh=!1,po=performance.now();function Em(i){!pl&&Xh&&kt.monitor(i-po),oa(Math.min(.08,(i-po)/1e3)),po=i,!pl&&!document.hidden&&Xh&&rs(),requestAnimationFrame(Em)}Em(po);pl&&(rs(),window.entryCheck={cfg:st,player:Li,resident:as,parts:_i,actions:Tr,update:oa,draw:rs});for(let[i,e]of gm.entries())await Am(e),vl.delete(e),os(90+Math.round(10*(i+1)/gm.length));oa(0);await kt.compile($n,$n);await iy;await new Promise(requestAnimationFrame);oa(0);kt.warm($n);await new Promise(requestAnimationFrame);rs();await new Promise(requestAnimationFrame);po=performance.now();Xh=!0;os(100);aa("loader").remove();aa("nowPlaying").hidden=!1;st.streamReady=!0;window.demo={lodState:xi.state,lodPasses:xi.passes};xi.stream();pl&&(oa(0),rs(),window.demo={...window.demo,cfg:st,scene:$n,camera:Et,screens:yi,view:kt,resident:as,player:Li,parts:_i,lights:Fi,actions:Tr,sound:ai,slider:mo,update:oa,draw:rs,input:gl,luminance(){rs();let i=kt.gl.getContext(),e=new Uint8Array(vi.width*vi.height*4);i.readPixels(0,0,vi.width,vi.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
