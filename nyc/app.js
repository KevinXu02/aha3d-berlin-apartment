var nf=0,Ol=1,sf=2;var kl=1,Xo=2,fi=3,Nn=0,on=1,Jt=2,tn=0,vs=1,Ds=2,Bl=3,zl=4,jo=5,Fn=100,rf=101,af=102,of=103,cf=104,Ls=200,lf=201,uf=202,hf=203,Ro=204,Co=205,Ca=206,ff=207,Pa=208,df=209,pf=210,mf=211,gf=212,bf=213,xf=214,Yo=0,Ko=1,Jo=2,_s=3,Zo=4,$o=5,Qo=6,ec=7,Vl=0,vf=1,_f=2,Li=0,yf=1,Mf=2,Sf=3,wf=4,Tf=5,tc=6,Af=7,Tl="attached",Ef="detached",Hl=300,Us=301,Ns=302,nc=303,ic=304,Ia=306,dn=1e3,Gn=1001,lr=1002,qt=1003,sc=1004;var Fs=1005;var vt=1006,wr=1007;var cn=1008;var kn=1009,Gl=1010,Wl=1011,Tr=1012,rc=1013,Ji=1014,nn=1015,Et=1016,ac=1017,oc=1018,Zi=1020,ql=35902,Xl=35899,jl=1021,Yl=1022,Mn=1023,ur=1026,$i=1027,Ar=1028,cc=1029,Kl=1030,lc=1031;var uc=1033,Da=33776,La=33777,Ua=33778,Na=33779,hc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,bc=37496,xc=37808,vc=37809,_c=37810,yc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ac=37816,Ec=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Dc=36492,Lc=36494,Uc=36495,Nc=36283,Fc=36284,Oc=36285,kc=36286;var ys=2300,Ms=2301,Eo=2302,Al=2400,El=2401,Rl=2402,Rf=2500;var Jl=0,Fa=1,Er=2,Cf=3200,Pf=3201;var Bc=0,If=1,Ui="",wt="srgb",jt="srgb-linear",aa="linear",mt="srgb";var xs=7680;var Cl=519,Df=512,Lf=513,Uf=514,Zl=515,Nf=516,Ff=517,Of=518,kf=519,Po=35044;var $l="300 es",$n=2e3,oa=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,sa=Math.PI/180,Ss=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function _p(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yp(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function Mp(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function Sp(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ep(i,e){return i+Math.random()*(e-i)}function Rp(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(xh=i);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(i){return i*sa}function Ip(i){return i*Ss}function Dp(i){return(i&i-1)===0&&i!==0}function Lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Np(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),f=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*f,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*f,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*f,o*l);break;case"XZX":i.set(o*f,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*f,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be={DEG2RAD:sa,RAD2DEG:Ss,generateUUID:Qn,clamp:st,euclideanModulo:Ql,mapLinear:_p,inverseLerp:yp,lerp:ra,damp:Mp,pingpong:Sp,smoothstep:wp,smootherstep:Tp,randInt:Ap,randFloat:Ep,randFloatSpread:Rp,seededRandom:Cp,degToRad:Pp,radToDeg:Ip,isPowerOfTwo:Dp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Up,setQuaternionFromProperEuler:Np,normalize:dt,denormalize:Zn},We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==u||l!==p||f!==g){let m=1-o,d=c*u+l*p+f*g+h*b,_=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let w=Math.sqrt(x),R=Math.atan2(w,d*_);m=Math.sin(m*R)/w,o=Math.sin(o*R)/w}let v=o*_;if(c=c*m+u*v,l=l*m+p*v,f=f*m+g*v,h=h*m+b*v,m===1-o){let w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*h+c*p-l*u,e[t+1]=c*g+f*u+l*h-o*p,e[t+2]=l*g+f*p+o*u-c*h,e[t+3]=f*g-o*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),h=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*f*h+l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h-u*p*g;break;case"YXZ":this._x=u*f*h+l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h+u*p*g;break;case"ZXY":this._x=u*f*h-l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h-u*p*g;break;case"ZYX":this._x=u*f*h-l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h+u*p*g;break;case"YZX":this._x=u*f*h+l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h-u*p*g;break;case"XZY":this._x=u*f*h-l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*f,this.y=n+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new z,vh=new Yt,nt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],p=n[5],g=n[8],b=s[0],m=s[3],d=s[6],_=s[1],x=s[4],v=s[7],w=s[2],R=s[5],I=s[8];return r[0]=a*b+o*_+c*w,r[3]=a*m+o*x+c*R,r[6]=a*d+o*v+c*I,r[1]=l*b+f*_+h*w,r[4]=l*m+f*x+h*R,r[7]=l*d+f*v+h*I,r[2]=u*b+p*_+g*w,r[5]=u*m+p*x+g*R,r[8]=u*d+p*v+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],h=f*a-o*l,u=o*c-f*r,p=l*r-a*c,g=t*h+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*l-f*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(f*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new nt;function eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=hr("canvas");return i.style.display="block",i}var _h={};function fr(i){i in _h||(_h[i]=!0,console.warn(i))}function zf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jt]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var ot=Fp();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=hr("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Op=0,dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(el(s[a].image)):r.push(el(s[a]))}else r=el(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,tl=new z,Kt=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=vt,a=cn,o=Mn,c=kn,l=i.DEFAULT_ANISOTROPY,f=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Qn(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Hl;Kt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],p=c[5],g=c[9],b=c[2],m=c[6],d=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(p+1)/2,w=(d+1)/2,R=(f+u)/4,I=(h+b)/4,A=(g+m)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=R/n,r=I/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=I/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-b)/_,this.z=(u-f)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),io.subVectors(this.max,Jr),Ks.subVectors(e.a,Jr),Js.subVectors(e.b,Jr),Zs.subVectors(e.c,Jr),Bi.subVectors(Js,Ks),zi.subVectors(Zs,Js),ps.subVectors(Ks,Zs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ps.z,ps.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ps.z,0,-ps.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ps.y,ps.x,0];return!nl(t,Ks,Js,Zs,io)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,Ks,Js,Zs,io))?!1:(so.crossVectors(Bi,zi),t=[so.x,so.y,so.z],nl(t,Ks,Js,Zs,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new z,new z,new z,new z,new z,new z,new z,new z],Yn=new z,no=new rn,Ks=new z,Js=new z,Zs=new z,Bi=new z,zi=new z,ps=new z,Jr=new z,io=new z,so=new z,ms=new z;function nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),f=n.dot(ms);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Bp=new rn,Zr=new z,il=new z,pn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(il)),this.expandByPoint(Zr.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new z,sl=new z,ro=new z,Vi=new z,rl=new z,ao=new z,al=new z,ci=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sl.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=Vi.dot(this.direction),c=-Vi.dot(ro),l=Vi.lengthSq(),f=Math.abs(1-a*a),h,u,p,g;if(f>0)if(h=a*c-o,u=a*o-c,g=r*f,h>=0)if(u>=-g)if(u<=g){let b=1/f;h*=b,u*=b,p=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sl).addScaledVector(ro,u),p}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){rl.subVectors(t,e),ao.subVectors(n,e),al.crossVectors(rl,ao);let a=this.direction.dot(al),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,e);let c=o*this.direction.dot(ao.crossVectors(Vi,ao));if(c<0)return null;let l=o*this.direction.dot(rl.cross(Vi));if(l<0||c+l>a)return null;let f=-o*Vi.dot(al);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class i{constructor(e,t,n,s,r,a,o,c,l,f,h,u,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,h,u,p,g,b,m)}set(e,t,n,s,r,a,o,c,l,f,h,u,p,g,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=g,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*h,g=o*f,b=o*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*h,g=l*f,b=l*h;t[0]=u+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*h,g=l*f,b=l*h;t[0]=u-b*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*h,g=o*f,b=o*h;t[0]=c*f,t[4]=g*l-p,t[8]=u*l+b,t[1]=c*h,t[5]=b*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*f,t[4]=b-u*h,t[8]=g*h+p,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*h+g,t[10]=u-b*h}else if(e.order==="XZY"){let u=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+b,t[5]=a*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*f,t[10]=b*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Vp)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Hi.crossVectors(n,Ln),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Hi.crossVectors(n,Ln)),Hi.normalize(),oo.crossVectors(Ln,Hi),s[0]=Hi.x,s[4]=oo.x,s[8]=Ln.x,s[1]=Hi.y,s[5]=oo.y,s[9]=Ln.y,s[2]=Hi.z,s[6]=oo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],p=n[13],g=n[2],b=n[6],m=n[10],d=n[14],_=n[3],x=n[7],v=n[11],w=n[15],R=s[0],I=s[4],A=s[8],M=s[12],y=s[1],T=s[5],E=s[9],F=s[13],N=s[2],B=s[6],V=s[10],H=s[14],k=s[3],W=s[7],te=s[11],de=s[15];return r[0]=a*R+o*y+c*N+l*k,r[4]=a*I+o*T+c*B+l*W,r[8]=a*A+o*E+c*V+l*te,r[12]=a*M+o*F+c*H+l*de,r[1]=f*R+h*y+u*N+p*k,r[5]=f*I+h*T+u*B+p*W,r[9]=f*A+h*E+u*V+p*te,r[13]=f*M+h*F+u*H+p*de,r[2]=g*R+b*y+m*N+d*k,r[6]=g*I+b*T+m*B+d*W,r[10]=g*A+b*E+m*V+d*te,r[14]=g*M+b*F+m*H+d*de,r[3]=_*R+x*y+v*N+w*k,r[7]=_*I+x*T+v*B+w*W,r[11]=_*A+x*E+v*V+w*te,r[15]=_*M+x*F+v*H+w*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],p=e[14],g=e[3],b=e[7],m=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*o*u+n*l*u+s*o*p-n*c*p)+b*(+t*c*p-t*l*u+r*a*u-s*a*p+s*l*f-r*c*f)+m*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*f-n*l*f)+d*(-s*o*f-t*c*h+t*o*u+s*a*h-n*a*u+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],p=e[11],g=e[12],b=e[13],m=e[14],d=e[15],_=h*m*l-b*u*l+b*c*p-o*m*p-h*c*d+o*u*d,x=g*u*l-f*m*l-g*c*p+a*m*p+f*c*d-a*u*d,v=f*b*l-g*h*l+g*o*p-a*b*p-f*o*d+a*h*d,w=g*h*c-f*b*c-g*o*u+a*b*u+f*o*m-a*h*m,R=t*_+n*x+s*v+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=_*I,e[1]=(b*u*r-h*m*r-b*s*p+n*m*p+h*s*d-n*u*d)*I,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*d+n*c*d)*I,e[3]=(h*c*r-o*u*r-h*s*l+n*u*l+o*s*p-n*c*p)*I,e[4]=x*I,e[5]=(f*m*r-g*u*r+g*s*p-t*m*p-f*s*d+t*u*d)*I,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*d-t*c*d)*I,e[7]=(a*u*r-f*c*r+f*s*l-t*u*l-a*s*p+t*c*p)*I,e[8]=v*I,e[9]=(g*h*r-f*b*r-g*n*p+t*b*p+f*n*d-t*h*d)*I,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*d+t*o*d)*I,e[11]=(f*o*r-a*h*r-f*n*l+t*h*l+a*n*p-t*o*p)*I,e[12]=w*I,e[13]=(f*b*s-g*h*s+g*n*u-t*b*u-f*n*m+t*h*m)*I,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*I,e[15]=(a*h*s-f*o*s+f*n*c-t*h*c-a*n*u+t*o*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,h=o+o,u=r*l,p=r*f,g=r*h,b=a*f,m=a*h,d=o*h,_=c*l,x=c*f,v=c*h,w=n.x,R=n.y,I=n.z;return s[0]=(1-(b+d))*w,s[1]=(p+v)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(u+d))*R,s[6]=(m+_)*R,s[7]=0,s[8]=(g+x)*I,s[9]=(m-_)*I,s[10]=(1-(u+b))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),o=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let l=1/r,f=1/a,h=1/o;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=f,Kn.elements[5]*=f,Kn.elements[6]*=f,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$n,c=!1){let l=this.elements,f=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===$n)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===oa)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n,c=!1){let l=this.elements,f=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===$n)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===oa)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new z,Kn=new He,zp=new z(0,0,0),Vp=new z(1,1,1),Hi=new z,oo=new z,Ln=new z,Sh=new He,wh=new Yt,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hp=0,Th=new z,Qs=new Yt,vi=new He,co=new z,$r=new z,Gp=new z,Wp=new Yt,Ah=new z(1,0,0),Eh=new z(0,1,0),Rh=new z(0,0,1),Ch={type:"added"},qp={type:"removed"},er={type:"childadded",child:null},ol={type:"childremoved",child:null},Pt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new On,n=new Yt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new nt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt($r,co,this.up):vi.lookAt(co,$r,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(vi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new z(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new z,_i=new z,cl=new z,yi=new z,tr=new z,nr=new z,Ph=new z,ll=new z,ul=new z,hl=new z,fl=new ut,dl=new ut,pl=new ut,qi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),_i.subVectors(n,t),cl.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(_i),c=Jn.dot(cl),l=_i.dot(_i),f=_i.dot(cl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(l*c-o*f)*u,g=(a*f-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),pl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),_i.subVectors(e,t),Jn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,n),nr.subVectors(r,n),ll.subVectors(e,n);let c=tr.dot(ll),l=nr.dot(ll);if(c<=0&&l<=0)return t.copy(n);ul.subVectors(e,s);let f=tr.dot(ul),h=nr.dot(ul);if(f>=0&&h<=f)return t.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(tr,a);hl.subVectors(e,r);let p=tr.dot(hl),g=nr.dot(hl);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(nr,o);let m=f*g-p*h;if(m<=0&&h-f>=0&&p-g>=0)return Ph.subVectors(r,s),o=(h-f)/(h-f+(p-g)),t.copy(s).addScaledVector(Ph,o);let d=1/(m+b+u);return a=b*d,o=u*d,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function ml(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Ql(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ml(a,r,e+1/3),this.g=ml(a,r,e),this.b=ml(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ot.workingToColorSpace(fn.copy(this),e),Math.round(st(fn.r*255,0,255))*65536+Math.round(st(fn.g*255,0,255))*256+Math.round(st(fn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=wt){ot.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(lo);let n=ra(Gi.h,lo.h,t),s=ra(Gi.s,lo.s,t),r=ra(Gi.l,lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ne;Ne.NAMES=Vf;var Xp=0,yn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=vs,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},an=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Si=jp();function jp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Yp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=st(i,-65504,65504),Si.floatView[0]=i;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function Kp(i){let e=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(i&1023)]+Si.exponentTable[e],Si.floatView[0]}var Xi=class{static toHalfFloat(e){return Yp(e)}static fromHalfFloat(e){return Kp(e)}},Gt=new z,uo=new We,Jp=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Po,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Po&&(e.usage=this.usage),e}};var la=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zp=0,Hn=new He,gl=new Pt,ir=new z,Un=new rn,Qr=new rn,Qt=new z,en=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?ua:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Un.min,Qr.min),Un.expandByPoint(Qt),Qt.addVectors(Un.max,Qr.max),Un.expandByPoint(Qt)):(Un.expandByPoint(Qr.min),Un.expandByPoint(Qr.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Qt.fromBufferAttribute(o,l),c&&(ir.fromBufferAttribute(e,l),Qt.add(ir)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new z,c[A]=new z;let l=new z,f=new z,h=new z,u=new We,p=new We,g=new We,b=new z,m=new z;function d(A,M,y){l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),f.sub(l),h.sub(l),p.sub(u),g.sub(u);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(b.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(T),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(T),o[A].add(b),o[M].add(b),o[y].add(b),c[A].add(m),c[M].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,M=_.length;A<M;++A){let y=_[A],T=y.start,E=y.count;for(let F=T,N=T+E;F<N;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new z,v=new z,w=new z,R=new z;function I(A){w.fromBufferAttribute(s,A),R.copy(w);let M=o[A];x.copy(M),x.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(R,M);let T=v.dot(c[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,T)}for(let A=0,M=_.length;A<M;++A){let y=_[A],T=y.start,E=y.count;for(let F=T,N=T+E;F<N;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,f=new z,h=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(c.length*f),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*f;for(let d=0;d<f;d++)u[g++]=l[p++]}return new Wt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){let u=l[f],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let p=l[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new He,gs=new ci,ho=new pn,Dh=new z,fo=new z,po=new z,mo=new z,bl=new z,go=new z,Lh=new z,bo=new z,It=class extends Pt{constructor(e=new en,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],h=r[c];f!==0&&(bl.fromBufferAttribute(h,e),a?go.addScaledVector(bl,f):go.addScaledVector(bl.sub(t),f))}t.add(go)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(ho.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ho,Dh)===null||gs.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,w=x;v<w;v+=3){let R=o.getX(v),I=o.getX(v+1),A=o.getX(v+2);s=xo(this,d,e,n,l,f,h,R,I,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let _=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=xo(this,a,e,n,l,f,h,_,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,w=x;v<w;v+=3){let R=v,I=v+1,A=v+2;s=xo(this,d,e,n,l,f,h,R,I,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let _=m,x=m+1,v=m+2;s=xo(this,a,e,n,l,f,h,_,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $p(i,e,t,n,s,r,a,o){let c;if(e.side===on?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Nn,o),c===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(bo);return l<t.near||l>t.far?null:{distance:l,point:bo.clone(),object:i}}function xo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,fo),i.getVertexPosition(c,po),i.getVertexPosition(l,mo);let f=$p(i,e,t,n,fo,po,mo,Lh);if(f){let h=new z;qi.getBarycoord(Lh,fo,po,mo,h),s&&(f.uv=qi.getInterpolatedAttribute(s,o,c,l,h,new We)),r&&(f.uv1=qi.getInterpolatedAttribute(r,o,c,l,h,new We)),a&&(f.normal=qi.getInterpolatedAttribute(a,o,c,l,h,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new z,materialIndex:0};qi.getNormal(fo,po,mo,u.normal),f.face=u,f.barycoord=h}return f}var ji=class i extends en{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],h=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(h,2));function g(b,m,d,_,x,v,w,R,I,A,M){let y=v/I,T=w/A,E=v/2,F=w/2,N=R/2,B=I+1,V=A+1,H=0,k=0,W=new z;for(let te=0;te<V;te++){let de=te*T-F;for(let ye=0;ye<B;ye++){let $=ye*y-E;W[b]=$*_,W[m]=de*x,W[d]=N,l.push(W.x,W.y,W.z),W[b]=0,W[m]=0,W[d]=R>0?1:-1,f.push(W.x,W.y,W.z),h.push(ye/I),h.push(1-te/A),H+=1}}for(let te=0;te<A;te++)for(let de=0;de<I;de++){let ye=u+de+B*te,$=u+de+B*(te+1),J=u+(de+1)+B*(te+1),me=u+(de+1)+B*te;c.push(ye,$,me),c.push($,J,me),k+=6}o.addGroup(p,k,M),p+=k,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ni={clone:Os,merge:gn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ha=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new z,Uh=new We,Nh=new We,Nt=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Uh,Nh),t.subVectors(Nh,Uh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,Lo=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new Nt(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new Nt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new Nt(sr,rr,e,t);o.layers=this.layers,this.add(o);let c=new Nt(sr,rr,e,t);c.layers=this.layers,this.add(c);let l=new Nt(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fa=class extends Kt{constructor(e=[],t=Us,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:tn});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=vt),new Lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_n=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(l,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var da=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Po,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new z,xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fh=new z,Oh=new ut,kh=new ut,im=new z,Bh=new He,vo=new z,xl=new pn,zh=new He,vl=new ci,pa=class extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(s),e.ray.intersectsSphere(xl)!==!1&&(zh.copy(s).invert(),vl.copy(e.ray).applyMatrix4(zh),!(this.boundingBox!==null&&vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Oh.fromBufferAttribute(s.attributes.skinIndex,e),kh.fromBufferAttribute(s.attributes.skinWeight,e),Fh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=kh.getComponent(r);if(a!==0){let o=Oh.getComponent(r);Bh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(im.copy(Fh).applyMatrix4(Bh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},vr=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wn=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=qt,f=qt,h,u){super(null,a,o,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vh=new He,sm=new He,ma=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:sm;Vh.multiplyMatrices(o,t[r]),Vh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wn(t,e,e,Mn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Yi=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new He,Hh=new He,_o=[],Gh=new rn,rm=new He,ea=new It,ta=new pn,ws=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Gh.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),ta.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Hh.multiplyMatrices(n,ar),ea.matrixWorld=Hh,ea.raycast(e,_o);for(let a=0,o=_o.length;a<o;a++){let c=_o[a];c.instanceId=r,c.object=this,t.push(c)}_o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(s*this.count),s,this.count,Ar,nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_l=new z,am=new z,om=new nt,ai=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_l.subVectors(n,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||om.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new pn,cm=new We(.5,.5),yo=new z,qn=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],p=r[7],g=r[8],b=r[9],m=r[10],d=r[11],_=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,p-f,d-g,w-_).normalize(),s[1].setComponents(l+a,p+f,d+g,w+_).normalize(),s[2].setComponents(l+o,p+h,d+b,w+x).normalize(),s[3].setComponents(l-o,p-h,d-b,w-x).normalize(),n)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,p-u,d-m,w-v).normalize();else if(s[4].setComponents(l-c,p-u,d-m,w-v).normalize(),t===$n)s[5].setComponents(l+c,p+u,d+m,w+v).normalize();else if(t===oa)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=cm.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new z,Fo=new z,Wh=new He,na=new ci,Mo=new pn,yl=new z,qh=new z,Ts=class extends Pt{constructor(e=new en,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)No.fromBufferAttribute(t,s-1),Fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=No.distanceTo(Fo);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Wh.copy(s).invert(),na.copy(e.ray).applyMatrix4(Wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=f.getX(b),_=f.getX(b+1),x=So(this,e,na,c,d,_,b);x&&t.push(x)}if(this.isLineLoop){let b=f.getX(g-1),m=f.getX(p),d=So(this,e,na,c,b,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=So(this,e,na,c,b,b+1,b);d&&t.push(d)}if(this.isLineLoop){let b=So(this,e,na,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(No.fromBufferAttribute(o,s),Fo.fromBufferAttribute(o,r),t.distanceSqToSegment(No,Fo,yl,qh)>n)return;yl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yl);if(!(l<e.near||l>e.far))return{distance:l,point:qh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Xh=new z,jh=new z,ga=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xh.fromBufferAttribute(t,s),jh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xh.distanceTo(jh);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yh=new He,Pl=new ci,wo=new pn,To=new z,xa=class extends Pt{constructor(e=new en,t=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Yh.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(Yh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,b=p;g<b;g++){let m=l.getX(g);To.fromBufferAttribute(h,m),Kh(To,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,b=p;g<b;g++)To.fromBufferAttribute(h,g),Kh(To,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kh(i,e,t,n,s,r,a){let o=Pl.distanceSqToPoint(i);if(o<t){let c=new z;Pl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var va=class extends Kt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},As=class extends Kt{constructor(e,t,n=Ji,s,r,a,o=qt,c=qt,l,f=ur,h=1){if(f!==ur&&f!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_a=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ki=class i extends en{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],p=[],g=0,b=[],m=n/2,d=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(p,2));function _(){let v=new z,w=new z,R=0,I=(t-e)/n;for(let A=0;A<=r;A++){let M=[],y=A/r,T=y*(t-e)+e;for(let E=0;E<=s;E++){let F=E/s,N=F*c+o,B=Math.sin(N),V=Math.cos(N);w.x=T*B,w.y=-y*n+m,w.z=T*V,h.push(w.x,w.y,w.z),v.set(B,I,V).normalize(),u.push(v.x,v.y,v.z),p.push(F,1-y),M.push(g++)}b.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let y=b[M][A],T=b[M+1][A],E=b[M+1][A+1],F=b[M][A+1];(e>0||M!==0)&&(f.push(y,T,F),R+=3),(t>0||M!==r-1)&&(f.push(T,E,F),R+=3)}l.addGroup(d,R,0),d+=R}function x(v){let w=g,R=new We,I=new z,A=0,M=v===!0?e:t,y=v===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;let T=g;for(let E=0;E<=s;E++){let N=E/s*c+o,B=Math.cos(N),V=Math.sin(N);I.x=M*V,I.y=m*y,I.z=M*B,h.push(I.x,I.y,I.z),u.push(0,y,0),R.x=B*.5+.5,R.y=V*.5*y+.5,p.push(R.x,R.y),g++}for(let E=0;E<s;E++){let F=w+E,N=T+E;v===!0?f.push(N,N+1,F):f.push(N+1,N,F),A+=3}l.addGroup(d,A,v===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ya=class i extends Ki{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ei=class i extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,h=e/o,u=t/c,p=[],g=[],b=[],m=[];for(let d=0;d<f;d++){let _=d*u-a;for(let x=0;x<l;x++){let v=x*h-r;g.push(v,-_,0),b.push(0,0,1),m.push(x/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let x=_+l*d,v=_+l*(d+1),w=_+1+l*(d+1),R=_+1+l*d;p.push(x,v,R),p.push(v,w,R)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(b,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mr=class i extends en{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],h=new z,u=new z,p=[],g=[],b=[],m=[];for(let d=0;d<=n;d++){let _=[],x=d/n,v=0;d===0&&a===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let R=w/t;h.x=-e*Math.cos(s+R*r)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(s+R*r)*Math.sin(a+x*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),b.push(u.x,u.y,u.z),m.push(R+v,1-x),_.push(l++)}f.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let x=f[d][_+1],v=f[d][_],w=f[d+1][_],R=f[d+1][_+1];(d!==0||a>0)&&p.push(x,v,R),(d!==n-1||c<Math.PI)&&p.push(v,w,R)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(b,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ma=class i extends en{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],f=new z,h=new z,u=new z;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let b=g/s*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let b=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;a.push(b,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Es=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sa=class extends yn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Oo=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function um(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Hf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=e,o=2*t-n;break;case Rl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case El:a=e,c=2*n-t;break;case Rl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,d=-u*m+2*u*b-u*g,_=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,x=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let w=0;w!==o;++w)r[w]=d*a[f+w]+_*a[l+w]+x*a[c+w]+v*a[h+w];return r}},zo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),h=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*f;return r}},Vo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case Ms:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&lm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,u=h-n,p=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[u+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ms;var Ei=class extends En{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ys;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};wa.prototype.ValueTypeName="color";var li=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="number";var Ho=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Yt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ui=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends En{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ys;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};hi.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,n=[],s=Rf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(fm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(En.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let f=um(c);c=Jh(c,1,f),l=Jh(l,1,f),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new li(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],f=l.name.match(r);if(f&&f.length>1){let h=f[1],u=s[h];u||(s[h]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,p,g,b){if(p.length!==0){let m=[],d=[];Hf(p,m,d,g),m.length!==0&&b.push(new h(u,m,d))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let b=0;b<u[g].morphTargets.length;b++)p[u[g].morphTargets[b]]=-1;for(let b in p){let m=[],d=[];for(let _=0;_!==u[g].morphTargets.length;++_){let x=u[g];m.push(x.time),d.push(x.morphTarget===b?1:0)}s.push(new li(".morphTargetInfluence["+b+"]",m,d))}c=p.length*a}else{let p=".bones["+t[h].name+"]";n(hi,p+".position",u,"pos",s),n(ui,p+".quaternion",u,"rot",s),n(hi,p+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return wa;case"quaternion":return ui;case"bool":case"boolean":return Ei;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hm(i.type);if(i.times===void 0){let t=[],n=[];Hf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gf=new Go,ti=class{constructor(e){this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Il=class extends Error{constructor(e,t){super(e),this.response=t}},Rs=class extends ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=Mi[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,b=0,m=new ReadableStream({start(d){_();function _(){h.read().then(({done:x,value:v})=>{if(x)d.close();else{b+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let R=0,I=f.length;R<I;R++){let A=f[R];A.onProgress&&A.onProgress(w)}d.enqueue(v),_()}},x=>{d.error(x)})}}});return new Response(m)}else throw new Il(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{oi.add(`file:${e}`,l);let f=Mi[e];delete Mi[e];for(let h=0,u=f.length;h<u;h++){let p=f[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let f=Mi[e];if(f===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let h=0,u=f.length;h<u;h++){let p=f[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,Wo=class extends ti{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=or.get(a);h===void 0&&(h=[],or.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=hr("img");function c(){f(),t&&t(this);let h=or.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onLoad&&p.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function l(h){f(),s&&s(h),oi.remove(`image:${e}`);let u=or.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(h)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Aa=class extends ti{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Wn,o=new Rs(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(f){if(s!==void 0)s(f);else{console.error(f);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:Gn,a.wrapT=l.wrapT!==void 0?l.wrapT:Gn,a.magFilter=l.magFilter!==void 0?l.magFilter:vt,a.minFilter=l.minFilter!==void 0?l.minFilter:vt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=cn),l.mipmapCount===1&&(a.minFilter=vt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}},Ci=class extends ti{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new Wo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ml=new He,Zh=new z,$h=new z,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=class extends Ea{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Cs=class extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qh=new He,ia=new z,Sl=new z,Ll=class extends Ea{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ia.setFromMatrixPosition(e.matrixWorld),n.position.copy(ia),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-ia.x,-ia.y,-ia.z),Qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh,n.coordinateSystem,n.reversedDepth)}},Pi=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ii=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends Ea{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var wl=new WeakMap,Ra=class extends ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(wl.has(a)===!0)s&&s(wl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),wl.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qo=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nu="\\[\\]\\.:\\/",dm=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",pm="[^"+nu.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",iu),gm=/(WCOD+)?/.source.replace("WCOD",pm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),vm=new RegExp("^"+mm+gm+bm+xm+"$"),_m=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Nl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var ef=new He,Is=class{constructor(e,t,n=0,s=1/0){this.ray=new ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(e,t=!0,n=[]){return Fl(e,this,n,t),n.sort(tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fl(e[s],this,n,t);return n.sort(tf),n}};function tf(i,e){return i.distance-e.distance}function Fl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Fl(r[a],e,t,!0)}}function su(i,e,t,n){let s=ym(n);switch(t){case jl:return i*e;case Ar:return i*e/s.components*s.byteLength;case cc:return i*e/s.components*s.byteLength;case Kl:return i*e*2/s.components*s.byteLength;case lc:return i*e*2/s.components*s.byteLength;case Yl:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case uc:return i*e*4/s.components*s.byteLength;case Da:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(e,8)/4;case hc:case dc:return Math.max(i,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Lc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i){switch(i){case kn:case Gl:return{byteLength:1,components:1};case Tr:case Wl:case Et:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Ji:case rc:case nn:return{byteLength:4,components:1};case ql:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sm(i){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let f=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,f);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){let g=h[u],b=h[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,h[u]=b)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){let b=h[p];i.bufferSubData(l,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
\t
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Mg=`struct PhysicalMaterial {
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
}`,Sg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eb=`uniform vec3 color;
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
}`,tb=`uniform float rotation;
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
}`,nb=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Dm,batching_vertex:Lm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:km,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Hm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:jm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:Zm,emissivemap_fragment:$m,emissivemap_pars_fragment:Qm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:cg,fog_fragment:lg,fog_pars_fragment:ug,gradientmap_pars_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:dg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:bg,lights_toon_pars_fragment:xg,lights_phong_fragment:vg,lights_phong_pars_fragment:_g,lights_physical_fragment:yg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Cg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Dg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:kg,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:Vg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Jg,opaque_fragment:Zg,packing:$g,premultiplied_alpha_fragment:Qg,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:c0,skinbase_vertex:l0,skinning_pars_vertex:u0,skinning_vertex:h0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:b0,transmission_pars_fragment:x0,uv_pars_fragment:v0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:M0,background_vert:S0,background_frag:w0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:E0,cube_frag:R0,depth_vert:C0,depth_frag:P0,distanceRGBA_vert:I0,distanceRGBA_frag:D0,equirect_vert:L0,equirect_frag:U0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:k0,meshlambert_vert:B0,meshlambert_frag:z0,meshmatcap_vert:V0,meshmatcap_frag:H0,meshnormal_vert:G0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:X0,meshphysical_vert:j0,meshphysical_frag:Y0,meshtoon_vert:K0,meshtoon_frag:J0,points_vert:Z0,points_frag:$0,shadow_vert:Q0,shadow_frag:eb,sprite_vert:tb,sprite_frag:nb},Le={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},di={basic:{uniforms:gn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:gn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:gn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:gn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:gn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:gn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:gn([Le.points,Le.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:gn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:gn([Le.common,Le.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:gn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:gn([Le.sprite,Le.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:gn([Le.common,Le.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:gn([Le.lights,Le.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};di.physical={uniforms:gn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var zc={r:0,b:0,g:0},ks=new On,ib=new He;function sb(i,e,t,n,s,r,a){let o=new Ne(0),c=r===!0?0:1,l,f,h=null,u=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function b(x){let v=!1,w=g(x);w===null?d(o,c):w&&w.isColor&&(d(w,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===Ia)?(f===void 0&&(f=new It(new ji(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Os(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ks.copy(v.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(ks)),f.material.toneMapped=ot.getTransfer(w.colorSpace)!==mt,(h!==w||u!==w.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=w,u=w.version,p=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new It(new ei(2,2),new gt({name:"BackgroundMaterial",uniforms:Os(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,v){x.getRGB(zc,tu(i)),n.buffers.color.setClear(zc.r,zc.g,zc.b,v,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:b,addToRenderList:m,dispose:_}}function rb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,T,E,F,N){let B=!1,V=h(F,E,T);r!==V&&(r=V,l(r.object)),B=p(y,F,E,N),B&&g(y,F,E,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(y,T,E,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function h(y,T,E){let F=E.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let B=N[T.id];B===void 0&&(B={},N[T.id]=B);let V=B[F];return V===void 0&&(V=u(c()),B[F]=V),V}function u(y){let T=[],E=[],F=[];for(let N=0;N<t;N++)T[N]=0,E[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:E,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,T,E,F){let N=r.attributes,B=T.attributes,V=0,H=E.getAttributes();for(let k in H)if(H[k].location>=0){let te=N[k],de=B[k];if(de===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),te===void 0||te.attribute!==de||de&&te.data!==de.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(y,T,E,F){let N={},B=T.attributes,V=0,H=E.getAttributes();for(let k in H)if(H[k].location>=0){let te=B[k];te===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(te=y.instanceColor));let de={};de.attribute=te,te&&te.data&&(de.data=te.data),N[k]=de,V++}r.attributes=N,r.attributesNum=V,r.index=F}function b(){let y=r.newAttributes;for(let T=0,E=y.length;T<E;T++)y[T]=0}function m(y){d(y,0)}function d(y,T){let E=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;E[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),N[y]!==T&&(i.vertexAttribDivisor(y,T),N[y]=T)}function _(){let y=r.newAttributes,T=r.enabledAttributes;for(let E=0,F=T.length;E<F;E++)T[E]!==y[E]&&(i.disableVertexAttribArray(E),T[E]=0)}function x(y,T,E,F,N,B,V){V===!0?i.vertexAttribIPointer(y,T,E,N,B):i.vertexAttribPointer(y,T,E,F,N,B)}function v(y,T,E,F){b();let N=F.attributes,B=E.getAttributes(),V=T.defaultAttributeValues;for(let H in B){let k=B[H];if(k.location>=0){let W=N[H];if(W===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(W=y.instanceColor)),W!==void 0){let te=W.normalized,de=W.itemSize,ye=e.get(W);if(ye===void 0)continue;let $=ye.buffer,J=ye.type,me=ye.bytesPerElement,G=J===i.INT||J===i.UNSIGNED_INT||W.gpuType===rc;if(W.isInterleavedBufferAttribute){let D=W.data,ne=D.stride,X=W.offset;if(D.isInstancedInterleavedBuffer){for(let re=0;re<k.locationSize;re++)d(k.location+re,D.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let re=0;re<k.locationSize;re++)m(k.location+re);i.bindBuffer(i.ARRAY_BUFFER,$);for(let re=0;re<k.locationSize;re++)x(k.location+re,de/k.locationSize,J,te,ne*me,(X+de/k.locationSize*re)*me,G)}else{if(W.isInstancedBufferAttribute){for(let D=0;D<k.locationSize;D++)d(k.location+D,W.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let D=0;D<k.locationSize;D++)m(k.location+D);i.bindBuffer(i.ARRAY_BUFFER,$);for(let D=0;D<k.locationSize;D++)x(k.location+D,de/k.locationSize,J,te,de*me,de/k.locationSize*D*me,G)}}else if(V!==void 0){let te=V[H];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(k.location,te);break;case 3:i.vertexAttrib3fv(k.location,te);break;case 4:i.vertexAttrib4fv(k.location,te);break;default:i.vertexAttrib1fv(k.location,te)}}}}_()}function w(){A();for(let y in n){let T=n[y];for(let E in T){let F=T[E];for(let N in F)f(F[N].object),delete F[N];delete T[E]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let E in T){let F=T[E];for(let N in F)f(F[N].object),delete F[N];delete T[E]}delete n[y.id]}function I(y){for(let T in n){let E=n[T];if(E[y.id]===void 0)continue;let F=E[y.id];for(let N in F)f(F[N].object),delete F[N];delete E[y.id]}}function A(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function ab(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),t.update(f,n,h))}function o(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g];t.update(p,n,1)}function c(l,f,h,u){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],f[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let g=0;for(let b=0;b<h;b++)g+=f[b]*u[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ob(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Mn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let A=I===Et&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==kn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==nn&&!A)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:R}}function cb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{let _=r?0:n,x=_*4,v=d.clippingState||null;c.value=v,v=f(g,u,x,p);for(let w=0;w!==x;++w)v[w]=t[w];d.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,p,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let d=p+b*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,v=p;x!==b;++x,v+=4)a.copy(h[x]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function lb(i){let e=new WeakMap;function t(a,o){return o===nc?a.mapping=Us:o===ic&&(a.mapping=Ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===nc||o===ic)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Uo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Cr=4,Wf=[.125,.215,.35,.446,.526,.582],Vs=20,ru=new Ii,qf=new Ne,au=null,ou=0,cu=0,lu=!1,zs=(1+Math.sqrt(5))/2,Rr=1/zs,Xf=[new z(-zs,Rr,0),new z(zs,Rr,0),new z(-Rr,0,zs),new z(Rr,0,zs),new z(0,zs,-Rr),new z(0,zs,Rr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ub=new z,Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ub}=r;au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(au,ou,cu),this._renderer.xr.enabled=lu,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Et,format:Mn,colorSpace:jt,depthBuffer:!1},s=jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hb(r)),this._blurMaterial=fb(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,ru)}_sceneToCubeUV(e,t,n,s,r){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(qf),h.toneMapping=Li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let b=new an({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new It(new ji,b),d=!1,_=e.background;_?_.isColor&&(b.color.copy(_),e.background=null,d=!0):(b.color.copy(qf),d=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[x]));let w=this._cubeSize;Vc(s,v*w,x>2?w:0,w,w),h.setRenderTarget(s),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Us||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new It(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Vc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ru)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xf[(s-r-1)%Xf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new It(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vs-1),b=r/g,m=isFinite(r)?1+Math.floor(f*b):Vs;m>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let d=[],_=0;for(let I=0;I<Vs;++I){let A=I/b,M=Math.exp(-A*A/2);d.push(M),I===0?_+=M:I<m&&(_+=2*M)}for(let I=0;I<d.length;I++)d[I]=d[I]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let v=this._sizeLods[s],w=3*v*(s>x-Cr?s-x+Cr:0),R=4*(this._cubeSize-v);Vc(t,w,R,3*v,2*v),c.setRenderTarget(t),c.render(h,ru)}};function hb(i){let e=[],t=[],n=[],s=i,r=i-Cr+1+Wf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Cr?c=Wf[a-i+Cr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,g=6,b=3,m=2,d=1,_=new Float32Array(b*g*p),x=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,A=R>2?0:-1,M=[I,A,0,I+2/3,A,0,I+2/3,A+1,0,I,A,0,I+2/3,A+1,0,I,A+1,0];_.set(M,b*g*R),x.set(u,m*g*R);let y=[R,R,R,R,R,R];v.set(y,d*g*R)}let w=new en;w.setAttribute("position",new Wt(_,b)),w.setAttribute("uv",new Wt(x,m)),w.setAttribute("faceIndex",new Wt(v,d)),e.push(w),s>Cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jf(i,e,t){let n=new Ft(i,e,t);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fb(i,e,t){let n=new Float32Array(Vs),s=new z(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vu(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Yf(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Kf(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function vu(){return`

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
	`}function db(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===nc||c===ic,f=c===Us||c===Ns;if(l||f){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ir(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new Ir(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function pb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mb(i,e,t,n){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(h){let u=[],p=h.index,g=h.attributes.position,b=0;if(p!==null){let _=p.array;b=p.version;for(let x=0,v=_.length;x<v;x+=3){let w=_[x+0],R=_[x+1],I=_[x+2];u.push(w,R,R,I,I,w)}}else if(g!==void 0){let _=g.array;b=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let w=x+0,R=x+1,I=x+2;u.push(w,R,R,I,I,w)}}else return;let m=new(eu(u)?ua:la)(u,1);m.version=b;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function f(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:f}}function gb(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function f(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(u,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,b,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*b[_];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function bb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xb(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let v=o.attributes.position.count*x,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*w*4*h),I=new ca(R,v,w,h);I.type=nn,I.needsUpdate=!0;let A=x*4;for(let y=0;y<h;y++){let T=m[y],E=d[y],F=_[y],N=v*w*4*y;for(let B=0;B<T.count;B++){let V=B*A;p===!0&&(s.fromBufferAttribute(T,B),R[N+V+0]=s.x,R[N+V+1]=s.y,R[N+V+2]=s.z,R[N+V+3]=0),g===!0&&(s.fromBufferAttribute(E,B),R[N+V+4]=s.x,R[N+V+5]=s.y,R[N+V+6]=s.z,R[N+V+7]=0),b===!0&&(s.fromBufferAttribute(F,B),R[N+V+8]=s.x,R[N+V+9]=s.y,R[N+V+10]=s.z,R[N+V+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new We(v,w)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function vb(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var pd=new Kt,Jf=new As(1,1),md=new ca,gd=new pr,bd=new fa,Zf=[],$f=[],Qf=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zf[s];if(r===void 0&&(r=new Float32Array(s),Zf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wc(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function wb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),$t(t,n)}}function Tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),$t(t,n)}}function Ab(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),$t(t,n)}}function Eb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Ib(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Nb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=Zl,r=Jf):r=pd,t.setTexture2D(e||r,s)}function Fb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gd,s)}function Ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bd,s)}function kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||md,s)}function Bb(i){switch(i){case 5126:return _b;case 35664:return yb;case 35665:return Mb;case 35666:return Sb;case 35674:return wb;case 35675:return Tb;case 35676:return Ab;case 5124:case 35670:return Eb;case 35667:case 35671:return Rb;case 35668:case 35672:return Cb;case 35669:case 35673:return Pb;case 5125:return Ib;case 36294:return Db;case 36295:return Lb;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return kb}}function zb(i,e){i.uniform1fv(this.addr,e)}function Vb(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hb(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Gb(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Wb(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qb(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xb(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jb(i,e){i.uniform1iv(this.addr,e)}function Yb(i,e){i.uniform2iv(this.addr,e)}function Kb(i,e){i.uniform3iv(this.addr,e)}function Jb(i,e){i.uniform4iv(this.addr,e)}function Zb(i,e){i.uniform1uiv(this.addr,e)}function $b(i,e){i.uniform2uiv(this.addr,e)}function Qb(i,e){i.uniform3uiv(this.addr,e)}function ex(i,e){i.uniform4uiv(this.addr,e)}function tx(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||pd,r[a])}function nx(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gd,r[a])}function ix(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bd,r[a])}function sx(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||md,r[a])}function rx(i){switch(i){case 5126:return zb;case 35664:return Vb;case 35665:return Hb;case 35666:return Gb;case 35674:return Wb;case 35675:return qb;case 35676:return Xb;case 5124:case 35670:return jb;case 35667:case 35671:return Yb;case 35668:case 35672:return Kb;case 35669:case 35673:return Jb;case 5125:return Zb;case 36294:return $b;case 36295:return Qb;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bb(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function ax(i,e,t){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){nd(t,l===void 0?new hu(o,i,e):new fu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new du(o),nd(t,h)),t=h}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ax(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ox=37297,cx=0;function lx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sd=new nt;function ux(i){ot._getMatrix(sd,ot.workingColorSpace,i);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(e),o)}else return r}function hx(i,e){let t=ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,e){let t;switch(e){case yf:t="Linear";break;case Mf:t="Reinhard";break;case Sf:t="Cineon";break;case wf:t="ACESFilmic";break;case tc:t="AgX";break;case Af:t="Neutral";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hc=new z;function dx(){ot.getLuminanceCoefficients(Hc);let i=Hc.x.toFixed(4),e=Hc.y.toFixed(4),t=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oa(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(bx,vx)}var xx=new Map;function vx(i,e){let t=Qe[e];if(t===void 0){let n=xx.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(_x,yx)}function yx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ns&&(e="ENVMAP_MODE_REFRACTION"),e}function Tx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:e="ENVMAP_BLENDING_MULTIPLY";break;case vf:e="ENVMAP_BLENDING_MIX";break;case _f:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ex(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Mx(t),l=Sx(t),f=wx(t),h=Tx(t),u=Ax(t),p=px(t),g=mx(r),b=s.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),d.length>0&&(d+=`
`)):(m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),d=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Li?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,hx("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=pu(a),a=ad(a,t),a=od(a,t),o=pu(o),o=ad(o,t),o=od(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=_+m+a,v=_+d+o,w=id(s,s.VERTEX_SHADER,x),R=id(s,s.FRAGMENT_SHADER,v);s.attachShader(b,w),s.attachShader(b,R),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function I(T){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(b)||"",F=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(R)||"",B=E.trim(),V=F.trim(),H=N.trim(),k=!0,W=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,w,R);else{let te=rd(s,w,"vertex"),de=rd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+te+`
`+de)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||H==="")&&(W=!1);W&&(T.diagnostics={runnable:k,programLog:B,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(w),s.deleteShader(R),A=new Pr(s,b),M=gx(s,b)}let A;this.getUniforms=function(){return A===void 0&&I(this),A};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,ox)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=R,this}var Rx=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};function Cx(i,e,t,n,s,r,a){let o=new mr,c=new mu,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,T,E,F){let N=E.fog,B=F.geometry,V=M.isMeshStandardMaterial?E.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),k=H&&H.mapping===Ia?H.image.height:null,W=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,de=te!==void 0?te.length:0,ye=0;B.morphAttributes.position!==void 0&&(ye=1),B.morphAttributes.normal!==void 0&&(ye=2),B.morphAttributes.color!==void 0&&(ye=3);let $,J,me,G;if(W){let Ce=di[W];$=Ce.vertexShader,J=Ce.fragmentShader}else $=M.vertexShader,J=M.fragmentShader,c.update(M),me=c.getVertexShaderID(M),G=c.getFragmentShaderID(M);let D=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),X=F.isInstancedMesh===!0,re=F.isBatchedMesh===!0,_e=!!M.map,Pe=!!M.matcap,C=!!H,pe=!!M.aoMap,ie=!!M.lightMap,Te=!!M.bumpMap,Me=!!M.normalMap,qe=!!M.displacementMap,ve=!!M.emissiveMap,ze=!!M.metalnessMap,ct=!!M.roughnessMap,Q=M.anisotropy>0,P=M.clearcoat>0,S=M.dispersion>0,O=M.iridescence>0,j=M.sheen>0,Y=M.transmission>0,q=Q&&!!M.anisotropyMap,we=P&&!!M.clearcoatMap,fe=P&&!!M.clearcoatNormalMap,ge=P&&!!M.clearcoatRoughnessMap,xe=O&&!!M.iridescenceMap,ue=O&&!!M.iridescenceThicknessMap,be=j&&!!M.sheenColorMap,De=j&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,Se=!!M.specularColorMap,Ge=!!M.specularIntensityMap,U=Y&&!!M.transmissionMap,Z=Y&&!!M.thicknessMap,oe=!!M.gradientMap,ae=!!M.alphaMap,he=M.alphaTest>0,se=!!M.alphaHash,Ee=!!M.extensions,Fe=Li;M.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Ke={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:J,defines:M.defines,customVertexShaderID:me,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:re,batchingColor:re&&F._colorsTexture!==null,instancing:X,instancingColor:X&&F.instanceColor!==null,instancingMorph:X&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:jt,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:Pe,envMap:C,envMapMode:C&&H.mapping,envMapCubeUVHeight:k,aoMap:pe,lightMap:ie,bumpMap:Te,normalMap:Me,displacementMap:u&&qe,emissiveMap:ve,normalMapObjectSpace:Me&&M.normalMapType===If,normalMapTangentSpace:Me&&M.normalMapType===Bc,metalnessMap:ze,roughnessMap:ct,anisotropy:Q,anisotropyMap:q,clearcoat:P,clearcoatMap:we,clearcoatNormalMap:fe,clearcoatRoughnessMap:ge,dispersion:S,iridescence:O,iridescenceMap:xe,iridescenceThicknessMap:ue,sheen:j,sheenColorMap:be,sheenRoughnessMap:De,specularMap:Ie,specularColorMap:Se,specularIntensityMap:Ge,transmission:Y,transmissionMap:U,thicknessMap:Z,gradientMap:oe,opaque:M.transparent===!1&&M.blending===vs&&M.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:se,combine:M.combine,mapUv:_e&&b(M.map.channel),aoMapUv:pe&&b(M.aoMap.channel),lightMapUv:ie&&b(M.lightMap.channel),bumpMapUv:Te&&b(M.bumpMap.channel),normalMapUv:Me&&b(M.normalMap.channel),displacementMapUv:qe&&b(M.displacementMap.channel),emissiveMapUv:ve&&b(M.emissiveMap.channel),metalnessMapUv:ze&&b(M.metalnessMap.channel),roughnessMapUv:ct&&b(M.roughnessMap.channel),anisotropyMapUv:q&&b(M.anisotropyMap.channel),clearcoatMapUv:we&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&b(M.sheenRoughnessMap.channel),specularMapUv:Ie&&b(M.specularMap.channel),specularColorMapUv:Se&&b(M.specularColorMap.channel),specularIntensityMapUv:Ge&&b(M.specularIntensityMap.channel),transmissionMapUv:U&&b(M.transmissionMap.channel),thicknessMapUv:Z&&b(M.thicknessMap.channel),alphaMapUv:ae&&b(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Me||Q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(_e||ae),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ye,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)y.push(T),y.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(_(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let y=g[M.type],T;if(y){let E=di[y];T=ni.clone(E.uniforms)}else T=M.uniforms;return T}function w(M,y){let T;for(let E=0,F=f.length;E<F;E++){let N=f[E];if(N.cacheKey===y){T=N,++T.usedTimes;break}}return T===void 0&&(T=new Ex(i,y,M,r),f.push(T)),T}function R(M){if(--M.usedTimes===0){let y=f.indexOf(M);f[y]=f[f.length-1],f.pop(),M.destroy()}}function I(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:w,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:A}}function Px(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,u,p,g,b,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=b,d.group=m),e++,d}function o(h,u,p,g,b,m){let d=a(h,u,p,g,b,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,u,p,g,b,m){let d=a(h,u,p,g,b,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,u){t.length>1&&t.sort(h||Ix),n.length>1&&n.sort(u||ud),s.length>1&&s.sort(u||ud)}function f(){for(let h=e,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function Dx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hd,i.set(n,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ne};break;case"SpotLight":t={position:new z,direction:new z,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Nx=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ox(i){let e=new Lx,t=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new He,a=new He;function o(l){let f=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,b=0,m=0,d=0,_=0,x=0,v=0,w=0,R=0,I=0;l.sort(Fx);for(let M=0,y=l.length;M<y;M++){let T=l[M],E=T.color,F=T.intensity,N=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=E.r*F,h+=E.g*F,u+=E.b*F;else if(T.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(T.sh.coefficients[V],F);I++}else if(T.isDirectionalLight){let V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,k=t.get(T);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=T.shadow.matrix,_++}n.directional[p]=V,p++}else if(T.isSpotLight){let V=e.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(E).multiplyScalar(F),V.distance=N,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,n.spot[b]=V;let H=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,H.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[b]=H.matrix,T.castShadow){let k=t.get(T);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[b]=k,n.spotShadowMap[b]=B,v++}b++}else if(T.isRectAreaLight){let V=e.get(T);V.color.copy(E).multiplyScalar(F),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=V,m++}else if(T.isPointLight){let V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){let H=T.shadow,k=t.get(T);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=T.shadow.matrix,x++}n.point[g]=V,g++}else if(T.isHemisphereLight){let V=e.get(T);V.skyColor.copy(T.color).multiplyScalar(F),V.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==w||A.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,A.directionalLength=p,A.pointLength=g,A.spotLength=b,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=w,A.numLightProbes=I,n.version=Nx++)}function c(l,f){let h=0,u=0,p=0,g=0,b=0,m=f.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let x=l[d];if(x.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(x.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let v=n.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function fd(i){let e=new Ox(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function kx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fd(i),e.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`;function Vx(i,e,t){let n=new qn,s=new We,r=new We,a=new ut,o=new Oo({depthPacking:Pf}),c=new ko,l={},f=t.maxTextureSize,h={[Nn]:on,[on]:Nn,[Jt]:Jt},u=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new It(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let d=this.type;this.render=function(R,I,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),E=i.state;E.setBlending(tn),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let F=d!==fi&&this.type===fi,N=d===fi&&this.type!==fi;for(let B=0,V=R.length;B<V;B++){let H=R[B],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let W=k.getFrameExtents();if(s.multiply(W),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/W.x),s.x=r.x*W.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/W.y),s.y=r.y*W.y,k.mapSize.y=r.y)),k.map===null||F===!0||N===!0){let de=this.type!==fi?{minFilter:qt,magFilter:qt}:{};k.map!==null&&k.map.dispose(),k.map=new Ft(s.x,s.y,de),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let te=k.getViewportCount();for(let de=0;de<te;de++){let ye=k.getViewport(de);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),E.viewport(a),k.updateMatrices(H,de),n=k.getFrustum(),v(I,A,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===fi&&_(k,A),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,T)};function _(R,I){let A=e.update(b);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ft(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,A,u,b,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,A,p,b,null)}function x(R,I,A,M){let y=null,T=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)y=T;else if(y=A.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let E=y.uuid,F=I.uuid,N=l[E];N===void 0&&(N={},l[E]=N);let B=N[F];B===void 0&&(B=y.clone(),N[F]=B,I.addEventListener("dispose",w)),y=B}if(y.visible=I.visible,y.wireframe=I.wireframe,M===fi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:h[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let E=i.properties.get(y);E.light=A}return y}function v(R,I,A,M,y){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===fi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let F=e.update(R),N=R.material;if(Array.isArray(N)){let B=F.groups;for(let V=0,H=B.length;V<H;V++){let k=B[V],W=N[k.materialIndex];if(W&&W.visible){let te=x(R,W,M,y);R.onBeforeShadow(i,R,I,A,F,te,k),i.renderBufferDirect(A,null,F,te,R,k),R.onAfterShadow(i,R,I,A,F,te,k)}}}else if(N.visible){let B=x(R,N,M,y);R.onBeforeShadow(i,R,I,A,F,B,null),i.renderBufferDirect(A,null,F,B,R,null),R.onAfterShadow(i,R,I,A,F,B,null)}}let E=R.children;for(let F=0,N=E.length;F<N;F++)v(E[F],I,A,M,y)}function w(R){R.target.removeEventListener("dispose",w);for(let A in l){let M=l[A],y=R.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Hx={[Yo]:Ko,[Jo]:Qo,[Zo]:ec,[_s]:$o,[Ko]:Yo,[Qo]:Jo,[ec]:Zo,[$o]:_s};function Gx(i,e){function t(){let U=!1,Z=new ut,oe=null,ae=new ut(0,0,0,0);return{setMask:function(he){oe!==he&&!U&&(i.colorMask(he,he,he,he),oe=he)},setLocked:function(he){U=he},setClear:function(he,se,Ee,Fe,Ke){Ke===!0&&(he*=Fe,se*=Fe,Ee*=Fe),Z.set(he,se,Ee,Fe),ae.equals(Z)===!1&&(i.clearColor(he,se,Ee,Fe),ae.copy(Z))},reset:function(){U=!1,oe=null,ae.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,oe=null,ae=null,he=null;return{setReversed:function(se){if(Z!==se){let Ee=e.get("EXT_clip_control");se?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),Z=se;let Fe=he;he=null,this.setClear(Fe)}},getReversed:function(){return Z},setTest:function(se){se?D(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(se){oe!==se&&!U&&(i.depthMask(se),oe=se)},setFunc:function(se){if(Z&&(se=Hx[se]),ae!==se){switch(se){case Yo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=se}},setLocked:function(se){U=se},setClear:function(se){he!==se&&(Z&&(se=1-se),i.clearDepth(se),he=se)},reset:function(){U=!1,oe=null,ae=null,he=null,Z=!1}}}function s(){let U=!1,Z=null,oe=null,ae=null,he=null,se=null,Ee=null,Fe=null,Ke=null;return{setTest:function(Ce){U||(Ce?D(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!U&&(i.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,Je,je){(oe!==Ce||ae!==Je||he!==je)&&(i.stencilFunc(Ce,Je,je),oe=Ce,ae=Je,he=je)},setOp:function(Ce,Je,je){(se!==Ce||Ee!==Je||Fe!==je)&&(i.stencilOp(Ce,Je,je),se=Ce,Ee=Je,Fe=je)},setLocked:function(Ce){U=Ce},setClear:function(Ce){Ke!==Ce&&(i.clearStencil(Ce),Ke=Ce)},reset:function(){U=!1,Z=null,oe=null,ae=null,he=null,se=null,Ee=null,Fe=null,Ke=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,p=[],g=null,b=!1,m=null,d=null,_=null,x=null,v=null,w=null,R=null,I=new Ne(0,0,0),A=0,M=!1,y=null,T=null,E=null,F=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=H>=2);let W=null,te={},de=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),$=new ut().fromArray(de),J=new ut().fromArray(ye);function me(U,Z,oe,ae){let he=new Uint8Array(4),se=i.createTexture();i.bindTexture(U,se),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<oe;Ee++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(Z+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return se}let G={};G[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(i.DEPTH_TEST),a.setFunc(_s),Te(!1),Me(Ol),D(i.CULL_FACE),pe(tn);function D(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function ne(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function X(U,Z){return h[U]!==Z?(i.bindFramebuffer(U,Z),h[U]=Z,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Z),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function re(U,Z){let oe=p,ae=!1;if(U){oe=u.get(Z),oe===void 0&&(oe=[],u.set(Z,oe));let he=U.textures;if(oe.length!==he.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ee=he.length;se<Ee;se++)oe[se]=i.COLOR_ATTACHMENT0+se;oe.length=he.length,ae=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ae=!0);ae&&i.drawBuffers(oe)}function _e(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Pe={[Fn]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};Pe[of]=i.MIN,Pe[cf]=i.MAX;let C={[Ls]:i.ZERO,[lf]:i.ONE,[uf]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[Pa]:i.DST_COLOR,[Ca]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,Z,oe,ae,he,se,Ee,Fe,Ke,Ce){if(U===tn){b===!0&&(ne(i.BLEND),b=!1);return}if(b===!1&&(D(i.BLEND),b=!0),U!==jo){if(U!==m||Ce!==M){if((d!==Fn||v!==Fn)&&(i.blendEquation(i.FUNC_ADD),d=Fn,v=Fn),Ce)switch(U){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,x=null,w=null,R=null,I.set(0,0,0),A=0,m=U,M=Ce}return}he=he||Z,se=se||oe,Ee=Ee||ae,(Z!==d||he!==v)&&(i.blendEquationSeparate(Pe[Z],Pe[he]),d=Z,v=he),(oe!==_||ae!==x||se!==w||Ee!==R)&&(i.blendFuncSeparate(C[oe],C[ae],C[se],C[Ee]),_=oe,x=ae,w=se,R=Ee),(Fe.equals(I)===!1||Ke!==A)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Ke),I.copy(Fe),A=Ke),m=U,M=!1}function ie(U,Z){U.side===Jt?ne(i.CULL_FACE):D(i.CULL_FACE);let oe=U.side===on;Z&&(oe=!oe),Te(oe),U.blending===vs&&U.transparent===!1?pe(tn):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ae=U.stencilWrite;o.setTest(ae),ae&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Me(U){U!==nf?(D(i.CULL_FACE),U!==T&&(U===Ol?i.cullFace(i.BACK):U===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),T=U}function qe(U){U!==E&&(V&&i.lineWidth(U),E=U)}function ve(U,Z,oe){U?(D(i.POLYGON_OFFSET_FILL),(F!==Z||N!==oe)&&(i.polygonOffset(Z,oe),F=Z,N=oe)):ne(i.POLYGON_OFFSET_FILL)}function ze(U){U?D(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function ct(U){U===void 0&&(U=i.TEXTURE0+B-1),W!==U&&(i.activeTexture(U),W=U)}function Q(U,Z,oe){oe===void 0&&(W===null?oe=i.TEXTURE0+B-1:oe=W);let ae=te[oe];ae===void 0&&(ae={type:void 0,texture:void 0},te[oe]=ae),(ae.type!==U||ae.texture!==Z)&&(W!==oe&&(i.activeTexture(oe),W=oe),i.bindTexture(U,Z||G[U]),ae.type=U,ae.texture=Z)}function P(){let U=te[W];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function De(U){J.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Ie(U,Z){let oe=l.get(Z);oe===void 0&&(oe=new WeakMap,l.set(Z,oe));let ae=oe.get(U);ae===void 0&&(ae=i.getUniformBlockIndex(Z,U.name),oe.set(U,ae))}function Se(U,Z){let ae=l.get(Z).get(U);c.get(Z)!==ae&&(i.uniformBlockBinding(Z,ae,U.__bindingPointIndex),c.set(Z,ae))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},W=null,te={},h={},u=new WeakMap,p=[],g=null,b=!1,m=null,d=null,_=null,x=null,v=null,w=null,R=null,I=new Ne(0,0,0),A=0,M=!1,y=null,T=null,E=null,F=null,N=null,$.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:ne,bindFramebuffer:X,drawBuffers:re,useProgram:_e,setBlending:pe,setMaterial:ie,setFlipSided:Te,setCullFace:Me,setLineWidth:qe,setPolygonOffset:ve,setScissorTest:ze,activeTexture:ct,bindTexture:Q,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:xe,texImage3D:ue,updateUBOMapping:Ie,uniformBlockBinding:Se,texStorage2D:fe,texStorage3D:ge,texSubImage2D:j,texSubImage3D:Y,compressedTexSubImage2D:q,compressedTexSubImage3D:we,scissor:be,viewport:De,reset:Ge}}function Wx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):hr("canvas")}function b(P,S,O){let j=1,Y=Q(P);if((Y.width>O||Y.height>O)&&(j=O/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(j*Y.width),we=Math.floor(j*Y.height);h===void 0&&(h=g(q,we));let fe=S?g(q,we):h;return fe.width=q,fe.height=we,fe.getContext("2d").drawImage(P,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+q+"x"+we+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,S,O,j,Y=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=S;if(S===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),S===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){let we=Y?aa:ot.getTransfer(j);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=we===mt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(P,S){let O;return P?S===null||S===Ji||S===Zi?O=i.DEPTH24_STENCIL8:S===nn?O=i.DEPTH32F_STENCIL8:S===Tr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===Zi?O=i.DEPTH_COMPONENT24:S===nn?O=i.DEPTH_COMPONENT32F:S===Tr&&(O=i.DEPTH_COMPONENT16),O}function w(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==qt&&P.minFilter!==vt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=P.target;S.removeEventListener("dispose",R),A(S),S.isVideoTexture&&f.delete(S)}function I(P){let S=P.target;S.removeEventListener("dispose",I),y(S)}function A(P){let S=n.get(P);if(S.__webglInit===void 0)return;let O=P.source,j=u.get(O);if(j){let Y=j[S.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&M(P),Object.keys(j).length===0&&u.delete(O)}n.remove(P)}function M(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let O=P.source,j=u.get(O);delete j[S.__cacheKey],a.memory.textures--}function y(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let Y=0;Y<S.__webglFramebuffer[j].length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[j][Y]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=P.textures;for(let j=0,Y=O.length;j<Y;j++){let q=n.get(O[j]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(P)}let T=0;function E(){T=0}function F(){let P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function N(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function B(P,S){let O=n.get(P);if(P.isVideoTexture&&ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(O,P,S);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function V(P,S){let O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){G(O,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function H(P,S){let O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){G(O,P,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function k(P,S){let O=n.get(P);if(P.version>0&&O.__version!==P.version){D(O,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let W={[dn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},te={[qt]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},de={[Df]:i.NEVER,[kf]:i.ALWAYS,[Lf]:i.LESS,[Zl]:i.LEQUAL,[Uf]:i.EQUAL,[Of]:i.GEQUAL,[Nf]:i.GREATER,[Ff]:i.NOTEQUAL};function ye(P,S){if(S.type===nn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===vt||S.magFilter===wr||S.magFilter===Fs||S.magFilter===cn||S.minFilter===vt||S.minFilter===wr||S.minFilter===Fs||S.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qt||S.minFilter!==Fs&&S.minFilter!==cn||S.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $(P,S){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R));let j=S.source,Y=u.get(j);Y===void 0&&(Y={},u.set(j,Y));let q=N(S);if(q!==P.__cacheKey){Y[q]===void 0&&(Y[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Y[q].usedTimes++;let we=Y[P.__cacheKey];we!==void 0&&(Y[P.__cacheKey].usedTimes--,we.usedTimes===0&&M(S)),P.__cacheKey=q,P.__webglTexture=Y[q].texture}return O}function J(P,S,O){return Math.floor(Math.floor(P/O)/S)}function me(P,S,O,j){let q=P.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,j,S.data);else{q.sort((ue,be)=>ue.start-be.start);let we=0;for(let ue=1;ue<q.length;ue++){let be=q[we],De=q[ue],Ie=be.start+be.count,Se=J(De.start,S.width,4),Ge=J(be.start,S.width,4);De.start<=Ie+1&&Se===Ge&&J(De.start+De.count-1,S.width,4)===Se?be.count=Math.max(be.count,De.start+De.count-be.start):(++we,q[we]=De)}q.length=we+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),ge=i.getParameter(i.UNPACK_SKIP_PIXELS),xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ue=0,be=q.length;ue<be;ue++){let De=q[ue],Ie=Math.floor(De.start/4),Se=Math.ceil(De.count/4),Ge=Ie%S.width,U=Math.floor(Ie/S.width),Z=Se,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ge,U,Z,oe,O,j,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function G(P,S,O){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let Y=$(P,S),q=S.source;t.bindTexture(j,P.__webglTexture,i.TEXTURE0+O);let we=n.get(q);if(q.version!==we.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);let fe=ot.getPrimaries(ot.workingColorSpace),ge=S.colorSpace===Ui?null:ot.getPrimaries(S.colorSpace),xe=S.colorSpace===Ui||fe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ue=b(S.image,!1,s.maxTextureSize);ue=ct(S,ue);let be=r.convert(S.format,S.colorSpace),De=r.convert(S.type),Ie=x(S.internalFormat,be,De,S.colorSpace,S.isVideoTexture);ye(j,S);let Se,Ge=S.mipmaps,U=S.isVideoTexture!==!0,Z=we.__version===void 0||Y===!0,oe=q.dataReady,ae=w(S,ue);if(S.isDepthTexture)Ie=v(S.format===$i,S.type),Z&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ie,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ue.width,ue.height,0,be,De,null));else if(S.isDataTexture)if(Ge.length>0){U&&Z&&t.texStorage2D(i.TEXTURE_2D,ae,Ie,Ge[0].width,Ge[0].height);for(let he=0,se=Ge.length;he<se;he++)Se=Ge[he],U?oe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Se.width,Se.height,be,De,Se.data):t.texImage2D(i.TEXTURE_2D,he,Ie,Se.width,Se.height,0,be,De,Se.data);S.generateMipmaps=!1}else U?(Z&&t.texStorage2D(i.TEXTURE_2D,ae,Ie,ue.width,ue.height),oe&&me(S,ue,be,De)):t.texImage2D(i.TEXTURE_2D,0,Ie,ue.width,ue.height,0,be,De,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ie,Ge[0].width,Ge[0].height,ue.depth);for(let he=0,se=Ge.length;he<se;he++)if(Se=Ge[he],S.format!==Mn)if(be!==null)if(U){if(oe)if(S.layerUpdates.size>0){let Ee=su(Se.width,Se.height,S.format,S.type);for(let Fe of S.layerUpdates){let Ke=Se.data.subarray(Fe*Ee/Se.data.BYTES_PER_ELEMENT,(Fe+1)*Ee/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Fe,Se.width,Se.height,1,be,Ke)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,ue.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ie,Se.width,Se.height,ue.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,ue.depth,be,De,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ie,Se.width,Se.height,ue.depth,0,be,De,Se.data)}else{U&&Z&&t.texStorage2D(i.TEXTURE_2D,ae,Ie,Ge[0].width,Ge[0].height);for(let he=0,se=Ge.length;he<se;he++)Se=Ge[he],S.format!==Mn?be!==null?U?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ie,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?oe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Se.width,Se.height,be,De,Se.data):t.texImage2D(i.TEXTURE_2D,he,Ie,Se.width,Se.height,0,be,De,Se.data)}else if(S.isDataArrayTexture)if(U){if(Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ie,ue.width,ue.height,ue.depth),oe)if(S.layerUpdates.size>0){let he=su(ue.width,ue.height,S.format,S.type);for(let se of S.layerUpdates){let Ee=ue.data.subarray(se*he/ue.data.BYTES_PER_ELEMENT,(se+1)*he/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,be,De,Ee)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,De,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ue.width,ue.height,ue.depth,0,be,De,ue.data);else if(S.isData3DTexture)U?(Z&&t.texStorage3D(i.TEXTURE_3D,ae,Ie,ue.width,ue.height,ue.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,De,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ue.width,ue.height,ue.depth,0,be,De,ue.data);else if(S.isFramebufferTexture){if(Z)if(U)t.texStorage2D(i.TEXTURE_2D,ae,Ie,ue.width,ue.height);else{let he=ue.width,se=ue.height;for(let Ee=0;Ee<ae;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ie,he,se,0,be,De,null),he>>=1,se>>=1}}else if(Ge.length>0){if(U&&Z){let he=Q(Ge[0]);t.texStorage2D(i.TEXTURE_2D,ae,Ie,he.width,he.height)}for(let he=0,se=Ge.length;he<se;he++)Se=Ge[he],U?oe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,be,De,Se):t.texImage2D(i.TEXTURE_2D,he,Ie,be,De,Se);S.generateMipmaps=!1}else if(U){if(Z){let he=Q(ue);t.texStorage2D(i.TEXTURE_2D,ae,Ie,he.width,he.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,De,ue)}else t.texImage2D(i.TEXTURE_2D,0,Ie,be,De,ue);m(S)&&d(j),we.__version=q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function D(P,S,O){if(S.image.length!==6)return;let j=$(P,S),Y=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);let q=n.get(Y);if(Y.version!==q.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let we=ot.getPrimaries(ot.workingColorSpace),fe=S.colorSpace===Ui?null:ot.getPrimaries(S.colorSpace),ge=S.colorSpace===Ui||we===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,ue=S.image[0]&&S.image[0].isDataTexture,be=[];for(let se=0;se<6;se++)!xe&&!ue?be[se]=b(S.image[se],!0,s.maxCubemapSize):be[se]=ue?S.image[se].image:S.image[se],be[se]=ct(S,be[se]);let De=be[0],Ie=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),Ge=x(S.internalFormat,Ie,Se,S.colorSpace),U=S.isVideoTexture!==!0,Z=q.__version===void 0||j===!0,oe=Y.dataReady,ae=w(S,De);ye(i.TEXTURE_CUBE_MAP,S);let he;if(xe){U&&Z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ge,De.width,De.height);for(let se=0;se<6;se++){he=be[se].mipmaps;for(let Ee=0;Ee<he.length;Ee++){let Fe=he[Ee];S.format!==Mn?Ie!==null?U?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,Fe.width,Fe.height,Ie,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,Ge,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,Fe.width,Fe.height,Ie,Se,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,Ge,Fe.width,Fe.height,0,Ie,Se,Fe.data)}}}else{if(he=S.mipmaps,U&&Z){he.length>0&&ae++;let se=Q(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ge,se.width,se.height)}for(let se=0;se<6;se++)if(ue){U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,be[se].width,be[se].height,Ie,Se,be[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ge,be[se].width,be[se].height,0,Ie,Se,be[se].data);for(let Ee=0;Ee<he.length;Ee++){let Ke=he[Ee].image[se].image;U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,Ke.width,Ke.height,Ie,Se,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,Ge,Ke.width,Ke.height,0,Ie,Se,Ke.data)}}else{U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ie,Se,be[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ge,Ie,Se,be[se]);for(let Ee=0;Ee<he.length;Ee++){let Fe=he[Ee];U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,Ie,Se,Fe.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,Ge,Ie,Se,Fe.image[se])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),q.__version=Y.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ne(P,S,O,j,Y,q){let we=r.convert(O.format,O.colorSpace),fe=r.convert(O.type),ge=x(O.internalFormat,we,fe,O.colorSpace),xe=n.get(S),ue=n.get(O);if(ue.__renderTarget=S,!xe.__hasExternalTextures){let be=Math.max(1,S.width>>q),De=Math.max(1,S.height>>q);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,q,ge,be,De,S.depth,0,we,fe,null):t.texImage2D(Y,q,ge,be,De,0,we,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,ue.__webglTexture,0,qe(S)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,ue.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(P,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let j=S.depthTexture,Y=j&&j.isDepthTexture?j.type:null,q=v(S.stencilBuffer,Y),we=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=qe(S);ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,q,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,P)}else{let j=S.textures;for(let Y=0;Y<j.length;Y++){let q=j[Y],we=r.convert(q.format,q.colorSpace),fe=r.convert(q.type),ge=x(q.internalFormat,we,fe,q.colorSpace),xe=qe(S);O&&ve(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ge,S.width,S.height):ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let Y=j.__webglTexture,q=qe(S);if(S.depthTexture.format===ur)ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(S.depthTexture.format===$i)ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function _e(P){let S=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let Y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),S.__depthDisposeCallback=Y}S.__boundDepthTexture=j}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let j=P.texture.mipmaps;j&&j.length>0?re(S.__webglFramebuffer[0],P):re(S.__webglFramebuffer,P)}else if(O){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),X(S.__webglDepthbuffer[j],P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,q)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),X(S.__webglDepthbuffer,P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(P,S,O){let j=n.get(P);S!==void 0&&ne(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&_e(P)}function C(P){let S=P.texture,O=n.get(P),j=n.get(S);P.addEventListener("dispose",I);let Y=P.textures,q=P.isWebGLCubeRenderTarget===!0,we=Y.length>1;if(we||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let ge=0;ge<S.mipmaps.length;ge++)O.__webglFramebuffer[fe][ge]=i.createFramebuffer()}else O.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)O.__webglFramebuffer[fe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(we)for(let fe=0,ge=Y.length;fe<ge;fe++){let xe=n.get(Y[fe]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ve(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<Y.length;fe++){let ge=Y[fe];O.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);let xe=r.convert(ge.format,ge.colorSpace),ue=r.convert(ge.type),be=x(ge.internalFormat,xe,ue,ge.colorSpace,P.isXRRenderTarget===!0),De=qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,be,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),X(O.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)ne(O.__webglFramebuffer[fe][ge],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ge);else ne(O.__webglFramebuffer[fe],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let fe=0,ge=Y.length;fe<ge;fe++){let xe=Y[fe],ue=n.get(xe),be=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ue.__webglTexture),ye(be,xe),ne(O.__webglFramebuffer,P,xe,i.COLOR_ATTACHMENT0+fe,be,0),m(xe)&&d(be)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,j.__webglTexture),ye(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)ne(O.__webglFramebuffer[ge],P,S,i.COLOR_ATTACHMENT0,fe,ge);else ne(O.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,fe,0);m(S)&&d(fe),t.unbindTexture()}P.depthBuffer&&_e(P)}function pe(P){let S=P.textures;for(let O=0,j=S.length;O<j;O++){let Y=S[O];if(m(Y)){let q=_(P),we=n.get(Y).__webglTexture;t.bindTexture(q,we),d(q),t.unbindTexture()}}}let ie=[],Te=[];function Me(P){if(P.samples>0){if(ve(P)===!1){let S=P.textures,O=P.width,j=P.height,Y=i.COLOR_BUFFER_BIT,q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(P),fe=S.length>1;if(fe)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let ge=P.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let ue=n.get(S[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,Y,i.NEAREST),c===!0&&(ie.length=0,Te.length=0,ie.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ie.push(q),Te.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let ue=n.get(S[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function qe(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ze(P){let S=a.render.frame;f.get(P)!==S&&(f.set(P,S),P.update())}function ct(P,S){let O=P.colorSpace,j=P.format,Y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==jt&&O!==Ui&&(ot.getTransfer(O)===mt?(j!==Mn||Y!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Q(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=E,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=Pe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ve}function qx(i,e){function t(n,s=Ui){let r,a=ot.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Et)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===Mn)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Ar)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Kl)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===Da||n===La||n===Ua||n===Na)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Lc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Fc||n===Oc||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:Xx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,u=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new bu,d={},_=t.getContextAttributes(),x=null,v=null,w=[],R=[],I=new We,A=null,M=new Nt;M.viewport=new ut;let y=new Nt;y.viewport=new ut;let T=[M,y],E=new qo,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let D=w[G];return D===void 0&&(D=new gr,w[G]=D),D.getTargetRaySpace()},this.getControllerGrip=function(G){let D=w[G];return D===void 0&&(D=new gr,w[G]=D),D.getGripSpace()},this.getHand=function(G){let D=w[G];return D===void 0&&(D=new gr,w[G]=D),D.getHandSpace()};function B(G){let D=R.indexOf(G.inputSource);if(D===-1)return;let ne=w[D];ne!==void 0&&(ne.update(G.inputSource,G.frame,l||a),ne.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let G=0;G<w.length;G++){let D=R[G];D!==null&&(R[G]=null,w[G].disconnect(D))}F=null,N=null,m.reset();for(let G in d)delete d[G];e.setRenderTarget(x),p=null,u=null,h=null,s=null,v=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,X=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?$i:ur,X=_.stencil?Zi:Ji);let _e={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(_e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Ft(u.textureWidth,u.textureHeight,{format:Mn,type:kn,depthTexture:new As(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ft(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(G){for(let D=0;D<G.removed.length;D++){let ne=G.removed[D],X=R.indexOf(ne);X>=0&&(R[X]=null,w[X].disconnect(ne))}for(let D=0;D<G.added.length;D++){let ne=G.added[D],X=R.indexOf(ne);if(X===-1){for(let _e=0;_e<w.length;_e++)if(_e>=R.length){R.push(ne),X=_e;break}else if(R[_e]===null){R[_e]=ne,X=_e;break}if(X===-1)break}let re=w[X];re&&re.connect(ne)}}let k=new z,W=new z;function te(G,D,ne){k.setFromMatrixPosition(D.matrixWorld),W.setFromMatrixPosition(ne.matrixWorld);let X=k.distanceTo(W),re=D.projectionMatrix.elements,_e=ne.projectionMatrix.elements,Pe=re[14]/(re[10]-1),C=re[14]/(re[10]+1),pe=(re[9]+1)/re[5],ie=(re[9]-1)/re[5],Te=(re[8]-1)/re[0],Me=(_e[8]+1)/_e[0],qe=Pe*Te,ve=Pe*Me,ze=X/(-Te+Me),ct=ze*-Te;if(D.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ct),G.translateZ(ze),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),re[10]===-1)G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let Q=Pe+ze,P=C+ze,S=qe-ct,O=ve+(X-ct),j=pe*C/P*Q,Y=ie*C/P*Q;G.projectionMatrix.makePerspective(S,O,j,Y,Q,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function de(G,D){D===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(D.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let D=G.near,ne=G.far;m.texture!==null&&(m.depthNear>0&&(D=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),E.near=y.near=M.near=D,E.far=y.far=M.far=ne,(F!==E.near||N!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),F=E.near,N=E.far),E.layers.mask=G.layers.mask|6,M.layers.mask=E.layers.mask&3,y.layers.mask=E.layers.mask&5;let X=G.parent,re=E.cameras;de(E,X);for(let _e=0;_e<re.length;_e++)de(re[_e],X);re.length===2?te(E,M,y):E.projectionMatrix.copy(M.projectionMatrix),ye(G,E,X)};function ye(G,D,ne){ne===null?G.matrix.copy(D.matrixWorld):(G.matrix.copy(ne.matrixWorld),G.matrix.invert(),G.matrix.multiply(D.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ss*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(G){return d[G]};let $=null;function J(G,D){if(f=D.getViewerPose(l||a),g=D,f!==null){let ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let X=!1;ne.length!==E.cameras.length&&(E.cameras.length=0,X=!0);for(let C=0;C<ne.length;C++){let pe=ne[C],ie=null;if(p!==null)ie=p.getViewport(pe);else{let Me=h.getViewSubImage(u,pe);ie=Me.viewport,C===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let Te=T[C];Te===void 0&&(Te=new Nt,Te.layers.enable(C),Te.viewport=new ut,T[C]=Te),Te.matrix.fromArray(pe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(pe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ie.x,ie.y,ie.width,ie.height),C===0&&(E.matrix.copy(Te.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),X===!0&&E.cameras.push(Te)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let C=h.getDepthInformation(ne[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(re&&re.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<ne.length;C++){let pe=ne[C].camera;if(pe){let ie=d[pe];ie||(ie=new _a,d[pe]=ie);let Te=h.getCameraImage(pe);ie.sourceTexture=Te}}}}for(let ne=0;ne<w.length;ne++){let X=R[ne],re=w[ne];X!==null&&re!==void 0&&re.update(X,D,l||a)}$&&$(G,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),g=null}let me=new dd;me.setAnimationLoop(J),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}},Bs=new On,Yx=new He;function Kx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,tu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,x,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),b(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,_,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),x=_.envMap,v=_.envMapRotation;x&&(m.envMap.value=x,Bs.copy(v),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Bs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let v=x.program;n.uniformBlockBinding(_,v)}function l(_,x){let v=s[_.id];v===void 0&&(g(_),v=f(_),s[_.id]=v,_.addEventListener("dispose",m));let w=x.program;n.updateUBOMapping(_,w);let R=e.render.frame;r[_.id]!==R&&(u(_),r[_.id]=R)}function f(_){let x=h();_.__bindingPointIndex=x;let v=i.createBuffer(),w=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let x=s[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,I=v.length;R<I;R++){let A=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,y=A.length;M<y;M++){let T=A[M];if(p(T,R,M,w)===!0){let E=T.__offset,F=Array.isArray(T.value)?T.value:[T.value],N=0;for(let B=0;B<F.length;B++){let V=F[B],H=b(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,E+N,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,x,v,w){let R=_.value,I=x+"_"+v;if(w[I]===void 0)return typeof R=="number"||typeof R=="boolean"?w[I]=R:w[I]=R.clone(),!0;{let A=w[I];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return w[I]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function g(_){let x=_.uniforms,v=0,w=16;for(let I=0,A=x.length;I<A;I++){let M=Array.isArray(x[I])?x[I]:[x[I]];for(let y=0,T=M.length;y<T;y++){let E=M[y],F=Array.isArray(E.value)?E.value:[E.value];for(let N=0,B=F.length;N<B;N++){let V=F[N],H=b(V),k=v%w,W=k%H.boundary,te=k+W;v+=W,te!==0&&w-te<H.storage&&(v+=w-te),E.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=H.storage}}}let R=v%w;return R>0&&(v+=w-R),_.__size=v,_.__cache={},this}function b(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Gc=class{constructor(e={}){let{canvas:t=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=wt;let R=0,I=0,A=null,M=-1,y=null,T=new ut,E=new ut,F=null,N=new Ne(0),B=0,V=t.width,H=t.height,k=1,W=null,te=null,de=new ut(0,0,V,H),ye=new ut(0,0,V,H),$=!1,J=new qn,me=!1,G=!1,D=new He,ne=new z,X=new ut,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Pe(){return A===null?k:1}let C=n;function pe(L,K){return t.getContext(L,K)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",he,!1),C===null){let K="webgl2";if(C=pe(K,L),C===null)throw pe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ie,Te,Me,qe,ve,ze,ct,Q,P,S,O,j,Y,q,we,fe,ge,xe,ue,be,De,Ie,Se,Ge;function U(){ie=new pb(C),ie.init(),Ie=new qx(C,ie),Te=new ob(C,ie,e,Ie),Me=new Gx(C,ie),Te.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),qe=new bb(C),ve=new Px,ze=new Wx(C,ie,Me,ve,Te,Ie,qe),ct=new lb(v),Q=new db(v),P=new Sm(C),Se=new rb(C,P),S=new mb(C,P,qe,Se),O=new vb(C,S,P,qe),ue=new xb(C,Te,ze),fe=new cb(ve),j=new Cx(v,ct,Q,ie,Te,Se,fe),Y=new Kx(v,ve),q=new Dx,we=new kx(ie),xe=new sb(v,ct,Q,Me,O,p,c),ge=new Vx(v,O,Te),Ge=new Jx(C,qe,Te,Me),be=new ab(C,ie,qe),De=new gb(C,ie,qe),qe.programs=j.programs,v.capabilities=Te,v.extensions=ie,v.properties=ve,v.renderLists=q,v.shadowMap=ge,v.state=Me,v.info=qe}U();let Z=new xu(v,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let L=ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(V,H,!1))},this.getSize=function(L){return L.set(V,H)},this.setSize=function(L,K,ce=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=L,H=K,t.width=Math.floor(L*k),t.height=Math.floor(K*k),ce===!0&&(t.style.width=L+"px",t.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(V*k,H*k).floor()},this.setDrawingBufferSize=function(L,K,ce){V=L,H=K,k=ce,t.width=Math.floor(L*ce),t.height=Math.floor(K*ce),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(T)},this.getViewport=function(L){return L.copy(de)},this.setViewport=function(L,K,ce,le){L.isVector4?de.set(L.x,L.y,L.z,L.w):de.set(L,K,ce,le),Me.viewport(T.copy(de).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(ye)},this.setScissor=function(L,K,ce,le){L.isVector4?ye.set(L.x,L.y,L.z,L.w):ye.set(L,K,ce,le),Me.scissor(E.copy(ye).multiplyScalar(k).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(L){Me.setScissorTest($=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){te=L},this.getClearColor=function(L){return L.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,ce=!0){let le=0;if(L){let ee=!1;if(A!==null){let Ae=A.texture.format;ee=Ae===uc||Ae===lc||Ae===cc}if(ee){let Ae=A.texture.type,Ue=Ae===kn||Ae===Ji||Ae===Tr||Ae===Zi||Ae===ac||Ae===oc,Ve=xe.getClearColor(),Oe=xe.getClearAlpha(),Ze=Ve.r,$e=Ve.g,Xe=Ve.b;Ue?(g[0]=Ze,g[1]=$e,g[2]=Xe,g[3]=Oe,C.clearBufferuiv(C.COLOR,0,g)):(b[0]=Ze,b[1]=$e,b[2]=Xe,b[3]=Oe,C.clearBufferiv(C.COLOR,0,b))}else le|=C.COLOR_BUFFER_BIT}K&&(le|=C.DEPTH_BUFFER_BIT),ce&&(le|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",he,!1),xe.dispose(),q.dispose(),we.dispose(),ve.dispose(),ct.dispose(),Q.dispose(),O.dispose(),Se.dispose(),Ge.dispose(),j.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",je),Z.removeEventListener("sessionend",yt),ht.stop()};function oe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=qe.autoReset,K=ge.enabled,ce=ge.autoUpdate,le=ge.needsUpdate,ee=ge.type;U(),qe.autoReset=L,ge.enabled=K,ge.autoUpdate=ce,ge.needsUpdate=le,ge.type=ee}function he(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function se(L){let K=L.target;K.removeEventListener("dispose",se),Ee(K)}function Ee(L){Fe(L),ve.remove(L)}function Fe(L){let K=ve.get(L).programs;K!==void 0&&(K.forEach(function(ce){j.releaseProgram(ce)}),L.isShaderMaterial&&j.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ce,le,ee,Ae){K===null&&(K=re);let Ue=ee.isMesh&&ee.matrixWorld.determinant()<0,Ve=jr(L,K,ce,le,ee);Me.setMaterial(le,Ue);let Oe=ce.index,Ze=1;if(le.wireframe===!0){if(Oe=S.getWireframeAttribute(ce),Oe===void 0)return;Ze=2}let $e=ce.drawRange,Xe=ce.attributes.position,at=$e.start*Ze,bt=($e.start+$e.count)*Ze;Ae!==null&&(at=Math.max(at,Ae.start*Ze),bt=Math.min(bt,(Ae.start+Ae.count)*Ze)),Oe!==null?(at=Math.max(at,0),bt=Math.min(bt,Oe.count)):Xe!=null&&(at=Math.max(at,0),bt=Math.min(bt,Xe.count));let Ut=bt-at;if(Ut<0||Ut===1/0)return;Se.setup(ee,le,Ve,ce,Oe);let St,xt=be;if(Oe!==null&&(St=P.get(Oe),xt=De,xt.setIndex(St)),ee.isMesh)le.wireframe===!0?(Me.setLineWidth(le.wireframeLinewidth*Pe()),xt.setMode(C.LINES)):xt.setMode(C.TRIANGLES);else if(ee.isLine){let Ye=le.linewidth;Ye===void 0&&(Ye=1),Me.setLineWidth(Ye*Pe()),ee.isLineSegments?xt.setMode(C.LINES):ee.isLineLoop?xt.setMode(C.LINE_LOOP):xt.setMode(C.LINE_STRIP)}else ee.isPoints?xt.setMode(C.POINTS):ee.isSprite&&xt.setMode(C.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))xt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ye=ee._multiDrawStarts,Rt=ee._multiDrawCounts,lt=ee._multiDrawCount,In=Oe?P.get(Oe).bytesPerElement:1,js=ve.get(le).currentProgram.getUniforms();for(let Dn=0;Dn<lt;Dn++)js.setValue(C,"_gl_DrawID",Dn),xt.render(Ye[Dn]/In,Rt[Dn])}else if(ee.isInstancedMesh)xt.renderInstances(at,Ut,ee.count);else if(ce.isInstancedBufferGeometry){let Ye=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Rt=Math.min(ce.instanceCount,Ye);xt.renderInstances(at,Ut,Rt)}else xt.render(at,Ut)};function Ke(L,K,ce){L.transparent===!0&&L.side===Jt&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,Tn(L,K,ce),L.side=Nn,L.needsUpdate=!0,Tn(L,K,ce),L.side=Jt):Tn(L,K,ce)}this.compile=function(L,K,ce=null){ce===null&&(ce=L),d=we.get(ce),d.init(K),x.push(d),ce.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(d.pushLight(ee),ee.castShadow&&d.pushShadow(ee))}),L!==ce&&L.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(d.pushLight(ee),ee.castShadow&&d.pushShadow(ee))}),d.setupLights();let le=new Set;return L.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ae=ee.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let Ve=Ae[Ue];Ke(Ve,ce,ee),le.add(Ve)}else Ke(Ae,ce,ee),le.add(Ae)}),d=x.pop(),le},this.compileAsync=function(L,K,ce=null){let le=this.compile(L,K,ce);return new Promise(ee=>{function Ae(){if(le.forEach(function(Ue){ve.get(Ue).currentProgram.isReady()&&le.delete(Ue)}),le.size===0){ee(L);return}setTimeout(Ae,10)}ie.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ce=null;function Je(L){Ce&&Ce(L)}function je(){ht.stop()}function yt(){ht.start()}let ht=new dd;ht.setAnimationLoop(Je),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(L){Ce=L,Z.setAnimationLoop(L),L===null?ht.stop():ht.start()},Z.addEventListener("sessionstart",je),Z.addEventListener("sessionend",yt),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(K),K=Z.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,K,A),d=we.get(L,x.length),d.init(K),x.push(d),D.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),J.setFromProjectionMatrix(D,$n,K.reversedDepth),G=this.localClippingEnabled,me=fe.init(this.clippingPlanes,G),m=q.get(L,_.length),m.init(),_.push(m),Z.enabled===!0&&Z.isPresenting===!0){let Ae=v.xr.getDepthSensingMesh();Ae!==null&&Mt(Ae,K,-1/0,v.sortObjects)}Mt(L,K,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,te),_e=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,_e&&xe.addToRenderList(m,L),this.info.render.frame++,me===!0&&fe.beginShadows();let ce=d.state.shadowsArray;ge.render(ce,L,K),me===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,ee=m.transmissive;if(d.setupLights(),K.isArrayCamera){let Ae=K.cameras;if(ee.length>0)for(let Ue=0,Ve=Ae.length;Ue<Ve;Ue++){let Oe=Ae[Ue];ft(le,ee,L,Oe)}_e&&xe.render(L);for(let Ue=0,Ve=Ae.length;Ue<Ve;Ue++){let Oe=Ae[Ue];Bt(m,L,Oe,Oe.viewport)}}else ee.length>0&&ft(le,ee,L,K),_e&&xe.render(L),Bt(m,L,K);A!==null&&I===0&&(ze.updateMultisampleRenderTarget(A),ze.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(v,L,K),Se.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(d=x[x.length-1],me===!0&&fe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Mt(L,K,ce,le){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){le&&X.setFromMatrixPosition(L.matrixWorld).applyMatrix4(D);let Ue=O.update(L),Ve=L.material;Ve.visible&&m.push(L,Ue,Ve,ce,X.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){let Ue=O.update(L),Ve=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),X.copy(L.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),X.copy(Ue.boundingSphere.center)),X.applyMatrix4(L.matrixWorld).applyMatrix4(D)),Array.isArray(Ve)){let Oe=Ue.groups;for(let Ze=0,$e=Oe.length;Ze<$e;Ze++){let Xe=Oe[Ze],at=Ve[Xe.materialIndex];at&&at.visible&&m.push(L,Ue,at,ce,X.z,Xe)}}else Ve.visible&&m.push(L,Ue,Ve,ce,X.z,null)}}let Ae=L.children;for(let Ue=0,Ve=Ae.length;Ue<Ve;Ue++)Mt(Ae[Ue],K,ce,le)}function Bt(L,K,ce,le){let ee=L.opaque,Ae=L.transmissive,Ue=L.transparent;d.setupLightsView(ce),me===!0&&fe.setGlobalState(v.clippingPlanes,ce),le&&Me.viewport(T.copy(le)),ee.length>0&&Lt(ee,K,ce),Ae.length>0&&Lt(Ae,K,ce),Ue.length>0&&Lt(Ue,K,ce),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ft(L,K,ce,le){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[le.id]===void 0&&(d.state.transmissionRenderTarget[le.id]=new Ft(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Et:kn,minFilter:cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let Ae=d.state.transmissionRenderTarget[le.id],Ue=le.viewport||T;Ae.setSize(Ue.z*v.transmissionResolutionScale,Ue.w*v.transmissionResolutionScale);let Ve=v.getRenderTarget(),Oe=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(Ae),v.getClearColor(N),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),_e&&xe.render(ce);let $e=v.toneMapping;v.toneMapping=Li;let Xe=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),d.setupLightsView(le),me===!0&&fe.setGlobalState(v.clippingPlanes,le),Lt(L,ce,le),ze.updateMultisampleRenderTarget(Ae),ze.updateRenderTargetMipmap(Ae),ie.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let bt=0,Ut=K.length;bt<Ut;bt++){let St=K[bt],xt=St.object,Ye=St.geometry,Rt=St.material,lt=St.group;if(Rt.side===Jt&&xt.layers.test(le.layers)){let In=Rt.side;Rt.side=on,Rt.needsUpdate=!0,Ht(xt,ce,le,Ye,Rt,lt),Rt.side=In,Rt.needsUpdate=!0,at=!0}}at===!0&&(ze.updateMultisampleRenderTarget(Ae),ze.updateRenderTargetMipmap(Ae))}v.setRenderTarget(Ve,Oe,Ze),v.setClearColor(N,B),Xe!==void 0&&(le.viewport=Xe),v.toneMapping=$e}function Lt(L,K,ce){let le=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,Ae=L.length;ee<Ae;ee++){let Ue=L[ee],Ve=Ue.object,Oe=Ue.geometry,Ze=Ue.group,$e=Ue.material;$e.allowOverride===!0&&le!==null&&($e=le),Ve.layers.test(ce.layers)&&Ht(Ve,K,ce,Oe,$e,Ze)}}function Ht(L,K,ce,le,ee,Ae){L.onBeforeRender(v,K,ce,le,ee,Ae),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ee.onBeforeRender(v,K,ce,le,L,Ae),ee.transparent===!0&&ee.side===Jt&&ee.forceSinglePass===!1?(ee.side=on,ee.needsUpdate=!0,v.renderBufferDirect(ce,K,le,ee,L,Ae),ee.side=Nn,ee.needsUpdate=!0,v.renderBufferDirect(ce,K,le,ee,L,Ae),ee.side=Jt):v.renderBufferDirect(ce,K,le,ee,L,Ae),L.onAfterRender(v,K,ce,le,ee,Ae)}function Tn(L,K,ce){K.isScene!==!0&&(K=re);let le=ve.get(L),ee=d.state.lights,Ae=d.state.shadowsArray,Ue=ee.state.version,Ve=j.getParameters(L,ee.state,Ae,K,ce),Oe=j.getProgramCacheKey(Ve),Ze=le.programs;le.environment=L.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(L.isMeshStandardMaterial?Q:ct).get(L.envMap||le.environment),le.envMapRotation=le.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",se),Ze=new Map,le.programs=Ze);let $e=Ze.get(Oe);if($e!==void 0){if(le.currentProgram===$e&&le.lightsStateVersion===Ue)return ki(L,Ve),$e}else Ve.uniforms=j.getUniforms(L),L.onBeforeCompile(Ve,v),$e=j.acquireProgram(Ve,Oe),Ze.set(Oe,$e),le.uniforms=Ve.uniforms;let Xe=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=fe.uniform),ki(L,Ve),le.needsLights=eo(L),le.lightsStateVersion=Ue,le.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.lightProbe.value=ee.state.probe,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.directionalShadowMap.value=ee.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotShadowMap.value=ee.state.spotShadowMap,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMap.value=ee.state.pointShadowMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.currentProgram=$e,le.uniformsList=null,$e}function Oi(L){if(L.uniformsList===null){let K=L.currentProgram.getUniforms();L.uniformsList=Pr.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function ki(L,K){let ce=ve.get(L);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function jr(L,K,ce,le,ee){K.isScene!==!0&&(K=re),ze.resetTextureUnits();let Ae=K.fog,Ue=le.isMeshStandardMaterial?K.environment:null,Ve=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jt,Oe=(le.isMeshStandardMaterial?Q:ct).get(le.envMap||Ue),Ze=le.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,$e=!!ce.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Xe=!!ce.morphAttributes.position,at=!!ce.morphAttributes.normal,bt=!!ce.morphAttributes.color,Ut=Li;le.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let St=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,xt=St!==void 0?St.length:0,Ye=ve.get(le),Rt=d.state.lights;if(me===!0&&(G===!0||L!==y)){let xn=L===y&&le.id===M;fe.setState(le,L,xn)}let lt=!1;le.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Rt.state.version||Ye.outputColorSpace!==Ve||ee.isBatchedMesh&&Ye.batching===!1||!ee.isBatchedMesh&&Ye.batching===!0||ee.isBatchedMesh&&Ye.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ye.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ye.instancing===!1||!ee.isInstancedMesh&&Ye.instancing===!0||ee.isSkinnedMesh&&Ye.skinning===!1||!ee.isSkinnedMesh&&Ye.skinning===!0||ee.isInstancedMesh&&Ye.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ye.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ye.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ye.instancingMorph===!1&&ee.morphTexture!==null||Ye.envMap!==Oe||le.fog===!0&&Ye.fog!==Ae||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==fe.numPlanes||Ye.numIntersection!==fe.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==$e||Ye.morphTargets!==Xe||Ye.morphNormals!==at||Ye.morphColors!==bt||Ye.toneMapping!==Ut||Ye.morphTargetsCount!==xt)&&(lt=!0):(lt=!0,Ye.__version=le.version);let In=Ye.currentProgram;lt===!0&&(In=Tn(le,K,ee));let js=!1,Dn=!1,Kr=!1,Ct=In.getUniforms(),zn=Ye.uniforms;if(Me.useProgram(In.program)&&(js=!0,Dn=!0,Kr=!0),le.id!==M&&(M=le.id,Dn=!0),js||y!==L){Me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ct.setValue(C,"projectionMatrix",L.projectionMatrix),Ct.setValue(C,"viewMatrix",L.matrixWorldInverse);let An=Ct.map.cameraPosition;An!==void 0&&An.setValue(C,ne.setFromMatrixPosition(L.matrixWorld)),Te.logarithmicDepthBuffer&&Ct.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ct.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,Dn=!0,Kr=!0)}if(ee.isSkinnedMesh){Ct.setOptional(C,ee,"bindMatrix"),Ct.setOptional(C,ee,"bindMatrixInverse");let xn=ee.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ct.setValue(C,"boneTexture",xn.boneTexture,ze))}ee.isBatchedMesh&&(Ct.setOptional(C,ee,"batchingTexture"),Ct.setValue(C,"batchingTexture",ee._matricesTexture,ze),Ct.setOptional(C,ee,"batchingIdTexture"),Ct.setValue(C,"batchingIdTexture",ee._indirectTexture,ze),Ct.setOptional(C,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ct.setValue(C,"batchingColorTexture",ee._colorsTexture,ze));let Vn=ce.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&ue.update(ee,ce,In),(Dn||Ye.receiveShadow!==ee.receiveShadow)&&(Ye.receiveShadow=ee.receiveShadow,Ct.setValue(C,"receiveShadow",ee.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(zn.envMap.value=Oe,zn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&K.environment!==null&&(zn.envMapIntensity.value=K.environmentIntensity),Dn&&(Ct.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&Yr(zn,Kr),Ae&&le.fog===!0&&Y.refreshFogUniforms(zn,Ae),Y.refreshMaterialUniforms(zn,le,k,H,d.state.transmissionRenderTarget[L.id]),Pr.upload(C,Oi(Ye),zn,ze)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Pr.upload(C,Oi(Ye),zn,ze),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ct.setValue(C,"center",ee.center),Ct.setValue(C,"modelViewMatrix",ee.modelViewMatrix),Ct.setValue(C,"normalMatrix",ee.normalMatrix),Ct.setValue(C,"modelMatrix",ee.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let xn=le.uniformsGroups;for(let An=0,Zc=xn.length;An<Zc;An++){let ds=xn[An];Ge.update(ds,In),Ge.bind(ds,In)}}return In}function Yr(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function eo(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,K,ce){let le=ve.get(L);le.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),ve.get(L.texture).__webglTexture=K,ve.get(L.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ce,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){let ce=ve.get(L);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0};let fs=C.createFramebuffer();this.setRenderTarget=function(L,K=0,ce=0){A=L,R=K,I=ce;let le=!0,ee=null,Ae=!1,Ue=!1;if(L){let Oe=ve.get(L);if(Oe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(C.FRAMEBUFFER,null),le=!1;else if(Oe.__webglFramebuffer===void 0)ze.setupRenderTarget(L);else if(Oe.__hasExternalTextures)ze.rebindTextures(L,ve.get(L.texture).__webglTexture,ve.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Xe=L.depthTexture;if(Oe.__boundDepthTexture!==Xe){if(Xe!==null&&ve.has(Xe)&&(L.width!==Xe.image.width||L.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(L)}}let Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ue=!0);let $e=ve.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($e[K])?ee=$e[K][ce]:ee=$e[K],Ae=!0):L.samples>0&&ze.useMultisampledRTT(L)===!1?ee=ve.get(L).__webglMultisampledFramebuffer:Array.isArray($e)?ee=$e[ce]:ee=$e,T.copy(L.viewport),E.copy(L.scissor),F=L.scissorTest}else T.copy(de).multiplyScalar(k).floor(),E.copy(ye).multiplyScalar(k).floor(),F=$;if(ce!==0&&(ee=fs),Me.bindFramebuffer(C.FRAMEBUFFER,ee)&&le&&Me.drawBuffers(L,ee),Me.viewport(T),Me.scissor(E),Me.setScissorTest(F),Ae){let Oe=ve.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,ce)}else if(Ue){let Oe=K;for(let Ze=0;Ze<L.textures.length;Ze++){let $e=ve.get(L.textures[Ze]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,ce,Oe)}}else if(L!==null&&ce!==0){let Oe=ve.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Oe.__webglTexture,ce)}M=-1},this.readRenderTargetPixels=function(L,K,ce,le,ee,Ae,Ue,Ve=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){Me.bindFramebuffer(C.FRAMEBUFFER,Oe);try{let Ze=L.textures[Ve],$e=Ze.format,Xe=Ze.type;if(!Te.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-le&&ce>=0&&ce<=L.height-ee&&(L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ve),C.readPixels(K,ce,le,ee,Ie.convert($e),Ie.convert(Xe),Ae))}finally{let Ze=A!==null?ve.get(A).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,K,ce,le,ee,Ae,Ue,Ve=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(K>=0&&K<=L.width-le&&ce>=0&&ce<=L.height-ee){Me.bindFramebuffer(C.FRAMEBUFFER,Oe);let Ze=L.textures[Ve],$e=Ze.format,Xe=Ze.type;if(!Te.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.bufferData(C.PIXEL_PACK_BUFFER,Ae.byteLength,C.STREAM_READ),L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ve),C.readPixels(K,ce,le,ee,Ie.convert($e),Ie.convert(Xe),0);let bt=A!==null?ve.get(A).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,bt);let Ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await zf(C,Ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ae),C.deleteBuffer(at),C.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,ce=0){let le=Math.pow(2,-ce),ee=Math.floor(L.image.width*le),Ae=Math.floor(L.image.height*le),Ue=K!==null?K.x:0,Ve=K!==null?K.y:0;ze.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,ce,0,0,Ue,Ve,ee,Ae),Me.unbindTexture()};let to=C.createFramebuffer(),vp=C.createFramebuffer();this.copyTextureToTexture=function(L,K,ce=null,le=null,ee=0,Ae=null){Ae===null&&(ee!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=ee,ee=0):Ae=0);let Ue,Ve,Oe,Ze,$e,Xe,at,bt,Ut,St=L.isCompressedTexture?L.mipmaps[Ae]:L.image;if(ce!==null)Ue=ce.max.x-ce.min.x,Ve=ce.max.y-ce.min.y,Oe=ce.isBox3?ce.max.z-ce.min.z:1,Ze=ce.min.x,$e=ce.min.y,Xe=ce.isBox3?ce.min.z:0;else{let Vn=Math.pow(2,-ee);Ue=Math.floor(St.width*Vn),Ve=Math.floor(St.height*Vn),L.isDataArrayTexture?Oe=St.depth:L.isData3DTexture?Oe=Math.floor(St.depth*Vn):Oe=1,Ze=0,$e=0,Xe=0}le!==null?(at=le.x,bt=le.y,Ut=le.z):(at=0,bt=0,Ut=0);let xt=Ie.convert(K.format),Ye=Ie.convert(K.type),Rt;K.isData3DTexture?(ze.setTexture3D(K,0),Rt=C.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ze.setTexture2DArray(K,0),Rt=C.TEXTURE_2D_ARRAY):(ze.setTexture2D(K,0),Rt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,K.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,K.unpackAlignment);let lt=C.getParameter(C.UNPACK_ROW_LENGTH),In=C.getParameter(C.UNPACK_IMAGE_HEIGHT),js=C.getParameter(C.UNPACK_SKIP_PIXELS),Dn=C.getParameter(C.UNPACK_SKIP_ROWS),Kr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,St.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,$e),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xe);let Ct=L.isDataArrayTexture||L.isData3DTexture,zn=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){let Vn=ve.get(L),xn=ve.get(K),An=ve.get(Vn.__renderTarget),Zc=ve.get(xn.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,An.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let ds=0;ds<Oe;ds++)Ct&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(L).__webglTexture,ee,Xe+ds),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(K).__webglTexture,Ae,Ut+ds)),C.blitFramebuffer(Ze,$e,Ue,Ve,at,bt,Ue,Ve,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(ee!==0||L.isRenderTargetTexture||ve.has(L)){let Vn=ve.get(L),xn=ve.get(K);Me.bindFramebuffer(C.READ_FRAMEBUFFER,to),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,vp);for(let An=0;An<Oe;An++)Ct?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vn.__webglTexture,ee,Xe+An):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Vn.__webglTexture,ee),zn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xn.__webglTexture,Ae,Ut+An):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xn.__webglTexture,Ae),ee!==0?C.blitFramebuffer(Ze,$e,Ue,Ve,at,bt,Ue,Ve,C.COLOR_BUFFER_BIT,C.NEAREST):zn?C.copyTexSubImage3D(Rt,Ae,at,bt,Ut+An,Ze,$e,Ue,Ve):C.copyTexSubImage2D(Rt,Ae,at,bt,Ze,$e,Ue,Ve);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else zn?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(Rt,Ae,at,bt,Ut,Ue,Ve,Oe,xt,Ye,St.data):K.isCompressedArrayTexture?C.compressedTexSubImage3D(Rt,Ae,at,bt,Ut,Ue,Ve,Oe,xt,St.data):C.texSubImage3D(Rt,Ae,at,bt,Ut,Ue,Ve,Oe,xt,Ye,St):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ae,at,bt,Ue,Ve,xt,Ye,St.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ae,at,bt,St.width,St.height,xt,St.data):C.texSubImage2D(C.TEXTURE_2D,Ae,at,bt,Ue,Ve,xt,Ye,St);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,In),C.pixelStorei(C.UNPACK_SKIP_PIXELS,js),C.pixelStorei(C.UNPACK_SKIP_ROWS,Dn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Kr),Ae===0&&K.generateMipmaps&&C.generateMipmap(Rt),Me.unbindTexture()},this.initRenderTarget=function(L){ve.get(L).__webglFramebuffer===void 0&&ze.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ze.setTextureCube(L,0):L.isData3DTexture?ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ze.setTexture2DArray(L,0):ze.setTexture2D(L,0),Me.unbindTexture()},this.resetState=function(){R=0,I=0,A=null,Me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var xd={tv:{name:"tv \xB7 Panel.005",room:"nyc_living_room",center:[3.92650068,1.00800225,2.37283331],right:[-.008999846149986317,0,.9999595005645362],up:[0,1,0],width:1.1629998808386186,height:.6529999400000001},desktop:{name:"monitor screen",room:"nyc_music_bedroom",center:[-6.020082595,1.086061925,4.5142035499999995],right:[-.998942190830657,-0,.04598368600327102],up:[.002849911992443591,.9980785558393439,.06189567331635551],width:.6140003652163054,height:.3430000654729075},laptop:{name:"laptop dark screen",room:"nyc_music_bedroom",center:[-6.09808755,.861547945,4.33355641],right:[-.9999154893648794,-0,-.013000543380717305],up:[-.00502666792691404,.9222253701016966,.3866200969302311],width:.3369997600637578,height:.2159999458462453},tablet:{name:"desk_tablet detail.001",room:"nyc_office",center:[-1.3428877875,.7867212299999999,3.2430382399999997],right:[-.3588171473198086,0,.9334078716130879],up:[.3331790787645859,.9341239805153411,.12807845447129948],width:.2529999769467219,height:.17500000365028132},right:{name:"monitor_right Panel.002",room:"nyc_office",center:[-1.221942785,.999949095,3.339090705],right:[-.5146046202090151,.013349683558109548,.8573236674724625],up:[.17572985752317682,.9802958699583557,.09021654237153214],width:.5551000492066621,height:.3129000431400681},left:{name:"monitor_left Panel.002",room:"nyc_office",center:[-1.0992078775,1.0026574125,2.7552250050000002],right:[.11563849530703016,-.005699981658901,.9932750115714248],up:[.17613133138268813,.9842545528178959,-.01485696343825191],width:.5643000613830452,height:.36549999080020407}};function vd(i){let e,t,n,s,r=!1,a=()=>i?.musicState?.()??{},o=()=>r||!!(i?.isMuted?.()??a().muted);function c(){if(!e){s=typeof i?.masterNode=="function"?i.masterNode():i?.masterNode,e=s?.context??new AudioContext,t=e.createGain(),t.gain.value=o()?0:.65,t.connect(s??e.destination),n=e.createBuffer(1,e.sampleRate,e.sampleRate);let p=n.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=Math.random()*2-1}e.state==="suspended"&&e.resume()}let l;function f(){if(!e)return;let p=o()?0:.65*(s?1:a().volume??1);p!==l&&t.gain.setTargetAtTime(l=p,e.currentTime,.009)}function h(p,g=.09,b=.12,m="sine",d=0,_=0){if(!e||o()||b<=0)return;let x=e.currentTime+_,v=e.createGain(),w;if(m==="noise"){w=e.createBufferSource(),w.buffer=n;let R=e.createBiquadFilter();R.type=p>3e3?"highpass":"bandpass",R.frequency.value=p,w.connect(R).connect(v)}else w=e.createOscillator(),w.type=m,w.frequency.setValueAtTime(p,x),d&&w.frequency.exponentialRampToValueAtTime(d,x+g*.72),w.connect(v);v.gain.setValueAtTime(1e-5,x),v.gain.linearRampToValueAtTime(b,x+.004),v.gain.exponentialRampToValueAtTime(1e-5,x+g),v.connect(t),w.start(x),w.stop(x+g+.01)}function u(p,g=.12,b=0){let m=440*2**((p-69)/12);h(m,.95,g,"sine",0,b),h(m*2.003,.34,g*.32,"triangle",0,b),h(m*4.01,.11,g*.17,"sine",0,b)}return{unlock:c,play:h,note:u,update:f,muted:o,status:a,get now(){return e?.currentTime??0},toggle(){i?.onMute?i.onMute():r=!r,f()},dispose(){t?.disconnect(),s||e?.close()}}}var Ot="#5c7a67",Rn="#f3ede2",Bn="#766353",Dt="#b8563c",Cn="#c6994b",it="#2b2520",Sn="#6e4e37",zt=(i,e,t)=>Math.min(t,Math.max(e,i));function Re(i,e,t,n,s,r,a=0){if(i.fillStyle=r,!a)return i.fillRect(e,t,n,s);i.beginPath(),i.roundRect(e,t,n,s,a),i.fill()}function tt(i,e,t,n,s){i.fillStyle=s,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function _t(i,e,t,n=1){i.strokeStyle=t,i.lineWidth=n,i.beginPath();for(let[s,r]of e)i.lineTo(s,r);i.stroke()}function et(i,e,t,n,s=22,r=it,a=500,o="left",c=!1,l=1200){i.font=a+" "+s+"px "+(c?"monospace":"Arial, sans-serif"),i.textBaseline="middle",i.textAlign=o,i.fillStyle=r,i.fillText(e,t,n,l)}function pi(i,e,t,n,s=Bn,r="left",a=17){et(i,e,t,n,a,s,600,r,!1)}function Pn(i,e,t,n,s){let r=i.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),Re(i,e-n,t-n,n*2,n*2,r)}function ka(i,e="#fffaf0",t="#e9e1d2"){let n=i.createLinearGradient(0,0,1200,720);n.addColorStop(0,e),n.addColorStop(1,t),Re(i,0,0,1200,720,n)}function Lr(){return new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"})}function _u(i){let e="nyc.studio."+i,t=0;try{t=Number(localStorage.getItem(e))||0}catch{}return(n=0)=>{if(n>t){t=n;try{localStorage.setItem(e,t)}catch{}}return t}}function bn(i,e,t,n,s,r=it,a="left",o=1200){i.font="bold "+s+'px Georgia, "Liberation Serif", serif',i.textBaseline="middle",i.textAlign=a,i.fillStyle=r,i.fillText(e,t,n,o)}function wn(i,e,t,...n){let s=i.createLinearGradient(0,e,0,e+t);return n.forEach((r,a)=>s.addColorStop(a/(n.length-1),r)),s}function Ba(i,e,t,n,s){Re(i,e,t,n,s,wn(i,t,s,"#935937","#673824","#925635","#562e1e"));for(let r=0;r<s;r+=2){let a=Math.sin(r*.31);_t(i,Array.from({length:13},(o,c)=>[e+n*c/12,t+r+a*2*Math.sin(c*.72+r/20)]),r%6?"rgba(54,19,6,.13)":"rgba(255,194,114,.17)",1+a*.67)}}function _d(i,e,t){ka(i),Re(i,0,79,1200,1,"#bfae95"),e.forEach((n,s)=>{let r=600+(s-(e.length-1)/2)*206;s===t&&Re(i,r-80,75,160,5,Dt),et(i,n,r,42,26,s===t?it:Bn,s===t?700:400,"center")})}function za(i,e){Re(i,0,80,1200,640,"#f3ede2e5"),bn(i,e,600,365,70,it,"center"),pi(i,"Restart to play again",600,445,Dt,"center",24)}var yd=2*Math.PI;function $x(i){let e=37561;return Array.from({length:i},()=>(e=Math.imul(e,16807)>>>0)/4294967296)}var kt=$x(65536);function Qi(i,e){let t=Math.floor(i),n=Math.floor(e),s=(n&255)*256,r=(n+1&255)*256,a=t&255,o=t+1&255;return i-=t,e-=n,i*=i*(3-2*i),e*=e*(3-2*e),(kt[s+a]*(1-i)+kt[s+o]*i)*(1-e)+(kt[r+a]*(1-i)+kt[r+o]*i)*e}function Qx(){let i=document.createElement("canvas"),e=416,t=252;i.width=e,i.height=t;let n=i.getContext("2d"),s=n.createImageData(e,t),r=[[7,4,8],[34,8,5],[113,16,2],[218,45,2],[255,93,4],[255,163,11],[255,223,104],[255,251,204],[255,255,244]];function a(o,c,l,f,h,u,p){o.save(),o.translate(c,l),o.rotate(h);let g=o.createLinearGradient(0,-60,0,63);["#fb5715","#8b2808","#31100a","#160908","#070507","#390d05"].forEach((b,m)=>g.addColorStop(m/5,b)),Re(o,0,-60,f,120,g,38);for(let b=0;b<360;b++){let m=26+kt[b+300]*(f-60),d=kt[b+128]*108-54,_=Qi(m*.014,p+d*.061+u*.15)>.58&&b%4===0,x=[[m-14,d],[m,d+4],[m+kt[b+55]*33,d-2]];_&&Pn(o,m,d,29,"#ff480984"),_t(o,x,_?b%3?"#ff5e0a":"#ffcb53":b%2?"#08050994":"#8e39182e",2+kt[b]*6)}for(let b=0;b<9;b++)o.beginPath(),o.ellipse(19,1,30-b*3,56-b*6,0,0,yd),o.fillStyle=b%2?"#160907":"#2b0b07",o.fill();o.restore()}return(o,c)=>{for(let h=0,u=0;h<t;h++)for(let p=0;p<e;p++){let g=p/e,b=1-h/t,m=Qi(6*g,3*b-c*1.7)-.5,d=g*11+m*(b*3+.28),_=3*b-c*3,x=Qi(d,_)+.45*Qi(2*d,_*2.5),v=Qi(d+x,_+.6*m)+.5*Qi(2*d+x*2,2*_)+.24*Qi(5*d,_*5),w=1-Math.abs(g-.5)*1.64,I=zt((v*.65+.26*x+w*.39-b*1.04-.135)*Math.min(1,w*2),0,.999)*8,A=I|0;I-=A;for(let M=0;M<3;M++)s.data[u++]=r[A][M]*(1-I)+r[A+1][M]*I;s.data[u++]=255}n.putImageData(s,0,0);let l=n.createLinearGradient(0,t*.8,0,t);l.addColorStop(0,"transparent"),l.addColorStop(1,"#170402"),Re(n,0,t*.8,e,t*.2+1,l),o.drawImage(i,0,0,1200,720),a(o,281,560,797,-.071,c,30),a(o,34,512,704,.221,c,20),a(o,591,645,610,-.286,c,10);for(let h=0;h<360;h++){let u=1200*kt[2*h],p=652+74*kt[2*h+1],g=kt[h+153]*8;tt(o,u,p,g,h%4?"#2b0c06":"#fe4a08"),h%6===0&&Pn(o,u,p,25+13*Math.sin(c*4+h),"#ff6609e0")}o.globalCompositeOperation="lighter",o.globalAlpha=.46,o.drawImage(i,0,365,1200,365),o.globalAlpha=1;for(let h=0;h<128;h++){let u=(c*(.17+kt[h]*.41)+kt[h+211])%1,p=100+kt[h+431]*1e3+Math.sin(u*14+h)*25,g=703-710*u;o.globalAlpha=1-u,Pn(o,p,g,12,"#ff621a9a"),_t(o,[[p,g],[p+1,g+11*kt[h+10]]],"#ffb03e",1+3*kt[h])}o.globalAlpha=1,o.globalCompositeOperation="source-over";let f=o.createRadialGradient(600,420,285,600,420,679);f.addColorStop(0,"transparent"),f.addColorStop(1,"#100205bd"),Re(o,0,0,1200,720,f)}}function ev(i,e,t,n,s){ka(i,"#fff1d0","#d8b483"),i.save(),i.translate(886,318),tt(i,0,0,215,"#201917");for(let o=84;o<211;o+=4)i.beginPath(),i.arc(0,0,o,0,yd),i.strokeStyle="#836d5d84",i.lineWidth=1,i.stroke();let r=i.createConicGradient(.3,0,0);[0,.5,1].forEach(o=>{r.addColorStop(o,"#f6c9a057"),o<1&&(r.addColorStop(o+.08,"transparent"),r.addColorStop(o+.44,"transparent"))}),tt(i,0,0,212,r),tt(i,0,0,79,Dt),i.rotate(e*1.1),tt(i,0,0,15,it),pi(i,"33 \u2153",0,44,it,"center"),i.restore(),bn(i,"Jazz",54,207,126),et(i,s?"Now playing":"Paused",62,327,28,Dt,600),et(i,n||"",56,392,45,it,500,"left",!1,548);let a=[];for(let o=0;o<560;o++){let c=t?t[Math.floor(o*t.length/560)]-128:0;a.push([56+o*1.94,610+c*.65])}_t(i,a,Ot,3)}function tv(i,e){Re(i,0,0,1200,720,wn(i,0,720,"#57382c","#cc895c","#f3cb94","#a46540")),Pn(i,960,222,155,"#ffe0b4aa"),tt(i,960,222,77,"#fff3d7");for(let t=0;t<3;t++)for(let n=0;n<35;n++){let s=n*52-22*t,r=510+t*72-170*kt[n+t*51];n===15&&t===0&&(r=247,Re(i,s+9,r-32,32,38,"#7a5445"),Re(i,s+22,r-92,5,75,"#7a5445")),Re(i,s,r,51,720-r,["#7a5445","#4d4239","#2f302b"][t]);for(let a=0;a<29;a++)kt[n*41+a+t]>.74&&Re(i,s+7+a%4*10,r+13+17*Math.floor(a/4),4,7,"#ffdc96b3")}for(let t=0;t<235;t++)tt(i,1200*kt[t]+18*Math.sin(t+e),(kt[t+570]*720+e*(27+kt[t+70]*75))%720,1+kt[t+625]*2.8,"#ffffffad");bn(i,Lr(),60,152,117,Rn),et(i,new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"}),66,252,40,Rn)}function Md({cfg:i,sound:e,audio:t,onTvModeChange:n}){let s=Qx(),r=0,a,o,c,l=0;function f(){r=(r+1)%4,n?.(!!r)}function h(p,g,b){g.color.set([0,16740910,16748423,16763783][r]),g.intensity=r===1?.34+.14*Qi(1,p*11):r?.18:0,r===1&&p>l&&b>0&&(l=p+.03+Math.random()*.12,t.play(380,.44,.06*b,"noise"),t.play(1300+Math.random()*2400,.02+Math.random()*.09,.14*b*Math.random(),"noise"))}function u(p,g){if(r===1&&s(p,g),r===2){let b=e?.getAnalyser?.();b!==a&&(a=b,o=b?new Uint8Array(b.frequencyBinCount):null,c=b?.getByteTimeDomainData?new Uint8Array(b.fftSize):null),c&&b.getByteTimeDomainData(c),b&&b.getByteFrequencyData(o);let m=t.status();ev(p,g,c,m.title??i.audio?.playlist?.[m.track]?.title,m.playing??!!b)}r===3&&tv(p,g)}return{cycle:f,draw:u,update:h,get channel(){return r},state:()=>({channel:r,peak:o?.reduce((p,g)=>Math.max(p,g),0)??0,forecast:!1})}}var Ni=Math.PI,yu=10,Mu=.414,nv=-.52,Su=[[159,252],[336,252],[248,349]],Sd=[[93,433,151,550],[403,433,345,550]],Va=[[29,205,92,245],[524,255,524,685],[482,229,482,686],[18,255,18,536],[18,536,142,602],[482,530,354,602],[482,229,457,192],[457,192,413,159]];for(let i=0;i<48;i++){let e=t=>[271+253*Math.cos(t*Ni/48),255-171*Math.sin(t*Ni/48)];Va.push([...e(i),...e(i+1)])}for(let i=144;i<=354;i+=70)Va.push([i,148,i,185]);for(let i of[1,-1]){let e=t=>i===1?t:496-t;Va.push([e(93),433,e(79),510],[e(79),510,e(151),550],[e(68),279,e(68),343],[e(68),343,e(100),383])}var wd=[179,249,319],Td=[142,354],Ad=["ArrowDown","Space"],Ed=[["ArrowLeft","KeyZ"],["ArrowRight","KeyM"]];function Pd(i){let e,t,n,s,r,a,o,c,l,f,h,u,p,g,b,m,d,_,x,v,w;function R(){e=503,t=604,n=s=f=0,c=!0,l=!1,u=[!1,!1,!1],h=1}function I(){r=0,a=1,o=!1,b=[Mu,Mu],m=[!1,!1],d=[0,0],p=[0,0,0],g=[0,0],_={bumper:0,sling:0,flipper:0,flipKick:0,rollover:0},x=w=0,R()}I();function A(N){if(N==="KeyR")return I();o||(c&&Ad.includes(N)&&(l=!0),Ed.forEach((B,V)=>{B.includes(N)&&(d[V]=.075)}))}function M(N){i.play(N,.65,.17),i.play(N*2.74,.24,.047),i.play(950,.038,.16,"noise")}function y(N,B,V,H,k,W,te=0,de=0){let ye=V-N,$=H-B,J=zt(((e-N)*ye+(t-B)*$)/(ye*ye+$*$||1),0,1),me=e-N-J*ye,G=t-B-J*$,D=Math.hypot(me,G);if(D>=yu+k)return!1;let ne=me/(D||1),X=G/(D||1);e+=ne*(yu+k-D),t+=X*(yu+k-D);let re=ne*(n+te*J*$)+X*(s-te*J*ye);if(re>=0)return!1;let _e=-(1+W)*re+de;return n+=ne*_e,s+=X*_e,re<-18}function T(N,B){let V=b.map((W,te)=>{let de=Ed[te].some(ye=>B.has(ye))||d[te]>0;return d[te]-=N,de!==m[te]&&(i.play(de?1300:800,.046,.25,"noise"),i.play(de?242:172,.081,.15,"triangle",69),m[te]=de),b[te]=zt(W+(de?-15:10)*N,nv,Mu),(b[te]-W)/N*(te?-1:1)});if(o)return;if(c){if(!l)return;if(Ad.some(W=>B.has(W))){f=Math.min(1,f+N*1.18),t=604+f*39;return}c=l=!1,x=985+f*440,s=-x,f=0,i.play(202,.26,.17,"triangle",51),i.play(2200,.16,.18,"noise")}let H=t;s+=850*N;let k=Math.min(1-.085*N,1550/Math.hypot(n,s));n*=k,s*=k,e+=n*N,t+=s*N;for(let W of Va)y(...W,4,.58);if(e>486&&t>604&&s>0){R();return}H<169&&t>=169&&wd.forEach((W,te)=>{Math.abs(W-e)>35||u[te]||(_.rollover++,u[te]=!0,r+=250*h,M(660+te*110),u.filter(Boolean).length>=2&&(h=u.every(Boolean)?3:2,i.note(79),i.note(84,.17,.12)))}),Su.forEach(([W,te],de)=>{p[de]-=N,y(W,te,W,te,36,.67,0,p[de]<=0?530:0)&&p[de]<=0&&(_.bumper++,p[de]=.19,r+=100*h,M([784,988,1175][de]))}),Sd.forEach((W,te)=>{g[te]-=N,y(...W,6,.64,0,g[te]<=0?390:0)&&g[te]<=0&&(_.sling++,g[te]=.15,r+=50*h,i.play(154,.13,.17,"triangle",52))}),Td.forEach((W,te)=>{let de=b[te],ye=te?-1:1;y(W,609,W+ye*87*Math.cos(de),609+87*Math.sin(de),10,.36,V[te])&&(_.flipper++,V[te]*ye<0&&_.flipKick++,i.play(520,.053,.1,"noise"))}),t>715&&(i.play(196,.46,.19,"triangle",49),a===3?o=!0:(a++,R()))}function E(N,B){for(w+=N*360;w>=1;)T(1/360,B),w--}function F(N,B){if(!v){v=document.createElement("canvas"),v.width=1920,v.height=1152;let H=v.getContext("2d");H.scale(1.6,1.6),sv(H)}N.drawImage(v,0,0,1200,720),N.save(),N.translate(330,0),N.lineCap="round",Rd(N,109,String(r).padStart(6,"0").slice(-6)),Rd(N,449,String(a)),wd.forEach((H,k)=>Fr(N,H,168,u[k],10)),[2,3].forEach((H,k)=>{let W=211+74*k;Fr(N,W,485,h>=H,22),et(N,H+"\xD7",W,486,20,h>=H?un:Vt,700,"center")}),Su.forEach(([H,k],W)=>iv(N,H,k,W===2?mi:ts,p[W])),Sd.forEach(([H,k,W,te],de)=>{g[de]>0&&Pn(N,(H+W)/2,490,102,"#ffbd39"),_t(N,[[H,k],[W,te]],g[de]>0?"#fff5af":ts,10);for(let[ye,$]of[[H,k],[W,te]])Ur(N,ye,$)}),Td.forEach((H,k)=>{N.save(),N.translate(H,609),N.scale(k?-1:1,1),N.rotate(b[k]);for(let[W,te,de]of[[4,"#43200e70",26],[1,un,24],[0,ts,22],[-1,Vt,15]])_t(N,[[0,W],[87,W]],te,de);Ur(N,0,0),N.restore()});let V=c?t+11:615;_t(N,[[503,V],[503,692]],un,7);for(let H=0;H<10;H++)_t(N,[[493,V+(684-V)*H/10],[513,V+(684-V)*(H+.7)/10]],ln,3);Re(N,489,V,28,10,ts,4);for(let H=0;H<6;H++)Fr(N,503,556-28*H,f*6>H||c&&!l&&Math.floor(B*5)%6===H,6);if(o)Re(N,45,294,406,123,Vt,10),bn(N,"Game over",248,337,50,un,"center"),et(N,"Restart to play again",248,385,22,ts,600,"center");else{tt(N,e+3,t+5,12,"#4220057a");let H=N.createRadialGradient(e-3,t-5,1,e,t,11);["white","#e6f0ee","#94a19d","#39403d","#101311","#eee3ca"].forEach((k,W)=>H.addColorStop(W/5,k)),tt(N,e,t,11,H),tt(N,e-3,t-5,3,"white")}N.restore()}return{key:A,draw:F,update:E,state:()=>({x:e,y:t,vx:n,vy:s,score:r,ball:a,over:o,ready:c,charge:f,launchSpeed:x,mult:h,lights:[...u],angles:[...b],hits:{..._}})}}var Vt="#fff0cb",un="#372219",ts="#a93626",mi="#30594b",ln="#ca9448";function Nr(i,e,t){_t(i,e,t,.5),i.closePath(),i.fillStyle=t,i.fill()}function es(i,e,t,n,s,r=4){Nr(i,Array.from({length:2*r},(a,o)=>{let c=o*Ni/r,l=o%2?n*.31:n;return[e+l*Math.sin(c),t-l*Math.cos(c)]}),s)}function Ur(i,e,t){tt(i,e,t+1,7,un),tt(i,e,t,6,wn(i,t-6,12,Vt,ln,"#845026")),_t(i,[[e-3,t+2],[e+3,t-2]],un,1.3)}function Fr(i,e,t,n,s){tt(i,e,t,s+3,ln),tt(i,e,t,s+1,un),tt(i,e,t,s,wn(i,t-s,2*s,...n?["#fffef2","#ffdc63"]:["#9d6537","#582e1c"])),n&&Pn(i,e,t,s*3.3,"#ffcf45cc"),tt(i,e-s*.25,t-s*.48,s*.19,"#fff8d586")}function Rd(i,e,t){Re(i,e-5,10,t.length*37+7,55,un,6);for(let n=0;n<t.length;n++){let s=e+n*37;Re(i,s,14,34,47,wn(i,14,47,"#a38960",Vt,"#fff9de","#e8d3a5","#846340"),3),et(i,t[n],s+17,39,38,un,700,"center",!0),Re(i,s,38,34,1,"#31160844")}}function iv(i,e,t,n,s){let r=s>0;tt(i,e+2,t+6,41,"#45160d60");for(let[a,o]of[[40,un],[38,ln],[36,Vt],[32,n],[26,un],[24,ln],[21,r?"#fff9ae":Vt]])tt(i,e,t,a,o);for(let a=0;a<12;a++)tt(i,e+29*Math.sin(a*Ni/6),t+29*Math.cos(a*Ni/6),1.6,Vt);es(i,e,t,18,n,8),Fr(i,e,t,!0,5),r&&Pn(i,e,t,100,"#fff08eec"),i.beginPath(),i.arc(e,t,34,3.5,5.1),i.strokeStyle="#ffffffb0",i.lineWidth=3,i.stroke()}function Cd(i,e,t){i.save(),i.translate(e,0);for(let[s,r]of[[-8,ln],[-5,un],[-2,Vt],[0,mi]])Re(i,s,43+s,250-2*s,634-2*s,r,[125-s,125-s,22,22]);i.clip();let n=t?96:151;for(let s=0;s<32;s++){let r=a=>[n+760*Math.cos(a*Ni/16),231+760*Math.sin(a*Ni/16)];Nr(i,[[n,231],r(s),r(s+.49)],"#ffffff0c")}tt(i,n,231,88,ln),tt(i,n,231,84,mi),tt(i,n,231,79,"#efb851");for(let s=0;s<10;s++)Re(i,n-79,228+s*8,158,1+s*.55,mi);for(let[s,r,a]of[[61,134,11],[129,80,6],[208,114,13],[23,237,6],[211,325,8]])es(i,s,r,a,Vt);for(let s=0;s<3;s++)for(let r=0;r<10;r++){let a=r*34-12-s*7,o=330+s*78+Math.sin(r*23+s*4)*51;Re(i,a,o,34,600-o,["#d3854b","#98452e","#5c3427"][s]),Re(i,a+6,o-8,22,10,["#d3854b","#98452e","#5c3427"][s]);for(let c=0;c<18;c++)(c*47+r*7)%13<6&&Re(i,a+5+c%3*9,o+8+Math.floor(c/3)*16,3,8,"#ffda8588")}if(t){for(let s=0;s<2;s++){let r=37+s*128,a=380-145*s,o=31+s*44;for(let c=-1;c<=1;c+=2){let l=[];for(let f=0;f<26;f++){let h=f/25,u=r+c*170*h,p=a+12+(2*h-h*h)*(132+35*s);l.push([u,p]),f%2===0&&Re(i,u,p,1.8,512-p-u*.27,Vt)}_t(i,l,un,6),_t(i,l,Vt,2)}Re(i,r-o/2,a,o,599-a,"#213e37");for(let c=0;c<3;c++)Re(i,r-o/2-3,a+6*c,o+6,3,ln);for(let c=-1;c<=1;c+=2){let l=r+o*c*.21;Nr(i,[[l-o*.14,501],[l-o*.14,a+61],[l,a+31],[l+o*.14,a+61],[l+o*.14,501]],"#de8b45")}}_t(i,[[0,510],[250,443]],un,19),_t(i,[[0,501],[250,434]],ln,4)}else for(let[s,r]of[[105,3],[160,11],[197,22],[225,34],[249,48],[285,67],[396,95],[475,126]]){Re(i,101-r/2,s,r,588-s,"#213e37"),Re(i,101-r/2,s,r*.35,588-s,"#497160");for(let a=1;a<r/7;a++)Re(i,101-r/2+a*7,s+6,1.5,Math.min(50,582-s),ln)}Re(i,0,576,250,110,mi);for(let s=0;s<38;s++)Re(i,s*79%238,580+s*23%75,14+13*Math.cos(s),2,s%3?ln:Vt,1);i.restore()}function sv(i){Ba(i,0,0,1200,720),Cd(i,38,!1),Cd(i,912,!0),i.translate(330,0),i.lineCap="round",i.lineJoin="round";for(let e of[-16,555]){Re(i,e-10,0,20,720,wn(i,0,720,ln,Vt,ln)),Re(i,e-8,0,16,720,un);for(let t=0;t<16;t++)Fr(i,e,22+t*45,t%3!==1,5)}Re(i,0,73,540,647,un,10),Re(i,6,78,528,635,wn(i,78,635,"#edcf91",Vt,"#f1cf93"),8),et(i,"SCORE",54,39,20,Vt,700,"center"),et(i,"BALL",397,39,20,Vt,700,"center"),Ur(i,515,37);for(let e=0;e<36;e++){let t=n=>[248+220*Math.cos(n*Ni/18),349+223*Math.sin(n*Ni/18)];Nr(i,[[248,349],t(e),t(e+.43)],"#ba661224")}for(let[e,t]of Su)tt(i,e,t,57,ln),tt(i,e,t,55,Vt),es(i,e,t,52,e===248?ts:mi,12);for(let e of[-1,1]){let t=n=>248+e*n;for(let n=0;n<3;n++){let s=8*n;_t(i,[[t(124+s),301],[t(83+s),378],[t(18+s),442]],[mi,ln,ts][n],6)}for(let n=0;n<3;n++)es(i,t(40+n*24),532+n*13,10,mi);Nr(i,[[t(155),433],[t(169),510],[t(97),550]],mi),es(i,t(142),502,18,Vt),Nr(i,[[t(225),567],[t(225),690],[t(52),690]],mi);for(let n=0;n<3;n++)es(i,t(189-n*35),627+n*17,10,Vt);for(let n=0;n<5;n++)Fr(i,t(201),404+25*n,n%2===0,6)}es(i,248,241,28,ln,8),es(i,248,241,15,ts),Re(i,486,248,34,436,"#83502d",15);for(let e=0;e<3;e++)_t(i,[[494,352-e*23],[503,342-e*23],[512,352-e*23]],Vt,4);for(let[e,t]of[[13,"#491a0a50"],[10,un],[8,ln],[3,"#ffe3a1"]])for(let[n,s,r,a]of Va)_t(i,[[n,s],[r,a]],t,e);for(let e of[68,428])for(let t of[279,343])Ur(i,e,t);for(let e=0;e<4;e++)for(let t of[148,185])Ur(i,144+70*e,t);for(let e of[26,461])for(let t of[101,686])Ur(i,e,t)}function Id(i,e,t,n){for(let[s,r,a]of[[56,"Score",e],[56+n/2,"Best",t]])et(i,r,s,405,23,Bn),bn(i,a,s,464,59,it,"left",n/2-10);for(let s of[357,521])Re(i,56,s,n,1,"#bba98b")}var Dd=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],wu=[-1,0,1,0],Tu=[0,-1,0,1];function Ld(i){let e=_u("snake"),t=26,n=20,s,r,a,o,c,l,f,h,u=!0;function p(){let _=[];for(let x=0;x<t*n;x++)s.includes(x)||_.push(x);o=_[Math.floor(Math.random()*_.length)],_.length||(f=!0)}function g(){s=Array.from({length:7},(_,x)=>t*10+12-x),a=[],r=2,l=f=!1,h=c=0,p()}g();function b(_){if(_==="KeyR")return g();if(_==="KeyB"){u=!u;return}if(f)return;let x=Dd.indexOf(_);_==="Space"&&(l=!l),!(x<0)&&(l=!0,(a.at(-1)??r)%2!==x%2&&a.length<2&&a.push(x))}function m(_){if(!l||f)return;h+=_;let x=Math.max(.065,.153-c*55e-5);for(;h>=x&&!f;){h-=x,r=a.shift()??r;let v=s[0]%t+wu[r],w=Math.floor(s[0]/t)+Tu[r],R=(w+n)%n*t+(v+t)%t;if(!u&&(v<0||v>=t||w<0||w>=n)||s.slice(0,-1).includes(R)){f=!0,l=!1,i.play(260,.4,.2,"triangle",64);return}s.unshift(R),R===o?(c+=10,e(c),p(),i.play(790,.15)):s.pop()}}function d(_,x,v){let w=I=>451+I%t*28,R=I=>134+Math.floor(I/t)*28;_.save(),v?(et(_,"Score   "+c,258,119,26,it,600),et(_,u?"Wrap edges":"Solid walls",938,119,26,Ot,600,"right"),_.translate(-201,40),_.scale(1,.96)):(bn(_,"Snake",50,225,98),et(_,"Collect the apples.",56,301,27,Bn),Id(_,c,e(),314),et(_,u?"Wrap edges":"Solid walls",56,615,25,it,600),Re(_,295,595,74,40,u?Ot:"#c7b9a2",20),tt(_,u?349:315,615,15,"#fffaf2")),Re(_,431,113,740,574,u?"#b9b297":Sn,13),Re(_,435,117,732,566,"#efe9da",10);for(let I=0;I<t*n;I++)(I%t+Math.floor(I/t))%2&&Re(_,w(I)-14,R(I)-14,28,28,"#886c4510");if(o!=null){let I=w(o),A=R(o);tt(_,I,A,11+Math.sin(x*5),Dt),tt(_,I-4,A-3,2.5,"#ffcf9f"),_t(_,[[I,A-9],[I+4,A-16]],Sn,2),_.fillStyle=Ot,_.beginPath(),_.ellipse(I-3,A-13,6,2.7,.55,0,Math.PI*2),_.fill()}s.forEach((I,A)=>{let M=w(I),y=R(I);if(Re(_,M-13,y-13,26,26,A?"hsl(146 19% "+(34+A/s.length*23)+"%)":"#284b38",A?6:11),!A)for(let T of[-1,1])tt(_,M+wu[r]*6+T*Tu[r]*6,y+Tu[r]*6+T*wu[r]*6,2.9,Rn)}),_.restore(),f&&za(_,s.length===t*n?"Grid full":"Game over")}return{key:b,draw:d,update:m,tap(_,x){_>262&&_<400&&x>570&&b("KeyB")},state:()=>({head:s[0],dir:r,fruit:o,score:c,best:e(),wrap:u,over:f,running:l})}}function Ud(i){let e=_u("merge"),t,n,s,r,a,o,c;function l(){let p=t.flatMap((g,b)=>g?[]:[b]);a=p[Math.floor(Math.random()*p.length)],t[a]=Math.random()<.9?2:4}function f(){t=Array(16).fill(0),n=c=0,s=!1,r=[],o=1,l(),l()}f();function h(p){if(p==="KeyR")return f();let g=Dd.indexOf(p);if(g<0||s)return;let b=Array(16).fill(0),m=[],d=0;for(let _=0;_<4;_++){let x=R=>{let I=g<2?R:3-R;return g%2?_+I*4:I+_*4},v=[0,1,2,3].map(x).filter(R=>t[R]),w=0;for(;v.length;){let R=v.shift(),I=x(w++);b[I]=t[R],m.push({from:R,to:I,v:t[R]}),t[v[0]]===t[R]&&(m.push({from:v.shift(),to:I,v:t[R]}),b[I]*=2,d+=b[I])}}m.every(_=>_.from===_.to)||(o=0,r=m,t=b,c++,n+=d,e(n),l(),i.play(d?380+Math.log2(d)*55:190,.14,.09,"triangle"),s=t.every((_,x)=>_&&_!==t[x+4]&&(x%4===3||_!==t[x+1])))}function u(p,g,b){p.save(),b?(et(p,"Score   "+n,317,117,26,it,600),et(p,"Best   "+e(),883,117,26,Ot,600,"right"),p.translate(-250,45),p.scale(1,.96)):(bn(p,"2048",51,211,132,Sn),et(p,"Slide matching tiles together.",56,301,27,Bn),Id(p,n,e(),413),et(p,t.some(x=>x>=2048)?"2048 reached!":c+(c===1?" move":" moves"),56,614,26,Ot,600)),Re(p,553,108,594,584,"#a18a72",20),Re(p,553,108,594,579,"#b59e85",20);let m=x=>637+x%4*142,d=x=>184+Math.floor(x/4)*142;function _(x,v,w,R=1){let I=Math.log2(w),A=w?["","#fff8e9","#ebd5ac","#dfa652","#c66b41","#aa4832",Ot,"#355649",Sn,"#843e25","#633125",it][I]??it:"#d3c1a9";Re(p,x-66*R,v-63*R,132*R,132*R,w?"#72533c99":"#a78d72",12),Re(p,x-66*R,v-66*R,132*R,132*R,A,12),w&&(Re(p,x-58*R,v-65*R,116*R,2,"#fff7",1),et(p,w,x,v+4,(w>999?43:w>99?53:66)*R,I>3?"#fff7e7":it,700,"center"))}for(let x=0;x<16;x++)_(m(x),d(x),0);if(o<.122){let x=1-(1-o/.122)**3;for(let v of r)_(m(v.from)*(1-x)+m(v.to)*x,d(v.from)*(1-x)+d(v.to)*x,v.v)}else t.forEach((x,v)=>{x&&_(m(v),d(v),x,v===a?Math.min(1,.45+(o-.122)*6):1)});p.restore(),s&&za(p,"No moves left")}return{key:h,update(p){o+=p},draw:u,state:()=>({score:n,best:e(),cells:[...t],over:s,moves:c})}}function Nd(i){let e=new Date().toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"long",day:"numeric"});bn(i,"New York",64,209,60),et(i,Lr(),61,330,95,Sn,500,"left",!0),et(i,e,67,439,31,Bn),Re(i,67,553,421,3,Dt),Re(i,605,161,525,481,"#77503320",8),Re(i,600,154,525,481,wn(i,154,481,"#fffcf3","#fff9e8"),8),Re(i,786,137,151,38,"#dfc59299"),bn(i,"Desk notes",655,241,44);for(let[t,n]of["Sketch the skyline","Pick up drawing paper","Practice seventh chords"].entries()){let s=344+t*91;Re(i,650,s+37,427,1,"#cfbea0"),tt(i,667,s,6,[Dt,Ot,Cn][t]),et(i,n,696,s,27,it)}}var rv=[Dt,"#ce7950",Cn,Ot,"#39584b"],Fd=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,53,59]],qc="C C\u266F D D\u266F E F F\u266F G G\u266F A A\u266F B".split(" "),Au=i=>qc[i%12]+(Math.floor(i/12)-1);function Od(i){let e=!1,t=104,n=-1,s=0,r=0,a=[0,0],o=!1,c=1,l=["Kick","Snare","Hi-hat","Rhodes"],f=["1000001010100000","0000100000001000","1011101010101011","1000000000100000"].map(m=>[...m].map(Number));function h(m,d=0){m===0&&i.play(156,.37,.55*c,"sine",36,d),m===1&&(i.play(1700,.22,.42*c,"noise",0,d),i.play(196,.12,.24*c,"triangle",125,d)),m===2&&i.play(6400,.083,.21*c,"noise",0,d),m===3&&Fd[r%4].forEach(_=>i.note(_,.129*c,d))}function u(m){let[d,_]=a;m==="Space"?(e=!e,s=i.now,n=-1,r=0):m==="Minus"||m==="Equal"?t=zt(t+(m==="Minus"?-4:4),60,180):m==="Enter"?(f[_][d]^=1,f[_][d]&&h(_)):m.startsWith("Arrow")&&(a=[(d+16+(m==="ArrowRight")-(m==="ArrowLeft"))%16,(_+4+(m==="ArrowDown")-(m==="ArrowUp"))%4],o=!0)}function p(m,d){if(d<204&&m>930)return u("Space");if(d<202&&m>=655&&m<=914)return u(m<775?"Minus":"Equal");d>=340&&d<660&&m>=202&&m<1162&&(a=[Math.floor((m-202)/60),Math.floor((d-340)/80)],u("Enter"),o=!1)}function g(m){if(c=m,!!e)for(s<i.now-.15&&(s=i.now);s<=i.now+.032;)n===15&&r++,n=(n+1)%16,f.forEach((d,_)=>{d[n]&&h(_,Math.max(0,s-i.now))}),s+=15/t}function b(m,d){Re(m,0,80,1200,640,wn(m,80,640,"#dfd9cb","#aca79e","#d8d2c4","#bbb5a8"));for(let x=80;x<720;x+=2)Re(m,0,x,1200,1,x%6?"#ffffff1a":"#3628150d");for(let x of[0,1170])Ba(m,x,80,30,640);for(let x of[53,1147])for(let v of[106,696])tt(m,x,v,8,Bn),tt(m,x,v-1,6,Rn),_t(m,[[x-4,v+2],[x+4,v-4]],Bn,2);for(let x=0;x<2;x++){let v=196+x*260;Re(m,v-120,119,240,157,it,11),Re(m,v-112,127,224,141,wn(m,127,141,"#be9663","#fff0c3","#e3c28b"),7);let w=(I,A)=>[v+A*Math.sin(I),283-A*Math.cos(I)];for(let I=0;I<=40;I++){let A=(I-20)*.037;_t(m,[w(A,122),w(A,I%5?128:134)],I>30?Dt:it,2)}et(m,"VU",v,221,20,Bn,700,"center");let R=e?.23+.12*Math.sin(d*18+x)+.57*f[x][Math.max(0,n)]:0;_t(m,[[v,266],w(-.74+1.46*R,126)],Dt,3),Re(m,v-22,251,44,17,it,6)}let _=(x,v,w,R)=>{Re(m,x,129,v,69,it,9),Re(m,x+2,131,v-4,60,R,7),Re(m,x+7,133,v-14,3,"#ffffff80",2),et(m,w,x+v/2,163,27,R===Rn?it:Rn,700,"center")};_(661,55,"\u2212",Rn),_(858,55,"+",Rn),et(m,t,788,152,42,it,700,"center",!0),pi(m,"BPM",788,187,Bn,"center"),_(946,180,e?"Stop":"Play",e?Dt:"#425f4f"),et(m,["Cmaj7","Am7","Fmaj7","G7"][r%4],668,251,28,it,600),et(m,"Bar "+(r+1),1121,251,23,it,500,"right"),Re(m,57,295,1086,2,"#72695777"),l.forEach((x,v)=>{let w=346+v*80;tt(m,65,w+34,6,e&&f[v][n]?"#ffb02c":Sn),et(m,x,81,w+35,24,it,600),f[v].forEach((R,I)=>{let A=205+I*60;v||(I===n&&Pn(m,A+27,321,32,"#ffae23"),pi(m,String(I+1),A+27,321,I===n?Dt:it,"center",19)),o&&a[0]===I&&a[1]===v&&Re(m,A-3,w-3,60,74,Dt,10),Re(m,A,w,54,68,"#42382f",8),Re(m,A+2,w+1,50,65,R?"#ad5923":"#928571",6);let M=I===n;Re(m,A+2,w+1,50,59,wn(m,w,59,...R?["#ffdc86","#eb9839"]:["#fff9eb","#e0d5bf"]),6),Re(m,A+13,w+11,28,6,M?"#fff5c0":R?"#9c461c":"#b6a890",3),M&&Pn(m,A+27,w+13,35,"#ffb339e0")})});for(let x=0;x<4;x++)Re(m,206+x*240,674,232,5,[Dt,Cn,Ot,Sn][x],2)}return{key:u,tap:p,update:g,draw:b,state:()=>({playing:e,bpm:t,step:n,bar:r,pattern:f.map(m=>m.join(""))})}}function kd(i){let e=[],t=[],n=0;function s(u,p=1){if(Number.isFinite(u)&&(u=zt(Math.round(u),0,127),e=e.filter(g=>g.m!==u),p>0)){let g={m:u,v:Math.min(1,p),t:n};e.push(g),t.push(g),t=t.slice(-14)}}function r(){let u=Array.from(new Set(e.map(p=>p.m%12)));for(let p of u)for(let[g,b]of[["maj7",[0,4,7,11]],["m7",[0,3,7,10]],["7",[0,4,7,10]],["",[0,4,7]],["m",[0,3,7]],["dim",[0,3,6]],["sus4",[0,5,7]]])if(u.length===b.length&&b.every(m=>u.includes((p+m)%12)))return qc[p]+g;return e.map(p=>Au(p.m)).join("  ")}let a=[],o=0;for(let u=48;u<=83;u++){let p=qc[u%12].length>1;a.push({m:u,black:p,x:54+52*o-(p?16:0),w:p?31:49,h:p?106:172}),p||o++}a.sort((u,p)=>u.black-p.black);function c(u){i.note(u,.32),s(u)}function l(u,p){let g=a.findLast(b=>u>=b.x&&u<b.x+b.w&&p>=495&&p<495+b.h);g&&c(g.m)}function f(u){let p=["KeyJ","KeyK","KeyL","Semicolon"].indexOf(u);p>=0&&Fd[p].forEach(g=>c(g+12))}function h(u,p){bn(u,r()||"Piano",51,204,81,it,"left",730),et(u,e.map(b=>Au(b.m)).slice(-5).join("  "),1148,208,28,Ot,600,"right");for(let b=0;b<5;b++)Re(u,57,329+22*b,1085,2,"#958670");et(u,"4",72,351,45,Cn,600),et(u,"4",72,396,45,Cn,600),(t.length?t:[60,64,67,71,69,64,67,62,60,64,69,71,72,76].map(b=>({m:b}))).forEach(({m:b,t:m,v:d},_)=>{let x=163+_*71,v=Math.floor((b-60)/12)*7+[0,0,1,1,2,3,3,4,4,5,5,6][b%12],w=zt(440-v*11,306,462),I=m!=null&&n-m<1.3?Dt:it;(w>=439||w<=307)&&Re(u,x-23,w-1,46,2,Bn),qc[b%12].length>1&&et(u,"\u266F",x-32,w,22,Cn),u.beginPath(),u.ellipse(x,w,14,10,-.4,0,Math.PI*2),u.fillStyle=I,u.fill(),Re(u,x+(w<370?-13:10),w,3,w<370?52:-52,I)}),Re(u,48,489,1104,185,Sn,8);for(let b of a){let m=e.find(d=>d.m===b.m);Re(u,b.x,495,b.w,b.h,m?b.black?Dt:Cn:b.black?it:"#fffaf0",6),m&&tt(u,b.x+b.w/2,495+b.h-18,6*m.v,it),b.m%12===0&&pi(u,Au(b.m),b.x+24,635,it,"center")}}return{notify:s,key:f,tap:l,draw:h,update(u){n+=u,e=e.filter(p=>n-p.t<1.35)},state:()=>({active:e.map(u=>u.m),chord:r(),notes:t.map(u=>u.m)})}}function Eu(i,e=!1){let t,n,s,r,a,o,c,l,f,h,u,p,g,b,m,d,_,x=()=>g>0?244:158;function v(){t=e?600:a,n=e?400:627,s=e?495:203,r=e?177:-391,b=!1,d=[],h=0}function w(){a=e?400:600,o=400,c=null,l=g=_=0,f=e?0:3,m=!1,p=[],u=Array.from({length:e?0:60},(E,F)=>({x:50+F%12*92,y:186+Math.floor(F/12)*43,row:Math.floor(F/12),alive:!0})),v()}w();function R(E){if(E==="KeyR")return w();if(!m){if(E==="Space"){b=!b;return}E.startsWith("Arrow")&&(c=null,a+=(["ArrowLeft","ArrowUp"].includes(E)?-1:1)*21,I())}}function I(){a=e?zt(a,189,611):zt(a,39+x()/2,1161-x()/2)}function A(E,F){c=e?F:E}function M(E,F){_+=E;let N=Number(F.has("ArrowRight")||F.has("ArrowDown"))-Number(F.has("ArrowLeft")||F.has("ArrowUp"));if(a+=N?N*E*724:c!=null?zt(c-a,-1400*E,1400*E):0,g-=E,I(),!b||m){!e&&!m&&(t=a);return}let B=t,V=n;if(t+=s*E,n+=r*E,e){let H=s>0?n+r*zt((1110-t)/s,0,.28):400;o=zt(o+zt(H+Math.sin(_*5)*38-o,-355*E,355*E),189,611),(n<125||n>675)&&(n=zt(n,125,675),r=-r);let k=s<0,W=k?a:o;(k?B>=90&&t<=90:B<=1110&&t>=1110)&&Math.abs(n-W)<82&&(s=(k?1:-1)*Math.min(940,Math.abs(s)*1.055),r=(n-W)*6.8,i.play(k?510:345,.15,.17,"triangle")),(t<20||t>1180)&&(t<20?f++:l++,i.note(t<20?43:70),v(),m=Math.max(l,f)>=5);return}if((t<48||t>1152)&&(s=-s,t=zt(t,48,1152)),n<175&&(r=Math.abs(r),n=175),r>0&&V<=633&&n>=633&&Math.abs(t-a)<x()/2+8){let H=(t-a)/x()*2.07,k=Math.min(690,Math.hypot(s,r)+10);s=Math.sin(H)*k,r=-Math.cos(H)*k,h=0,i.play(264)}if(n>708){f--,g=0,p=[],v(),m=!f;return}for(let H of u)if(H.alive&&t>H.x-9&&t<H.x+98&&n>H.y-9&&n<H.y+45){if(H.alive=!1,V<=H.y-9||V>=H.y+45?r=-r:s=-s,l+=10*++h,i.note(60+[0,3,5,7,10,12,15,17][(h-1)%8]),!u.some(k=>k.alive)){m=!0,b=!1;return}(l===10||Math.random()<.16)&&p.push({x:H.x+44,y:H.y+38});break}p=p.filter(H=>(H.y+=182*E,H.y>=635&&H.y<665&&Math.abs(H.x-a)<x()/2+13?(g=9,i.note(81),!1):H.y<670))}function y(E,F){for(let N=E;N>0;N-=1/160)M(Math.min(N,1/160),F);b&&(d.push([t,n]),d.length>10&&d.shift())}function T(E,F){E.save();let N=e?110:164;if(Ba(E,31,N-7,1138,710-N),Re(E,38,N,1124,696-N,e?"#ece2cc":"#e4ceb0",9),e){for(let B=118;B<690;B+=34)Re(E,598,B,4,17,"#b39f7d");pi(E,"YOU",300,156,Ot,"center",21),pi(E,"CPU",900,156,Dt,"center",21),et(E,l,300,246,106,Ot,600,"center",!0),et(E,f,900,246,106,Dt,600,"center",!0);for(let[B,V,H]of[[62,a,Ot],[1120,o,Dt]])Re(E,B,V-73,18,146,H,9)}else{et(E,"Score   "+l,48,120,26,it,600),et(E,"Combo   \xD7"+h,600,120,24,Sn,600,"center");for(let B=0;B<3;B++)tt(E,1064+B*36,120,10,B<f?Dt:"#c9bca7");for(let B of u)B.alive&&(Re(E,B.x,B.y,87,35,rv[B.row],8),Re(E,B.x+6,B.y+4,75,4,"#ffffff70",3),Re(E,B.x+3,B.y+28,81,6,"#4824164d",3));for(let B of p)tt(E,B.x,B.y,17,Cn),et(E,"+",B.x,B.y,27,it,700,"center");Re(E,a-x()/2,643,x(),18,g>0?Cn:Ot,9),g>0&&Re(E,a-x()/2,665,x()*g/9,3,Cn)}d.forEach(([B,V],H)=>tt(E,B,V,H*.94,"#7c402018")),tt(E,t,n+3,13,"#5e3b2540"),tt(E,t,n,12,it),tt(E,t-3,n-4,3,Rn),E.restore(),m?za(E,e?l>f?"You win":"CPU wins":f?"Stage clear":"Game over"):b||pi(E,"Tap or press Space",600,538,Sn,"center",23)}return{key:R,pointer:A,draw:T,update:y,tap(E,F){A(E,F),b||R("Space")},state:()=>({running:b,over:m,x:t,y:n,pad:a,ai:o,score:l,lives:f,combo:h,wide:g>0,bricks:u.filter(E=>E.alive).length})}}var Ru=["Daylight","Golden hour","Tree lights","Lights out"];function Bd(i,e){let t=0,n=!1,s=!1;function r(c){s||(t=c<.25?0:c<.75?1:2);let l=i.getLightState?.();l&&(n=l.tree??n,t=l.mode??t)}function a(c=!1){r(t/2),s=!0,c||(t=(t+1)%4),n=c?!n:t===1||t===2,e?.({action:c?"tree":"preset",mode:t,preset:Ru[t],timeOfDay:[0,.5,1,1][t],tree:n,lights:[!1,!0,!0,!1][t]})}function o(c,l,f){r(f),ka(c),et(c,"Lighting",62,87,39,Sn,600),bn(c,Ru[t],54,216,92,it,"left",655),et(c,Lr(),62,334,51,Ot);for(let h=0;h<3;h++){let u=104+h*87,p=91+h*38;_t(c,[[935-p,u+134],[935,u],[935+p,u+134]],Ot,14)}for(let h=0;h<15;h++){let u=935+Math.sin(h*23)*(h*8),p=125+18*h;n&&Pn(c,u,p,41,"#ffb233be"),tt(c,u,p,9,n?Cn:"#587370")}["Room preset","Christmas tree"].forEach((h,u)=>{let p=56+u*553,g=u?n:t===1||t===2;Re(c,p,476,533,186,"#fffaf0",31),et(c,h,p+38,531,41,it,600),et(c,u?g?"On":"Off":"Next preset  \u2192",p+38,609,34,Sn),u&&(Re(c,p+367,574,124,64,g?Ot:"#d8cdbc",32),tt(c,p+(g?458:400),606,23,Rn))})}return{cycle:a,draw:o,state:()=>({mode:t,preset:Ru[t],tree:n})}}var zd=Object.fromEntries(Object.entries(xd).map(([i,e])=>[i,{...e,id:i}])),Ha={left:[[],["pinball"],0],right:[["Snake","2048","Overview"],["snake","merge","dashboard"],2],desktop:[["Brick Breaker","Sequencer"],["breakout","sequencer"],1],laptop:[["Piano","Pong"],["piano","pong"],0]},av={pinball:"\u2190 \u2192 Flippers \xB7 Space Launch",snake:"\u2190 \u2191 \u2193 \u2192 Move \xB7 B Walls \xB7 Space Pause",merge:"\u2190 \u2191 \u2193 \u2192 Slide tiles",breakout:"Mouse or \u2190 \u2192 Paddle \xB7 Space Launch / Pause",pong:"Mouse or \u2191 \u2193 Paddle \xB7 Space Serve / Pause",sequencer:"Space Play / Stop \xB7 Click pads \xB7 \u2212 / + Tempo",piano:"Tap keys \xB7 J K L ; Chords",dashboard:"Tab Switch view"},ov={pinball:[["ArrowLeft","Left Flipper"],["Space","Launch"],["ArrowRight","Right Flipper"]],snake:[["KeyB","Walls"],["Space","Pause"]],breakout:[["Space","Launch / Pause"]],pong:[["Space","Serve / Pause"]],sequencer:[["Minus","\u2212"],["Equal","+"],["Space","Play / Stop"]],piano:[["KeyJ","Cmaj7"],["KeyK","Am7"],["KeyL","Fmaj7"],["Semicolon","G7"]]},cv={KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight",KeyW:"ArrowUp"},Or=i=>new z(...i);function lv(i,e,t){let n=e;e.traverse(h=>{h.isMesh&&(h.name===i.name||h.name===pt.sanitizeNodeName(i.name))&&(n=h)});let s=document.createElement("canvas");s.width=i.id==="tablet"?960:1536,s.height=Math.round(s.width*i.height/i.width);let r=s.getContext("2d",{alpha:!1});r.scale(s.width/1200,s.height/720);let a=new va(s);a.colorSpace=wt,a.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy?.()??1);let o=new It(new ei(i.width,i.height),new an({map:a,toneMapped:!1}));o.geometry.computeBoundingBox(),o.name="NYC.display."+i.id,o.userData.screenId=i.id,o.userData.action={kind:"screen",id:i.id,room:i.room,label:{tv:"Switch TV Channel",tablet:"Control Lights",left:"Play Pinball",right:"Play 2048 / Snake",desktop:"Open Sequencer / Brick Breaker",laptop:"Open Piano Display / Pong"}[i.id]};let c=Or(i.right).normalize(),l=c.clone().cross(Or(i.up)).normalize(),f=l.clone().cross(c);return o.matrix.makeBasis(c,f,l).setPosition(Or(i.center).addScaledVector(l,.0015)),n!==e&&(n.updateWorldMatrix(!0,!1),o.matrix.premultiply(new He().copy(n.matrixWorld).invert().multiply(e.matrixWorld))),o.matrixAutoUpdate=!1,n.add(o),o.updateWorldMatrix(!0,!1),{b:i,mesh:o,c:r,map:a,roomRoot:e,age:1/0,frames:0}}function Vd(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function Hd({scene:i,camera:e,gl:t,cfg:n={},sound:s,onFocusChange:r,onTvModeChange:a,onLightAction:o}){let c=new AbortController,{signal:l}=c,f=vd(s),h=new Map,u=Md({cfg:n,sound:s,audio:f,bounds:zd,onTvModeChange:a,signal:l}),p=Bd(n,o),g={pinball:Pd(f),snake:Ld(f),merge:Ud(f),breakout:Eu(f),pong:Eu(f,!0),sequencer:Od(f),piano:kd(f)},b=new Pi(16740389,0,1.7,2),m=new Set,d=new Map,_=new qn,x=new He,v={t:0,timeOfDay:n.time??0},w=document.createElement("link");w.rel="stylesheet",w.href=n.screenCSS??new URL("./overlay.css",import.meta.url).href,document.head.append(w);let R=document.createElement("div");R.id="nyc-screen-focus",R.setAttribute("role","dialog"),R.setAttribute("aria-label","Screen controls");let I=new Is,A=new z,M=new Yt,y=null,T=0,E,F,N=!1,B=!1,V=()=>matchMedia("(pointer:coarse),(max-width:700px)").matches,H=()=>y?Ha[y][1][T]:null,k=()=>g[H()];function W(){m.clear(),d.clear(),F=null}function te(){let{mesh:C,b:pe}=h.get(y);C.updateWorldMatrix(!0,!1),C.getWorldPosition(A),C.getWorldQuaternion(M),N=innerHeight>innerWidth*1.15&&["pinball","snake","merge"].includes(H());let ie={pinball:556,snake:754,merge:648}[H()],Te=innerHeight-(V()?innerHeight<550?116:204:119),Me=zt(Te/innerHeight,.34,.9),qe=Math.min(Me,.94*e.aspect*pe.height/pe.width*(N?1200/ie:1)),ve=pe.height/(2*Math.tan(e.getEffectiveFOV()*Math.PI/360)*qe);e.position.set(0,0,ve).applyQuaternion(M).add(A),e.quaternion.copy(M),e.near=Math.max(.01,ve-.016),e.updateProjectionMatrix(),e.updateMatrixWorld()}function de(){if(!y)return;Ha[y][2]=T,y=null,W(),R.remove(),e.position.copy(E.position),e.quaternion.copy(E.quaternion),e.near=E.near,e.updateProjectionMatrix(),e.updateMatrixWorld();let C=h.get(E.id);C.age=1/0,C.map.generateMipmaps=!0,C.map.minFilter=cn,r?.(null)}function ye(C){W(),T=C,te(),me(),h.get(y).age=1/0}function $(C,pe){C=C?.userData?.screenId??C?.id??C;let ie=h.get(C);return!ie||B?!1:(f.unlock(),y&&de(),ie.age=1/0,C==="tv"?(u.cycle(),ie.mesh.material.visible=!!u.channel,u.channel||(b.intensity=0)):C==="tablet"?(p.cycle(pe&&pe.x>.5&&pe.y<.36),f.play(540)):(E={position:e.position.clone(),quaternion:e.quaternion.clone(),near:e.near,id:C},y=C,ie.map.generateMipmaps=V(),ie.map.minFilter=V()?cn:vt,document.pointerLockElement&&document.exitPointerLock(),r?.(C),document.body.append(R),ye(C==="desktop"||C==="right"?1:0)),!0)}function J(C){if(C==="Escape")return de();let pe=Ha[y][0].length;if(C==="Tab")return pe>1&&ye((T+1)%pe);if(C==="KeyM"&&H()!=="pinball"){f.toggle(),me();return}k()?.key(C)}function me(){let C=H();R.dataset.app=C,R.replaceChildren();function pe(Q,P,S="",O="div"){let j=document.createElement(O);return j.className=P,j.textContent=S,Q.append(j),j}let ie=(Q,P,S,O="")=>{let j=pe(Q,O,P,"button");return j.type="button",S&&(j.onclick=S,j.ontouchend=Y=>{Y.preventDefault(),S()}),j},Te=pe(R,"sf-bar sf-top");ie(Te,"\u2039   Back to Room",de,"sf-back"),["pinball","snake","merge","breakout","pong"].includes(C)&&ie(Te,"Restart",()=>J("KeyR"));let Me=ie(Te,"",()=>{f.toggle(),me()},"sf-mute");Me.setAttribute("aria-label",f.muted()?"Unmute":"Mute"),Me.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(f.muted()?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>';let qe=pe(R,"sf-bar sf-bottom");pe(qe,"sf-hint",av[C]+" \xB7 Esc Exit");let ve=pe(qe,"sf-pad"),ze=pe(qe,"sf-pad sf-actions");function ct(Q,P){Q.dataset.key=P,Q.onpointerdown=S=>G(S,P)}if(["snake","merge","breakout","pong"].includes(C)){let Q=[["ArrowLeft","\u2190"],["ArrowUp","\u2191"],["ArrowRight","\u2192"],["ArrowDown","\u2193"]];C==="breakout"&&(Q=[Q[0],Q[2]]),C==="pong"&&(Q=[Q[1],Q[3]]),Q.length===2&&(ve.style.gridTemplateColumns="repeat(2,60px)");for(let[P,S]of Q){let O=ie(ve,S);P==="ArrowDown"&&Q.length===4&&(O.style.gridColumn="2"),ct(O,P)}}for(let[Q,P]of ov[C]??[])ct(ie(ze,P),Q);!ve.children.length&&!ze.children.length&&V()&&(qe.hidden=!0)}function G(C,pe){C.preventDefault(),C.target.setPointerCapture(C.pointerId),d.set(C.pointerId,pe),m.add(pe),J(pe)}R.onlostpointercapture=C=>{let pe=d.get(C.pointerId);d.delete(C.pointerId),[...d.values()].includes(pe)||m.delete(pe)};function D(C){I.setFromCamera({x:C.clientX/innerWidth*2-1,y:1-C.clientY/innerHeight*2},e);let pe=I.intersectObject(h.get(y).mesh,!1)[0]?.uv;return pe?[1200*pe.x,720*(1-pe.y)]:null}R.onpointerdown=C=>{if(C.target!==R)return;let pe=D(C);if(!pe)return;let[ie,Te]=pe,Me=Ha[y][0];if(H()==="pinball")return G(C,ie>810&&ie<870&&g.pinball.state().ready?"Space":ie<578?"ArrowLeft":"ArrowRight");if(Te<=80){let qe=Math.floor((ie-600+Me.length*103)/206);qe>=0&&qe<Me.length&&ye(qe);return}R.setPointerCapture(C.pointerId),F={id:C.pointerId,x:C.clientX,y:C.clientY},k()?.tap?.(ie,Te)},R.onpointermove=C=>{if(C.target!==R||!k()?.pointer)return;let pe=D(C);pe&&pe[1]>80&&k().pointer(...pe)},R.onpointerup=C=>{if(C.pointerId!==F?.id)return;let pe=C.clientX-F.x,ie=C.clientY-F.y;["merge","snake"].includes(H())&&Math.max(Math.abs(pe),Math.abs(ie))>15&&J(Math.abs(pe)>Math.abs(ie)?pe>0?"ArrowRight":"ArrowLeft":ie>0?"ArrowDown":"ArrowUp"),F=null};for(let C of["keydown","keyup"])window.addEventListener(C,pe=>{if(!y||pe.metaKey||pe.ctrlKey||pe.altKey)return;pe.stopImmediatePropagation(),pe.preventDefault();let ie=cv[pe.code]??pe.code;C==="keyup"?m.delete(ie):pe.repeat||(m.add(ie),J(ie))},{capture:!0,signal:l});window.addEventListener("blur",W,{signal:l}),window.addEventListener("resize",()=>{y&&(te(),me())},{signal:l});function ne(C){C.mesh.removeFromParent(),C.map.dispose(),C.mesh.geometry.dispose(),C.mesh.material.dispose(),C.b.id==="tv"&&b.removeFromParent()}function X(C,pe){if(!B){for(let ie of Object.values(zd))if(ie.room===C){let Te=h.get(ie.id);if(Te?.roomRoot===pe)continue;Te&&ne(Te);let Me=lv(ie,pe,t);h.set(ie.id,Me),ie.id==="tv"&&(b.position.copy(Or(ie.center)).addScaledVector(Or(ie.right).cross(Or(ie.up)),.31),b.position.y-=.21,pe.add(b),Me.mesh.material.visible=!!u.channel)}}}function re(C){let{c:pe,b:{id:ie}}=C;if(ie==="tv")u.draw(pe,v.t);else if(ie==="tablet")p.draw(pe,v.t,v.timeOfDay);else{let[Te,Me,qe]=Ha[ie],ve=ie===y?T:qe,ze=Me[ve];Te.length&&_d(pe,Te,ve),ze==="dashboard"?Nd(pe,v):g[ze].draw(pe,v.t,N&&y===ie)}C.map.needsUpdate=!0,C.age=0,C.frames++}function _e(C,pe=v.timeOfDay){if(!B){v.t+=C,v.timeOfDay=zt(pe,0,1),f.update(),y?te():e.updateMatrixWorld(),_.setFromProjectionMatrix(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),g.piano.update(C),y&&!["piano","sequencer"].includes(H())&&k()?.update(Math.min(C,.1),m);for(let[ie,Te]of h){Te.age+=C;let Me=Te.mesh;Me.material.color.setScalar(1.36-.58*v.timeOfDay),Me.getWorldPosition(A);let qe=A.distanceTo(e.position),ve=Vd(Me)?zt((5-qe)/3,0,1):0;if(ie==="desktop"&&g.sequencer.update(ve),!(ie==="tv"&&(u.update(v.t,b,ve),!u.channel))){if(ie!==y){if(!ve||!_.intersectsObject(Me))continue;let ze=qe>3?4:ie==="tv"?25:ie==="desktop"?18:ie==="laptop"?12:6;if(Te.age<1/ze-.001)continue}re(Te)}}}}function Pe(){return{focus:y,app:H(),muted:f.muted(),tv:u.state(),tablet:p.state(),screens:Object.fromEntries([...h].map(([C,pe])=>[C,pe.frames])),...Object.fromEntries(Object.entries(g).map(([C,pe])=>[C,pe.state()]))}}return{bindRoom:X,interact:$,exitFocus:de,isFocused:()=>!!y,update:_e,getState:Pe,pickables:()=>Array.from(h.values(),C=>C.mesh).filter(Vd),notifyPianoNote(C,pe){g.piano.notify(C,pe);let ie=h.get("laptop");ie&&(ie.age=1/0)},dispose(){B||(de(),B=!0,c.abort(),w.remove(),u.channel&&a?.(!1),h.forEach(ne),h.clear(),f.dispose())}}}var uv=`
varying vec3 pos, n, paint;
varying vec2 st;
void main(){
  mat4 m = modelMatrix * instanceMatrix;
  pos = (m * vec4(position,1.)).xyz;
  n = normalize(mat3(m) * normal);
  paint = instanceColor;
  st = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
}`,Gd=`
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
`,Wd=`
  gl_FragColor=vec4(rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,hv=Gd+`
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
`+Wd,fv=Gd+`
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
`+Wd;function dv(i){let e=new Float32Array(i*i).fill(200);function t(c,l,f){let h=l.x-c.x,u=l.y-c.y,p=f.x-c.x,g=f.y-c.y,b=h*g-u*p;if(Math.abs(b)<.001)return;let m=Math.max(0,Math.ceil(Math.min(c.x,l.x,f.x))),d=Math.min(i-1,Math.max(c.x,l.x,f.x)),_=Math.max(0,Math.ceil(Math.min(c.y,l.y,f.y))),x=Math.min(i-1,Math.max(c.y,l.y,f.y));for(let v=_;v<=x;v++)for(let w=m;w<=d;w++){let R=((w-c.x)*g-(v-c.y)*p)/b,I=((v-c.y)*h-(w-c.x)*u)/b;if(R>=0&&I>=0&&R+I<=1){let A=v*i+w;e[A]=Math.min(e[A],c.z+R*(l.z-c.z)+I*(f.z-c.z))}}}let n=Array.from({length:8},()=>new z),s=new z(-1,.76,-1),r=new z;function a(c){for(let l=0;l<8;l++){let f=n[l].set((l&1)-.5,(l>>1&1)-.5,(l>>2)-.5).applyMatrix4(c),h=f.x+f.z;f.set(((f.x-f.z)/106+.5)*i-.5,(f.y+.38*h+28)/70*i-.5,h)}for(let l=0;l<3;l++){let f=r.setFromMatrixColumn(c,l).dot(s)>0?1<<l:0,h=f|1<<(l+1)%3,u=f|1<<(l+2)%3;t(n[f],n[h],n[u]),t(n[h|u],n[h],n[u])}}let o=new Wn(e,i,i,Ar,nn);return o.needsUpdate=!0,{box:a,map:o}}function qd({assetBase:i="./assets/exterior/",isTouch:e=!1}={}){let t=new _n;t.name="West Side \u2022 street and skyline",t.userData.exterior=!0;let n=114219,s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=(Q,P)=>Q+(P-Q)*s(),a=z,o=new a(0,1,0),c=new Ci().setPath(String(i).replace(/\/?$/,"/")),l=new Map,f=dv(e?1024:2048);function h(Q){if(!l.has(Q)){let P=c.load(Q+".webp",S=>{if(!e||Q==="plane_tree"||Q==="rooms")return;let O=document.createElement("canvas");O.width=O.height=512,O.getContext("2d").drawImage(S.image,0,0,512,512),S.image=O});P.wrapS=P.wrapT=dn,P.anisotropy=e?2:4,/nor_gl|nrm/.test(Q)||(P.colorSpace=wt),l.set(Q,P)}return l.get(Q)}let u=Array.from({length:9},()=>new a),p={sun:{value:new a},sky:{value:new Ne},tint:{value:new Ne},clockTime:{value:0},dusk:{value:0},night:{value:0},occluders:{value:f.map},lampPositions:{value:u}},g=[];function b(Q,P,S={},O,j=1){let Y={...p,scale:{value:j}};if(O){let fe=!!S.PBR,ge=O==="bark";Y.baseMap={value:h(O+(fe?ge?"_col":"_diff":""))},fe&&(Y.relief={value:h(O+(ge?"_nrm":"_nor_gl"))})}let q=new gt({name:Q,defines:S,uniforms:Y,vertexShader:uv,fragmentShader:fv,side:S.LEAF?Jt:Nn}),we=[];return g.push({name:Q,geo:P,material:q,rows:we}),we}let m=()=>new ji,d=b("Hudson brick",m(),{PBR:1},"red_bricks_04",2.89),_=b("Buff brick",m(),{PBR:1},"yellow_brick",2.3),x=b("Ashlar",m(),{PBR:1,GROUND:1},"sandstone_blocks_08",2.85),v=b("Wearing course",m(),{PBR:1,GROUND:1},"asphalt_04",4.04),w=b("Paint and steel",m()),R=b("Road paint",m(),{GROUND:1}),I=b("Sash",m()),A=b("Apartments",new ei,{GLASS:1},"rooms"),M=b("Cedar staves",new Ki(.5,.5,1,32),{PBR:1,ROUND:1},"wood_planks_grey"),y=b("Slate",new ya(.5,1,32),{PBR:1,ROUND:1},"roof_slates_02"),T=b("Pipework",new Ki(.5,.5,1,10)),E=b("Tank bands",new Ma(.5,.004,4,e?18:28)),F=b("Platanus",new Ki(.31,.5,1,7),{PBR:1,BRANCH:1},"bark"),N=b("Canopy",new ei,{LEAF:1},"plane_tree"),B=b("Light sources",new Mr(.5,10,8),{BULB:1}),V=b("Lamp halos",new ei),H=g.at(-1).material;H.uniforms.elapsed={value:0},H.onBeforeRender=()=>{H.uniforms.elapsed.value=performance.now()*.001},Object.assign(H,{transparent:!0,depthWrite:!1,blending:Ds,vertexShader:`varying vec2 st; varying float beacon;
      void main(){st=uv;beacon=instanceMatrix[3].y;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,fragmentShader:`uniform float clockTime,elapsed; varying vec2 st; varying float beacon;
      void main(){
        float d=length(st-.5);
        float pulse=beacon>0.? .24+1.65*pow(.5+.5*sin(elapsed*3.2+beacon),3.):.66;
        gl_FragColor=vec4(1.,.45,.12,smoothstep(.32,.74,clockTime)*exp(-d*11.)*pulse);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});let k=[.024,.023,.023],W=[.061,.067,.072],te=[1.49,1.62,1.74],de=[.72,.8,.89],ye=[1.2,.58,.36],$=(Q,P)=>Q.map(S=>S*P),J=new a,me=new Yt;function G(Q,P,S){J.set(Q,0,P),me.setFromAxisAngle(o,S)}function D(Q,P,S,O,j,Y,q,we,fe,ge=!0){let xe=new He().compose(new a(P,S,O).applyQuaternion(me).add(J),fe?me.clone().multiply(fe):me,new a(j,Y,q));Q.push([xe,we]),ge&&(Q===w||Q===x||Q===d||Q===_||Q===I)&&f.box(xe)}function ne(Q,P,S,O,j){let Y=S.clone().sub(P),q=P.clone().lerp(S,.5),we=Y.length();D(Q,q.x,q.y,q.z,O,we,O,j,new Yt().setFromUnitVectors(o,Y.normalize()))}function X(Q,P,S,O){for(let Y of[-1,1]){for(let q of[-1,1])D(w,Q+q*O,P+1.32,S+Y*O,.145,2.64,.145,k),ne(w,new a(Q+O*q,P,S+Y*O),new a(Q-O*q,P+2.56,S+Y*O),.068,W),ne(w,new a(Q+O*q,P,S+Y*O),new a(Q+O*q,P+2.56,S-Y*O),.068,W);D(w,Q,P+2.62,S+O*Y,3.44*O,.24,.19,k)}D(T,Q,P+1.35,S,.31,2.7,.31,W),D(w,Q,P+2.79,S,O*3.4,.12,O*3.4,W);let j=P+2.85+O*3.72;D(M,Q,j-O*1.86,S,3.2*O,O*3.72,3.2*O,[2.1,1.43,.95]);for(let Y of[.06,.22,.48,.81,1.22,1.7,2.26,2.9,3.48,3.64])D(E,Q,P+2.85+Y*O,S,O*3.23,O*3.23,O*3.23,k,new Yt().setFromAxisAngle(new a(1,0,0),Math.PI/2));D(y,Q,j+.89,S,3.66*O,1.78,3.66*O,[.28,.37,.51]),D(T,Q,j+1.79,S,.13,.31,.13,k),D(T,Q+1.05*O,j-1.7,S+1.35*O,.085,5.1,.085,W)}function re(Q,P,S,O,j){for(let Y=1;Y<O;Y++){let q=P+Y*j;D(w,Q,q,.68,S,.13,1.34,k);for(let fe of[.18,.83,1.02])D(w,Q,q+fe,1.33,S,.045,.045,k);let we=Math.ceil(S/.155);for(let fe=0;fe<=we;fe++)D(w,Q-S/2+fe*S/we,q+.53,1.33,fe%5?.023:.045,1.04,.032,k);for(let fe of[-1,1]){let ge=Q+fe*S/2;for(let ue of[.18,.83,1.02])D(w,ge,q+ue,.67,.04,.045,1.36,k);for(let ue=1;ue<8;ue++)D(w,ge,q+.52,ue*.16,.027,1,.027,k);if(ne(w,new a(ge,q-.89,.01),new a(ge,q,1.25),.064,k),Y===1)continue;let xe=fe===1?1.02:.39;if(ne(w,new a(Q-.91,q-j,xe),new a(Q+.91,q,xe),.09,k),fe===1){ne(w,new a(Q-.91,q-j+.8,xe),new a(Q+.91,q+.8,xe),.045,k);for(let ue=0;ue<=13;ue++){let be=Q-.91+ue/13*1.82,De=q-j+ue/13*j;(ue%3===0||ue===13)&&D(w,be,De+.4,xe,.035,.82,.035,k),ue<13&&D(w,be,De,.704,.18,.043,.64,k)}}}}for(let Y=0;Y<2;Y++)D(w,Q+.72*Y,P+j-.96,1.41,.05,3.9,.05,k);for(let Y=0;Y<13;Y++)D(w,Q+.36,P+j-2.9+.31*Y,1.41,.74,.034,.04,k)}function _e(Q,P,S,O,j,Y,q,we,fe){if(D(A,Q,P,-.232,S,O,1,[s(),s(),s()]),!!fe){for(let ge of[-1,1])D(I,Q+ge*(S-.074)/2,P,-.153,.084,O,.16,Y),D(I,Q,P+ge*(O-.077)/2,-.144,S,.086,.16,Y);if(D(I,Q,P+.024,-.134,S,.076,.17,Y),q!==1&&D(I,Q,P+(q===0?O*.25:0),-.17,.043,q===0?O*.5:O,.09,Y),q===0&&D(I,Q,P+O*.29,-.17,S,.033,.091,Y),D(x,Q,P-O/2-.074,.05,S+.29,.148,.4,j),D(x,Q,P+O/2+.127,.018,S+.34,.254,.24,j),q===1||we===1){D(x,Q,P+O/2+.29,.046,S+.52,.085,.36,j),D(x,Q,P+O/2+.17,.11,.25,.34,.2,$(j,1.12));for(let ge of[-1,1])D(x,Q+ge*S*.45,P-O/2-.23,.056,.13,.22,.21,j)}if(s()<.16&&we>0){D(w,Q,P-O/2+.192,.114,.75,.41,.68,[.5,.48,.4]),D(w,Q-.06,P-O/2+.204,.46,.53,.28,.02,W);for(let ge=0;ge<6;ge++)D(w,Q-.06,P-O/2+.09+ge*.046,.476,.54,.014,.024,de)}}}function Pe(Q,P,S,O,j,Y,q,we,fe,ge=12){G(Q,P,S);let xe=[3.18,3.36,3.05][q],ue=-13.82,be=ue+xe*j,De=q===1?_:d,Ie=q===0?[1.18,.95,.85]:q===1?[.84,.77,.65]:[.73,.69,.65],Se=[te,[1.37,1.41,1.46],ye][q],Ge=[W,[.46,.426,.341],k][q],U=(O-1.16)/Y,Z=Math.min(U*.62,q===1?1.63:1.38),oe=xe*.63,ae=Ce=>(Ce+.5-Y/2)*U;D(De,0,(be+ue)/2,-ge/2-.27,O,be-ue,ge,Ie);for(let Ce=0;Ce<j;Ce++){let Je=ue+Ce*xe,je=Je+xe*.54,yt=Ce===0||q===1&&Ce===1,ht=yt?x:De,Mt=yt?de:Ie,Bt=(ft,Lt)=>D(ht,0,(ft+Lt)/2,-.16,O,Lt-ft,.32,Mt);Bt(Je,je-oe/2),Bt(je+oe/2,Je+xe);for(let ft=0;ft<=Y;ft++){let Lt=ft===0?-O/2:ae(ft-1)+Z/2,Ht=ft===Y?O/2:ae(ft)-Z/2;D(ht,(Lt+Ht)/2,je,-.16,Ht-Lt,oe,.32,Mt),ft<Y&&_e(ae(ft),je,Z,oe,Se,Ge,q,Ce,!e||Ce>1)}(Ce===0||Ce===j-2||q===1&&Ce===1)&&(D(x,0,Je+xe,.02,O+.11,.2,.39,Se),D(x,0,Je+xe-.18,.03,O+.07,.073,.3,Se))}for(let Ce of[-1,1]){let Je=Ce*(O/2-.31);if(D(De,Je,(be+ue)/2,.053,.53,be-ue,.145,Ie),q===1)for(let je=0;je<j*4;je++)D(x,Je,ue+(je+.5)*xe/4,.12,je%2?.53:.81,xe/4-.03,.14,Se)}if(q===0){D(w,0,be-.43,.033,O+.26,.088,.3,W);for(let Ce=.22;Ce<O;Ce+=.253)D(w,Ce-O/2,be-.34,.217,.104,.149,.108,W)}let he=q===0?[.26,.35,.39]:Se;for(let[Ce,Je,je]of[[-.28,.14,.27],[0,.4,.22],[.25,.135,.57],[.4,.15,.72],[.54,.12,.79]]){D(x,0,be+Ce,je/2-.14,O+je*.67,Je,je+.28,he);for(let yt of[-1,1])D(x,yt*(O/2-.12+je*.17),be+Ce,-ge/2-.28,.24+je*.34,Je,ge,he)}for(let Ce=.32;Ce<O;Ce+=q===2?.39:.57)D(x,Ce-O/2,be-.052,.28,.19,.47,.43,he);D(De,0,be+.47,-.38,O,1,.44,Ie),D(x,0,be+1,-.38,O+.09,.16,.57,de),D(v,0,be,-ge/2-.25,O,.1,ge,de);let se=we>0?-O*.23:O*.25;D(De,se,be+1.27,-4.7,4.4,2.55,4.35,Ie),D(w,se,be+2.61,-4.7,4.67,.16,4.57,W),D(w,se+.4,be+1,-2.51,1.1,2,.12,k);for(let Ce=0;Ce<3;Ce++){let Je=(Ce-1)*(O/2-.73),je=r(1.6,3.35),yt=-r(1.3,2.1);D(De,Je,be+je/2,yt,.94,je,.86,Ie),D(x,Je,be+je,yt,1.12,.19,1.01,de);for(let ht of[-.23,.23])D(T,Je+ht,be+je+.27,yt,.28,.42,.28,[.25,.087,.041])}let Ee=S===C?Math.sign(Q):-Math.sign(P),Fe=new a(Ee*O/2,0,-ge*.5).applyQuaternion(me).add(J);G(Fe.x,Fe.z,S+Ee*Math.PI/2);for(let Ce=0;Ce<3;Ce++){let Je=(Ce-1)*2.55;for(let je=0;je<j;je++){let yt=ue+(je+.53)*xe,ht=(je*37+Ce*7+O)*.618;D(A,Je,yt,.022,1.12,1.81,1,[ht%1,ht*33%1,ht*3.7%1]),D(I,Je,yt,.043,1.2,.084,.092,Ge),D(x,Je,yt-.96,.059,1.38,.136,.235,de),D(x,Je,yt+.98,.03,1.35,.17,.12,de)}}G(Q,P,S);let Ke=ae(Y-2);D(w,Ke,ue+1.18,.055,1.94,2.36,.24,k);for(let Ce of[-1,1])D(A,Ke+Ce*.372,ue+1.3,.191,.69,1.81,1,[.24,.44,.32]),D(x,Ke+Ce*.99,ue+1.16,.205,.24,2.32,.38,Se),D(w,Ke+Ce*.094,ue+1.12,.236,.04,.37,.071,[.46,.228,.054]);D(w,Ke,ue+2.58,1.26,2.67,.32,2.72,[.014,.083,.064]),D(w,Ke,ue+2.45,1.26,2.69,.037,2.74,[.5,.28,.063]);for(let Ce of[-1,1])D(T,Ke+Ce*1.21,ue+1.22,2.42,.072,2.44,.072,W);for(let Ce=0;Ce<3;Ce++)D(x,Ke,ue+.06+Ce*.125,.56-.16*Ce,2.25,.125,1.37-Ce*.32,de);we&&X(we*O*.211,be,-4,1),fe!==null&&re((ae(fe)+ae(fe+1))/2,ue+.42,U+Z+.62,j,xe)}let C=Math.PI,pe=-Math.PI/2;Pe(-8.8,24.85,C,16,6,6,0,-1,2),Pe(-24.98,26,C,16.24,9,6,1,0,null),Pe(-41.85,25.3,C,17.3,8,7,2,1,4),Pe(12.8,27.5,C,15,7,6,1,0,null),Pe(25.6,11.4,pe,17,8,6,2,-1,1),Pe(27,-5.47,pe,16.6,6,6,1,1,null),Pe(24.67,-22.7,pe,17.7,7,7,0,0,3),Pe(26,-39.64,pe,16,9,6,1,0,null);function ie(Q,P,S,O,j,Y,q){let we=[d,_,x,d][Y],fe=[[.91,.8,.78],[.77,.8,.86],te,[.67,.59,.56]][Y],ge=-14,xe=O;function ue(be){G(Q,P,S);let De=be*3.18;D(we,0,ge+De/2,0,xe,De,xe,fe,null,!1),D(x,0,ge+De,0,xe+.45,.38,xe+.45,de,null,!1);for(let Ie of[0,Math.PI/2,-Math.PI/2]){G(Q,P,S+Ie);let Se=Math.floor(xe/2.57),Ge=xe/Se;for(let U=0;U<Se;U++){let Z=(U+.5)*Ge-xe/2;(Y===2||U%3===0&&Y===1)&&D(x,Z-Ge*.45,ge+De/2,xe/2,.42,De,.51,te,null,!1);for(let oe=0;oe<be;oe++){let ae=ge+(oe+.5)*3.18;if(!(e&&Math.abs(Ie)>0&&Math.abs(Q)+Math.abs(P)>93)){if(ae<-3){let he=Math.abs(Math.sin(Z*156.41+ae*21.2+Q+P*24.1));D(A,Z,ae,xe/2+.042,1.44,1.91,1,[he,he*21%1,he*9%1]);continue}D(A,Z,ae,xe/2+.035,Y===3?1.82:1.33,1.93,1,[s(),s(),s()]),e||(D(w,Z,ae-.98,xe/2+.064,1.56,.117,.22,de,null,!1),D(I,Z,ae+.04,xe/2+.06,Y===3?1.82:1.33,.073,.084,k,null,!1))}}}}ge+=De}if(ue(j),j>=9&&(xe*=.71,ue(q?4:2)),G(Q,P,S),D(we,0,ge+1,0,xe*.56,2,xe*.56,fe,null,!1),Y===3||Y===1){for(let be of[0,Math.PI/2,-Math.PI/2]){G(Q,P,S+be),D(w,0,ge-.16,xe/2+.08,xe,.116,.18,W,null,!1),D(x,0,ge-.32,xe/2+.078,xe,.139,.24,de,null,!1);let De=Math.floor(xe/2.57);for(let Ie=0;Ie<=De;Ie++)D(we,xe*(Ie/De-.5),ge-3.04,xe/2+.12,.38,6.7,.31,fe,null,!1)}G(Q,P,S)}if(q){for(let be=0;be<5;be++)D(x,0,ge+2+be*1.23,0,6.3-be*1.18,1.47,6.3-be*1.18,te,null,!1);D(T,0,ge+10,0,.21,7,.21,W),D(B,0,ge+13.48,0,.34,.34,.34,[1,.023,.006]),D(V,0,ge+13.48,0,3.5,3.5,1,te)}else Y===0&&X(-xe*.32,ge,1,.76)}for(let[Q,P,S,O,j,Y]of[[-55,43,18,11,2],[-37,59,15,13,0],[-22,54,13,8,2],[-8,63,14,8,1],[7,67,14,7,3],[22,54,15,8,0],[40,47,16,8,2],[57,34,15,8,1],[54,18,14,9,3],[63,1,15,8,0],[52,-15,14,8,2],[53,-31,16,12,1],[43,-51,17,10,0],[-75,35,16,12,1],[-63,20,17,9,3],[-58,74,18,16,2,!0],[-37,83,18,14,3],[-1,90,11,10,2,!0],[18,91,18,11,1],[36,78,16,15,3],[72,58,15,16,1,!0],[86,40,16,14,0],[85,8,15,14,1],[83,-13,12,12,2,!0],[74,-42,18,15,3]])ie(Q,P,Q>P&&Q>0?pe:C,S,O,j,Y);G(0,0,0),D(v,0,-14.21,0,206,.42,206,[.53,.55,.59],null,!1);for(let[Q,P,S,O,j]of[[0,21.6,C,-20,53],[21.42,0,pe,-50,20]]){G(Q,P,S);for(let Y=O;Y<j;Y+=2)D(x,Y+1,-13.937,-2.18,1.982,.195,5,$(de,r(.82,1.04))),D(x,Y+1,-13.91,.447,1.985,.24,.26,te),(Y-O)%6===0&&D(R,Y+.7,-13.983,6.3,2.85,.02,.11,[.78,.51,.13])}G(0,0,0);for(let Q=0;Q<8;Q++)D(R,15,-13.984,9.8+Q*1.13,3.2,.024,.55,[.68,.65,.58]);let Te=0;function Me(Q,P){let S=[.039,.061,.053];D(T,Q,-10.96,P,.147,5.96,.147,S),D(T,Q,-13.46,P,.37,.96,.37,S),D(T,Q,-8.08,P,.34,.18,.34,W),D(B,Q,-7.72,P,.48,.66,.48,[1,.53,.19]),D(T,Q,-7.36,P,.59,.11,.59,S),D(T,Q,-7.23,P,.096,.25,.096,S),D(V,Q,-7.72,P,6,6,1,te),u[Te++].set(Q,-7.72,P)}for(let Q of[-35,-19,-4,10])Me(Q,20.64);for(let Q of[-37,-22,-8,5,17])Me(20.52,Q);function qe(Q,P,S,O,j){let Y=new a(Q,-13.94,P),q=new a(Q+.31,-13.94+S*.4,P-.27);D(w,Q,P>23||Q>23?-13.98:-13.814,P,1.42,.055,1.4,k),ne(F,Y,q,.64,te);let we=j?[1.54,.78,.39]:[.66,.91,.61];for(let fe=0;fe<8;fe++){let ge=fe*2.4,xe=O*(fe<5?.73:.41),ue=new a(Q+xe*Math.cos(ge),Y.y+S-(fe<5?r(2.1,4.6):r(.6,1.8)),P+xe*Math.sin(ge)),be=q.clone().lerp(Y,.19*(1+Math.sin(fe*9.25))),De=be.clone().lerp(ue,.48);De.x+=r(-.56,.56),ne(F,be,De,.25,de),ne(F,De,ue,.16,de);for(let Ie=0;Ie<7;Ie++){let Se=r(0,6.28),Ge=r(-.9,1.28),U=ue.clone().add(new a(Math.cos(Se)*Math.cos(Ge),Math.sin(Ge),Math.sin(Se)*Math.cos(Ge)).multiplyScalar(O*.48));ne(F,De.clone().lerp(ue,.52),U,.064,de);for(let Z=0;Z<5;Z++){let oe=r(.46,.79)*O,ae=Se+Z*2.4,he=r(-1.15,1.15),se=new Yt().setFromEuler(new On(he,ae,r(-1.6,1.6),"YXZ")),Ee=U.clone().add(new a(0,oe*.29,0).applyQuaternion(se)),Fe=$(we,r(.4,1.2)*(.36+.51*(Ee.y-Y.y)/S+.27*Math.sin(ae)));(!e||Z<3)&&D(N,Ee.x,Ee.y,Ee.z,oe,oe,1,Fe,se)}}}}for(let Q of[[-31,22.4,14,3.7,!0],[-18.7,21.67,16.2,3.3],[-11.7,21.92,13.06,3.04],[5.84,21.69,15.8,3.5],[14.92,21.87,14.6,3.1,!0],[21.83,8.7,15.3,3.4],[21.53,-3.84,14.67,3.53],[21.47,-16,16,3.55,!0],[21.97,-29,15,3.16],[-19.82,11.7,13.76,2.54],[12.7,-13.4,15.1,2.92],[3.2,32,15.2,3.5],[2.1,41,14.8,3.1,!0],[36,20,15,3.5],[36,-9,14,3.6]])qe(...Q);for(let{name:Q,geo:P,material:S,rows:O}of g){let j=new ws(P,S,O.length);j.name=Q,j.userData.exterior=!0;let Y=new Ne;O.forEach(([q,we],fe)=>{j.setMatrixAt(fe,q),j.setColorAt(fe,Y.fromArray(we))}),t.add(j),O.length=0}let ve=new It(new Mr(113,48,24),new gt({uniforms:p,side:on,depthWrite:!1,vertexShader:`varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:hv}));ve.userData.exterior=!0,ve.name="Atmosphere",ve.renderOrder=2,t.add(ve);function ze(Q,P,S,O){let j=Be.clamp(Q,0,1),Y=Be.smoothstep(j,0,.5),q=Be.smoothstep(j,.5,1);p.clockTime.value=j,p.dusk.value=Y,p.night.value=q;let we=1.85+1.1*j,fe=Be.degToRad((32-18*Y)*(1-q)+5*q);P?p.sun.value.copy(P).normalize():p.sun.value.set(Math.sin(we)*Math.cos(fe),Math.sin(fe),-Math.cos(we)*Math.cos(fe));let ge=(xe,ue,be,De,Ie)=>ue?xe.value.copy(ue):xe.value.setRGB(...be).lerp(new Ne(...De),Y).lerp(new Ne(...Ie),q);ge(p.sky,S,[2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),ge(p.tint,O,[.97,.97,.93],[.28,.38,.61],[.032,.071,.175])}function ct(){t.removeFromParent();for(let Q of t.children)Q.dispose?.(),Q.geometry.dispose(),Q.material.dispose();t.clear(),f.map.dispose(),l.forEach(Q=>Q.dispose()),l.clear()}return ze(0),{group:t,update:ze,dispose:ct}}var Xd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var _=new Uint8Array(d.length),x=0;x<d.length;++x){var v=d.charCodeAt(x);_[x]=v>96?v-97:v>64?v-39:v+4}for(var w=0,x=0;x<d.length;++x)_[w++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,w)}function c(d,_,x,v,w,R,I){var A=d.exports.sbrk,M=v+3&-4,y=A(M*w),T=A(R.length),E=new Uint8Array(d.exports.memory.buffer);E.set(R,T);var F=_(y,v,w,T,R.length);if(F==0&&I&&I(y,M,w),x.set(E.subarray(y,y+v*w)),A(y-A(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function p(d){var _={object:new Worker(d),pending:0,requests:{}};return _.object.onmessage=function(x){var v=x.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function g(d){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(x),w=h.length;w<d;++w)h[w]=p(v);for(var w=d;w<h.length;++w)h[w].object.postMessage({});h.length=d,URL.revokeObjectURL(v)}function b(d,_,x,v,w){for(var R=h[0],I=1;I<h.length;++I)h[I].pending<R.pending&&(R=h[I]);return new Promise(function(A,M){var y=new Uint8Array(x),T=++u;R.pending+=d,R.requests[T]={resolve:A,reject:M},R.object.postMessage({id:T,count:d,size:_,source:y,mode:v,filter:w},[y.buffer])})}function m(d){var _=d.data;if(!_.id)return self.close();self.ready.then(function(x){try{var v=new Uint8Array(_.count*_.size);c(x,x.exports[_.mode],v,_.count,_.size,_.source,x.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,_,x,v,w){c(r,r.exports.meshopt_decodeVertexBuffer,d,_,x,v,r.exports[l[w]])},decodeIndexBuffer:function(d,_,x,v){c(r,r.exports.meshopt_decodeIndexBuffer,d,_,x,v)},decodeIndexSequence:function(d,_,x,v){c(r,r.exports.meshopt_decodeIndexSequence,d,_,x,v)},decodeGltfBuffer:function(d,_,x,v,w,R){c(r,r.exports[f[w]],d,_,x,v,r.exports[l[R]])},decodeGltfBufferAsync:function(d,_,x,v,w){return h.length>0?b(d,_,x,f[v],l[w]):a.then(function(){var R=new Uint8Array(d*_);return c(r,r.exports[f[v]],R,d,_,x,r.exports[l[w]]),R})}}})();function Cu(i,e){if(e===Jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Er||e===Fa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Er)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Xc=class extends ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ju(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(e);a=Di.resolveURL(l,this.path)}else a=Di.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(f){t(f),r.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zd){try{a[rt.KHR_BINARY_GLTF]=new Zu(e)}catch(h){s&&s(h);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let h=this.pluginCallbacks[f](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let h=r.extensionsUsed[f],u=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:a[h]=new Uu;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[h]=new $u(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[h]=new Qu;break;case rt.KHR_MESH_QUANTIZATION:a[h]=new eh;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function pv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,f=new Ne(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],jt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ps(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pi(f),l.distance=h;break;case"spot":l=new Cs(f),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Uu=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],jt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(o,o)}return Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],jt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(o[0],o[1],o[2],jt),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(o[0],o[1],o[2],jt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ju=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Yu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Ku=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,f=s.count,h=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,h,u,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(f*h);return a.decodeGltfBuffer(new Uint8Array(p),f,h,u,s.mode,s.filter),p})})}else return null}},Ju=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(f=>(c[l]=f,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let f=l.pop(),h=f.isGroup?f.children:[f],u=l[0].count,p=[];for(let g of h){let b=new He,m=new z,d=new Yt,_=new z(1,1,1),x=new ws(g.geometry,g.material,u);for(let v=0;v<u;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,b.compose(m,d,_));for(let v in c)if(v==="_COLOR_0"){let w=c[v];x.instanceColor=new Yi(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}},Zd="glTF",Ga=12,jd={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ga),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ga,r=new DataView(e,Ga),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===jd.JSON){let l=new Uint8Array(e,Ga+a,o);this.content=n.decode(l)}else if(c===jd.BIN){let l=Ga+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let f in a){let h=nh[f]||f.toLowerCase();o[h]=a[f]}for(let f in e.attributes){let h=nh[f]||f.toLowerCase();if(a[f]!==void 0){let u=n.accessors[e.attributes[f]],p=kr[u.componentType];l[h]=p.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(h,u){s.decodeDracoFile(f,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(p)},o,l,jt,u)})})}},Qu=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},eh=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},jc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,f=s-t,h=(n-t)/f,u=h*h,p=u*h,g=e*l,b=g-l,m=-2*p+3*u,d=p-u,_=1-m,x=d-u+h;for(let v=0;v!==o;v++){let w=a[b+v+o],R=a[b+v+c]*f,I=a[g+v+o],A=a[g+v]*f;r[v]=_*w+x*R+m*I+d*A}return r}},mv=new Yt,th=class extends jc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return mv.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yd={9728:qt,9729:vt,9984:sc,9985:wr,9986:Fs,9987:cn},Kd={33071:Gn,33648:lr,10497:dn},Pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gv={CUBICSPLINE:void 0,LINEAR:Ms,STEP:ys},Iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Es({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),i.DefaultMaterial}function Gs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,f=e.length;l<f;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,f=e.length;l<f;l++){let h=e[l];if(n){let u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(u)}if(s){let u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let f=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=f),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function vv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _v(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Du(t.attributes):e=i.indices+":"+Du(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Du(i.targets[n]);return e}function Du(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ih(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Mv=new He,sh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ci(this.options.manager):this.textureLoader=new Ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gs(r,o,s),gi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,f]of a.children.entries())r(f,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Di.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Pu[s.type],o=kr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Wt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Pu[s.type],l=kr[s.componentType],f=l.BYTES_PER_ELEMENT,h=f*c,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==h){let d=Math.floor(u/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,x=t.cache.get(_);x||(b=new l(o,d*p,s.count*p/f),x=new br(b,p/f),t.cache.add(_,x)),m=new xr(x,c,u%p/f,g)}else o===null?b=new l(s.count*c):b=new l(o,u,s.count*c),m=new Wt(b,c,g);if(s.sparse!==void 0){let d=Pu.SCALAR,_=kr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new _(a[1],x,s.sparse.count*d),R=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,A=w.length;I<A;I++){let M=w[I];if(m.setX(M,R[I*c]),c>=2&&m.setY(M,R[I*c+1]),c>=3&&m.setZ(M,R[I*c+2]),c>=4&&m.setW(M,R[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return f.magFilter=Yd[u.magFilter]||vt,f.minFilter=Yd[u.minFilter]||cn,f.wrapS=Kd[u.wrapS]||dn,f.wrapT=Kd[u.wrapT]||dn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==qt&&f.minFilter!==vt,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let u=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(c).then(function(h){return new Promise(function(u,p){let g=u;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Kt(b);m.needsUpdate=!0,u(m)}),t.load(Di.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),gi(h,a),h.userData.mimeType=a.mimeType||yv(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new yr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _r,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Es}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],jt),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,wt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Jt);let f=r.alphaMode||Iu.OPAQUE;if(f===Iu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===Iu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==an&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==an&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==an){let h=r.emissiveFactor;o.emissive=new Ne().setRGB(h[0],h[1],h[2],jt)}return r.emissiveTexture!==void 0&&a!==an&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,wt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Gs(s,h,r),h})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Jd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],f=_v(l),h=s[f];if(h)a.push(h.promise);else{let u;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Jd(new en,l,t),s[f]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let f=a[c].material===void 0?bv(this.cache):this.getDependency("material",a[c].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),f=c[c.length-1],h=[];for(let p=0,g=f.length;p<g;p++){let b=f[p],m=a[p],d,_=l[p];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new pa(b,_):new It(b,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?d.geometry=Cu(d.geometry,Fa):m.mode===Xn.TRIANGLE_FAN&&(d.geometry=Cu(d.geometry,Er));else if(m.mode===Xn.LINES)d=new ga(b,_);else if(m.mode===Xn.LINE_STRIP)d=new Ts(b,_);else if(m.mode===Xn.LINE_LOOP)d=new ba(b,_);else if(m.mode===Xn.POINTS)d=new xa(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&vv(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),gi(d,r),m.extensions&&Gs(s,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Gs(s,h[0],r),h[0];let u=new _n;r.extensions&&Gs(s,u,r),t.associations.set(u,{meshes:e});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(Be.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ii(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,f=a.length;l<f;l++){let h=a[l];if(h){o.push(h);let u=new He;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ma(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],f=[];for(let h=0,u=s.channels.length;h<u;h++){let p=s.channels[h],g=s.samplers[p.sampler],b=p.target,m=b.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",_)),l.push(g),f.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(h){let u=h[0],p=h[1],g=h[2],b=h[3],m=h[4],d=[];for(let x=0,v=u.length;x<v;x++){let w=u[x],R=p[x],I=g[x],A=b[x],M=m[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,R,I,A,M);if(y)for(let T=0;T<y.length;T++)d.push(y[T])}let _=new Ta(r,void 0,d);return gi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,f=o.length;l<f;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let f=l[0],h=l[1],u=l[2];u!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Mv)});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let f;if(r.isBone===!0?f=new vr:l.length>1?f=new _n:l.length===1?f=l[0]:f=new Pt,f!==l[0])for(let h=0,u=l.length;h<u;h++)f.add(l[h]);if(r.name&&(f.userData.name=r.name,f.name=a),gi(f,r),r.extensions&&Gs(n,f,r),r.matrix!==void 0){let h=new He;h.fromArray(r.matrix),f.applyMatrix4(h)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(f);s.associations.set(f,{...h})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new _n;n.name&&(r.name=s.createUniqueName(n.name)),gi(r,n),n.extensions&&Gs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let f=0,h=c.length;f<h;f++)r.add(c[f]);let l=f=>{let h=new Map;for(let[u,p]of s.associations)(u instanceof yn||u instanceof Kt)&&h.set(u,p);return f.traverse(u=>{let p=s.associations.get(u);p!=null&&h.set(u,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(ns[r.path]){case ns.weights:l=li;break;case ns.rotation:l=ui;break;case ns.translation:case ns.scale:l=hi;break;default:n.itemSize===1?l=li:l=hi;break}let f=s.interpolation!==void 0?gv[s.interpolation]:Ms,h=this._getArrayFromAccessor(n);for(let u=0,p=c.length;u<p;u++){let g=new l(c[u]+"."+ns[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ih(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ui?th:jc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sv(i,e,t){let n=e.attributes,s=new rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),o.normalized){let f=ih(kr[o.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new z,c=new z;for(let l=0,f=r.length;l<f;l++){let h=r[l];if(h.POSITION!==void 0){let u=t.json.accessors[h.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let b=ih(kr[u.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=nh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),gi(i,e),Sv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xv(i,e.targets,t):i})}var rh=i=>new z(...i),Br=i=>({value:i});function wv(i,e,t){let n=rh(i.center),s=rh(i.normal).normalize(),r=rh(i.up??[0,1,0]).cross(s).normalize(),a=s.clone().cross(r),o=new rn;for(let b of[-.5,.5])for(let m of[-.5,.5])o.expandByPoint(n.clone().addScaledVector(r,i.width*b).addScaledVector(a,i.height*m));o.expandByScalar(.009);let c=new Nt;c.quaternion.setFromRotationMatrix(new He().makeBasis(r.clone().negate(),a,s.clone().negate()));let f=(i.television?e?384:768:e?768:1536)/Math.max(i.width,i.height),h=new Ft(Math.round(f*i.width),Math.round(f*i.height),{type:Et,samples:e?0:t,generateMipmaps:!!i.television,minFilter:i.television?cn:vt}),u=Br(!1),p=new z;function g(b,m,d,_,x,v){if(u.value=!1,x&&x!==i.room||v&&i.television||!_.intersectsBox(o))return;p.subVectors(d,n);let w=p.dot(s);if(w<.012||p.length()>(i.maxDistance??(e?5:9)))return;c.position.copy(d).addScaledVector(s,-2*w),c.updateMatrixWorld();let R=p.dot(r),I=-p.dot(a);c.near=w+.001,c.far=w+80;let A=c.near/w;return c.projectionMatrix.makePerspective((R-i.width/2)*A,(R+i.width/2)*A,(I+i.height/2)*A,(I-i.height/2)*A,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),b.setRenderTarget(h),b.render(m,c),u.value=!0,!0}return{capture:g,target:h,enabled:u,center:n,right:r,up:a,normal:s,spec:i}}function Tv(i){let e={},t="",n="";return i.forEach(({center:s,right:r,up:a,normal:o,spec:c,enabled:l,target:f},h)=>{let u=String(h);e["image"+u]=Br(f.texture),e["activePlane"+u]=l,e["center"+u]=Br(s),e["right"+u]=Br(r.clone().divideScalar(c.width)),e["up"+u]=Br(a.clone().divideScalar(c.height)),e["face"+u]=Br(o),t+=`uniform sampler2D image${u}; uniform bool activePlane${u};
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
`}),new gt({uniforms:e,side:Jt,vertexShader:`varying vec3 world; void main(){
      vec4 p=modelMatrix*vec4(position,1.); world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`varying vec3 world; void main(){
      vec3 rgb=vec3(.006,.008,.012);
      ${n}
      gl_FragColor=vec4(rgb,1.);}`})}function Av(i,e){let t=!1;for(let n=0,s=i.length-1;n<i.length;s=n++){let[r,a]=i[n],[o,c]=i[s];a>e.z!=c>e.z&&e.x<(o-r)*(e.z-a)/(c-a)+r&&(t=!t)}return t}function $d(i,e,t,n,s){let r=s.mirrors,a=new Map,o=new qn,c=new He,l=new z,f=!1;function h(g){let b=r.filter(d=>d.room===g.userData.room&&d.material===g.userData.reflectionPanel);if(!b.length||a.has(g))return;let m=b.map(d=>wv(d,t,n));a.set(g,{planes:m,material:Tv(m),fallback:g.material})}function u(g,b){if(!a.size)return 0;e.updateWorldMatrix(!0,!1),e.getWorldPosition(l),b??=s.rooms.find(_=>_.walk?.some(x=>Av(x,l)))?.id,o.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let m=i.getRenderTarget(),d=0;for(let[_,x]of a)_.material=x.fallback;try{for(let[_,x]of a){x.active=!1;let v=_;for(;v&&v.visible&&v!==g;)v=v.parent;if(v===g){_.visible=!1;try{for(let w of x.planes)w.capture(i,g,l,o,b,f)&&(x.active=!0,d++)}finally{_.visible=!0}}}}finally{i.setRenderTarget(m);for(let[_,x]of a)x.active&&(_.material=x.material)}return d}function p(){for(let[g,b]of a){g.material=b.fallback,b.material.dispose();for(let m of b.planes)m.target.dispose()}a.clear()}return{register:h,render:u,dispose:p,setTvOn:g=>{f=!!g}}}var zr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ev=new Ii(-1,1,1,-1,0,1),ah=class extends en{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}},Rv=new ah,is=class{constructor(e){this._mesh=new It(Rv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ev)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new We},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new He},cameraProjectionMatrixInverse:{value:new He},cameraWorldMatrix:{value:new He},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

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
		}`},qa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Yc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Qd(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Cv(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new z(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Wn(s,e,e);return r.wrapS=dn,r.wrapT=dn,r.needsUpdate=!0,r}function Cv(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}var Xa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:oh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new We},cameraProjectionMatrixInverse:{value:new He},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function oh(i,e,t){let n=Pv(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Pv(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new z(Math.cos(r),Math.sin(r),a))}return n}var ss={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),f=(3-Math.sqrt(3))/6,h=(c+l)*f,u=c-h,p=l-h,g=e-u,b=t-p,m,d;g>b?(m=1,d=0):(m=0,d=1);let _=g-m+f,x=b-d+f,v=g-1+2*f,w=b-1+2*f,R=c&255,I=l&255,A=this.perm[R+this.perm[I]]%12,M=this.perm[R+m+this.perm[I+d]]%12,y=this.perm[R+1+this.perm[I+1]]%12,T=.5-g*g-b*b;T<0?n=0:(T*=T,n=T*T*this._dot(this.grad3[A],g,b));let E=.5-_*_-x*x;E<0?s=0:(E*=E,s=E*E*this._dot(this.grad3[M],_,x));let F=.5-v*v-w*w;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[y],v,w)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o,l=(e+t+n)*.3333333333333333,f=Math.floor(e+l),h=Math.floor(t+l),u=Math.floor(n+l),p=1/6,g=(f+h+u)*p,b=f-g,m=h-g,d=u-g,_=e-b,x=t-m,v=n-d,w,R,I,A,M,y;_>=x?x>=v?(w=1,R=0,I=0,A=1,M=1,y=0):_>=v?(w=1,R=0,I=0,A=1,M=0,y=1):(w=0,R=0,I=1,A=1,M=0,y=1):x<v?(w=0,R=0,I=1,A=0,M=1,y=1):_<v?(w=0,R=1,I=0,A=0,M=1,y=1):(w=0,R=1,I=0,A=1,M=1,y=0);let T=_-w+p,E=x-R+p,F=v-I+p,N=_-A+2*p,B=x-M+2*p,V=v-y+2*p,H=_-1+3*p,k=x-1+3*p,W=v-1+3*p,te=f&255,de=h&255,ye=u&255,$=this.perm[te+this.perm[de+this.perm[ye]]]%12,J=this.perm[te+w+this.perm[de+R+this.perm[ye+I]]]%12,me=this.perm[te+A+this.perm[de+M+this.perm[ye+y]]]%12,G=this.perm[te+1+this.perm[de+1+this.perm[ye+1]]]%12,D=.6-_*_-x*x-v*v;D<0?s=0:(D*=D,s=D*D*this._dot3(this.grad3[$],_,x,v));let ne=.6-T*T-E*E-F*F;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[J],T,E,F));let X=.6-N*N-B*B-V*V;X<0?a=0:(X*=X,a=X*X*this._dot3(this.grad3[me],N,B,V));let re=.6-H*H-k*k-W*W;return re<0?o=0:(re*=re,o=re*re*this._dot3(this.grad3[G],H,k,W)),32*(s+r+a+o)}noise4d(e,t,n,s){let r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,f,h,u,p,g,b=(e+t+n+s)*c,m=Math.floor(e+b),d=Math.floor(t+b),_=Math.floor(n+b),x=Math.floor(s+b),v=(m+d+_+x)*l,w=m-v,R=d-v,I=_-v,A=x-v,M=e-w,y=t-R,T=n-I,E=s-A,F=M>y?32:0,N=M>T?16:0,B=y>T?8:0,V=M>E?4:0,H=y>E?2:0,k=T>E?1:0,W=F+N+B+V+H+k,te=a[W][0]>=3?1:0,de=a[W][1]>=3?1:0,ye=a[W][2]>=3?1:0,$=a[W][3]>=3?1:0,J=a[W][0]>=2?1:0,me=a[W][1]>=2?1:0,G=a[W][2]>=2?1:0,D=a[W][3]>=2?1:0,ne=a[W][0]>=1?1:0,X=a[W][1]>=1?1:0,re=a[W][2]>=1?1:0,_e=a[W][3]>=1?1:0,Pe=M-te+l,C=y-de+l,pe=T-ye+l,ie=E-$+l,Te=M-J+2*l,Me=y-me+2*l,qe=T-G+2*l,ve=E-D+2*l,ze=M-ne+3*l,ct=y-X+3*l,Q=T-re+3*l,P=E-_e+3*l,S=M-1+4*l,O=y-1+4*l,j=T-1+4*l,Y=E-1+4*l,q=m&255,we=d&255,fe=_&255,ge=x&255,xe=o[q+o[we+o[fe+o[ge]]]]%32,ue=o[q+te+o[we+de+o[fe+ye+o[ge+$]]]]%32,be=o[q+J+o[we+me+o[fe+G+o[ge+D]]]]%32,De=o[q+ne+o[we+X+o[fe+re+o[ge+_e]]]]%32,Ie=o[q+1+o[we+1+o[fe+1+o[ge+1]]]]%32,Se=.6-M*M-y*y-T*T-E*E;Se<0?f=0:(Se*=Se,f=Se*Se*this._dot4(r[xe],M,y,T,E));let Ge=.6-Pe*Pe-C*C-pe*pe-ie*ie;Ge<0?h=0:(Ge*=Ge,h=Ge*Ge*this._dot4(r[ue],Pe,C,pe,ie));let U=.6-Te*Te-Me*Me-qe*qe-ve*ve;U<0?u=0:(U*=U,u=U*U*this._dot4(r[be],Te,Me,qe,ve));let Z=.6-ze*ze-ct*ct-Q*Q-P*P;Z<0?p=0:(Z*=Z,p=Z*Z*this._dot4(r[De],ze,ct,Q,P));let oe=.6-S*S-O*O-j*j-Y*Y;return oe<0?g=0:(oe*=oe,g=oe*oe*this._dot4(r[Ie],S,O,j,Y)),27*(f+h+u+p+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Vr=class i extends zr{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Qd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ft(this.width,this.height,{type:Et}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new gt({defines:Object.assign({},Wa.defines),uniforms:ni.clone(Wa.uniforms),vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Sa,this.normalMaterial.blending=tn,this.pdMaterial=new gt({defines:Object.assign({},Xa.defines),uniforms:ni.clone(Xa.uniforms),vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new gt({defines:Object.assign({},qa.defines),uniforms:ni.clone(qa.uniforms),vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gt({uniforms:ni.clone(ss.uniforms),vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:Ls,blendEquation:Fn,blendSrcAlpha:Ca,blendDstAlpha:Ls,blendEquationAlpha:Fn}),this.blendMaterial=new gt({uniforms:ni.clone(Yc.uniforms),vertexShader:Yc.vertexShader,fragmentShader:Yc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:jo,blendSrc:Pa,blendDst:Ls,blendEquation:Fn,blendSrcAlpha:Ca,blendDstAlpha:Ls,blendEquationAlpha:Fn}),this._fsQuad=new is(null),this._originalClearColor=new Ne,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new As,this.depthTexture.format=$i,this.depthTexture.type=Zi,this.normalRenderTarget=new Ft(this.width,this.height,{minFilter:qt,magFilter:qt,type:Et,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=oh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Kc,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new Wn(s,e,e,Mn,kn);return r.wrapS=dn,r.wrapT=dn,r.needsUpdate=!0,r}};Vr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ep={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hr=class i extends zr{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,a,{type:Et}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Ft(r,a,{type:Et});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Ft(r,a,{type:Et});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=ep;this.highPassUniforms=ni.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new We(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ni.clone(ss.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,blending:Ds,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new is(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new We(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Hr.BlurDirectionX=new We(1,0);Hr.BlurDirectionY=new We(0,1);var ch=class extends Vr{_overrideVisibility(){this.scene.traverseVisible(e=>{let t=e.material;(e.isPoints||e.isLine||e.isLine2||e.userData.exterior||e.isMesh&&(e.userData.glass||t.transparent||t.transmission||!t.depthWrite||!e.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(e),e.visible=!1)})}};function tp(i,e,t){let n=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,s=n||matchMedia("(pointer: coarse)").matches||/Android/i.test(navigator.userAgent),r=new Gc({canvas:i,powerPreference:s?"default":"high-performance"});r.toneMapping=tc,r.shadowMap.enabled=!0,r.shadowMap.type=Xo,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let a=r.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES),c=!s&&o.includes(4)?4:o.includes(2)?2:0,l=new Ft(1,1,{samples:c,type:Et}),f=new Ft(1,1,{type:Et,depthBuffer:!1}),h=new Hr(new We(1,1),t.bloom??.012,.4,1.22),u={value:.0039},p={value:0},g={grain:u,vignette:p,gtao:!s,exposureScale:{value:1},bloom:!0},b={value:1},m={value:l.texture},d={value:null},_=fetch("assets/agx.bin").then(k=>k.arrayBuffer()).then(k=>{let W=new pr(new Uint16Array(k),64,64,64);W.type=Et,W.minFilter=W.magFilter=vt,W.needsUpdate=!0,d.value=W}),x=new is(new gt({uniforms:{resolutionScale:b,grain:u,vignette:p,frame:m,agx:d},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})),v;function w(){let k=s?2:1;return[Math.ceil(l.width/k),Math.ceil(l.height/k)]}let R="Auto";function I(k){R=k,g.gtao=R==="Auto"?!s:["High","Ultra"].includes(k),A()}function A(){let k=innerWidth,W=innerHeight,te=s?24e5:t.pixelBudget??55e5,$={Auto:Math.min(devicePixelRatio,s?3:2,Math.sqrt(te/(k*W))),Low:.7,Medium:1,High:1.35,Ultra:1.75}[R];r.setPixelRatio(Math.min($,Math.sqrt(te*1.5/(k*W)))),r.setSize(k,W,!1);let J=s?1:t.supersample??1;b.value=J,l.setSize(Math.round(i.width*J),Math.round(i.height*J)),f.setSize(l.width,l.height),h.setSize(...w()),v?.setSize(...w()),e.aspect=k/W,e.updateProjectionMatrix()}A();let M;addEventListener("resize",()=>{if(!s)return A();clearTimeout(M),M=setTimeout(A,160)});let y=36e7/t.rooms.length,T=0,E=0;function F(k){if(!s)return;let W=k.image;for(;W.width>64&&3*Math.max(W.width/4,112)*W.width*8>4e6;){let te=Math.floor(W.width/2),de=Math.floor(W.height/2),ye=new W.data.constructor(te*de*4);for(let $=0;$<de;$++)for(let J=0;J<te;J++){let me=($*W.width+J)*8,G=($*te+J)*4;for(let D=0;D<4;D++)ye[G+D]=W.data[me+D]}Object.assign(W,{data:ye,width:te,height:de})}}function N(k){T+=k.image.width*k.image.height*8}function B(k){let W=new Map,te={base:0,detail:0,light:0};for(let[J,me]of k){let{width:G,height:D}=J.image,ne=s?{base:2048,detail:2048,light:1536}[me]:r.capabilities.maxTextureSize,X=Math.min(1,ne/Math.max(G,D));W.set(J,X),te[me]+=G*D*X**2*4*4/3}let de=y-te.base-T/t.rooms.length,ye=Math.min(te.detail,de-14e6),$={base:1,detail:Math.sqrt(ye/Math.max(1,te.detail)),light:Math.min(1,Math.sqrt((de-ye)/te.light))};for(let[J,me]of W){let{width:G,height:D}=J.image,ne=me*(s?$[k.get(J)]:1);if(ne<1){let X=document.createElement("canvas");X.width=Math.max(1,Math.floor(G*ne)),X.height=Math.max(1,Math.floor(D*ne));let re=X.getContext("2d");re.imageSmoothingQuality="high",re.drawImage(J.image,0,0,X.width,X.height),J.image=X}J.anisotropy=Math.min(s?8:16,r.capabilities.getMaxAnisotropy()),E+=J.image.width*J.image.height*4*4/3}}let V=$d(r,e,s,c,t);function H(k,W){if(g.reflectionPasses=V.render(k,W),r.setRenderTarget(l),r.render(k,e),g.gtao){if(!v){v=new ch(k,e,...w()),v.output=Vr.OUTPUT.Default,v.blendIntensity=t.gtaoStrength??.16;let de=s?8:16;v.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1,samples:de}),v.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:s?4:7,rings:2,samples:de})}v.render(r,f,l)}let te=g.gtao?f:l;g.bloom&&h.render(r,null,te),m.value=te.texture,r.setRenderTarget(null),x.render(r)}return{gl:r,ready:_,registerPanel:V.register,setTvOn:V.setTvOn,disposePanels:V.dispose,settings:g,setQuality:I,render:H,fitProbe:F,countProbe:N,fitRoom:B,isTouchDevice:s,isAppleTouch:n,samples:c,textureBytes:()=>Math.ceil(T+E)}}var Gr=class extends Aa{constructor(e){super(e),this.type=Et}parse(e){let a=function(A,M){switch(A){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},h=function(A,M,y){M=M||1024;let E=A.pos,F=-1,N=0,B="",V=String.fromCharCode.apply(null,new Uint16Array(A.subarray(E,E+128)));for(;0>(F=V.indexOf(`
`))&&N<M&&E<A.byteLength;)B+=V,N+=V.length,E+=128,V+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(E,E+128)));return-1<F?(y!==!1&&(A.pos+=N+F+1),B+V.slice(0,F)):!1},u=function(A){let M=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},B,V;for((A.pos>=A.byteLength||!(B=h(A)))&&a(1,"no header found"),(V=B.match(M))||a(3,"bad initial token"),N.valid|=1,N.programtype=V[1],N.string+=B+`
`;B=h(A),B!==!1;){if(N.string+=B+`
`,B.charAt(0)==="#"){N.comments+=B+`
`;continue}if((V=B.match(y))&&(N.gamma=parseFloat(V[1])),(V=B.match(T))&&(N.exposure=parseFloat(V[1])),(V=B.match(E))&&(N.valid|=2,N.format=V[1]),(V=B.match(F))&&(N.valid|=4,N.height=parseInt(V[1],10),N.width=parseInt(V[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},p=function(A,M,y){let T=M;if(T<8||T>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);T!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let E=new Uint8Array(4*M*y);E.length||a(4,"unable to allocate buffer space");let F=0,N=0,B=4*T,V=new Uint8Array(4),H=new Uint8Array(B),k=y;for(;k>0&&N<A.byteLength;){N+4>A.byteLength&&a(1),V[0]=A[N++],V[1]=A[N++],V[2]=A[N++],V[3]=A[N++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=T)&&a(3,"bad rgbe scanline format");let W=0,te;for(;W<B&&N<A.byteLength;){te=A[N++];let ye=te>128;if(ye&&(te-=128),(te===0||W+te>B)&&a(3,"bad scanline data"),ye){let $=A[N++];for(let J=0;J<te;J++)H[W++]=$}else H.set(A.subarray(N,N+te),W),W+=te,N+=te}let de=T;for(let ye=0;ye<de;ye++){let $=0;E[F]=H[ye+$],$+=T,E[F+1]=H[ye+$],$+=T,E[F+2]=H[ye+$],$+=T,E[F+3]=H[ye+$],F+=4}k--}return E},g=function(A,M,y,T){let E=A[M+3],F=Math.pow(2,E-128)/255;y[T+0]=A[M+0]*F,y[T+1]=A[M+1]*F,y[T+2]=A[M+2]*F,y[T+3]=1},b=function(A,M,y,T){let E=A[M+3],F=Math.pow(2,E-128)/255;y[T+0]=Xi.toHalfFloat(Math.min(A[M+0]*F,65504)),y[T+1]=Xi.toHalfFloat(Math.min(A[M+1]*F,65504)),y[T+2]=Xi.toHalfFloat(Math.min(A[M+2]*F,65504)),y[T+3]=Xi.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let d=u(m),_=d.width,x=d.height,v=p(m.subarray(m.pos),_,x),w,R,I;switch(this.type){case nn:I=v.length/4;let A=new Float32Array(I*4);for(let y=0;y<I;y++)g(v,y*4,A,y*4);w=A,R=nn;break;case Et:I=v.length/4;let M=new Uint16Array(I*4);for(let y=0;y<I;y++)b(v,y*4,M,y*4);w=M,R=Et;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:x,data:w,header:d.string,gamma:d.gamma,exposure:d.exposure,type:R}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case nn:case Et:a.colorSpace=jt,a.minFilter=vt,a.magFilter=vt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}};var lh=.88;function uh(i,e){let t=Be.clamp(i,0,1),n=t<.5?Be.lerp(.13,.5,t*2):t,s=Be.smoothstep(n,0,.5),r=Be.smoothstep(n,.5,1),a=(f,h,u)=>Be.lerp(Be.lerp(f,h,s),u,r),o=(f,h,u)=>new Ne(...f).lerp(new Ne(...h),s).lerp(new Ne(...u),r),c=e.azimuth+n*e.sweep,l=Be.degToRad(a(32,14,5));return{direction:new z(Math.sin(c)*Math.cos(l),Math.sin(l),-Math.cos(c)*Math.cos(l)),sun:o([1,.82,.58],[1,.71,.36],[1,.48,.25]),strength:(e.intensity??1.75)*a(1,3.6,0),sky:o([2.72,2.89,3.22],[4.1,3.26,1.84],[.037,.107,.26]),tint:o([1,.995,.93],[.52,.33,.24],[.032,.071,.175]),reflection:a(.72,.78,.35),exposure:a(e.exposure??1,.71,.67),auto:Be.smoothstep(n,.2,.5)*Be.lerp(.2,lh,r)}}var Iv=i=>new z(...i),rs=i=>"vec3("+i.map(e=>e.toFixed(7)).join(",")+")",jn=i=>({value:i}),Dv=`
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
`;async function np(i,e,t,n){await e.ready;let{gl:s,fitRoom:r,countProbe:a,isTouchDevice:o}=e,c=new Ir(s),l={};await Promise.all(t.rooms.map(async A=>{let M=await(await fetch("assets/"+A.id+".json")).json();l[A.id]={args:[M.min,M.max,M.center].map(rs).join(","),waiters:[]}}));let f=t.rooms.length;async function h(A){let M=await new Gr().loadAsync("assets/"+A.id+".hdr");e.fitProbe(M);let y=l[A.id];if(y.map=c.fromEquirectangular(M).texture,y.local=[],y.fixtures={},!o&&s.capabilities.maxTextures>=20)for(let T of t.fixtures.filter(E=>E.room===A.id)){let E=await new Gr().loadAsync("assets/"+A.id+"-"+T.id+".hdr"),F=c.fromEquirectangular(E).texture;a(F),y.fixtures[T.id]=F,E.dispose()}if(!o&&s.capabilities.maxTextures>=20)for(let[T,E]of(A.localProbes??[]).entries()){let F=await new Gr().loadAsync("assets/"+A.id+"-local"+T+".hdr"),N=c.fromEquirectangular(F).texture;a(N),y.local.push({map:N,spec:E}),F.dispose()}if(f===t.rooms.length)for(let T of t.rooms)a(y.map);for(let T of y.waiters)T.value=y.map;y.waiters.length=0,M.dispose(),--f||c.dispose()}let u=new Ps;u.castShadow=!0,u.shadow.mapSize.setScalar(o?1024:2048);let p=t.shadowRadius??20;u.target.position.fromArray(t.start),Object.assign(u.shadow.camera,{left:-p,right:p,bottom:-p,top:p,near:.1,far:4*p}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.012,i.add(u,u.target);let g=jn(new Ne),b=jn(new z),m={};for(let A of t.fixtures){let M=new Pi(A.color,0);M.position.fromArray(A.position),i.add(M),m[A.id]={f:A,point:M,power:jn(0),override:null,bulbs:[]}}let d=[],_=jn(new Ne);async function x(A,M){let y=[],T=new Map;async function E(D){let ne=await new Ci().loadAsync("assets/"+A.id+"-"+D+".webp");return T.set(ne,D==="base"?"base":"light"),ne.flipY=!1,ne.channel=1,ne}let F=h(A),N=await E("base");N.colorSpace=wt;let B={solar:b,tint:g,reflection:_,pbrMap:jn(await E("pbr")),dayGI:jn(await E("day"))},V=`uniform vec3 solar,tint,reflection; uniform sampler2D pbrMap,dayGI; varying vec3 worldAt;
`,H=(A.dayGain??1).toFixed(5),k=A.id==="nyc_living_room"?"mix(vec3(1.),vec3(1.46,1.39,1.10),smoothstep(-.35,2.8,worldAt.x))":A.id==="nyc_kitchen_dining"?"vec3(1.15,1.,.79)":"vec3(1.)",W="",te="vec3(0.)",de="vec3(0.)";for(let D of Object.values(m)){let ne=D.f,X=A.spill?.[ne.id];if(!X&&ne.room!==A.id)continue;let re=y.length;y.push(D),B["mapGI"+re]=jn(await E(ne.id)),B["power"+re]=X?jn(0):D.power,X&&d.push(()=>B["power"+re].value=D.power.value*(n.get(X)?.open??0)),V+=`uniform sampler2D mapGI${re}; uniform float power${re};
`,X||o||s.capabilities.maxTextures<20?te+=`+power${re}*decodeGI(mapGI${re})`:(V+=`uniform sampler2D lampProbe${re};
`,de+=`+(power${re}>.001?power${re}*textureCubeUV(lampProbe${re},projected,roughness).rgb:vec3(0.))`),W+=`+(power${re}>.001?power${re}*decodeGI(mapGI${re}):vec3(0.))`}await F;let ye=l[A.id];y.forEach(({f:D},ne)=>{ye.fixtures[D.id]&&(B["lampProbe"+ne]=jn(ye.fixtures[D.id]))});let $=`vec3 projected=boxRay(reflectVec,${ye.args});
                     vec4 result=textureCubeUV(envMap,projected,roughness);`;for(let[D,ne]of t.props.filter(X=>X.rooms?.includes(A.id)).entries()){let X=l[ne.rooms.find(_e=>_e!==A.id)];if(!X||D+y.length+ye.local.length+Object.keys(ye.fixtures).length+8>=s.capabilities.maxTextures)continue;let re=Iv(ne.pivot).add(new z(ne.leaf[0],0,ne.leaf[1]).multiplyScalar(.5));V+=`uniform sampler2D neighbor${D}; uniform float opened${D};
`,B["neighbor"+D]=jn(X.map??l[A.id].map),X.map||X.waiters.push(B["neighbor"+D]),B["opened"+D]=jn(0),d.push(()=>B["opened"+D].value=n.get(ne.id)?.open??0),$+=`if(opened${D}>.001 && distance(worldAt.xz,${rs(re.toArray())}.xz)<1.25)result=mix(result,textureCubeUV(neighbor${D},boxRay(reflectVec,${X.args}),roughness),.5*opened${D}*(1.-smoothstep(.0,1.25,distance(worldAt.xz,${rs(re.toArray())}.xz))));`}for(let[D,{map:ne,spec:X}]of l[A.id].local.entries()){let re=rs(X.center),_e=X.radius.toFixed(5);V+=`uniform sampler2D local${D};
`,B["local"+D]=jn(ne);let Pe=X.min&&X.max?`boxRay(reflectVec,${rs(X.min)},${rs(X.max)},${re})`:"reflectVec";$+=`result=mix(result,textureCubeUV(local${D},${Pe},roughness),
        1.-smoothstep(.45*${_e},${_e},distance(worldAt,${re})));`}let J=A.windows.map(D=>`aperture(${rs(D.center)},${rs(D.normal)},vec2(${D.size.map(ne=>(ne/2).toFixed(6)).join(",")}))`).join("+")||"0.";V+=`vec3 decodeGI(sampler2D tex);
`;let me=Qe.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;",$+`return envMapIntensity*(result.rgb*reflection*${H}*mix(.23,1.,smoothstep(.02,.85,dot(decodeGI(dayGI),vec3(.3333)))) + (${te})*(.22+.28*roughness) + (${de}));`),G=Qe.lights_fragment_begin.replace("IncidentLight directLight;","IncidentLight directLight; vec3 beforePoint;").replace("RE_Direct( directLight","beforePoint=reflectedLight.directDiffuse; RE_Direct( directLight").replace("reflectedLight );","reflectedLight ); reflectedLight.directDiffuse=beforePoint;").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );directLight.color*=${H}*min(1.,${J});`);M.traverse(D=>{if(!D.isMesh||D.userData.exterior)return;D.castShadow=D.receiveShadow=!0;let ne=D.material,X=ne.userData,re=X.optical;if(D.userData.room=A.id,re==="WindowPane"){if(D.castShadow=D.receiveShadow=!1,D.userData.exterior=!0,t.exterior)D.visible=!1;else{let ve=new Ne().fromArray(X.radiance);D.material=new an({side:Jt}),d.push(()=>D.material.color.copy(ve).multiply(g.value).multiplyScalar(Math.min(1,g.value.g*1.9)))}return}(re==="PanelTV"||re==="Mirror")&&(D.userData.reflectionPanel=re==="PanelTV"?"tv":X.sourceName);let _e=D.userData.part||D.parent.userData.part,Pe={musicDoor:.105,officeDoor:.42}[_e]??1,C=re==="MuseumGlass",pe=re==="ClearGlass",ie=D.material=new mn;ie.name=ne.name,ie.userData=X,ie.ior=X.eta??1.5;let Te=X.coatRough>=0;if(ie.clearcoat=Te?1:0,ie.clearcoatRoughness=Te?X.coatRough:0,ie.specularIntensity=Te?2*X.specLevel:1,X.sheenWeight&&(ie.sheen=X.sheenWeight,ie.sheenRoughness=X.sheenRoughness,ie.sheenColor.setRGB(1,1,1)),X.gain&&ne.map){ie.map=ne.map,ie.color.fromArray(X.gain);let ze={Parquet:re==="SatinFloor"?[1,1,1]:[.6,.46,.29],boards:[1.29,1.11,1.12],oak_strip:[.94,.9,.87],Walnut:[.83,.63,.56],Edge:[.68,.52,.41],Boundary:[.66,.5,.4],Tabriz:[.94,.95,.98],Bokhara:[1.07,1.06,1.06],stripe_rich:[1.36,1.36,1.39],Kilim:[1.05,1.12,1.21]}[ie.map.name];ze&&ie.color.multiply(new Ne(...ze)),X.bumpHeight&&!o&&(ie.bumpMap=ne.map,ie.bumpScale=X.bumpHeight)}ne.emissive&&(ie.emissive.copy(ne.emissive),ie.emissiveMap=ne.emissiveMap,ie.emissiveIntensity=ne.emissiveIntensity);for(let ve of Object.values(ie))ve?.isTexture&&T.set(ve,ve.name==="vintage_globe_atlas"?"base":"detail");X.weave&&(ie.defines.USE_UV="",ie.transparent=!0,ie.depthWrite=!1,D.castShadow=!1),C&&(D.userData.glass=!0,D.castShadow=!1,ie.transparent=!0,ie.depthWrite=!1,ie.opacity=.048),pe&&(D.userData.glass=!0,D.castShadow=!1,ie.transmission=X.transmissionWeight,ie.thickness=.004);let Me=y.find(ve=>ve.f.emitters.includes(X.sourceName||ie.name));Me&&(ie.userData.ratedGlow={"Xmas Fairy Glow":39,"Xmas Star Glow":2.45,galleryOpal:3.8}[ie.name]??Me.f.glow??3,Me.bulbs.push(ie),ie.emissive.getHex()||ie.emissive.set(Me.f.color)),ie.side=Jt,ie.envMap=l[A.id].map,ie.envMapIntensity=(A.reflection??1)*(re==="SatinFloor"?.36:ie.map?.name==="Parquet"?.91:1),ie.lightMap=N;let qe=ie.map?.name==="Tabriz";ie.customProgramCacheKey=()=>qe+"/"+A.id+"/"+re+"/"+Te+"/"+(X.weave??"")+"/"+!!X.modulated+"/"+Pe,ie.onBeforeCompile=ve=>{if(Object.assign(ve.uniforms,B),ve.vertexShader=`varying vec3 worldAt;
`+ve.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldAt=(modelMatrix*vec4(transformed,1.)).xyz;`),X.weave){let[ze,ct]=X.weave.map(Q=>Q.toFixed(7));ve.fragmentShader=ve.fragmentShader.replace("#include <alphamap_fragment>",`
            // Fade each warp/weft to its mean coverage before its Nyquist limit.
            vec2 phase=vUv*vec2(${ze},${ct})*2.07;
            vec2 footprint=max(fwidth(phase),vec2(.0001));
            vec2 halfWidth=vec2(.275,.235);
            vec2 line=1.-smoothstep(halfWidth-.5*footprint,halfWidth+.5*footprint,abs(fract(phase)-.5));
            vec2 fiber=mix(line,2.*halfWidth,smoothstep(vec2(.18),vec2(.55),footprint));
            diffuseColor.a=.52+.46*(1.-(1.-fiber.x)*(1.-fiber.y));`)}ve.fragmentShader=V+ve.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Dv+me).replace("#include <map_fragment>",`#ifdef USE_MAP
                #include <map_fragment>
                ${qe?`
                  // The darker perimeter of the Tabriz surrounds an ivory field.
                  vec2 edge=.5-abs(vMapUv-.5);
                  float border=min(edge.x/.164,edge.y/.104);
                  diffuseColor.rgb*=mix(vec3(.33,.36,.41),vec3(1.),smoothstep(.92,1.04,border));
                `:""}
                ${X.modulated?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(lightMap,vLightMapUv).rgb,.3);":""}
               #else
                diffuseColor.rgb=texture2D(lightMap,vLightMapUv).rgb;
               #endif
               vec3 finish=texture2D(pbrMap,vLightMapUv).rgb;
               ${re==="Jacquard"?`
                 // Original 320-step jacquard in the two authored weave directions.
                 vec3 p=vec3(worldAt.x,-worldAt.z,worldAt.y);
                 vec2 q=round(abs(vec2(dot(p,vec3(.64810616,.73776060,.18885890))+1.72726536,
                   dot(p,vec3(-.41428971,.13347583,.90030450))-2.24525976))*320.)/320.;
                 float d=q.x+.585*q.y;
                 bool pine=(q.x>.119&&q.x<.126)||(q.x>.099&&q.x<.106)||
                           (d>.044&&d<.055)||(d>.064&&d<.068)||(d>0.&&d<.019);
                 diffuseColor.rgb=pine?vec3(.03025,.08241,.06575):vec3(.782,.661,.477);
                 finish=vec3(.72,0.,.5);
               `:""}`).replace("#include <bumpmap_pars_fragment>",Qe.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )","dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )","dFdy( surf_pos.xyz )")).replace("#include <roughnessmap_fragment>","float roughnessFactor=finish.r;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish.g;").replace("#include <lights_physical_fragment>",Qe.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = finish.b;").replace("float specularIntensityFactor = specularIntensity;",Te?"float specularIntensityFactor = specularIntensity;":"float specularIntensityFactor = 2.*finish.b;").replace("material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );","material.specularF90 = 1.;")).replace("#include <lights_fragment_begin>",G).replace("#include <lights_fragment_maps>",Qe.lights_fragment_maps.slice(Qe.lights_fragment_maps.indexOf("#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )"))).replace("void main() {",`vec3 decodeGI(sampler2D tex){vec3 x=texture2D(tex,vLightMapUv).rgb;return ${(t.range??4).toFixed(6)}*x*x;}
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
vec3 bakedIrradiance=${Pe.toFixed(4)}*${H}*${k}*tint*decodeGI(dayGI)${W};
               ${re==="Evergreen"?"bakedIrradiance+=vec3(.29,.62,.32)*tint+vec3(.075,.13,.065);":""}
               reflectedLight.indirectDiffuse+=material.diffuseColor*bakedIrradiance;
               #ifdef USE_SHEEN
                 sheenSpecularIndirect+=PI*bakedIrradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
               #endif`)}}),M.traverse(D=>{D.userData.reflectionPanel&&e.registerPanel(D)}),r(T)}let v,w=uh(t.time,t.day).auto;function R(A){let M=m[A],y=(M.override??(A==="xmas"?Math.min(1,w*5):w))>=.1;M.override=y?0:w>=.1?null:lh}function I(A,M){let y=uh(A,t.day);A!==v&&(v=A,w=y.auto,b.value.copy(y.direction),g.value.copy(y.tint),u.position.copy(u.target.position).addScaledVector(y.direction,2*p),u.color.copy(y.sun),u.intensity=y.strength,i.background=y.sky,_.value.copy(y.tint).multiplyScalar(y.reflection),t.exterior?.update?.(A,y.direction,y.sky,y.tint),s.toneMappingExposure=y.exposure,s.shadowMap.needsUpdate=!0);for(let T of Object.values(m)){T.power.value=Be.damp(T.power.value,T.override??(T.f.id==="xmas"?Math.min(1,y.auto*5):T.f.id==="gallery"?Math.min(.16,y.auto):y.auto),9,M),T.point.intensity=T.power.value*T.f.intensity;for(let E of T.bulbs)E.emissiveIntensity=T.power.value*E.userData.ratedGlow}for(let T of d)T()}return{patch:x,update:I,toggle:R,fixtures:m}}var hh=[{name:"Living room",at:"living",views:[[-2.42,-.19,2.5],[-1.32,-.21,1.7]]},{name:"Kitchen & dining",at:"kitchen",views:[[-2.67,-.17,2.4],[2.5,-.2,2.4],[1.07,-.21,1.9]]},{name:"Music room",at:"music",views:[[2.93,-.17,2.6],[-2.54,-.51,1.9]]},{name:"Bedroom",at:"bed",views:[[-1.02,-.21,2.8],[.48,-.19,1.8]]},{name:"Office",at:"office",views:[[-2.42,-.16,2.6],[2.48,-.24,2.3]]}],Lv=[[["living",.52,-.16],["front",-.93,0],["center",-2.15,0],["west",-4.35,0],["corner",-4.8,.016],["pantry",-6.58,.03],["books",-9.63,.052],["kitchen",-10.59,.23]],[["living"],["entry",1.03,.04],["sofa",1.03,1.01],["rug",2.56,1.66],["record",2.56,.1]],[["center"],["rug2",-2.07,-2.12],["hall",-2.05,-3.76],["door",-.25,-3.76],["bedTurn",-.13,-3.804],["threshold",-.13,-4.02],["bed",.41,-4.129],["runner",2.55,-4.46]],[["center"],["officeDoor",-2.48,.19],["office",-2.48,1.89],["officeTurn",-2.56,2.38],["work",-2.74,2.79]],[["corner"],["musicDoor",-5.11,1.441],["music",-5.79,1.46],["bench",-5.79,2.65]],[["kitchen"],["galley",-11.02,.42],["range",-12.31,.64]],[["kitchen"],["dining",-10.53,2.24],["table",-11.95,2.45]],[["corner"],["alcove",-5.1,-1.3]],[["bed"],["aisle",.48,-4.6],["mirror",.48,-5.8]]],Uv={"corner pantry":"kitchenDoor","corner musicDoor":"musicDoor","hall door":"bedroomDoor","officeDoor office":"officeDoor"},jM=hh.map(i=>i.name),ja=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),ip=i=>Math.atan2(Math.sin(i),Math.cos(i));function sp(i,e,t,n,s){let r=new Map;for(let g of Lv){let b;for(let[m,d,_]of g){r.has(m)||r.set(m,{id:m,x:d,z:_,edges:[]});let x=r.get(m);if(b){let v=Uv[b.id+" "+m]||(b.id==="musicDoor"&&m==="music"?"musicDoor":void 0);b.edges.push({node:x,gate:v}),x.edges.push({node:b,gate:v})}b=x}}let a=[],o=0,c=0,l=0;function f(){a=[],o=c=l=0}function h(g){let b=Math.ceil(ja(i,g)/.028);for(let m=1;m<=b;m++)if(!e({x:Be.lerp(i.x,g.x,m/b),z:Be.lerp(i.z,g.z,m/b)}))return!1;return!0}function u(g){f();let m=Array.from(r.values()).sort((_,x)=>ja(i,_)-ja(i,x)).find(h);if(!m)return!1;a.push({node:m});let d=g===void 0?[0,1,2,4,3,0]:[g];for(let _ of d){let x=r.get(hh[_].at),v=[{node:m,route:[]}],w=new Set([m]);for(let{node:R,route:I}of v){if(R===x){a.push(...I);for(let[A,M,y]of hh[_].views)a.push({yaw:A,pitch:M,time:y});_===2&&a.push({node:r.get("bench")},{yaw:-1.57,pitch:-.77,time:2.1},{node:x}),_===4&&a.push({node:r.get("officeTurn")},{node:r.get("work")},{yaw:-1.72,pitch:-.5,time:1.9},{node:r.get("officeTurn")},{node:x}),_===1&&a.push({node:r.get("dining")},{yaw:2.19,pitch:-.24,time:1.95},{node:x}),m=x;break}for(let A of R.edges)w.has(A.node)||(w.add(A.node),v.push({node:A.node,route:[...I,A]}))}}return!0}function p(g,b,m,d){let _=a[0],{node:x,gate:v}=_;if(!x){let y=ip(_.yaw-b);return b+=Be.clamp(y*(1-Math.exp(-2.4*g)),-1.65*g,1.65*g),m=Be.damp(m,_.pitch,3,g),Math.abs(y)<.5&&(c+=g),c>=_.time&&(c=0,a.shift()),[b,m]}let w=ja(i,x);if(w<.007)return a.shift(),[b,m];let R=x.x-i.x,I=x.z-i.z,A=ip(Math.atan2(-R,-I)-b);if(b+=Be.clamp(A*(1-Math.exp(-4*g)),-2.15*g,2.15*g),m=Be.damp(m,-.125,3,g),v){let y=t.get(v);if(!y||y.p.rooms.some(T=>!s.has(T)))return[b,m];if(y.target||n(y.p),y.open<.965)return[b,m]}o=Be.damp(o,Math.max(0,Math.cos(A))*1.32,6,g);let M=Math.min(o*g,w);return d(R/w*M,I/w*M),M>.001&&ja(i,x)>w-1e-4?l+=g:l=0,l>.5&&f(),[b,m]}return{start:u,update:p,cancel:f,get active(){return a.length>0}}}function Ya([i,e],t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[c,l]=t[r];o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function ii(i,e){let t=[e.x,e.z],n=i.rooms.find(r=>r.walk.some(a=>Ya(t,a)));if(n)return n;for(let r of i.props){if(!r.rooms||!Ya(t,r.corridor))continue;let a=r.leaf[0]*(e.z-r.pivot[2])-r.leaf[1]*(e.x-r.pivot[0]),o=i.rooms.find(f=>f.id===r.rooms[1]).probe,c=o&&r.leaf[0]*(o[2]-r.pivot[2])-r.leaf[1]*(o[0]-r.pivot[0]),l=r.rooms[a*c>0?1:0];return i.rooms.find(f=>f.id===l)}let s=i.seats.find(r=>Math.hypot(r.eye[0]-e.x,r.eye[2]-e.z)<.45);return s&&i.rooms.find(r=>r.id===s.room)}function rp(i,e,t,n,s,r,a){let o=new z(...t.start),c=new Set,l=t.props.filter($=>$.leaf),f=t.radius??.16,h=t.yaw??0,u=-.185,p=2,g=0,b=0,m=null,d=null;function _($,J){let[me,,G]=$.pivot,[D,ne]=$.leaf,X=$.angle*J,re=Math.cos(X),_e=Math.sin(X),Pe=D*re+ne*_e,C=ne*re-D*_e;return{u:Pe,v:C,distance(pe){let ie=Be.clamp(((pe.x-me)*Pe+(pe.z-G)*C)/(Pe*Pe+C*C),0,1);return Math.hypot(pe.x-me-ie*Pe,pe.z-G-ie*C)}}}function x($,J=!1){let me=G=>Ya([$.x,$.z],G);return!t.rooms.some(G=>a.has(G.id)&&G.walk.some(me))&&!l.some(G=>n.has(G.id)&&G.rooms.every(D=>a.has(D))&&me(G.corridor))||t.rooms.some(G=>G.walkExclusions?.some(([D,ne,X])=>Math.hypot($.x-D,$.z-ne)<X+f))?!1:l.every(G=>{let D=n.get(G.id);return J?Math.hypot($.x-G.pivot[0],$.z-G.pivot[2])>Math.hypot(...G.leaf)+f:_(G,D?.value??0).distance($)>f})}function v($,J){let me=Math.ceil(Math.hypot($,J)/(.4*f));function G(D,ne){let X=o.clone().add(new z(D,0,ne));return x(X)?(o.copy(X),!0):!1}if(me){$/=me,J/=me;for(let D=0;D<me;D++)if(!(G($,J)||$&&G($,0)||J&&G(0,J)))for(let ne of l){let X=_(ne,n.get(ne.id)?.value??0),{u:re,v:_e}=X,Pe=($*re+J*_e)/(re*re+_e*_e);if(X.distance(o)<f*1.6&&G(re*Pe,_e*Pe))break}}}let w="walk",R,I,A,M=!0,y=e.fov;function T(){e.fov=y=Be.clamp(68+(1-innerWidth/innerHeight)*32,68,85),e.updateProjectionMatrix()}T(),addEventListener("resize",T);function E($){A=null,y=Be.clamp(y+.035*$,29,85)}let F=sp(o,x,n,$=>I($,!0),a);function N($,J){($!==w||$==="tour")&&(c.clear(),F.cancel(),w=$,A=null,w!=="free"&&T(),R=w==="tour"?{index:J}:null,w!=="walk"&&document.pointerLockElement===i&&document.exitPointerLock())}function B(){A=null,w==="tour"&&N("walk")}function V($){if($&&B(),d||(m&&($=null),!$&&!m))return;let J=new z(...($??m).exitPos);if(!x(J,!0))throw Error("Seat exit intersects a wall or door sweep");let me=$??m;r($?me.clip:me.standClip,n.get(me.id).group,me),b=0,d={from:o.clone(),to:$?new z(...$.eye):J,t:0,target:$,yaw:h,pitch:u},m=$??m}let H=1;function k($,J,me=H){if(d)return;($||J)&&B(),h-=$*me;let G=w==="free"?1.45:1.25;u=Be.clamp(u-J*me,-G,G),m&&(h=Be.clamp(h,m.yaw-1.35,m.yaw+1.35))}document.addEventListener("pointerlockchange",()=>{p=2,c.clear(),document.pointerLockElement===i&&i.focus()}),document.addEventListener("mousemove",$=>{if(document.pointerLockElement!==i)return;if(p>0){p--;return}let{movementX:J,movementY:me}=$;!Number.isFinite(J+me)||Math.max(Math.abs(J),Math.abs(me))>120||k(Be.clamp(J,-60,60)*.0018,Be.clamp(me,-60,60)*.0018)}),addEventListener("keydown",$=>{$.ctrlKey||$.altKey||$.metaKey||$.code==="Space"&&$.target.matches?.("input,button")||$.defaultPrevented||document.querySelector("dialog[open]")||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes($.code)&&($.target.matches?.("input,select,[role=slider]")||(m?($.preventDefault(),$.repeat||V(null)):$.code!=="Space"&&w!=="free"&&($.preventDefault(),c.add($.code))))}),addEventListener("keyup",$=>c.delete($.code)),addEventListener("blur",()=>c.clear());function W($,J,me,G){let[D,ne]=$.leaf,X=Math.hypot(D,ne);if($.id==="musicDoor"&&me>J&&J<.01&&o.z>1.05&&o.z<1.71&&o.x>-5.65&&o.x<-4.9)return v(-Math.min(1.18*G,Math.max(0,o.x+5.67)),Be.clamp(1.46-o.z,-G,G)),!1;if(Math.hypot(o.x-$.pivot[0],o.z-$.pivot[2])>X+f)return!0;let re=Math.ceil(Math.abs(me-J)*X*Math.abs($.angle)/.04);for(let _e=1;_e<=re;_e++)if(!(_($,Be.lerp(J,me,_e/re)).distance(o)>f)){if(me>J&&!m&&!d){let C=Math.sign($.angle)*G*1.08/X,pe=n.get($.id);pe.value=J;let ie=o.x,Te=o.z;v(ne*C,-D*C),ie===o.x&&Te===o.z&&v(D*Math.abs(C),ne*Math.abs(C)),pe.value=me}return!1}return!0}function te($,J){let me=(_e,Pe)=>Number(c.has(_e)||c.has(Pe)),G=J.x+me("KeyD","ArrowRight")-me("KeyA","ArrowLeft"),D=J.z+me("KeyS","ArrowDown")-me("KeyW","ArrowUp");if((G||D)&&B(),R&&!d&&(m?V(null):(F.start(R.index)||N("walk"),R=null)),A){let _e=A;_e.t=Math.min(1,_e.t+$/1.65);let Pe=Be.smoothstep(_e.t,0,1);o.lerpVectors(_e.from,_e.to,Pe),h=_e.yaw+_e.delta*Pe,u=Be.lerp(_e.pitch,_e.endPitch,Pe),_e.t===1&&(A=null)}else if(d){let _e=d;_e.t=Math.min(1,_e.t+$/.65);let Pe=Be.smoothstep(_e.t,0,1);if(o.lerpVectors(_e.from,_e.to,Pe),u=Be.lerp(_e.pitch,-.12,Pe),_e.target){let C=_e.target.yaw-_e.yaw;h=_e.yaw+Math.atan2(Math.sin(C),Math.cos(C))*Pe}_e.t===1&&(m=_e.target,m&&(h=m.yaw),d=null)}else if(m)(G||D)&&V(null);else{let _e=o.clone(),Pe=$*1.28/Math.max(1,Math.hypot(G,D));if(F.active){let Te=F.update($,h,u,v);h=Te[0],u=Te[1],F.active||N("walk")}else w==="walk"&&v((Math.cos(h)*G+Math.sin(h)*D)*Pe,(Math.cos(h)*D-Math.sin(h)*G)*Pe);let C=_e.distanceTo(o),pe=$?Math.min(1,C/(1.28*$)):0;g+=Math.PI*1.85*pe*$;let ie=ii(t,o);o.y=(ie?.floor??0)+t.eye,C&&s(o,ie,C),b=M?Be.damp(b,pe,11,$):0}let ne=Math.sin(g)*b;e.position.copy(o),e.position.x+=.005*ne*Math.cos(h),e.position.z-=.005*ne*Math.sin(h),e.position.y+=.015*b*Math.sin(2*g);let X=w==="free"&&!A&&!d?1-Math.exp(-12*$):1,re=h-e.rotation.y;e.rotation.set(Be.lerp(e.rotation.x,u,X),e.rotation.y+Math.atan2(Math.sin(re),Math.cos(re))*X,.0035*ne,"YXZ"),e.fov!==y&&(e.fov=Be.damp(e.fov,y,12,$),Math.abs(e.fov-y)<.001&&(e.fov=y),e.updateProjectionMatrix()),e.updateMatrixWorld()}function de({position:$,yaw:J,pitch:me}){let G=new z(...$),D=o.distanceTo(G),ne=!m&&D<2.6&&ii(t,o)===ii(t,G);for(let re=.05;ne&&re<D;re+=.05)ne=x(o.clone().lerp(G,re/D));let X=w;if(!ne){ye($,J,me),e.rotation.set(me,J,0,"YXZ"),X==="free"&&N("free");return}B(),c.clear(),b=0,A={from:o.clone(),to:G,yaw:h,pitch:u,endPitch:me,delta:Math.atan2(Math.sin(J-h),Math.cos(J-h)),t:0}}function ye($,J=0,me=0){N("walk"),A=null,o.fromArray($),h=J,u=me,m=d=null,b=0,c.clear()}return{keys:c,turn:k,zoom:E,viewpoint:de,get fov(){return y},get bob(){return M},set bob($){M=$,$||(b=0)},get sensitivity(){return H},get standing(){return d?.target===null},set sensitivity($){H=$},move:v,allowed:x,clearSwing:W,sit:V,update:te,pos:o,place:ye,get mode(){return w},get touring(){return w==="tour"},setMode:N,interrupt:B,onDoor($){I=$},get pitch(){return u},get yaw(){return h},get seat(){return m},get moving(){return!!d}}}function ap(i,e,t,n,s,r,a,o,c,l){let f=new Is;f.far=n.reach??3;let h=[],u=[],p=new WeakMap,g,b;function m(M){let y=M.geometry;if(y.boundingBox||y.computeBoundingBox(),!y.index||y.index.count<6e3||Array.isArray(M.material))return;let T=[],E=new z;for(let F=0;F<y.index.count;F+=960){let N=new rn,B=Math.min(F+960,y.index.count);for(let V=F;V<B;V++)N.expandByPoint(E.fromBufferAttribute(y.attributes.position,y.index.getX(V)));T.push({box:N,start:F,count:B-F})}p.set(M,T)}function d(M){g=null;for(let y of[...n.props,...n.seats]){if(y.room!==M)continue;let T=new _n;T.position.fromArray(y.pivot??y.eye),e.add(T);let E=[];if(e.traverse(N=>{N.userData.part===y.id&&E.push(N)}),!E.length)throw Error("Missing part "+y.id);for(let N of E)T.attach(N);T.userData.action=y;let F=y.defaultOpen?1:0;F&&(T.rotation.y=y.angle),s.set(y.id,{group:T,p:y,value:F,velocity:0,target:F,open:F})}e.updateMatrixWorld(),h.length=u.length=0,e.traverseVisible(y=>{if(!y.isMesh||y.userData.exterior||y.userData.glass)return;let T=y;for(;T&&!T.userData.action;)T=T.parent;(!y.geometry.boundingBox||!p.has(y))&&m(y),(T?h:u).push({mesh:y,action:T?.userData.action})})}let _=new ci,x=new He;function v(M,y){let T,E=[];for(let{mesh:F,action:N}of M){if(!F.visible)continue;N&&F.updateWorldMatrix(!0,!1);let B=F.geometry;if(_.copy(f.ray).applyMatrix4(x.copy(F.matrixWorld).invert()),!_.intersectsBox(B.boundingBox))continue;let V=p.get(F);if(E.length=0,V){let{start:H,count:k}=B.drawRange;try{for(let W of V)_.intersectsBox(W.box)&&(B.setDrawRange(W.start,W.count),F.raycast(f,E))}finally{B.setDrawRange(H,k)}}else F.raycast(f,E);for(let H of E)if(H.distance<y){if(!N)return!0;y=H.distance,T={action:N,hit:H}}}return T}function w(M=innerWidth/2,y=innerHeight/2){f.setFromCamera(new We(M/innerWidth*2-1,1-y/innerHeight*2),t);let{origin:T,direction:E}=f.ray;if(g&&g.origin.equals(T)&&g.direction.equals(E))return g.p;let F,N=v(h,f.far);if(N&&!v(u,N.hit.distance-.001)){let{action:B,hit:V}=N;if(F=B.kind==="screen"?{...B,uv:V.uv}:B,F.kind==="piano"&&(F={...F,hit:V.point}),F.rooms||F.kind==="cabinet"||F.kind==="drawer"){let H=s.get(F.id),k=F.rooms?.some(te=>!c.has(te)),W=F.rooms?F.id.replace("Door"," door"):F.label.toLowerCase();F={...F,label:k?"Opening soon\u2026":(H.target?"Close ":"Open ")+W}}}return g={origin:T.clone(),direction:E.clone(),p:F},F}function R(M,y=!1){if(!M)return;if(y||a.interrupt(),g=null,M.kind==="screen")return l.interact(M.id,M.uv);if(M.kind==="piano"){let[E,F]=M.keyRange,N=60;if(M.hit&&M.hit.y<.79&&M.hit.y>.62){let B=Be.clamp((M.hit.z-E)/(F-E)*52,0,51.99),V=Math.floor(B);if(N=21+12*Math.floor(V/7)+[0,2,3,5,7,8,10][V%7],M.hit.y>.694){let H=Math.round(B),k=[0,2,3,5,7,8,10][(H+6)%7];H>0&&H<52&&![2,7].includes(k)&&(N=22+12*Math.floor((H-1)/7)+k)}}b?b(N):o.piano(N,.8);return}let T=s.get(M.id);if(M.eye)return a.sit(M);if(!M.rooms?.some(E=>!c.has(E))){if(M.kind==="player")return o.onMusicControl("toggle");M.fixture?r.toggle(M.fixture):T.target=1-T.target,o.onInteract(!T.target&&M.closeClip?M.closeClip:M.clip,T.group,M)}}function I(M){let y=!1;for(let T of s.values()){let{p:E,group:F}=T;if(E.eye||E.kind==="player"&&!E.speed)continue;E.kind==="player"&&(T.target=Number(o.musicState().playing));let N=T.value;if(E.fixture&&(T.target=r.fixtures[E.fixture].power.value),E.kind==="motor"||E.kind==="player")T.velocity=Be.damp(T.velocity,T.target*E.speed,T.target?3:1.5,M),Math.abs(T.velocity)<.001&&!T.target&&(T.velocity=0),T.value+=T.velocity*M,E.kind==="motor"&&o.motor(E,F,Math.abs(T.velocity/E.speed));else{let B=E.frequency??9,V=Math.exp(-B*M),H=T.value-T.target,k=T.velocity+B*H;T.value=Be.clamp(T.target+(H+k*M)*V,0,1),T.velocity=(T.velocity-B*k*M)*V,Math.abs(T.value-T.target)+Math.abs(T.velocity)<1e-4&&(T.value=T.target,T.velocity=0),E.rooms&&!a.clearSwing(E,N,T.value,M)&&(T.value=N,T.velocity=0,T.target||(T.target=1)),T.open=Math.sin(Math.min(Math.PI/2,Math.abs(T.value*(E.angle??Math.PI/2))))}Math.abs(N-T.value)<1e-7||(y=!0,E.rooms&&o.onDoorAngle(E.id,E.angle*T.value),E.displacement?F.position.fromArray(E.pivot).addScaledVector(new z(...E.displacement),T.value):F.setRotationFromAxisAngle(new z(...E.axis??[0,1,0]),T.value*(E.angle??1)),!T.velocity&&N!==T.target&&o.onInteract(E.stopClip,F,E))}return y&&(g=null),y}a.onDoor(R),i.addEventListener("wheel",M=>{a.mode==="free"&&(M.preventDefault(),a.zoom(M.deltaY))},{passive:!1});let A;return i.addEventListener("pointerdown",M=>{if(!(M.pointerType!=="mouse"||M.button!==0)){if(a.interrupt(),document.pointerLockElement===i)return R(w());A={x:M.clientX,y:M.clientY,dx:0,dy:0,moved:!1},document.pointerLockElement||i.setPointerCapture(M.pointerId)}}),i.addEventListener("pointermove",M=>{if(!A)return;let y=M.clientX-A.x,T=M.clientY-A.y;!A.moved&&Math.hypot(y,T)<5||(A.moved=!0,a.turn(y-A.dx,T-A.dy,.0028*a.fov/60),A.dx=y,A.dy=T)}),i.addEventListener("pointerup",M=>{if(!A||M.pointerType!=="mouse"||M.button!==0)return;let y=!A.moved&&Math.hypot(M.clientX-A.x,M.clientY-A.y)<5;if(A=null,!y)return;let T=w(M.clientX,M.clientY);T?R(T):a.mode==="walk"&&i.requestPointerLock?.()?.catch(()=>{})}),addEventListener("blur",()=>{A=null}),i.addEventListener("pointercancel",()=>{A=null}),document.addEventListener("pointerlockchange",()=>{A=null}),{register:d,activate:R,pick:w,update:I,onPiano(M){b=M}}}function Nv(i,e){let t=new Map([[e,{gain:1,through:1,hops:0}]]),n=[e];for(;n.length;){let s=n.shift(),r=t.get(s);for(let{p:a,open:o}of i.values()){if(!a.rooms?.includes(s))continue;let c=a.rooms.find(u=>u!==s),l=r.hops+1,f=l===1?o:.2*(r.through+o)+.6*r.through*o,h=l===1?.3+.38*o:(.18+.24*f)*.6**(l-2);h>(t.get(c)?.gain??0)&&(t.set(c,{gain:h,through:f,hops:l}),n.push(c))}}return t}function op(i,e,t){let{clips:n,ir:s,stride:r,player:a,playlist:o}=i.audio,c=i.props.find(U=>U.kind==="piano"),l=i.props.find(U=>U.id==="vinyl"),f={sit:.117,stand:.117,door:.103,close:.093,click:.083,drawer:.104,drawer_close:.104,cabinet:.112,cabinet_close:.112},h=.8,u=.72,p=1,g=i.audio.ambience?.accents,b=[],m=[],d,_,x,v=0,w=new Map,R=new Map,I=new Set,A=new Map,M=[],y=[],T=new z(...i.start),E,F,N,B,V,H,k,W,te,de,ye=ii(i,T).irSends,$=0,J=!1,me=0,G=i.time,D=i.audio.musicVolume,ne=0,X=!1,re=0,_e=0,Pe,C;function pe(){for(;$<(t?2:4)&&M.length;){let{url:U,request:Z,buf:oe,resolve:ae,reject:he}=M.shift();if(w.get(U)!==Z){ae();continue}$++,new Promise((se,Ee)=>E.decodeAudioData(oe.slice(0),se,Ee)).then(ae,he).finally(()=>{$--,pe()})}}function ie(U,Z=!0){if(!w.has(U)){let oe=fetch(U).then(ae=>{if(!ae.ok)throw Error(ae.statusText);return ae.arrayBuffer()}).then(ae=>new Promise((he,se)=>{let Ee={url:U,request:oe,buf:ae,resolve:he,reject:se};Z?M.unshift(Ee):M.push(Ee),pe()})).catch(ae=>{w.get(U)===oe&&(y.push(U+": "+ae),w.delete(U))});w.set(U,oe)}return w.get(U)}function Te(){!document.hidden&&["suspended","interrupted"].includes(E.state)&&E.resume().catch(()=>{})}function Me(U){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(t&&navigator.audioSession?.type!=="playback"&&!k&&["touchstart","touchend","click"].includes(U.type))try{k=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),k.setAttribute("playsinline",""),k.play()?.catch(()=>{k=null})}catch{}if(E?.state!=="running")try{let Z=window.AudioContext||window.webkitAudioContext;E??=new Z({latencyHint:"interactive"}),E.resume().catch(()=>{});let oe=E.createBufferSource();if(oe.buffer=E.createBuffer(1,1,E.sampleRate),oe.connect(E.destination),oe.start(),F)return;E.addEventListener("statechange",Te),document.addEventListener("visibilitychange",Te),F=E.createGain(),F.gain.value=J?0:u,d=E.createGain(),d.gain.value=p,d.connect(F),N=E.createAnalyser(),F.connect(N).connect(E.destination),B=E.createConvolver(),B.connect(F),V=E.createBiquadFilter(),V.type="lowpass",V.frequency.value=4500,V.connect(B),H=E.createDelay(.1),H.delayTime.value=.018;let ae=E.createBiquadFilter();ae.type="highshelf",ae.frequency.value=3800,ae.gain.value=-3,H.connect(ae).connect(B),ie(s).then(he=>{he&&(B.buffer=he)});for(let[he,se]of Object.entries(n))se.forEach((Ee,Fe)=>ie(Ee,Fe<2&&["wood","tile","rug","hammer"].includes(he)));ze()}catch(Z){y.push(String(Z))}}for(let U of["touchstart","touchend","click","pointerdown","pointerup","keydown"])addEventListener(U,Me,{capture:!0,passive:!0});function qe(U,Z=!1){let{group:oe,anchor:ae,pan:he,lp:se,hp:Ee,level:Fe,foot:Ke,key:Ce,send:Je}=U,je=oe?oe.localToWorld(ae.clone()):ae,yt=Ke?te:U.room??ii(i,je)?.id;W??=Nv(e,te);let{gain:ht,through:Mt,hops:Bt}=W.get(yt)??{gain:.12,through:0,hops:2},ft=T.distanceTo(je),Lt=Be.clamp((ft-1)/4.5,0,1),Ht=E.currentTime;he.positionX.value=je.x,he.positionY.value=je.y,he.positionZ.value=je.z;let Tn=Bt===0?18e3-6e3*Lt:Bt===1?900+3300*Mt:520+1080*Mt,Oi=Bt===0?32+38*Lt:Bt===1?65+10*Lt+10*(1-Mt):105+10*Lt+15*(1-Mt),ki=ht*U.volume;if(U.platter&&(Tn=Math.min(Tn,670)),U.window&&(Tn=Bt?420+240*Mt:1050-300*Lt,U.trim.gain.setTargetAtTime(Ce==="exterior_day"?1-G:G,Ht,.15)),U.detail&&(ki*=1-Be.smoothstep(ft,.6,2.5)),U.music){let jr=Math.min(.56,.34+.18*Math.min(1,ft/5.5)+.14*(1-ht));Je.gain.setTargetAtTime(jr,Ht,.08)}Z&&!U.window&&!U.music&&!U.detail&&(Ke||(se.frequency.value=Tn),Ee.frequency.value=Oi,Fe.gain.value=ki),Ke||se.frequency.setTargetAtTime(Tn,Ht,.08),Ee.frequency.setTargetAtTime(Oi,Ht,.08),Fe.gain.setTargetAtTime(ki,Ht,U.window?.15:U.detail?.045:.08)}async function ve(U,Z,oe,ae={}){if(!F)return;let{loop:he=!1,foot:se=!1,volume:Ee=.5}=ae,Fe=ae.music?[o[ne].url]:ae.piano?n.hammer:n[U];if(!Fe?.length)return;let Ke=Math.floor(Math.random()*Fe.length);R.get(U)===Ke&&(Ke=(Ke+1)%Fe.length),R.set(U,Ke);let Ce=ae.buffer??await ie(Fe[Ke]);if(!Ce||ae.id!=null&&ae.id!==re)return;let Je=E.createBufferSource(),je=E.createBiquadFilter(),yt=E.createBiquadFilter(),ht=E.createPanner(),Mt=E.createGain(),Bt=E.createGain();Je.buffer=Ce,Je.loop=he,ae.platter&&(Je.playbackRate.value=.18,Je.playbackRate.setTargetAtTime(.47,E.currentTime,.18)),se&&(Je.playbackRate.value=.96+.08*Math.random()),je.type="lowpass",je.frequency.value=ae.window?1050:se?U==="rug"?170:U==="tile"?470:220:18e3,je.Q.value=se?.6:.707,yt.type="highpass",yt.frequency.value=32,ht.panningModel="HRTF",ht.distanceModel="inverse",ht.refDistance=ae.detail?.35:1.1,ht.rolloffFactor=1.3;let ft=!ae.window&&!ae.detail&&!ae.music&&!ae.piano;Bt.gain.value=ft?ye[se?0:1]:ae.detail?.04:ae.piano?.29:.34,Mt.gain.value=he||ae.music?0:Ee;let Lt=E.createGain();Lt.gain.value=ae.window?0:ae.music?D/h:1,Je.connect(Lt).connect(yt).connect(je).connect(Mt).connect(ht),ht.connect(ae.window?d:F),ae.window||ht.connect(Bt).connect(ft?V:ae.music?H:B);let Ht={...ae,contact:ft,trim:Lt,source:Je,pan:ht,lp:je,hp:yt,level:Mt,group:Z,anchor:oe,foot:se,volume:Ee,key:U,send:Bt,started:E.currentTime};return qe(Ht,!0),I.add(Ht),Je.onended=()=>{I.delete(Ht),ht.disconnect(),Bt.disconnect(),Pe===Ht&&(Pe=null,S("next"))},Je.start(0,(ae.offset??0)%Ce.duration),Ht}async function ze(){if(g)for(let he of n[g.clip])ie(he).then(se=>{se&&m.push(se)});let U=0;for(let he of i.rooms)for(let se of he.windows){let Ee=new z(...se.center),Fe={loop:!0,window:!0,volume:.105,room:he.id,offset:U++*3.71};ve("exterior_day",null,Ee,Fe).then(Ke=>{Ke&&g&&b.push(Ke.hp)}),ve("exterior_night",null,Ee,Fe)}let Z=await ie(n.room_tone[0]);if(!Z)return;let oe=E.createGain(),ae=E.createBufferSource();oe.gain.value=0,ae.buffer=Z,ae.loop=!0,ae.connect(oe).connect(d),ae.start(),oe.gain.setTargetAtTime(.032,E.currentTime,.15)}function ct(){return 1-Be.smoothstep(G,g.fadeStart,g.fadeEnd)}function Q(){if(!b.length||!m.length||!ct())return;let U=E.currentTime;if(x??=U+9+Math.random()*9,U<x||_)return;x=null;let Z=E.createBufferSource();Z.buffer=m[v++%m.length],_=E.createGain(),_.gain.value=ct(),Z.connect(_).connect(b[Math.floor(Math.random()*b.length)]),Z.onended=()=>{_.disconnect(),_=null},Z.start()}function P(U){U&&(I.delete(U),U.platter&&U.source.playbackRate.setTargetAtTime(.1,E.currentTime,.22),U.level.gain.setTargetAtTime(0,E.currentTime,U.platter?.135:.025),U.source.stop(E.currentTime+(U.platter?.81:.15)))}async function S(U){if(!F||!o.length)return;let Z=++re;if(U==="toggle"?(X=!X,Pe&&(_e=E.currentTime-Pe.started+Pe.offset)):(w.delete(o[ne].url),ne=Number.isInteger(U)?U:(ne+(U==="next"?1:-1)+o.length)%o.length,X=!0,_e=0),P(Pe),P(C),Pe=C=null,!X)return;let oe=new z(...a.position),ae=await ve("music",null,oe,{id:Z,music:!0,offset:_e,volume:.68,room:a.room});if(re!==Z||(Pe=ae,X=!!ae,!X))return;let he=l?new z(...l.pivot):oe,se=await ve(a.motor,null,he,{id:Z,detail:!0,platter:!0,loop:!0,volume:.11,room:a.room});re===Z&&(C=se)}function O(U){D=Be.clamp(U,0,1),Pe?.trim.gain.setTargetAtTime(D/h,E.currentTime,.04)}function j(U){p=Be.clamp(U,0,1),d?.gain.setTargetAtTime(p,E.currentTime,.04)}function Y(U){u=Be.clamp(U,0,1),J||F?.gain.setTargetAtTime(u,E.currentTime,.025)}function q(){return J=!J,F?.gain.setTargetAtTime(J?0:u,E.currentTime,.025),J}function we(U,Z,oe){if(me+=oe,me<r||!Z)return;me%=r;let he=Z.zones?.find(se=>Ya([U.x,U.z],se.polygon))?.surface??Z.surface;ve(he,null,new z(U.x,(Z.floor??0)+.04,U.z),{foot:!0,volume:he==="rug"?.112:.158})}function fe(U,Z,oe){if(!U)return;let ae=oe.eye?[0,-.61,0]:oe.kind==="cabinet"?[.21,.21,0]:[0,0,0];return ve(U,Z,new z(...oe.anchor??ae),{room:oe.room,volume:f[U]})}let ge=new Map;async function xe(U,Z=.8){if(!F||!c||!Number.isFinite(U)||!(Z>0))return;U=Be.clamp(Math.round(U),21,108);let oe=await ie(n.hammer[0]);if(!oe)return;let ae=ge.get(U);if(!ae){let Fe=440*2**((U-69)/12),Ke=Be.clamp(2.65*(261.63/Fe)**.3,.92,3.7);ae=E.createBuffer(1,Math.ceil(24e3*Ke),24e3);let Ce=oe.getChannelData(0),Je=ae.getChannelData(0),je=oe.sampleRate*Fe/(24e3*466.65);for(let Mt=0;Mt<Je.length&&Mt*je<Ce.length-1;Mt++){let Bt=Mt*je,ft=Math.floor(Bt);Je[Mt]=.76*Be.lerp(Ce[ft],Ce[ft+1],Bt-ft)*Math.exp(-3*Mt/24e3)}let yt=U>38?[[1,.71],[1.0014,.35]]:[[1,1]],ht=[.122,.067,.041,.028,.014,.0085,.003,.0015];for(let[Mt,Bt]of yt)for(let[ft,Lt]of ht.entries()){let Ht=Fe*Mt*(ft+1)*Math.sqrt(1+24e-5*ft*(ft+2));if(Ht>24e3*.44)break;let Tn=Math.exp(-(5.9+ft*1.15)/Je.length),Oi=2*Math.PI*Ht/24e3,ki=2*Tn*Math.cos(Oi),jr=Tn*Tn,Yr=0,eo=-Lt*Bt*Math.sin(Oi);for(let fs=0;fs<Je.length;fs++){let to=ki*Yr-jr*eo;Je[fs]+=to*Math.min(1,fs/260,(Je.length-fs)/900),eo=Yr,Yr=to}}ge.size>=24&&ge.delete(ge.keys().next().value),ge.set(U,ae)}let he=[...I].filter(Ee=>Ee.piano);he.length>=12&&P(he[0]);let se=new z(...c.pivot);return se.z=Be.lerp(...c.keyRange,(U-21)/87),ve("piano",null,se,{piano:!0,buffer:ae,room:c.room,volume:Math.min(1,Z)**1.3*.76})}function ue(U,Z,oe){if(!U.loop||!F)return;!A.has(U.id)&&oe>.01&&(A.set(U.id,null),ve(U.loop,Z,new z(...U.anchor??[0,0,0]),{loop:!0,detail:!0,volume:0,room:U.room}).then(he=>A.set(U.id,he)));let ae=A.get(U.id);ae&&(ae.source.playbackRate.setTargetAtTime(.4+.6*oe,E.currentTime,.07),ae.volume=oe*.45,oe===0&&(P(ae),A.delete(U.id)))}function be(U,Z){W=null}function De(U){if(G=U,g&&!ct()&&(x=null),_){let Z=_.gain;Z.cancelScheduledValues(E.currentTime),Z.setValueAtTime(Z.value,E.currentTime),Z.linearRampToValueAtTime(ct(),E.currentTime+.04)}}function Ie(U){T.copy(U.position);let Z=ii(i,T),oe=Z?.id??te;if(Z&&oe!==te){ye=Z.irSends;for(let se of I)se.contact&&se.send.gain.setTargetAtTime(ye[se.foot?0:1],E.currentTime,.08)}if((oe!==te||e.size!==de)&&(te=oe,de=e.size,W=null),!F)return;g&&Q();let ae=U.getWorldDirection(new z),he=U.up.clone().applyQuaternion(U.quaternion);for(let[se,Ee]of Object.entries({position:T,forward:ae,up:he}))for(let Fe of"XYZ")E.listener[se+Fe].value=Ee[Fe.toLowerCase()];for(let se of I)qe(se)}function Se(){return{track:ne,playing:X,volume:u,musicVolume:D,ambienceVolume:p,muted:J}}function Ge(){let U=new Float32Array(N?.fftSize??1);return N?.getFloatTimeDomainData(U),{...Se(),musicGain:Pe?.trim.gain.value??0,irLoaded:!!B?.buffer,errors:y,context:E?.state??"inactive",masterGain:F?.gain.value??(J?0:u),rms:Math.sqrt(U.reduce((Z,oe)=>Z+oe*oe,0)/U.length),voices:[...I].map(Z=>({low:Z.lp.frequency.value,high:Z.hp.frequency.value,position:["X","Y","Z"].map(oe=>Z.pan["position"+oe].value),gain:Z.level.gain.value*(Z.window?Z.trim.gain.value:1),send:Z.window?0:Z.send.gain.value,foot:Z.foot,key:Z.key}))}}return{masterNode:()=>F,getAnalyser:()=>N,onMute:q,onInteract:fe,motor:ue,onStep:we,onTimeChange:De,onDoorAngle:be,setVolume:Y,setAmbienceVolume:j,onMusicVolume:O,onMusicControl:S,musicState:Se,update:Ie,state:Ge,play:ve,piano:xe}}function cp(i,e,t,n){let s=i("keysPad"),r=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],a="AWSEDFTGYHUJK",o=[],c=60,l=g=>r[g%12]+(Math.floor(g/12)-1);function f(){s.hidden=!0,document.body.classList.remove("piano")}function h(g){c=Math.max(24,Math.min(96,g)),i("note").value=l(c),o.forEach((b,m)=>b.setAttribute("aria-label",l(c+m)))}function u(g){s.hidden&&(document.pointerLockElement&&document.exitPointerLock(),t.keys.clear(),document.body.classList.add("piano"),s.hidden=!1,h(12*Math.floor(g/12))),i("note").value=l(g),e.piano(g,.8),n.notifyPianoNote(g,.8);let b=o[g-c];b&&(b.classList.add("pressed"),clearTimeout(b.timer),b.timer=setTimeout(()=>b.classList.remove("pressed"),170))}let p=0;for(let[g,b]of[...a].entries()){let m=document.createElement("button");m.innerHTML="<span>"+b+"</span>",r[g%12].includes("\u266F")?(m.className="sharp",m.style.left=100*p/8+"%"):p++,m.onpointerdown=d=>{d.preventDefault(),u(c+g)},m.onclick=d=>{!d.detail&&!d.pointerType&&u(c+g)},i("octave").append(m),o.push(m)}return i("up").onclick=()=>h(c+12),i("down").onclick=()=>h(c-12),i("closePiano").onclick=f,addEventListener("keydown",g=>{if(document.querySelector("dialog[open]")||s.hidden||g.altKey||g.ctrlKey||g.metaKey)return;if(g.code==="Escape")return g.preventDefault(),f();if(!g.code.startsWith("Key"))return;let b=a.indexOf(g.code.slice(3));b<0||(g.preventDefault(),g.repeat||u(c+b))},!0),{play:u,hide:f}}var ke=i=>document.getElementById(i),Wr=(i,e)=>ke(i).setAttribute("aria-pressed",e);function Ka(i,e){let t=ke(i);t.hidden!==e&&(t.hidden=e)}function fh(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,ke(i).append(n),n}var lp;function Ja(i){let e=ke("toast");e.textContent=i,e.hidden=!1,e.getAnimations().forEach(t=>{t.currentTime=0,t.play()}),clearTimeout(lp),lp=setTimeout(()=>e.hidden=!0,1500)}function Fv(i,e){let t=Array.from(document.querySelectorAll("#time button"),d=>d.title);t.forEach((d,_)=>fh("moods",d,()=>c(_)));let n=ke("scrub"),s=document.querySelectorAll("#moods button,#time button"),r=document.createElement("input");Object.assign(r,{type:"range",min:0,max:1,step:.001,value:i});let a,o;function c(d){e(),o={from:+r.value,to:d/2,elapsed:0}}function l(d){let _=(o?.to??+r.value)*2,x=((d>0?Math.floor(_):Math.ceil(_))+d+3)%3;c(x),Ja(t[x])}function f(d){o=null,e(),r.value=d}function h(d){if(o){o.elapsed+=d;let _=Math.min(1,o.elapsed/.65);r.value=o.from+(o.to-o.from)*_*_*(3-2*_),_===1&&(o=null)}m()}let u=ke("time"),p=Array.from(u.querySelectorAll("button")),g=null;p.forEach((d,_)=>{d.onclick=x=>{x.detail||c(_)}});let b=d=>{let _=ke("rail").getBoundingClientRect();f(Math.max(0,Math.min(1,(d.clientX-_.left)/_.width)))};u.onpointerdown=d=>{if(g||d.button!==0)return;let _=p.indexOf(d.target.closest("button"));g={id:d.pointerId,x:d.clientX,stop:_},u.setPointerCapture(d.pointerId),_<0&&b(d)},u.onpointermove=d=>{g?.id===d.pointerId&&(g.stop>=0&&Math.abs(d.clientX-g.x)<5||(g.stop=-1,b(d)))},u.onpointerup=d=>{g?.id===d.pointerId&&(g.stop>=0?c(g.stop):b(d),g=null)},u.onpointercancel=u.onlostpointercapture=d=>{g?.id===d.pointerId&&(g=null)},n.onkeydown=d=>{let _={ArrowRight:.025,ArrowUp:.025,ArrowDown:-.025,ArrowLeft:-.025,Home:-1,End:1}[d.key];_&&(d.preventDefault(),d.stopPropagation(),f(Math.max(0,Math.min(1,+r.value+_))))};function m(){a!==r.value&&(a=r.value,n.setAttribute("aria-valuenow",a),ke("thumb").style.setProperty("--position",a*100+"%"),s.forEach((d,_)=>d.setAttribute("aria-pressed",Math.abs(+a-_%3/2)<.01)))}return m(),{slider:r,update:h,step:l,set:f}}function up(i,e,t,n){let s=e.isTouchDevice;document.body.classList.toggle("touch",s),ke("touch").hidden=!s,ke("keys").hidden=s;let r=ke("settings"),a={},o=Fv(i.time,()=>{for(let J of Object.values(a))J.override=null}),c=ke("playlist"),l=ke("musicTrack"),f=t.musicState(),h,u,p,g;function b(J){c.inert=!J,ke("playlistToggle").setAttribute("aria-expanded",J),J&&c.children[l.selectedIndex].scrollIntoView({block:"center"})}ke("playlistToggle").onclick=()=>b(c.inert),document.addEventListener("pointerdown",J=>{!c.inert&&!J.target.closest("#nowPlaying")&&b(!1)},!0),i.audio.playlist.forEach(({title:J},me)=>{l.add(new Option(J)),fh("playlist",J,()=>{t.onMusicControl(me),b(!1),ke("room").focus()})}),l.onchange=()=>t.onMusicControl(l.selectedIndex);for(let J of document.querySelectorAll("[data-music]"))J.onclick=()=>t.onMusicControl(["prev","toggle","next"][Number(J.dataset.music)+1]);ke("playlistToggle").title=s?"":"J / K \xB7 Prev / Next \xB7 N Next",ke("quickMute").onclick=()=>t.onMute(),ke("flash").onclick=ke("light").onclick=()=>{n.visible=!n.visible,Wr("flash",n.visible),Wr("light",n.visible),Ja(n.visible?"Flashlight on":"Flashlight off")},Wr("flash",!1),Wr("light",!1);function m(J,me,G,D,ne,X=1,re=.01,_e=0){let Pe=document.createElement("label");Pe.className="row",Pe.htmlFor=me,Pe.textContent=G;let C=document.createElement("input");if(C.id=me,ke(J).append(Pe),typeof D=="boolean")C.type="checkbox",C.checked=D,C.onchange=()=>ne(C.checked),Pe.append(C);else{let pe=document.createElement("output");pe.id=me+"Out",Pe.append(pe),Object.assign(C,{type:"range",min:_e,max:X,step:re,value:D});let ie=()=>{pe.value=me==="grain"?Number(C.value).toFixed(3):Math.round(100*C.value)+"%"};C.oninput=()=>{ie(),ne(+C.value)},ie(),ke(J).append(C)}}let d=e.settings;m("adjust","exposure","Exposure",d.exposureScale.value,J=>d.exposureScale.value=J,2,.01,.45),m("adjust","vignette","Vignette",d.vignette.value,J=>d.vignette.value=J),m("adjust","grain","Film Grain",d.grain.value,J=>d.grain.value=J,.05,.001),m("adjust","gtao","Contact AO",d.gtao,J=>d.gtao=J),m("adjust","bloom","Bloom",d.bloom,J=>d.bloom=J),m("adjust","treeLights","Christmas Tree",!1,J=>a.xmas.override=Number(J)),m("input","bob","Head Bob",!0,J=>h.bob=J),m("input","sensitivity",s?"Look Sensitivity":"Mouse Sensitivity",1,J=>h.sensitivity=J,1.65,.05,.35),m("input","volume","Sound Volume",f.volume,t.setVolume),m("input","musicVolume","Music Volume",f.musicVolume,J=>{ke("pillVolume").value=J,t.onMusicVolume(J)}),m("input","ambienceVolume","Ambience",f.ambienceVolume,t.setAmbienceVolume),m("input","mute","Mute",f.muted,t.onMute),ke("pillVolume").value=f.musicVolume,ke("pillVolume").oninput=J=>{ke("musicVolume").value=J.target.value,ke("musicVolume").oninput()},ke("quality").onchange=J=>{e.setQuality(J.target.value),ke("gtao").checked=d.gtao};let _=ke("room");function x(){r.close(),ke("touch").before(ke("quick")),ke("menu").setAttribute("aria-expanded",!1),_.focus()}function v(){if(r.open)return x();document.pointerLockElement&&document.exitPointerLock(),window.dispatchEvent(new Event("blur")),b(!1),g=null,r.prepend(ke("quick")),r.showModal(),ke("sheet").scrollTop=0,ke("menu").setAttribute("aria-expanded",!0)}ke("menu").onclick=v,r.oncancel=J=>{J.preventDefault(),x()},r.onclick=J=>{J.target===r&&x()};let w=["walk","free","tour"],{living:R,gallery:I,kitchen:A,bedroom:M,office:y}=i.qa.views,T={position:[-5.79,i.eye,1.46],yaw:-2.55,pitch:-.42},E=[R,I,A,T,M,y],F=-1;function N(){return g&&!document.pointerLockElement?p.pick(...g):p.pick()}function B(J,me,G,D){a=G.fixtures,p=me,h=J,u=cp(ke,t,h,D),p.onPiano(u.play);function ne(X){u.hide(),F=-1,h.setMode(X),x(),X==="walk"&&!s&&_.requestPointerLock?.()?.catch(()=>{}),Ja({walk:"First-Person Walk",free:"Free Look",tour:"Auto Tour"}[X])}for(let X of w)ke(X).onclick=()=>ne(X);ke("resume").onclick=()=>ne("walk"),["Living Room","Central Hall","Kitchen","Music Room","Bedroom","Office"].forEach((X,re)=>{let _e=fh("views",X,()=>{u.hide(),h.setMode("free"),h.viewpoint(E[re]),F=re,x()});_e.disabled=!0}),ke("stand").onclick=()=>h.sit(null),ke("interact").onclick=()=>p.activate(p.pick()),_.addEventListener("pointermove",X=>{g=!s&&!X.buttons&&!document.pointerLockElement?[X.clientX,X.clientY]:null,X.buttons&&(F=-1)}),_.addEventListener("pointerleave",()=>{g=null}),document.addEventListener("pointerlockchange",()=>{g=null}),addEventListener("keydown",X=>{if(!(X.defaultPrevented||X.repeat||X.altKey||X.metaKey||X.ctrlKey)){if(X.code==="Escape"){X.preventDefault(),c.inert?r.open?x():document.pointerLockElement?document.exitPointerLock():h.touring?h.interrupt():v():(b(!1),ke("playlistToggle").focus());return}X.code==="KeyM"&&t.onMute(),["KeyL","KeyR"].includes(X.code)&&ke("flash").click(),!r.open&&(X.key==="?"&&v(),X.code==="KeyH"&&document.body.classList.toggle("nohud"),X.code==="KeyJ"&&t.onMusicControl("prev"),["KeyK","KeyN"].includes(X.code)&&t.onMusicControl("next"),(X.code==="KeyQ"||X.code==="KeyE")&&o.step(X.code==="KeyE"?1:-1),X.code==="KeyT"&&ne(h.touring?"free":"tour"),/^Digit[1-6]$/.test(X.code)&&!document.pointerLockElement&&ke("views").children[Number(X.key)-1]?.click(),X.code==="KeyF"&&(h.seat?h.sit(null):p.activate(N())))}})}let V={},H,k,W,te,de;function ye(J){let{track:me,playing:G,muted:D}=J;me!==V.track&&(ke("piece").textContent=i.audio.playlist[me].title,V.track!==void 0&&Ja(ke("piece").textContent),l.selectedIndex=me,c.querySelector("[aria-current]")?.removeAttribute("aria-current"),c.children[me].setAttribute("aria-current","true")),G!==V.playing&&(ke("playMusic").textContent=G?"\u275A\u275A":"\u25B6",ke("playMusic").setAttribute("aria-label",G?"Pause music":"Play music")),D!==V.muted&&(V.muted!==void 0&&Ja(D?"Muted":"Unmuted"),ke("mute").checked=D,Wr("quickMute",D),ke("quickMute").title=D?"Unmute":"Mute",ke("quickMute").setAttribute("aria-label",ke("quickMute").title)),V=J;let ne=ke("quality").value+" \xB7 "+_.width+"\xD7"+_.height;if(te!==ne&&(ke("qualityStatus").textContent=te=ne),!h)return;!ke("keysPad").hidden&&ii(i,h.pos)?.id!==i.rooms[2].id&&u.hide();let X=i.getLightState().tree;ke("treeLights").checked!==X&&(ke("treeLights").checked=X);let{mode:re,seat:_e,moving:Pe}=h,C=!!document.pointerLockElement,pe=!!document.querySelector("dialog[open]")||document.body.classList.contains("screenFocus");if(Ka("touch",!s||pe),Ka("keys",s||pe||h.touring),re!==H&&(H=re,w.forEach(Me=>Wr(Me,re===Me)),ke("joystick").hidden=re!=="walk"),F!==de&&(de=F,Array.from(ke("views").children).forEach((Me,qe)=>Me.setAttribute("aria-pressed",qe===F))),pe){$(null),Ka("reticle",!0);return}let ie=!Pe&&!h.touring&&(s||C||g)?N():null;$(_e&&ie?.kind!=="screen"?null:ie),Ka("reticle",!C&&!(s&&re==="walk")),Ka("stand",!_e||Pe);let Te=_e?Pe?h.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(re==="free"?"Drag to look":C?"ESC Cursor":"Click room to look"):re==="free"?"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu":C?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track";Te!==k&&(ke("keys").textContent=k=Te)}function $(J){let me=g&&J?"pointer":"";ke("room").style.cursor!==me&&(ke("room").style.cursor=me);let G=J?.eye?"Sit on "+J.label.split(" \xB7 ").at(-1):J?.label??"",D=ke(s?"interact":"action");if(G!==W&&(W=G,D.hidden=!G,D.textContent=s?G.split(" \xB7 ")[0]:"Click / F \xB7 "+G),!G||s)return;let[ne,X]=g??[innerWidth/2,innerHeight/2],re=D.offsetWidth/2+4;D.style.left=Math.max(re,Math.min(innerWidth-re,ne))+"px",D.style.top=X+(X>innerHeight-55?-42:18)+"px"}return{connect:B,sync:ye,update:o.update,setTime:o.set,slider:o.slider,clearFocus(){g=null,u.hide(),$(null),b(!1)}}}function hp(i,e,t,n){let s=document.getElementById("joystick"),r=document.getElementById("nub"),a={x:0,z:0,reset:l};if(n){for(let u of["gesturestart","gesturechange","gestureend"])document.addEventListener(u,p=>p.preventDefault(),{passive:!1});for(let u of document.querySelectorAll("button:not(#playlist button,#octave button)"))u.onpointerup=p=>{p.pointerType==="touch"&&!p.isPrimary&&document.elementFromPoint(p.clientX,p.clientY)?.closest("button")===u&&u.click()}}let o=null,c=null;function l(){o=null,c=null,a.x=a.z=0,s&&(s.classList.remove("active"),s.style.transform=""),r&&(r.style.transform="")}function f(u,p,g,b){!s||!r||(s.classList.add("active"),s.style.transform=`translate3d(${u-s.offsetWidth/2}px,${p-s.offsetHeight/2}px,0)`,r.style.transform=`translate3d(${g}px,${b}px,0)`)}i.addEventListener("pointerdown",u=>{if(u.pointerType!=="touch")return;let p=i.getBoundingClientRect(),g=Math.min(p.width,p.height),b=u.clientX-p.left<p.width*.5;if(b&&e.mode!=="free"&&!o){let m=Math.max(40,Math.min(78,g*.14));o={id:u.pointerId,x:u.clientX,y:u.clientY,startX:u.clientX,startY:u.clientY,time:u.timeStamp,distanceMoved:0,radius:m},i.setPointerCapture(u.pointerId),s.style.setProperty("--diameter",2*m+"px"),f(o.x,o.y,0,0),u.preventDefault();return}(!b||e.mode==="free")&&!c&&(c={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,distanceMoved:0,scale:2.7/Math.max(320,g)},i.setPointerCapture(u.pointerId),u.preventDefault())}),i.addEventListener("pointermove",u=>{if(o&&u.pointerId===o.id){let p=u.clientX-o.x,g=u.clientY-o.y,b=Math.hypot(p,g);o.distanceMoved+=Math.hypot(u.clientX-o.startX,u.clientY-o.startY),o.startX=u.clientX,o.startY=u.clientY;let m=Math.min(1,Math.max(0,(b/o.radius-.085)/.915)),d=p/(b||1),_=g/(b||1);a.x=m*d,a.z=m*_,b>o.radius&&(o.x=u.clientX-d*o.radius,o.y=u.clientY-_*o.radius);let x=Math.min(b,o.radius);f(o.x,o.y,d*x,_*x);return}if(c&&u.pointerId===c.id){let p=u.clientX-c.x,g=u.clientY-c.y;c.x=u.clientX,c.y=u.clientY,c.distanceMoved+=Math.hypot(p,g),Math.abs(p)<=160&&Math.abs(g)<=160&&(p||g)&&e.turn(p*c.scale,g*c.scale)}});function h(u){if(o&&u.pointerId===o.id){let p=u.type==="pointerup"&&o.distanceMoved<12&&u.timeStamp-o.time<300;o=null,a.x=a.z=0,s&&(s.classList.remove("active"),s.style.transform=""),r&&(r.style.transform=""),p&&t&&t.activate(t.pick(u.clientX,u.clientY));return}if(c&&u.pointerId===c.id){let p=u.type==="pointerup"&&c.distanceMoved<12&&u.timeStamp-c.time<300;c=null,p&&t&&t.activate(t.pick(u.clientX,u.clientY))}}return i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),i.addEventListener("lostpointercapture",u=>{(o?.id===u.pointerId||c?.id===u.pointerId)&&h(u)}),addEventListener("blur",l),addEventListener("resize",l),document.addEventListener("visibilitychange",l),a}var qr=i=>document.getElementById(i);function cs(i){qr("progress").textContent="Loading NYC Apartment... "+i+"%",qr("bar").style.width=i+"%"}cs(5);var Xt=await(await fetch("./showcase_manifest.json")).json(),si=document.querySelector("canvas"),ls=new da,At=new Nt(68,1,.035,150),sn=tp(si,At,Xt);si.addEventListener("webglcontextlost",i=>{i.preventDefault();let e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText="position:fixed;inset:0;background:#141518;color:white;display:grid;place-content:center;z-index:999",e.textContent="Graphics interrupted. Restoring the apartment\u2026",document.body.append(e)});si.addEventListener("webglcontextrestored",()=>location.reload());var $a=new Cs(16774109,14,14,.46,.65);$a.visible=!1;$a.target.position.z=-1;At.add($a,$a.target);ls.add(At);var Fi=new Map,ri=op(Xt,Fi,sn.isTouchDevice);Xt.audio.ambienceVolume!=null&&ri.setAmbienceVolume(Xt.audio.ambienceVolume);var Xs=up(Xt,sn,ri,$a);Xs.sync(ri.musicState());cs(15);Xt.exterior=qd({isTouch:sn.isTouchDevice});ls.add(Xt.exterior.group);var us=await np(ls,sn,Xt,Fi),Jc=Xs.slider,dh=us.fixtures.xmas;Xt.getLightState=()=>({tree:(dh.override??dh.power.value)>=.1,mode:+Jc.value<.25?0:+Jc.value<.75?1:Object.values(us.fixtures).every(i=>i.override===0)?3:2});var Ws,Za;function gp(){return{position:At.position.clone(),rotation:At.quaternion.clone(),near:At.near}}var as=Hd({scene:ls,camera:At,gl:sn.gl,cfg:Xt,sound:ri,onTvModeChange:sn.setTvOn,onFocusChange(i){Ws={start:i?gp():Za,near:i?null:At.near,elapsed:0},hs.keys.clear(),gh.reset(),Xs.clearFocus(),document.body.classList.toggle("screenFocus",!!i),i||si.focus({preventScroll:!0})},onLightAction({action:i,timeOfDay:e,tree:t,lights:n}){if(i==="tree"){dh.override=t?1:0;return}Xs.setTime(e),!n&&e===1&&Object.values(us.fixtures).forEach(s=>s.override=0)}});addEventListener("pagehide",i=>{i.persisted||(as.dispose(),sn.disposePanels(),Xt.exterior.dispose())});var os=new Set,ph=new Map,hs=rp(si,At,Xt,Fi,ri.onStep,ri.onInteract,os),Xr=ap(si,ls,At,Xt,Fi,us,hs,ri,os,as);Xs.connect(hs,Xr,us,as);var gh=hp(si,hs,Xr,sn.isTouchDevice),Ov=new Xc().setMeshoptDecoder(Xd);async function bp(i){let{scene:e}=await Ov.loadAsync("assets/"+i.id+".glb",n=>{!os.size&&n.total&&cs(25+Math.round(40*n.loaded/n.total))});os.size||cs(70),await us.patch(i,e),ph.set(i.id,e),ls.add(e),as.bindRoom(i.id,e),Xr.register(i.id),os.add(i.id);let t=Xt.rooms.indexOf(i);qr("views").children[t?t+1:0].disabled=!1,t||(qr("views").children[1].disabled=!1),sn.gl.shadowMap.needsUpdate=!0}var[kv,...fp]=Xt.rooms;cs(25);await bp(kv);cs(90);var dp;function Qa(i){Xs.update(i);let e=+Jc.value;if(dp!==e&&(ri.onTimeChange(e),dp=e),us.update(e,i),Xr.update(i)&&(sn.gl.shadowMap.needsUpdate=!0),!as.isFocused()&&!document.querySelector("dialog[open]")&&hs.update(i,gh),as.update(i,e),Ws?.start){let t=Ws.start;Ws.elapsed+=i;let n=Be.smoothstep(Ws.elapsed,0,.32);At.position.lerp(t.position,1-n),At.quaternion.slerp(t.rotation,1-n),At.near=Be.lerp(t.near,Ws.near??At.near,n),At.updateProjectionMatrix(),At.updateMatrixWorld(),n===1&&(Ws=null)}as.isFocused()&&(Za??=gp(),Za.position.copy(At.position),Za.rotation.copy(At.quaternion),Za.near=At.near),ri.update(At),Xs.sync(ri.musicState())}var Bv=Xt.props.filter(i=>i.rooms).map(i=>{let e=new z(...i.pivot);return e.add(new z(i.leaf[0]/2,1,i.leaf[1]/2)),{id:i.id,room:i.rooms[1],opening:new pn(e,1.39)}}),pp=new qn,zv=new He,mp=-1;function qs(){let i=hs.seat?.room??ii(Xt,At.position)?.id;pp.setFromProjectionMatrix(zv.multiplyMatrices(At.projectionMatrix,At.matrixWorldInverse));let e=0;for(let[n,s]of Bv.entries()){let r=ph.get(s.room);if(!r)continue;let a=i===s.room||!i||(Fi.get(s.id)?.value>.001||At.position.distanceToSquared(s.opening.center)<1.65)&&pp.intersectsSphere(s.opening);a&&(e|=1<<n),r.visible=a;for(let o of Fi.values())o.p.room===s.room&&(o.group.visible=a)}mp!==e&&(sn.gl.shadowMap.needsUpdate=!0),mp=e;let t=sn.gl.toneMappingExposure;sn.gl.toneMappingExposure=t*sn.settings.exposureScale.value,sn.render(ls,i),sn.gl.toneMappingExposure=t;for(let n of ph.values())n.visible=!0;for(let n of Fi.values())n.group.visible=!0}var bh=location.search==="?qa",mh=performance.now();function xp(i){Qa(Math.min(.08,(i-mh)/1e3)),mh=i,!bh&&!document.hidden&&os.size===Xt.rooms.length&&qs(),requestAnimationFrame(xp)}xp(mh);bh&&(qs(),window.entryCheck={cfg:Xt,player:hs,resident:os,parts:Fi,actions:Xr,update:Qa,draw:qs});for(let[i,e]of fp.entries())await bp(e),cs(90+Math.round(10*(i+1)/fp.length));Qa(0);qs();cs(100);qr("loader").remove();qr("nowPlaying").hidden=!1;bh&&(Qa(0),qs(),window.demo={cfg:Xt,scene:ls,camera:At,screens:as,view:sn,resident:os,player:hs,parts:Fi,lights:us,actions:Xr,sound:ri,slider:Jc,update:Qa,draw:qs,input:gh,luminance(){qs();let i=sn.gl.getContext(),e=new Uint8Array(si.width*si.height*4);i.readPixels(0,0,si.width,si.height,i.RGBA,i.UNSIGNED_BYTE,e);let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t*4/e.length}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
