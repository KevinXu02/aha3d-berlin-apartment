var L_=Object.defineProperty;var U_=(r,e)=>{for(var t in e)L_(r,t,{get:e[t],enumerable:!0})};var ih=[{name:"Low",pixels:85e4,dpr:1,msaa:0,ao:0,mirror:0,hz:0,aniso:2},{name:"Medium",pixels:145e4,dpr:1.25,msaa:2,ao:8,mirror:384,hz:24,aniso:4},{name:"High",pixels:22e5,dpr:1.5,msaa:4,ao:12,mirror:512,hz:30,aniso:8},{name:"Ultra",pixels:33e5,dpr:2,msaa:4,ao:16,mirror:768,hz:60,aniso:16}],y0=[1,.85,.72,.62];function N_(r,e,t){let n=r.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),s=i?[n.getParameter(i.UNMASKED_VENDOR_WEBGL),n.getParameter(i.UNMASKED_RENDERER_WEBGL)].join(" "):"",a=navigator.hardwareConcurrency||6,o=navigator.deviceMemory||8,c=devicePixelRatio**2*innerWidth*innerHeight>3e6,l=r.capabilities;return o<=3||a<=2||l.maxTextureSize<4096||/swiftshader|llvmpipe|software|intel.*\b(u?hd)\b|adreno.*[45]\d\d/i.test(s)?0:e?a>=6&&(t||o>=4)?1:0:/RTX\s*[345]\d{3}|RX\s*(6[789]|[789]\d)\d\d|Apple M[345] (Pro|Max|Ultra)/i.test(s)?3:/Apple M[12] (Pro|Max|Ultra)|Apple M[345]|GeForce|Radeon (RX|Pro)|Intel.*Arc/i.test(s)||!c&&/Apple M[12]/i.test(s)?2:a<=4&&c?0:1}function M0(r,e,t,n,i){let s=N_(r,e,t),a=s,o=0,c=0,l=0,u=0,h=0,d=0,f=0,m=0,b=new Float64Array(1024),g=new Float32Array(1024),p=new Float32Array(1024);function v(w=performance.now()){f=m=u=d=0,l=w+2500,h=l+2e3}function x(){a=n.value==="Auto"?s:ih.findIndex(w=>w.name===n.value),o=0,c=performance.now(),v(c)}x();function _(w,S){if(n.value!=="Auto")return!1;if(document.hidden||S>250||S<=0)return v(w),!1;if(w<l)return!1;for(d=d?.92*d+.08*S:S;f&&w-b[m]>2e3;)m=(m+1)%1024,f--;f===1024&&(m=(m+1)%1024,f--);let A=(m+f++)%1024;if(g[A]=S,b[A]=w,d>=12.5&&(u=0),w<h)return!1;h=w+250;for(let M=0;M<f;M++)p[M]=g[(m+M)%1024];let T=p.subarray(0,f).sort()[Math.ceil(f*.95)-1];if(d>=12.5||T>=17?u=0:u||(u=w),(d>26||T>38)&&w-c>=2500)if(o<3)o++;else if(a)a--;else return!1;else if(u&&w-u>=6e3&&w-c>=6e3)if(a<s)a++;else if(o)o--;else return!1;else return!1;return c=w,f=m=u=d=0,l=w+500,h=l+2e3,!0}return{choose:x,reset:v,sample:_,get current(){return ih[a]},ratio(w,S){let A=ih[a],T=Math.sqrt(A.pixels/(w*S));return Math.min(devicePixelRatio,A.dpr,T,r.capabilities.maxTextureSize/Math.max(w,S))*y0[o]},display(w){i.hidden=n.value!=="Auto",i.textContent="Auto \u2192 "+ih[a].name+" \xB7 "+w.width+"\xD7"+w.height+(o?" \xB7 "+Math.round(y0[o]*100)+"%":"")}}}function Ia(r){r.traverse(e=>{e.name==="Television"||!e.isMesh||e.isSkinnedMesh||e.userData.kind||e.userData.action||e.userData.dynamic||e.morphTargetInfluences||!e.matrixAutoUpdate||(e.updateMatrix(),e.matrixAutoUpdate=!1)})}function S0(r,e){let t=[e],n=new r.Box3,i=new r.Vector3,s=[],a=[],o=new WeakMap;function c(u){if(u.userData.pickSphere)return u.userData.pickSphere;let h=o.get(u);h||(h=new r.Sphere,o.set(u,h));let d=u.isInstancedMesh?u:u.geometry;return d.boundingSphere||d.computeBoundingSphere(),h.copy(d.boundingSphere).applyMatrix4(u.matrixWorld)}function l(u){a.length=s.length=0;for(let h of t){n.makeEmpty();for(let d of h){let f=c(d);n.expandByPoint(i.copy(f.center).addScalar(f.radius+1e-4)),n.expandByPoint(i.copy(f.center).addScalar(-f.radius-1e-4))}if(!(n.isEmpty()||n.distanceToPoint(u.ray.origin)>u.far||!u.ray.intersectsBox(n)))for(let d of h){if(d.userData.action==="LegoBulldozer"&&(!d.visible||!d.parent.visible))continue;let f=d.userData.pickSphere??o.get(d),m=u.far+f.radius+1e-4;u.ray.origin.distanceToSquared(f.center)<=m*m&&u.ray.distanceSqToPoint(f.center)<=(f.radius+1e-4)**2&&a.push(d)}}return u.intersectObjects(a,!1,s)[0]}return{nearest:l,add(u){t.push(u)}}}function w0(r){let e=new r.Matrix4,t=new r.Matrix4,n=-1/0,i,s=!0;return{force(){s=!0},due(a,o,c,l=performance.now()){return!s&&i===o&&(l-n<50||!c&&e.equals(a.matrixWorld)&&t.equals(a.projectionMatrix))?!1:(s=!1,i=o,n=l,e.copy(a.matrixWorld),t.copy(a.projectionMatrix),!0)}}}function T0(r,e,t,n,i,s,a=!1){let o=(w,S,A,T)=>new r.Box3(new r.Vector3(w,-.1,S),new r.Vector3(A,3.1,T)),c=o(-.26,.68,.68,1.16),l=o(-.42,5.53,.6,6.23),u=o(-1.02,2.94,-.44,3.96),h=new r.Frustum,d=new r.Matrix4,f=[],m=new r.Box3().setFromObject(s,!0);function b(w,S){let A=e.get(w);return a&&A?.value===S&&A.velocity===0&&!A.passThrough}function g(w,S){let{x:A,y:T,z:M}=w.position;if(w.parent||!w.isPerspectiveCamera||!(T>.2&&T<2.75))return 7;let y=w.projectionMatrix.elements,R=w.near*Math.hypot(1,(1+Math.abs(y[8]))/y[0],(1+Math.abs(y[9]))/y[5]);if(!(R<.16))return 7;let L=A>=-.3&&A<=5.7&&M>=-3.8&&M<.68-R,N=A>-.44+R&&A<=.7&&M>1.16+R&&M<5.53-R,F=A>=-3.86&&A<=.72&&M>6.23+R&&M<=13.15,U=A>=-7.07&&A<-1.02-R&&M>=1.49&&M<=4.51;if(!(L||N||F||U))return 7;let k=S??h.setFromProjectionMatrix(d.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));if(L&&k.intersectsBox(m))return 7;if(L&&(b("HallwayDoor",1)||!k.intersectsBox(c)))return 0;let $=!b("StudyDoor",0)&&k.intersectsBox(l),B=!b("BedroomDoor",0)&&k.intersectsBox(u);return F&&!$?2:U&&!B?4:1|(F||$?2:0)|(U||B?4:0)}function p(w,S){if(!w)return;let A=e.get(S)?.mesh;for(;A&&A.parent!==w;)A=A.parent;if(!A){v(w);return}for(let T of w.children)T!==A&&v(T)}function v(w){w?.visible&&(f.push(w),w.visible=!1)}function x(w){w&1||(v(n),v(i)),w&2||p(t.study?.model,"StudyDoor"),w&4||p(t.bedroom?.model,"BedroomDoor")}function _(){for(;f.length;)f.pop().visible=!0}return{mask:g,apply:x,restore:_}}function A0(r,e,t){let n=[],i=[],s=[];for(let m of e.children){let b=m.name.slice(3),g=m.name==="LegoBulldozer"?"ZebraDoor01":/^Bay\d+$/.test(m.name)?"ZebraDoor"+b:/^Bay(Left|Right)$/.test(m.name)?"MediaDoor"+b:null;g&&n.push([m,t.get(g)])}for(let[m,b]of t){if(b.kind!=="drawer")continue;let g=b.mesh.getObjectByName("DrawerProp_"+m);g&&n.push([g,b])}for(let[m]of n)i.push(m);for(let m of r.children)m.userData.exterior&&i.push(m);let a,o,c,l;function u(m){a=m,o=t.get("WardrobeLeft"),c=t.get("WardrobeCenter"),l=t.get("WardrobeRight"),i.push(m)}function h(){for(let m=0;m<n.length;m++)n[m][0].visible=n[m][1].value>.005;a&&(a.visible=o.value>.005||c.value>.005||l.value>.005)}function d(){for(let m of i)m.visible&&(s.push(m),m.visible=!1)}function f(){for(;s.length;)s.pop().visible=!0}return{register:u,update:h,hide:d,restore:f}}function E0(r,e){return class extends r{setSize(n,i){let s=this.scale??1;s===1?super.setSize(n,i):super.setSize(Math.ceil(n*s),Math.ceil(i*s))}_overrideVisibility(){this.skip??=n=>{(n.userData.exterior||n.isPoints||n.isLine||n.isLine2||n.name==="Sky"||n.isMesh&&(n.material.transparent||!n.material.depthWrite||!n.geometry.hasAttribute("normal")))&&(this._visibilityCache.push(n),n.visible=!1)},e.traverseVisible(this.skip)}}}function Zf(r){let e=r.sun.shadow;if(e.autoUpdate||e.needsUpdate||!e.map)return!0;for(let{l:t}of r.fixtures.points)if(t.shadow.autoUpdate||t.shadow.needsUpdate)return!0;return!1}function R0(r,e,t,n,i){let s=-1/0,a=0;function o(g){a=g.hz,r.configureTV(g),m()}let c=!0,l=0,u=0,h=[];function d(g){h[l]!==g&&!(typeof g=="number"&&Math.abs(h[l]-g)<8e-4)&&(h[l]=g,c=!0),l++}function f(g){for(let p=0;p<g.length;p++)d(g[p])}function m(){c=!0}function b(g,p,v,x){let _=performance.now();if(!a||_-s<1e3/a-.5)return!1;l=0,f(g.matrixWorld.elements),f(g.projectionMatrix.elements);let w=r.u;d(v.az),d(v.el),d(v.night),d(v.gold),d(v.reflect),d(v.lamps),d(v.sun),d(v.exposure),d(v.torch),d(v.beams),f(v.tint),f(v.gi),f(v.sky),d(x.gi),d(x.exposure),d(x.beams),d(x.dust),d(r.switches.tv),d(w.hallPower.value),d(w.power.value.x),d(w.power.value.y),d(w.power.value.z),v.torch&&(d(w.aim.value.x),d(w.aim.value.y),d(w.aim.value.z));for(let M in r.rooms){let y=r.rooms[M];d(y.model),f(y.u.lampGain.value)}for(let M of e.values())d(M.mesh),d(M.value),d(M.angle);if((u!==l||Zf(r))&&(c=!0),u=l,!c)return!1;s=_,t.hide(),i.apply(1);let S=n.shadowMap,A=S.autoUpdate,T=S.needsUpdate;S.autoUpdate=S.needsUpdate=!1;try{r.reflect(g,p)}finally{S.autoUpdate=A,S.needsUpdate=T,i.restore(),t.restore()}return c=!1,!0}return{draw:b,invalidate:m,configure:o}}var xn={};U_(xn,{ACESFilmicToneMapping:()=>Hl,AddEquation:()=>Wn,AddOperation:()=>hm,AdditiveAnimationBlendMode:()=>rf,AdditiveBlending:()=>fs,AgXToneMapping:()=>Po,AlphaFormat:()=>tf,AlwaysCompare:()=>Cm,AlwaysDepth:()=>kl,AlwaysStencilFunc:()=>jh,AmbientLight:()=>Sl,AnimationAction:()=>Ll,AnimationClip:()=>vi,AnimationLoader:()=>ud,AnimationMixer:()=>Ao,AnimationObjectGroup:()=>xd,AnimationUtils:()=>ld,ArcCurve:()=>jc,ArrayCamera:()=>Pl,ArrowHelper:()=>Gd,AttachedBindMode:()=>Xh,Audio:()=>Il,AudioAnalyser:()=>vd,AudioContext:()=>To,AudioListener:()=>gd,AudioLoader:()=>pd,AxesHelper:()=>Hd,BackSide:()=>pn,BasicDepthPacking:()=>_m,BasicShadowMap:()=>Bb,BatchedMesh:()=>Vc,Bone:()=>ss,BooleanKeyframeTrack:()=>Qi,Box2:()=>Cd,Box3:()=>xt,Box3Helper:()=>zd,BoxGeometry:()=>Yi,BoxHelper:()=>Bd,BufferAttribute:()=>it,BufferGeometry:()=>Ke,BufferGeometryLoader:()=>Cl,ByteType:()=>Zd,Cache:()=>Pi,Camera:()=>Ys,CameraHelper:()=>Od,CanvasTexture:()=>os,CapsuleGeometry:()=>Hc,CatmullRomCurve3:()=>Kc,CineonToneMapping:()=>pm,CircleGeometry:()=>Wc,ClampToEdgeWrapping:()=>In,Clock:()=>oa,Color:()=>_e,ColorKeyframeTrack:()=>Mo,ColorManagement:()=>st,CompressedArrayTexture:()=>ad,CompressedCubeTexture:()=>od,CompressedTexture:()=>ta,CompressedTextureLoader:()=>hd,ConeGeometry:()=>uo,ConstantAlphaFactor:()=>cm,ConstantColorFactor:()=>am,Controls:()=>qd,CubeCamera:()=>Uc,CubeReflectionMapping:()=>tr,CubeRefractionMapping:()=>Cr,CubeTexture:()=>rs,CubeTextureLoader:()=>dd,CubeUVReflectionMapping:()=>la,CubicBezierCurve:()=>ho,CubicBezierCurve3:()=>Yc,CubicInterpolant:()=>vl,CullFaceBack:()=>jd,CullFaceFront:()=>Jp,CullFaceFrontBack:()=>Ob,CullFaceNone:()=>Yp,Curve:()=>Xn,CurvePath:()=>Zc,CustomBlending:()=>ca,CustomToneMapping:()=>mm,CylinderGeometry:()=>ls,Cylindrical:()=>Ed,Data3DTexture:()=>js,DataArrayTexture:()=>yr,DataTexture:()=>jt,DataTextureLoader:()=>So,DataUtils:()=>Sr,DecrementStencilOp:()=>Jb,DecrementWrapStencilOp:()=>$b,DefaultLoadingManager:()=>Fm,DepthFormat:()=>Ws,DepthStencilFormat:()=>Dr,DepthTexture:()=>cs,DetachedBindMode:()=>bm,DirectionalLight:()=>Rr,DirectionalLightHelper:()=>kd,DiscreteInterpolant:()=>xl,DodecahedronGeometry:()=>qc,DoubleSide:()=>Pt,DstAlphaFactor:()=>Eo,DstColorFactor:()=>Ro,DynamicCopyUsage:()=>fv,DynamicDrawUsage:()=>ov,DynamicReadUsage:()=>uv,EdgesGeometry:()=>Xc,EllipseCurve:()=>na,EqualCompare:()=>Tm,EqualDepth:()=>Bl,EqualStencilFunc:()=>nv,EquirectangularReflectionMapping:()=>Io,EquirectangularRefractionMapping:()=>Do,Euler:()=>qn,EventDispatcher:()=>si,ExternalTexture:()=>lo,ExtrudeGeometry:()=>tl,FileLoader:()=>Nn,Float16BufferAttribute:()=>td,Float32BufferAttribute:()=>De,FloatType:()=>sn,Fog:()=>kc,FogExp2:()=>Fc,FramebufferTexture:()=>sd,FrontSide:()=>gi,Frustum:()=>Di,FrustumArray:()=>zc,GLBufferAttribute:()=>wd,GLSL1:()=>mv,GLSL3:()=>of,GreaterCompare:()=>Am,GreaterDepth:()=>Vl,GreaterEqualCompare:()=>Rm,GreaterEqualDepth:()=>zl,GreaterEqualStencilFunc:()=>av,GreaterStencilFunc:()=>rv,GridHelper:()=>Nd,Group:()=>ii,HalfFloatType:()=>Et,HemisphereLight:()=>yl,HemisphereLightHelper:()=>Ud,IcosahedronGeometry:()=>nl,ImageBitmapLoader:()=>wo,ImageLoader:()=>xi,ImageUtils:()=>Lc,IncrementStencilOp:()=>Yb,IncrementWrapStencilOp:()=>Zb,InstancedBufferAttribute:()=>bi,InstancedBufferGeometry:()=>Rl,InstancedInterleavedBuffer:()=>Sd,InstancedMesh:()=>wr,Int16BufferAttribute:()=>Qh,Int32BufferAttribute:()=>ed,Int8BufferAttribute:()=>Jh,IntType:()=>ql,InterleavedBuffer:()=>Ji,InterleavedBufferAttribute:()=>Ii,Interpolant:()=>$i,InterpolateDiscrete:()=>ns,InterpolateLinear:()=>is,InterpolateSmooth:()=>Rc,InterpolationSamplingMode:()=>vv,InterpolationSamplingType:()=>bv,InvertStencilOp:()=>Qb,KeepStencilOp:()=>Jr,KeyframeTrack:()=>Un,LOD:()=>Bc,LatheGeometry:()=>il,Layers:()=>Ks,LessCompare:()=>wm,LessDepth:()=>Ol,LessEqualCompare:()=>af,LessEqualDepth:()=>es,LessEqualStencilFunc:()=>iv,LessStencilFunc:()=>tv,Light:()=>Ni,LightProbe:()=>Al,Line:()=>ai,Line3:()=>Pd,LineBasicMaterial:()=>Qt,LineCurve:()=>fo,LineCurve3:()=>Jc,LineDashedMaterial:()=>bl,LineLoop:()=>ea,LineSegments:()=>Dn,LinearFilter:()=>vt,LinearInterpolant:()=>yo,LinearMipMapLinearFilter:()=>Hb,LinearMipMapNearestFilter:()=>Gb,LinearMipmapLinearFilter:()=>mn,LinearMipmapNearestFilter:()=>ms,LinearSRGBColorSpace:()=>$t,LinearToneMapping:()=>dm,LinearTransfer:()=>to,Loader:()=>an,LoaderUtils:()=>_i,LoadingManager:()=>us,LoopOnce:()=>Tu,LoopPingPong:()=>xm,LoopRepeat:()=>vm,MOUSE:()=>Fb,Material:()=>zt,MaterialLoader:()=>El,MathUtils:()=>Vt,Matrix2:()=>Rd,Matrix3:()=>et,Matrix4:()=>Oe,MaxEquation:()=>em,Mesh:()=>ft,MeshBasicMaterial:()=>Tt,MeshDepthMaterial:()=>xo,MeshDistanceMaterial:()=>_o,MeshLambertMaterial:()=>ml,MeshMatcapMaterial:()=>gl,MeshNormalMaterial:()=>aa,MeshPhongMaterial:()=>fl,MeshPhysicalMaterial:()=>fn,MeshStandardMaterial:()=>Ln,MeshToonMaterial:()=>pl,MinEquation:()=>Qp,MirroredRepeatWrapping:()=>ts,MixOperation:()=>um,MultiplyBlending:()=>Jd,MultiplyOperation:()=>Co,NearestFilter:()=>Ut,NearestMipMapLinearFilter:()=>Vb,NearestMipMapNearestFilter:()=>zb,NearestMipmapLinearFilter:()=>Pr,NearestMipmapNearestFilter:()=>Lo,NeutralToneMapping:()=>gm,NeverCompare:()=>Sm,NeverDepth:()=>Fl,NeverStencilFunc:()=>ev,NoBlending:()=>Kt,NoColorSpace:()=>ir,NoToneMapping:()=>yi,NormalAnimationBlendMode:()=>Au,NormalBlending:()=>Qr,NotEqualCompare:()=>Em,NotEqualDepth:()=>Gl,NotEqualStencilFunc:()=>sv,NumberKeyframeTrack:()=>oi,Object3D:()=>ot,ObjectLoader:()=>fd,ObjectSpaceNormalMap:()=>Mm,OctahedronGeometry:()=>vo,OneFactor:()=>Nl,OneMinusConstantAlphaFactor:()=>lm,OneMinusConstantColorFactor:()=>om,OneMinusDstAlphaFactor:()=>im,OneMinusDstColorFactor:()=>rm,OneMinusSrcAlphaFactor:()=>Hs,OneMinusSrcColorFactor:()=>nm,OrthographicCamera:()=>ki,PCFShadowMap:()=>Kd,PCFSoftShadowMap:()=>Ul,PMREMGenerator:()=>gs,Path:()=>ia,PerspectiveCamera:()=>At,Plane:()=>Gn,PlaneGeometry:()=>sa,PlaneHelper:()=>Vd,PointLight:()=>Fi,PointLightHelper:()=>Ld,Points:()=>Tr,PointsMaterial:()=>as,PolarGridHelper:()=>Fd,PolyhedronGeometry:()=>Ar,PositionalAudio:()=>bd,PropertyBinding:()=>gt,PropertyMixer:()=>Dl,QuadraticBezierCurve:()=>po,QuadraticBezierCurve3:()=>mo,Quaternion:()=>Jt,QuaternionKeyframeTrack:()=>Li,QuaternionLinearInterpolant:()=>_l,RED_GREEN_RGTC2_Format:()=>Su,RED_RGTC1_Format:()=>yu,REVISION:()=>Kp,RGBADepthPacking:()=>ym,RGBAFormat:()=>dn,RGBAIntegerFormat:()=>Jl,RGBA_ASTC_10x10_Format:()=>mu,RGBA_ASTC_10x5_Format:()=>du,RGBA_ASTC_10x6_Format:()=>fu,RGBA_ASTC_10x8_Format:()=>pu,RGBA_ASTC_12x10_Format:()=>gu,RGBA_ASTC_12x12_Format:()=>bu,RGBA_ASTC_4x4_Format:()=>ru,RGBA_ASTC_5x4_Format:()=>su,RGBA_ASTC_5x5_Format:()=>au,RGBA_ASTC_6x5_Format:()=>ou,RGBA_ASTC_6x6_Format:()=>cu,RGBA_ASTC_8x5_Format:()=>lu,RGBA_ASTC_8x6_Format:()=>uu,RGBA_ASTC_8x8_Format:()=>hu,RGBA_BPTC_Format:()=>vu,RGBA_ETC2_EAC_Format:()=>iu,RGBA_PVRTC_2BPPV1_Format:()=>eu,RGBA_PVRTC_4BPPV1_Format:()=>Ql,RGBA_S3TC_DXT1_Format:()=>ko,RGBA_S3TC_DXT3_Format:()=>Oo,RGBA_S3TC_DXT5_Format:()=>Bo,RGBDepthPacking:()=>qb,RGBFormat:()=>nf,RGBIntegerFormat:()=>Wb,RGB_BPTC_SIGNED_Format:()=>xu,RGB_BPTC_UNSIGNED_Format:()=>_u,RGB_ETC1_Format:()=>tu,RGB_ETC2_Format:()=>nu,RGB_PVRTC_2BPPV1_Format:()=>$l,RGB_PVRTC_4BPPV1_Format:()=>Zl,RGB_S3TC_DXT1_Format:()=>Fo,RGDepthPacking:()=>Xb,RGFormat:()=>No,RGIntegerFormat:()=>Yl,RawShaderMaterial:()=>dl,Ray:()=>Mr,Raycaster:()=>ds,RectAreaLight:()=>wl,RedFormat:()=>Kl,RedIntegerFormat:()=>Uo,ReinhardToneMapping:()=>fm,RenderTarget:()=>so,RenderTarget3D:()=>_d,RepeatWrapping:()=>Zt,ReplaceStencilOp:()=>Kb,ReverseSubtractEquation:()=>$p,RingGeometry:()=>rl,SIGNED_RED_GREEN_RGTC2_Format:()=>wu,SIGNED_RED_RGTC1_Format:()=>Mu,SRGBColorSpace:()=>dt,SRGBTransfer:()=>yt,Scene:()=>Zs,ShaderChunk:()=>Qe,ShaderLib:()=>Bi,ShaderMaterial:()=>ht,ShadowMaterial:()=>hl,Shape:()=>Ki,ShapeGeometry:()=>sl,ShapePath:()=>Wd,ShapeUtils:()=>mi,ShortType:()=>$d,Skeleton:()=>Qs,SkeletonHelper:()=>Dd,SkinnedMesh:()=>$s,Source:()=>Ci,Sphere:()=>Lt,SphereGeometry:()=>Zi,Spherical:()=>Ad,SphericalHarmonics3:()=>Tl,SplineCurve:()=>go,SpotLight:()=>Er,SpotLightHelper:()=>Id,Sprite:()=>Oc,SpriteMaterial:()=>co,SrcAlphaFactor:()=>Dc,SrcAlphaSaturateFactor:()=>sm,SrcColorFactor:()=>tm,StaticCopyUsage:()=>dv,StaticDrawUsage:()=>no,StaticReadUsage:()=>lv,StereoCamera:()=>md,StreamCopyUsage:()=>pv,StreamDrawUsage:()=>cv,StreamReadUsage:()=>hv,StringKeyframeTrack:()=>er,SubtractEquation:()=>Zp,SubtractiveBlending:()=>Yd,TOUCH:()=>kb,TangentSpaceNormalMap:()=>Lr,TetrahedronGeometry:()=>al,Texture:()=>Nt,TextureLoader:()=>hs,TextureUtils:()=>Xd,Timer:()=>Td,TimestampQuery:()=>gv,TorusGeometry:()=>ol,TorusKnotGeometry:()=>cl,Triangle:()=>ni,TriangleFanDrawMode:()=>ha,TriangleStripDrawMode:()=>zo,TrianglesDrawMode:()=>sf,TubeGeometry:()=>ll,UVMapping:()=>Wl,Uint16BufferAttribute:()=>ao,Uint32BufferAttribute:()=>oo,Uint8BufferAttribute:()=>Zh,Uint8ClampedBufferAttribute:()=>$h,Uniform:()=>yd,UniformsGroup:()=>Md,UniformsLib:()=>Pe,UniformsUtils:()=>jn,UnsignedByteType:()=>An,UnsignedInt101111Type:()=>ef,UnsignedInt248Type:()=>Ir,UnsignedInt5999Type:()=>Qd,UnsignedIntType:()=>nr,UnsignedShort4444Type:()=>Xl,UnsignedShort5551Type:()=>jl,UnsignedShortType:()=>ua,VSMShadowMap:()=>Oi,Vector2:()=>ce,Vector3:()=>C,Vector4:()=>at,VectorKeyframeTrack:()=>Ui,VideoFrameTexture:()=>rd,VideoTexture:()=>Gc,WebGL3DRenderTarget:()=>Yh,WebGLArrayRenderTarget:()=>Kh,WebGLCoordinateSystem:()=>Hn,WebGLCubeRenderTarget:()=>Nc,WebGLRenderTarget:()=>wt,WebGLRenderer:()=>Ru,WebGLUtils:()=>ix,WebGPUCoordinateSystem:()=>qs,WebXRController:()=>Js,WireframeGeometry:()=>ul,WrapAroundEnding:()=>eo,ZeroCurvatureEnding:()=>Zr,ZeroFactor:()=>ps,ZeroSlopeEnding:()=>$r,ZeroStencilOp:()=>jb,createCanvasElement:()=>Dm});var Kp="180",Fb={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},kb={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yp=0,jd=1,Jp=2,Ob=3,Bb=0,Kd=1,Ul=2,Oi=3,gi=0,pn=1,Pt=2,Kt=0,Qr=1,fs=2,Yd=3,Jd=4,ca=5,Wn=100,Zp=101,$p=102,Qp=103,em=104,ps=200,Nl=201,tm=202,nm=203,Dc=204,Hs=205,Eo=206,im=207,Ro=208,rm=209,sm=210,am=211,om=212,cm=213,lm=214,Fl=0,kl=1,Ol=2,es=3,Bl=4,zl=5,Vl=6,Gl=7,Co=0,um=1,hm=2,yi=0,dm=1,fm=2,pm=3,Hl=4,mm=5,Po=6,gm=7,Xh="attached",bm="detached",Wl=300,tr=301,Cr=302,Io=303,Do=304,la=306,Zt=1e3,In=1001,ts=1002,Ut=1003,Lo=1004,zb=1004,Pr=1005,Vb=1005,vt=1006,ms=1007,Gb=1007,mn=1008,Hb=1008,An=1009,Zd=1010,$d=1011,ua=1012,ql=1013,nr=1014,sn=1015,Et=1016,Xl=1017,jl=1018,Ir=1020,Qd=35902,ef=35899,tf=1021,nf=1022,dn=1023,Ws=1026,Dr=1027,Kl=1028,Uo=1029,No=1030,Yl=1031,Wb=1032,Jl=1033,Fo=33776,ko=33777,Oo=33778,Bo=33779,Zl=35840,$l=35841,Ql=35842,eu=35843,tu=36196,nu=37492,iu=37496,ru=37808,su=37809,au=37810,ou=37811,cu=37812,lu=37813,uu=37814,hu=37815,du=37816,fu=37817,pu=37818,mu=37819,gu=37820,bu=37821,vu=36492,xu=36494,_u=36495,yu=36283,Mu=36284,Su=36285,wu=36286,Tu=2200,vm=2201,xm=2202,ns=2300,is=2301,Rc=2302,Zr=2400,$r=2401,eo=2402,Au=2500,rf=2501,sf=0,zo=1,ha=2,_m=3200,ym=3201,qb=3202,Xb=3203,Lr=0,Mm=1,ir="",dt="srgb",$t="srgb-linear",to="linear",yt="srgb",jb=0,Jr=7680,Kb=7681,Yb=7682,Jb=7683,Zb=34055,$b=34056,Qb=5386,ev=512,tv=513,nv=514,iv=515,rv=516,sv=517,av=518,jh=519,Sm=512,wm=513,Tm=514,af=515,Am=516,Em=517,Rm=518,Cm=519,no=35044,ov=35048,cv=35040,lv=35045,uv=35049,hv=35041,dv=35046,fv=35050,pv=35042,mv="100",of="300 es",Hn=2e3,qs=2001,gv={COMPUTE:"compute",RENDER:"render"},bv={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},vv={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],C0=1234567,Gs=Math.PI/180,Xs=180/Math.PI;function ri(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Ze(r,e,t){return Math.max(e,Math.min(t,r))}function Pm(r,e){return(r%e+e)%e}function k_(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function O_(r,e,t){return r!==e?(t-r)/(e-r):0}function Cc(r,e,t){return(1-t)*r+t*e}function B_(r,e,t,n){return Cc(r,e,1-Math.exp(-t*n))}function z_(r,e=1){return e-Math.abs(Pm(r,e*2)-e)}function V_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function G_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function H_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function W_(r,e){return r+Math.random()*(e-r)}function q_(r){return r*(.5-Math.random())}function X_(r){r!==void 0&&(C0=r);let e=C0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j_(r){return r*Gs}function K_(r){return r*Xs}function Y_(r){return(r&r-1)===0&&r!==0}function J_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Z_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $_(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*u,c*h,c*d,o*l);break;case"YZY":r.set(c*d,o*u,c*h,o*l);break;case"ZXZ":r.set(c*h,c*d,o*u,o*l);break;case"XZX":r.set(o*u,c*m,c*f,o*l);break;case"YXY":r.set(c*f,o*u,c*m,o*l);break;case"ZYZ":r.set(c*m,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function tt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Vt={DEG2RAD:Gs,RAD2DEG:Xs,generateUUID:ri,clamp:Ze,euclideanModulo:Pm,mapLinear:k_,inverseLerp:O_,lerp:Cc,damp:B_,pingpong:z_,smoothstep:V_,smootherstep:G_,randInt:H_,randFloat:W_,randFloatSpread:q_,seededRandom:X_,degToRad:j_,radToDeg:K_,isPowerOfTwo:Y_,ceilPowerOfTwo:J_,floorPowerOfTwo:Z_,setQuaternionFromProperEuler:$_,normalize:tt,denormalize:Pn},ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=s[a+0],f=s[a+1],m=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(h!==b||c!==d||l!==f||u!==m){let g=1-o,p=c*d+l*f+u*m+h*b,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),S=Math.atan2(w,p*v);g=Math.sin(g*S)/w,o=Math.sin(o*S)/w}let _=o*v;if(c=c*g+d*_,l=l*g+f*_,u=u*g+m*_,h=h*g+b*_,g===1-o){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-o*f,e[t+2]=l*m+u*f+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(s/2),d=c(n/2),f=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-s*c,this._y=i*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(P0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(P0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-s*i),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=i+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $f.copy(this).projectOnVector(e),this.sub($f)}reflect(e){return this.sub($f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$f=new C,P0=new Jt,et=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],b=i[0],g=i[3],p=i[6],v=i[1],x=i[4],_=i[7],w=i[2],S=i[5],A=i[8];return s[0]=a*b+o*v+c*w,s[3]=a*g+o*x+c*S,s[6]=a*p+o*_+c*A,s[1]=l*b+u*v+h*w,s[4]=l*g+u*x+h*S,s[7]=l*p+u*_+h*A,s[2]=d*b+f*v+m*w,s[5]=d*g+f*x+m*S,s[8]=d*p+f*_+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,f=l*s-a*c,m=t*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=h*b,e[1]=(i*l-u*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(u*t-i*c)*b,e[5]=(i*s-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qf.makeScale(e,t)),this}rotate(e){return this.premultiply(Qf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qf=new et;function Im(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var Q_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function $a(r,e){return new Q_[r](e)}function io(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Dm(){let r=io("canvas");return r.style.display="block",r}var I0={};function ro(r){r in I0||(I0[r]=!0,console.warn(r))}function xv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var D0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ey(){let r={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(i.r=Qa(i.r),i.g=Qa(i.g),i.b=Qa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ir?to:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[$t]:{primaries:e,whitePoint:n,transfer:to,toXYZ:D0,fromXYZ:L0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:D0,fromXYZ:L0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),r}var st=ey();function _r(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Da,Lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Da===void 0&&(Da=io("canvas")),Da.width=e.width,Da.height=e.height;let i=Da.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=_r(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_r(t[n]/255)*255):t[n]=_r(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ty=0,Ci=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ep(i[a].image)):s.push(ep(i[a]))}else s=ep(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ep(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Lc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ny=0,tp=new C,Nt=class r extends si{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=In,i=In,s=vt,a=mn,o=dn,c=An,l=r.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=ri(),this.name="",this.source=new Ci(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tp).x}get height(){return this.source.getSize(tp).y}get depth(){return this.source.getSize(tp).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zt:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zt:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Wl;Nt.DEFAULT_ANISOTROPY=1;var at=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(f+1)/2,w=(p+1)/2,S=(u+d)/4,A=(h+b)/4,T=(m+g)/4;return x>_&&x>w?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=S/n,s=A/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=S/i,s=T/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=A/s,i=T/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-b)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Nt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ci(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Kh=class extends wt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new yr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},js=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=class extends wt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new js(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},xt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(s,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rh.copy(n.boundingBox)),rh.applyMatrix4(e.matrixWorld),this.union(rh)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pc),sh.subVectors(this.max,pc),La.subVectors(e.a,pc),Ua.subVectors(e.b,pc),Na.subVectors(e.c,pc),Hr.subVectors(Ua,La),Wr.subVectors(Na,Ua),Cs.subVectors(La,Na);let t=[0,-Hr.z,Hr.y,0,-Wr.z,Wr.y,0,-Cs.z,Cs.y,Hr.z,0,-Hr.x,Wr.z,0,-Wr.x,Cs.z,0,-Cs.x,-Hr.y,Hr.x,0,-Wr.y,Wr.x,0,-Cs.y,Cs.x,0];return!np(t,La,Ua,Na,sh)||(t=[1,0,0,0,1,0,0,0,1],!np(t,La,Ua,Na,sh))?!1:(ah.crossVectors(Hr,Wr),t=[ah.x,ah.y,ah.z],np(t,La,Ua,Na,sh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new C,new C,new C,new C,new C,new C,new C,new C],Ai=new C,rh=new xt,La=new C,Ua=new C,Na=new C,Hr=new C,Wr=new C,Cs=new C,pc=new C,sh=new C,ah=new C,Ps=new C;function np(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ps.fromArray(r,s);let o=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var iy=new xt,mc=new C,ip=new C,Lt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):iy.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mc.subVectors(e,this.center);let t=mc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ip.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mc.copy(e.center).add(ip)),this.expandByPoint(mc.copy(e.center).sub(ip))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=new C,rp=new C,oh=new C,qr=new C,sp=new C,ch=new C,ap=new C,Mr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rp.copy(e).add(t).multiplyScalar(.5),oh.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(rp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(oh),o=qr.dot(this.direction),c=-qr.dot(oh),l=qr.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*c-o,d=a*o-c,m=s*u,h>=0)if(d>=-m)if(d<=m){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(rp).addScaledVector(oh,d),f}intersectSphere(e,t){pr.subVectors(e.center,this.origin);let n=pr.dot(this.direction),i=pr.dot(pr)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,n,i,s){sp.subVectors(t,e),ch.subVectors(n,e),ap.crossVectors(sp,ch);let a=this.direction.dot(ap),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qr.subVectors(this.origin,e);let c=o*this.direction.dot(ch.crossVectors(qr,ch));if(c<0)return null;let l=o*this.direction.dot(sp.cross(qr));if(l<0||c+l>a)return null;let u=-o*qr.dot(ap);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class r{constructor(e,t,n,i,s,a,o,c,l,u,h,d,f,m,b,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,u,h,d,f,m,b,g)}set(e,t,n,i,s,a,o,c,l,u,h,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Fa.setFromMatrixColumn(e,0).length(),s=1/Fa.setFromMatrixColumn(e,1).length(),a=1/Fa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,b=l*h;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,b=o*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ry,e,sy)}lookAt(e,t,n){let i=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Xr.crossVectors(n,ei),Xr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Xr.crossVectors(n,ei)),Xr.normalize(),lh.crossVectors(ei,Xr),i[0]=Xr.x,i[4]=lh.x,i[8]=ei.x,i[1]=Xr.y,i[5]=lh.y,i[9]=ei.y,i[2]=Xr.z,i[6]=lh.z,i[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],v=n[3],x=n[7],_=n[11],w=n[15],S=i[0],A=i[4],T=i[8],M=i[12],y=i[1],R=i[5],L=i[9],N=i[13],F=i[2],U=i[6],k=i[10],$=i[14],B=i[3],te=i[7],Q=i[11],ne=i[15];return s[0]=a*S+o*y+c*F+l*B,s[4]=a*A+o*R+c*U+l*te,s[8]=a*T+o*L+c*k+l*Q,s[12]=a*M+o*N+c*$+l*ne,s[1]=u*S+h*y+d*F+f*B,s[5]=u*A+h*R+d*U+f*te,s[9]=u*T+h*L+d*k+f*Q,s[13]=u*M+h*N+d*$+f*ne,s[2]=m*S+b*y+g*F+p*B,s[6]=m*A+b*R+g*U+p*te,s[10]=m*T+b*L+g*k+p*Q,s[14]=m*M+b*N+g*$+p*ne,s[3]=v*S+x*y+_*F+w*B,s[7]=v*A+x*R+_*U+w*te,s[11]=v*T+x*L+_*k+w*Q,s[15]=v*M+x*N+_*$+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+s*c*h-i*l*h-s*o*d+n*l*d+i*o*f-n*c*f)+b*(+t*c*f-t*l*d+s*a*d-i*a*f+i*l*u-s*c*u)+g*(+t*l*h-t*o*f-s*a*h+n*a*f+s*o*u-n*l*u)+p*(-i*o*u-t*c*h+t*o*d+i*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=h*g*l-b*d*l+b*c*f-o*g*f-h*c*p+o*d*p,x=m*d*l-u*g*l-m*c*f+a*g*f+u*c*p-a*d*p,_=u*b*l-m*h*l+m*o*f-a*b*f-u*o*p+a*h*p,w=m*h*c-u*b*c-m*o*d+a*b*d+u*o*g-a*h*g,S=t*v+n*x+i*_+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(b*d*s-h*g*s-b*i*f+n*g*f+h*i*p-n*d*p)*A,e[2]=(o*g*s-b*c*s+b*i*l-n*g*l-o*i*p+n*c*p)*A,e[3]=(h*c*s-o*d*s-h*i*l+n*d*l+o*i*f-n*c*f)*A,e[4]=x*A,e[5]=(u*g*s-m*d*s+m*i*f-t*g*f-u*i*p+t*d*p)*A,e[6]=(m*c*s-a*g*s-m*i*l+t*g*l+a*i*p-t*c*p)*A,e[7]=(a*d*s-u*c*s+u*i*l-t*d*l-a*i*f+t*c*f)*A,e[8]=_*A,e[9]=(m*h*s-u*b*s-m*n*f+t*b*f+u*n*p-t*h*p)*A,e[10]=(a*b*s-m*o*s+m*n*l-t*b*l-a*n*p+t*o*p)*A,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*f-t*o*f)*A,e[12]=w*A,e[13]=(u*b*i-m*h*i+m*n*d-t*b*d-u*n*g+t*h*g)*A,e[14]=(m*o*i-a*b*i-m*n*c+t*b*c+a*n*g-t*o*g)*A,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,f=s*u,m=s*h,b=a*u,g=a*h,p=o*h,v=c*l,x=c*u,_=c*h,w=n.x,S=n.y,A=n.z;return i[0]=(1-(b+p))*w,i[1]=(f+_)*w,i[2]=(m-x)*w,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+p))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+x)*A,i[9]=(g-v)*A,i[10]=(1-(d+b))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Fa.set(i[0],i[1],i[2]).length(),a=Fa.set(i[4],i[5],i[6]).length(),o=Fa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ei.copy(this);let l=1/s,u=1/a,h=1/o;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Hn,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,b;if(c)m=s/(a-s),b=a*s/(a-s);else if(o===Hn)m=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===qs)m=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Hn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,b;if(c)m=1/(a-s),b=a/(a-s);else if(o===Hn)m=-2/(a-s),b=-(a+s)/(a-s);else if(o===qs)m=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fa=new C,Ei=new Oe,ry=new C(0,0,0),sy=new C(1,1,1),Xr=new C,lh=new C,ei=new C,U0=new Oe,N0=new Jt,qn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return N0.setFromEuler(this),this.setFromQuaternion(N0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ay=0,F0=new C,ka=new Jt,mr=new Oe,uh=new C,gc=new C,oy=new C,cy=new Jt,k0=new C(1,0,0),O0=new C(0,1,0),B0=new C(0,0,1),z0={type:"added"},ly={type:"removed"},Oa={type:"childadded",child:null},op={type:"childremoved",child:null},ot=class r extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new qn,n=new Jt,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new et}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.multiply(ka),this}rotateOnWorldAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.premultiply(ka),this}rotateX(e){return this.rotateOnAxis(k0,e)}rotateY(e){return this.rotateOnAxis(O0,e)}rotateZ(e){return this.rotateOnAxis(B0,e)}translateOnAxis(e,t){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(k0,e)}translateY(e){return this.translateOnAxis(O0,e)}translateZ(e){return this.translateOnAxis(B0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uh.copy(e):uh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(gc,uh,this.up):mr.lookAt(uh,gc,this.up),this.quaternion.setFromRotationMatrix(mr),i&&(mr.extractRotation(i.matrixWorld),ka.setFromRotationMatrix(mr),this.quaternion.premultiply(ka.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z0),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ly),op.child=e,this.dispatchEvent(op),op.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z0),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,e,oy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,cy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ot.DEFAULT_UP=new C(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new C,gr=new C,cp=new C,br=new C,Ba=new C,za=new C,V0=new C,lp=new C,up=new C,hp=new C,dp=new at,fp=new at,pp=new at,ni=class r{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ri.subVectors(e,t),i.cross(Ri);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ri.subVectors(i,t),gr.subVectors(n,t),cp.subVectors(e,t);let a=Ri.dot(Ri),o=Ri.dot(gr),c=Ri.dot(cp),l=gr.dot(gr),u=gr.dot(cp),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,m=(a*u-o*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,br)===null?!1:br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,br)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,br.x),c.addScaledVector(a,br.y),c.addScaledVector(o,br.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return dp.setScalar(0),fp.setScalar(0),pp.setScalar(0),dp.fromBufferAttribute(e,t),fp.fromBufferAttribute(e,n),pp.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(dp,s.x),a.addScaledVector(fp,s.y),a.addScaledVector(pp,s.z),a}static isFrontFacing(e,t,n,i){return Ri.subVectors(n,t),gr.subVectors(e,t),Ri.cross(gr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Ri.cross(gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ba.subVectors(i,n),za.subVectors(s,n),lp.subVectors(e,n);let c=Ba.dot(lp),l=za.dot(lp);if(c<=0&&l<=0)return t.copy(n);up.subVectors(e,i);let u=Ba.dot(up),h=za.dot(up);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ba,a);hp.subVectors(e,s);let f=Ba.dot(hp),m=za.dot(hp);if(m>=0&&f<=m)return t.copy(s);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(za,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return V0.subVectors(s,i),o=(h-u)/(h-u+(f-m)),t.copy(i).addScaledVector(V0,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(Ba,a).addScaledVector(za,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_v={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},hh={h:0,s:0,l:0};function mp(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Pm(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=mp(a,s,e+1/3),this.g=mp(a,s,e),this.b=mp(a,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=_v[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return st.workingToColorSpace(wn.copy(this),e),Math.round(Ze(wn.r*255,0,255))*65536+Math.round(Ze(wn.g*255,0,255))*256+Math.round(Ze(wn.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(wn.copy(this),t);let n=wn.r,i=wn.g,s=wn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=dt){st.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,i=wn.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(hh);let n=Cc(jr.h,hh.h,t),i=Cc(jr.s,hh.s,t),s=Cc(jr.l,hh.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new _e;_e.NAMES=_v;var uy=0,zt=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Qr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Hs,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hs&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tt=class extends zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xr=hy();function hy(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Vn(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ze(r,-65504,65504),xr.floatView[0]=r;let e=xr.uint32View[0],t=e>>23&511;return xr.baseTable[t]+((e&8388607)>>xr.shiftTable[t])}function Ac(r){let e=r>>10;return xr.uint32View[0]=xr.mantissaTable[xr.offsetTable[e]+(r&1023)]+xr.exponentTable[e],xr.floatView[0]}var Sr=class{static toHalfFloat(e){return Vn(e)}static fromHalfFloat(e){return Ac(e)}},Yt=new C,dh=new ce,dy=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=no,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dh.fromBufferAttribute(this,t),dh.applyMatrix3(e),this.setXY(t,dh.x,dh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),s=tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==no&&(e.usage=this.usage),e}},Jh=class extends it{constructor(e,t,n){super(new Int8Array(e),t,n)}},Zh=class extends it{constructor(e,t,n){super(new Uint8Array(e),t,n)}},$h=class extends it{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Qh=class extends it{constructor(e,t,n){super(new Int16Array(e),t,n)}},ao=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ed=class extends it{constructor(e,t,n){super(new Int32Array(e),t,n)}},oo=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}},td=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ac(this.array[e*this.itemSize]);return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=Vn(t),this}getY(e){let t=Ac(this.array[e*this.itemSize+1]);return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=Vn(t),this}getZ(e){let t=Ac(this.array[e*this.itemSize+2]);return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=Vn(t),this}getW(e){let t=Ac(this.array[e*this.itemSize+3]);return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=Vn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=Vn(t),this.array[e+1]=Vn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=Vn(t),this.array[e+1]=Vn(n),this.array[e+2]=Vn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),s=tt(s,this.array)),this.array[e+0]=Vn(t),this.array[e+1]=Vn(n),this.array[e+2]=Vn(i),this.array[e+3]=Vn(s),this}},De=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},fy=0,pi=new Oe,gp=new ot,Va=new C,ti=new xt,bc=new xt,hn=new C,Ke=class r extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Im(e)?oo:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return gp.lookAt(e),gp.updateMatrix(),this.applyMatrix4(gp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Va).negate(),this.translate(Va.x,Va.y,Va.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];bc.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(ti.min,bc.min),ti.expandByPoint(hn),hn.addVectors(ti.max,bc.max),ti.expandByPoint(hn)):(ti.expandByPoint(bc.min),ti.expandByPoint(bc.max))}ti.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)hn.fromBufferAttribute(o,l),c&&(Va.fromBufferAttribute(e,l),hn.add(Va)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new C,c[T]=new C;let l=new C,u=new C,h=new C,d=new ce,f=new ce,m=new ce,b=new C,g=new C;function p(T,M,y){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,M),m.fromBufferAttribute(s,y),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(b.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),o[T].add(b),o[M].add(b),o[y].add(b),c[T].add(g),c[M].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,M=v.length;T<M;++T){let y=v[T],R=y.start,L=y.count;for(let N=R,F=R+L;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new C,_=new C,w=new C,S=new C;function A(T){w.fromBufferAttribute(i,T),S.copy(w);let M=o[T];x.copy(M),x.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(S,M);let R=_.dot(c[T])<0?-1:1;a.setXYZW(T,x.x,x.y,x.z,R)}for(let T=0,M=v.length;T<M;++T){let y=v[T],R=y.start,L=y.count;for(let N=R,F=R+L;N<F;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,s=new C,a=new C,o=new C,c=new C,l=new C,u=new C,h=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new it(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},G0=new Oe,Is=new Mr,fh=new Lt,H0=new C,ph=new C,mh=new C,gh=new C,bp=new C,bh=new C,W0=new C,vh=new C,ft=class extends ot{constructor(e=new Ke,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){bh.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(bp.fromBufferAttribute(h,e),a?bh.addScaledVector(bp,u):bh.addScaledVector(bp.sub(t),u))}t.add(bh)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fh.copy(n.boundingSphere),fh.applyMatrix4(s),Is.copy(e.ray).recast(e.near),!(fh.containsPoint(Is.origin)===!1&&(Is.intersectSphere(fh,H0)===null||Is.origin.distanceToSquared(H0)>(e.far-e.near)**2))&&(G0.copy(s).invert(),Is.copy(e.ray).applyMatrix4(G0),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,w=x;_<w;_+=3){let S=o.getX(_),A=o.getX(_+1),T=o.getX(_+2);i=xh(this,p,e,n,l,u,h,S,A,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);i=xh(this,a,e,n,l,u,h,v,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,w=x;_<w;_+=3){let S=_,A=_+1,T=_+2;i=xh(this,p,e,n,l,u,h,S,A,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=g,x=g+1,_=g+2;i=xh(this,a,e,n,l,u,h,v,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function py(r,e,t,n,i,s,a,o){let c;if(e.side===pn?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===gi,o),c===null)return null;vh.copy(o),vh.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(vh);return l<t.near||l>t.far?null:{distance:l,point:vh.clone(),object:r}}function xh(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,ph),r.getVertexPosition(c,mh),r.getVertexPosition(l,gh);let u=py(r,e,t,n,ph,mh,gh,W0);if(u){let h=new C;ni.getBarycoord(W0,ph,mh,gh,h),i&&(u.uv=ni.getInterpolatedAttribute(i,o,c,l,h,new ce)),s&&(u.uv1=ni.getInterpolatedAttribute(s,o,c,l,h,new ce)),a&&(u.normal=ni.getInterpolatedAttribute(a,o,c,l,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};ni.getNormal(ph,mh,gh,d.normal),u.face=d,u.barycoord=h}return u}var Yi=class r extends Ke{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2));function m(b,g,p,v,x,_,w,S,A,T,M){let y=_/A,R=w/T,L=_/2,N=w/2,F=S/2,U=A+1,k=T+1,$=0,B=0,te=new C;for(let Q=0;Q<k;Q++){let ne=Q*R-N;for(let me=0;me<U;me++){let Re=me*y-L;te[b]=Re*v,te[g]=ne*x,te[p]=F,l.push(te.x,te.y,te.z),te[b]=0,te[g]=0,te[p]=S>0?1:-1,u.push(te.x,te.y,te.z),h.push(me/A),h.push(1-Q/T),$+=1}}for(let Q=0;Q<T;Q++)for(let ne=0;ne<A;ne++){let me=d+ne+U*Q,Re=d+ne+U*(Q+1),X=d+(ne+1)+U*(Q+1),re=d+(ne+1)+U*Q;c.push(me,Re,re),c.push(Re,X,re),B+=6}o.addGroup(f,B,M),f+=B,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function da(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function En(r){let e={};for(let t=0;t<r.length;t++){let n=da(r[t]);for(let i in n)e[i]=n[i]}return e}function my(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Lm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var jn={clone:da,merge:En},gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,by=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gy,this.fragmentShader=by,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=my(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ys=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kr=new C,q0=new ce,X0=new ce,At=class extends Ys{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,t){return this.getViewBounds(e,q0,X0),t.subVectors(X0,q0)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ga=-90,Ha=1,Uc=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(Ga,Ha,e,t);i.layers=this.layers,this.add(i);let s=new At(Ga,Ha,e,t);s.layers=this.layers,this.add(s);let a=new At(Ga,Ha,e,t);a.layers=this.layers,this.add(a);let o=new At(Ga,Ha,e,t);o.layers=this.layers,this.add(o);let c=new At(Ga,Ha,e,t);c.layers=this.layers,this.add(c);let l=new At(Ga,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rs=class extends Nt{constructor(e=[],t=tr,n,i,s,a,o,c,l,u){super(e,t,n,i,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new rs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),s=new ht({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Kt});s.uniforms.tEquirect.value=t;let a=new ft(i,s),o=t.minFilter;return t.minFilter===mn&&(t.minFilter=vt),new Uc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ii=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},vy={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vy)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fc=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},kc=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=no,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new C,Ii=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),s=tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},co=class extends zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wa,vc=new C,qa=new C,Xa=new C,ja=new ce,xc=new ce,yv=new Oe,_h=new C,_c=new C,yh=new C,j0=new ce,vp=new ce,K0=new ce,Oc=class extends ot{constructor(e=new co){if(super(),this.isSprite=!0,this.type="Sprite",Wa===void 0){Wa=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ji(t,5);Wa.setIndex([0,1,2,0,2,3]),Wa.setAttribute("position",new Ii(n,3,0,!1)),Wa.setAttribute("uv",new Ii(n,2,3,!1))}this.geometry=Wa,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qa.setFromMatrixScale(this.matrixWorld),yv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qa.multiplyScalar(-Xa.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Mh(_h.set(-.5,-.5,0),Xa,a,qa,i,s),Mh(_c.set(.5,-.5,0),Xa,a,qa,i,s),Mh(yh.set(.5,.5,0),Xa,a,qa,i,s),j0.set(0,0),vp.set(1,0),K0.set(1,1);let o=e.ray.intersectTriangle(_h,_c,yh,!1,vc);if(o===null&&(Mh(_c.set(-.5,.5,0),Xa,a,qa,i,s),vp.set(0,1),o=e.ray.intersectTriangle(_h,yh,_c,!1,vc),o===null))return;let c=e.ray.origin.distanceTo(vc);c<e.near||c>e.far||t.push({distance:c,point:vc.clone(),uv:ni.getInterpolation(vc,_h,_c,yh,j0,vp,K0,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Mh(r,e,t,n,i,s){ja.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(xc.x=s*ja.x-i*ja.y,xc.y=i*ja.x+s*ja.y):xc.copy(ja),r.copy(e),r.x+=xc.x,r.y+=xc.y,r.applyMatrix4(yv)}var Sh=new C,Y0=new C,Bc=class extends ot{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Sh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Sh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Sh.setFromMatrixPosition(e.matrixWorld),Y0.setFromMatrixPosition(this.matrixWorld);let n=Sh.distanceTo(Y0)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},J0=new C,Z0=new at,$0=new at,xy=new C,Q0=new Oe,wh=new C,xp=new Lt,eb=new Oe,_p=new Mr,$s=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wh),this.boundingBox.expandByPoint(wh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wh),this.boundingSphere.expandByPoint(wh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xp.copy(this.boundingSphere),xp.applyMatrix4(i),e.ray.intersectsSphere(xp)!==!1&&(eb.copy(i).invert(),_p.copy(e.ray).applyMatrix4(eb),!(this.boundingBox!==null&&_p.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_p)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Z0.fromBufferAttribute(i.attributes.skinIndex,e),$0.fromBufferAttribute(i.attributes.skinWeight,e),J0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=$0.getComponent(s);if(a!==0){let o=Z0.getComponent(s);Q0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(xy.copy(J0).applyMatrix4(Q0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ss=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},jt=class extends Nt{constructor(e=null,t=1,n=1,i,s,a,o,c,l=Ut,u=Ut,h,d){super(null,a,o,c,l,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tb=new Oe,_y=new Oe,Qs=class r{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:_y;tb.multiplyMatrices(o,t[s]),tb.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jt(t,e,e,dn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ss),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},bi=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ka=new Oe,nb=new Oe,Th=[],ib=new xt,yy=new Oe,yc=new ft,Mc=new Lt,wr=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ka),ib.copy(e.boundingBox).applyMatrix4(Ka),this.boundingBox.union(ib)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ka),Mc.copy(e.boundingSphere).applyMatrix4(Ka),this.boundingSphere.union(Mc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yc.geometry=this.geometry,yc.material=this.material,yc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mc.copy(this.boundingSphere),Mc.applyMatrix4(n),e.ray.intersectsSphere(Mc)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ka),nb.multiplyMatrices(n,Ka),yc.matrixWorld=nb,yc.raycast(e,Th);for(let a=0,o=Th.length;a<o;a++){let c=Th[a];c.instanceId=s,c.object=this,t.push(c)}Th.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jt(new Float32Array(i*this.count),i,this.count,Kl,sn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yp=new C,My=new C,Sy=new et,Gn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yp.subVectors(n,t).cross(My.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yp),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sy.getNormalMatrix(e),i=this.coplanarPoint(yp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Lt,wy=new ce(.5,.5),Ah=new C,Di=class{constructor(e=new Gn,t=new Gn,n=new Gn,i=new Gn,s=new Gn,a=new Gn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],b=s[9],g=s[10],p=s[11],v=s[12],x=s[13],_=s[14],w=s[15];if(i[0].setComponents(l-a,f-u,p-m,w-v).normalize(),i[1].setComponents(l+a,f+u,p+m,w+v).normalize(),i[2].setComponents(l+o,f+h,p+b,w+x).normalize(),i[3].setComponents(l-o,f-h,p-b,w-x).normalize(),n)i[4].setComponents(c,d,g,_).normalize(),i[5].setComponents(l-c,f-d,p-g,w-_).normalize();else if(i[4].setComponents(l-c,f-d,p-g,w-_).normalize(),t===Hn)i[5].setComponents(l+c,f+d,p+g,w+_).normalize();else if(t===qs)i[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=wy.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ah.x=i.normal.x>0?e.max.x:e.min.x,Ah.y=i.normal.y>0?e.max.y:e.min.y,Ah.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ah)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xi=new Oe,ji=new Di,zc=class r{constructor(){this.coordinateSystem=Hn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,i.coordinateSystem,i.reversedDepth),ji.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,i.coordinateSystem,i.reversedDepth),ji.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,i.coordinateSystem,i.reversedDepth),ji.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,i.coordinateSystem,i.reversedDepth),ji.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Xi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,i.coordinateSystem,i.reversedDepth),ji.containsPoint(e))return!0}return!1}clone(){return new r}};function Mp(r,e){return r-e}function Ty(r,e){return r.z-e.z}function Ay(r,e){return e.z-r.z}var Fp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},zn=new Oe,Ey=new _e(1,1,1),rb=new Di,Ry=new zc,Eh=new xt,Ls=new Lt,Sc=new C,sb=new C,Cy=new C,Sp=new Fp,Tn=new ft,Rh=[];function Py(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function Us(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var Vc=class extends ft{constructor(e,t,n=t*2,i){super(new Ke,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new jt(t,e,e,dn,sn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new jt(t,e,e,Uo,nr);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new jt(t,e,e,dn,sn);n.colorSpace=st.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let a=e.getAttribute(s),{array:o,itemSize:c,normalized:l}=a,u=new o.constructor(n*c),h=new it(u,c,l);t.setAttribute(s,h)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new it(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,zn),this.getBoundingBoxAt(s,Eh).applyMatrix4(zn),e.union(Eh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,zn),this.getBoundingSphereAt(s,Ls).applyMatrix4(zn),e.union(Ls)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Mp),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;zn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let a=this._colorsTexture;return a&&(Ey.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Mp),c=this._availableGeometryIds.shift(),s[c]=i):(c=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),d=n.getAttribute(u);Py(h,d,c);let f=h.itemSize;for(let m=h.count,b=l;m<b;m++){let g=c+m;for(let p=0;p<f;p++)d.setComponent(g,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(i){let u=o.indexStart,h=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)s.setX(u+d,c+a.getX(d));for(let d=a.count,f=h;d<f;d++)s.setX(u+d,c);s.needsUpdate=!0,s.addUpdateRange(u,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){let c=i[a],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:d}=l,f=s.index,m=f.array,b=e-h;for(let g=u;g<u+d;g++)m[g]=m[g]+b;f.array.copyWithin(t,u,u+d),f.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=l,d=s.attributes;for(let f in d){let m=d[f],{array:b,itemSize:g}=m;b.copyWithin(e*g,u*g,(u+h)*g),m.addUpdateRange(e*g,h*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new xt,a=n.index,o=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let u=c;a&&(u=a.getX(u)),s.expandByPoint(Sc.fromBufferAttribute(o,u))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Lt;this.getBoundingBoxAt(e,Eh),Eh.getCenter(s.center);let a=n.index,o=n.attributes.position,c=0;for(let l=i.start,u=i.start+i.count;l<u;l++){let h=l;a&&(h=a.getX(h)),Sc.fromBufferAttribute(o,h),c=Math.max(c,s.center.distanceToSquared(Sc))}s.radius=Math.sqrt(c),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Mp);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);Us(this._multiDrawCounts,i),Us(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,c=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Us(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Us(o.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Us(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ke,this._initializeGeometry(s));let a=this.geometry;s.index&&Us(s.index.array,a.index.array);for(let o in s.attributes)Us(s.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;Tn.material=this.material,Tn.geometry.index=a.index,Tn.geometry.attributes=a.attributes,Tn.geometry.boundingBox===null&&(Tn.geometry.boundingBox=new xt),Tn.geometry.boundingSphere===null&&(Tn.geometry.boundingSphere=new Lt);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;let l=n[o].geometryIndex,u=i[l];Tn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,Tn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Tn.geometry.boundingBox),this.getBoundingSphereAt(l,Tn.geometry.boundingSphere),Tn.raycast(e,Rh);for(let h=0,d=Rh.length;h<d;h++){let f=Rh[h];f.object=this,f.batchId=o,t.push(f)}Rh.length=0}Tn.material=null,Tn.geometry.index=null,Tn.geometry.attributes={},Tn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data,b=n.isArrayCamera?Ry:rb;d&&!n.isArrayCamera&&(zn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),rb.setFromProjectionMatrix(zn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){zn.copy(this.matrixWorld).invert(),Sc.setFromMatrixPosition(n.matrixWorld).applyMatrix4(zn),sb.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(zn);for(let x=0,_=c.length;x<_;x++)if(c[x].visible&&c[x].active){let w=c[x].geometryIndex;this.getMatrixAt(x,zn),this.getBoundingSphereAt(w,Ls).applyMatrix4(zn);let S=!1;if(d&&(S=!b.intersectsSphere(Ls,n)),!S){let A=h[w],T=Cy.subVectors(Ls.center,Sc).dot(sb);Sp.push(A.start,A.count,T,x)}}let p=Sp.list,v=this.customSort;v===null?p.sort(s.transparent?Ay:Ty):v.call(this,p,n);for(let x=0,_=p.length;x<_;x++){let w=p[x];l[g]=w.start*o,u[g]=w.count,m[g]=w.index,g++}Sp.reset()}else for(let p=0,v=c.length;p<v;p++)if(c[p].visible&&c[p].active){let x=c[p].geometryIndex,_=!1;if(d&&(this.getMatrixAt(p,zn),this.getBoundingSphereAt(x,Ls).applyMatrix4(zn),_=!b.intersectsSphere(Ls,n)),!_){let w=h[x];l[g]=w.start*o,u[g]=w.count,m[g]=p,g++}}f.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}},Qt=class extends zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nd=new C,id=new C,ab=new Oe,wc=new Mr,Ch=new Lt,wp=new C,ob=new C,ai=class extends ot{constructor(e=new Ke,t=new Qt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)nd.fromBufferAttribute(t,i-1),id.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nd.distanceTo(id);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(i),Ch.radius+=s,e.ray.intersectsSphere(Ch)===!1)return;ab.copy(i).invert(),wc.copy(e.ray).applyMatrix4(ab);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=u.getX(b),v=u.getX(b+1),x=Ph(this,e,wc,c,p,v,b);x&&t.push(x)}if(this.isLineLoop){let b=u.getX(m-1),g=u.getX(f),p=Ph(this,e,wc,c,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=Ph(this,e,wc,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Ph(this,e,wc,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ph(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(nd.fromBufferAttribute(o,i),id.fromBufferAttribute(o,s),t.distanceSqToSegment(nd,id,wp,ob)>n)return;wp.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(wp);if(!(l<e.near||l>e.far))return{distance:l,point:ob.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var cb=new C,lb=new C,Dn=class extends ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)cb.fromBufferAttribute(t,i),lb.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cb.distanceTo(lb);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},as=class extends zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ub=new Oe,kp=new Mr,Ih=new Lt,Dh=new C,Tr=class extends ot{constructor(e=new Ke,t=new as){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ih.copy(n.boundingSphere),Ih.applyMatrix4(i),Ih.radius+=s,e.ray.intersectsSphere(Ih)===!1)return;ub.copy(i).invert(),kp.copy(e.ray).applyMatrix4(ub);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);Dh.fromBufferAttribute(h,g),hb(Dh,g,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,b=f;m<b;m++)Dh.fromBufferAttribute(h,m),hb(Dh,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function hb(r,e,t,n,i,s,a){let o=kp.distanceSqToPoint(r);if(o<t){let c=new C;kp.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Gc=class extends Nt{constructor(e,t,n,i,s=vt,a=vt,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},rd=class extends Gc{constructor(e,t,n,i,s,a,o,c){super({},e,t,n,i,s,a,o,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},sd=class extends Nt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ut,this.minFilter=Ut,this.generateMipmaps=!1,this.needsUpdate=!0}},ta=class extends Nt{constructor(e,t,n,i,s,a,o,c,l,u,h,d){super(null,a,o,c,l,u,i,s,h,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},ad=class extends ta{constructor(e,t,n,i,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=In,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},od=class extends ta{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,tr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},os=class extends Nt{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends Nt{constructor(e,t,n=nr,i,s,a,o=Ut,c=Ut,l,u=Ws,h=1){if(u!==Ws&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ci(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lo=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hc=class r extends Ke{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=n*2+s,b=i+1,g=new C,p=new C;for(let v=0;v<=m;v++){let x=0,_=0,w=0,S=0;if(v<=n){let M=v/n,y=M*Math.PI/2;_=-u-e*Math.cos(y),w=e*Math.sin(y),S=-e*Math.cos(y),x=M*h}else if(v<=n+s){let M=(v-n)/s;_=-u+M*t,w=e,S=0,x=h+M*d}else{let M=(v-n-s)/n,y=M*Math.PI/2;_=u+e*Math.sin(y),w=e*Math.cos(y),S=e*Math.sin(y),x=h+d+M*h}let A=Math.max(0,Math.min(1,x/f)),T=0;v===0?T=.5/i:v===m&&(T=-.5/i);for(let M=0;M<=i;M++){let y=M/i,R=y*Math.PI*2,L=Math.sin(R),N=Math.cos(R);p.x=-w*N,p.y=_,p.z=w*L,o.push(p.x,p.y,p.z),g.set(-w*N,S,w*L),g.normalize(),c.push(g.x,g.y,g.z),l.push(y+T,A)}if(v>0){let M=(v-1)*b;for(let y=0;y<i;y++){let R=M+y,L=M+y+1,N=v*b+y,F=v*b+y+1;a.push(R,L,N),a.push(L,F,N)}}}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wc=class r extends Ke{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new C,u=new ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class r extends Ke{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],m=0,b=[],g=n/2,p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function v(){let _=new C,w=new C,S=0,A=(t-e)/n;for(let T=0;T<=s;T++){let M=[],y=T/s,R=y*(t-e)+e;for(let L=0;L<=i;L++){let N=L/i,F=N*c+o,U=Math.sin(F),k=Math.cos(F);w.x=R*U,w.y=-y*n+g,w.z=R*k,h.push(w.x,w.y,w.z),_.set(U,A,k).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-y),M.push(m++)}b.push(M)}for(let T=0;T<i;T++)for(let M=0;M<s;M++){let y=b[M][T],R=b[M+1][T],L=b[M+1][T+1],N=b[M][T+1];(e>0||M!==0)&&(u.push(y,R,N),S+=3),(t>0||M!==s-1)&&(u.push(R,L,N),S+=3)}l.addGroup(p,S,0),p+=S}function x(_){let w=m,S=new ce,A=new C,T=0,M=_===!0?e:t,y=_===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let R=m;for(let L=0;L<=i;L++){let F=L/i*c+o,U=Math.cos(F),k=Math.sin(F);A.x=M*k,A.y=g*y,A.z=M*U,h.push(A.x,A.y,A.z),d.push(0,y,0),S.x=U*.5+.5,S.y=k*.5*y+.5,f.push(S.x,S.y),m++}for(let L=0;L<i;L++){let N=w+L,F=R+L;_===!0?u.push(F,F+1,N):u.push(F+1,F,N),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uo=class r extends ls{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ar=class r extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),l(n),u(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new C,_=new C,w=new C;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],_),f(t[S+2],w),c(x,_,w,v)}function c(v,x,_,w){let S=w+1,A=[];for(let T=0;T<=S;T++){A[T]=[];let M=v.clone().lerp(_,T/S),y=x.clone().lerp(_,T/S),R=S-T;for(let L=0;L<=R;L++)L===0&&T===S?A[T][L]=M:A[T][L]=M.clone().lerp(y,L/R)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let y=Math.floor(M/2);M%2===0?(d(A[T][y+1]),d(A[T+1][y]),d(A[T][y])):(d(A[T][y+1]),d(A[T+1][y+1]),d(A[T+1][y]))}}function l(v){let x=new C;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(v),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function u(){let v=new C;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];let _=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(_,1-w)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){let x=a[v+0],_=a[v+2],w=a[v+4],S=Math.max(x,_,w),A=Math.min(x,_,w);S>.9&&A<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,x){let _=v*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function m(){let v=new C,x=new C,_=new C,w=new C,S=new ce,A=new ce,T=new ce;for(let M=0,y=0;M<s.length;M+=9,y+=6){v.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),S.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),w.copy(v).add(x).add(_).divideScalar(3);let R=g(w);b(S,y+0,v,R),b(A,y+2,x,R),b(T,y+4,_,R)}}function b(v,x,_,w){w<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},qc=class r extends Ar{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Lh=new C,Uh=new C,Tp=new C,Nh=new ni,Xc=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Gs*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:b,b:g,c:p}=Nh;if(b.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Nh.getNormal(Tp),h[0]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){let x=(v+1)%3,_=h[v],w=h[x],S=Nh[u[v]],A=Nh[u[x]],T=`${_}_${w}`,M=`${w}_${_}`;M in d&&d[M]?(Tp.dot(d[M].normal)<=s&&(f.push(S.x,S.y,S.z),f.push(A.x,A.y,A.z)),d[M]=null):T in d||(d[T]={index0:l[v],index1:l[x],normal:Tp.clone()})}}for(let m in d)if(d[m]){let{index0:b,index1:g}=d[m];Lh.fromBufferAttribute(o,b),Uh.fromBufferAttribute(o,g),f.push(Lh.x,Lh.y,Lh.z),f.push(Uh.x,Uh.y,Uh.z)}this.setAttribute("position",new De(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);let u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new ce:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],s=[],a=[],o=new C,c=new Oe;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ze(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Ze(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},na=class extends Xn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jc=class extends na{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Um(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,h){let d=(a-s)/l-(o-s)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Fh=new C,Ap=new Um,Ep=new Um,Rp=new Um,Kc=class extends Xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%s]:(Fh.subVectors(i[0],i[1]).add(i[0]),l=Fh);let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Fh.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Fh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Ap.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,b,g),Ep.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,b,g),Rp.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,b,g)}else this.curveType==="catmullrom"&&(Ap.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Ep.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Rp.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Ap.calc(c),Ep.calc(c),Rp.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function db(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,c=r*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*r+t}function Iy(r,e){let t=1-r;return t*t*e}function Dy(r,e){return 2*(1-r)*r*e}function Ly(r,e){return r*r*e}function Pc(r,e,t,n){return Iy(r,e)+Dy(r,t)+Ly(r,n)}function Uy(r,e){let t=1-r;return t*t*t*e}function Ny(r,e){let t=1-r;return 3*t*t*r*e}function Fy(r,e){return 3*(1-r)*r*r*e}function ky(r,e){return r*r*r*e}function Ic(r,e,t,n,i){return Uy(r,e)+Ny(r,t)+Fy(r,n)+ky(r,i)}var ho=class extends Xn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ic(e,i.x,s.x,a.x,o.x),Ic(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Xn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ic(e,i.x,s.x,a.x,o.x),Ic(e,i.y,s.y,a.y,o.y),Ic(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Xn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends Xn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Xn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Pc(e,i.x,s.x,a.x),Pc(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Xn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Pc(e,i.x,s.x,a.x),Pc(e,i.y,s.y,a.y),Pc(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(db(o,c.x,l.x,u.x,h.x),db(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Kc,CubicBezierCurve:ho,CubicBezierCurve3:Yc,EllipseCurve:na,LineCurve:fo,LineCurve3:Jc,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),Zc=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new cd[i.type]().fromJSON(i))}return this}},ia=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new po(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new ho(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new na(e,t,n,i,s,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ki=class extends ia{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ia().fromJSON(i))}return this}};function Oy(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Mv(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Hy(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<i;d+=t){let f=r[d],m=r[d+1];f<o&&(o=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return $c(s,a,t,o,c,l,0),a}function Mv(r,e,t,n,i){let s;if(i===e1(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=fb(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=fb(a/n|0,r[a],r[a+1],s);return s&&bo(s,s.next)&&(el(s),s=s.next),s}function ra(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||Bt(t.prev,t,t.next)===0)){if(el(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $c(r,e,t,n,i,s,a){if(!r)return;!a&&s&&Ky(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?zy(r,n,i,s):By(r)){e.push(c.i,r.i,l.i),el(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=Vy(ra(r),e),$c(r,e,t,n,i,s,2)):a===2&&Gy(r,e,t,n,i,s):$c(ra(r),e,t,n,i,s,1);break}}}function By(r){let e=r.prev,t=r,n=r.next;if(Bt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(i,s,a),h=Math.min(o,c,l),d=Math.max(i,s,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Ec(i,o,s,c,a,l,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function zy(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Bt(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,u=i.y,h=s.y,d=a.y,f=Math.min(o,c,l),m=Math.min(u,h,d),b=Math.max(o,c,l),g=Math.max(u,h,d),p=Op(f,m,e,t,n),v=Op(b,g,e,t,n),x=r.prevZ,_=r.nextZ;for(;x&&x.z>=p&&_&&_.z<=v;){if(x.x>=f&&x.x<=b&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ec(o,u,c,h,l,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Ec(o,u,c,h,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=b&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ec(o,u,c,h,l,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Ec(o,u,c,h,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vy(r,e){let t=r;do{let n=t.prev,i=t.next.next;!bo(n,i)&&wv(n,t,t.next,i)&&Qc(n,i)&&Qc(i,n)&&(e.push(n.i,t.i,i.i),el(t),el(t.next),t=r=i),t=t.next}while(t!==r);return ra(t)}function Gy(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zy(a,o)){let c=Tv(a,o);a=ra(a,a.next),c=ra(c,c.next),$c(a,e,t,n,i,s,0),$c(c,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function Hy(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:r.length,l=Mv(r,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Jy(l))}i.sort(Wy);for(let s=0;s<i.length;s++)t=qy(i[s],t);return t}function Wy(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function qy(r,e){let t=Xy(r,e);if(!t)return e;let n=Tv(t,r);return ra(n,n.next),ra(t,t.next)}function Xy(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(bo(r,t))return t;do{if(bo(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Sv(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Qc(t,r)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&jy(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function jy(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function Ky(r,e,t,n){let i=r;do i.z===0&&(i.z=Op(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Yy(i)}function Yy(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Op(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Jy(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Sv(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Ec(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Sv(r,e,t,n,i,s,a,o)}function Zy(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!$y(r,e)&&(Qc(r,e)&&Qc(e,r)&&Qy(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||bo(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function bo(r,e){return r.x===e.x&&r.y===e.y}function wv(r,e,t,n){let i=Oh(Bt(r,e,t)),s=Oh(Bt(r,e,n)),a=Oh(Bt(t,n,r)),o=Oh(Bt(t,n,e));return!!(i!==s&&a!==o||i===0&&kh(r,t,e)||s===0&&kh(r,n,e)||a===0&&kh(t,r,n)||o===0&&kh(t,e,n))}function kh(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Oh(r){return r>0?1:r<0?-1:0}function $y(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&wv(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Qc(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function Qy(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Tv(r,e){let t=Bp(r.i,r.x,r.y),n=Bp(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function fb(r,e,t,n){let i=Bp(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function el(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Bp(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var zp=class{static triangulate(e,t,n=2){return Oy(e,t,n)}},mi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];pb(e),mb(n,e);let a=e.length;t.forEach(pb);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,mb(n,t[c]);let o=zp.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function pb(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mb(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var tl=class r extends Ke{constructor(e=new Ki([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:t1,x,_=!1,w,S,A,T;p&&(x=p.getSpacedPoints(u),_=!0,d=!1,w=p.computeFrenetFrames(u,!1),S=new C,A=new C,T=new C),d||(g=0,f=0,m=0,b=0);let M=o.extractPoints(l),y=M.shape,R=M.holes;if(!mi.isClockWise(y)){y=y.reverse();for(let q=0,H=R.length;q<H;q++){let W=R[q];mi.isClockWise(W)&&(R[q]=W.reverse())}}function N(q){let W=10000000000000001e-36,ee=q[0];for(let de=1;de<=q.length;de++){let fe=de%q.length,be=q[fe],Be=be.x-ee.x,We=be.y-ee.y,D=Be*Be+We*We,E=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(ee.x),Math.abs(ee.y)),Y=W*E*E;if(D<=Y){q.splice(fe,1),de--;continue}ee=be}}N(y),R.forEach(N);let F=R.length,U=y;for(let q=0;q<F;q++){let H=R[q];y=y.concat(H)}function k(q,H,W){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(H,W)}let $=y.length;function B(q,H,W){let ee,de,fe,be=q.x-H.x,Be=q.y-H.y,We=W.x-q.x,D=W.y-q.y,E=be*be+Be*Be,Y=be*D-Be*We;if(Math.abs(Y)>Number.EPSILON){let O=Math.sqrt(E),se=Math.sqrt(We*We+D*D),ie=H.x-Be/O,Ae=H.y+be/O,ge=W.x-D/se,Ce=W.y+We/se,Ie=((ge-ie)*D-(Ce-Ae)*We)/(be*D-Be*We);ee=ie+be*Ie-q.x,de=Ae+Be*Ie-q.y;let ve=ee*ee+de*de;if(ve<=2)return new ce(ee,de);fe=Math.sqrt(ve/2)}else{let O=!1;be>Number.EPSILON?We>Number.EPSILON&&(O=!0):be<-Number.EPSILON?We<-Number.EPSILON&&(O=!0):Math.sign(Be)===Math.sign(D)&&(O=!0),O?(ee=-Be,de=be,fe=Math.sqrt(E)):(ee=be,de=Be,fe=Math.sqrt(E/2))}return new ce(ee/fe,de/fe)}let te=[];for(let q=0,H=U.length,W=H-1,ee=q+1;q<H;q++,W++,ee++)W===H&&(W=0),ee===H&&(ee=0),te[q]=B(U[q],U[W],U[ee]);let Q=[],ne,me=te.concat();for(let q=0,H=F;q<H;q++){let W=R[q];ne=[];for(let ee=0,de=W.length,fe=de-1,be=ee+1;ee<de;ee++,fe++,be++)fe===de&&(fe=0),be===de&&(be=0),ne[ee]=B(W[ee],W[fe],W[be]);Q.push(ne),me=me.concat(ne)}let Re;if(g===0)Re=mi.triangulateShape(U,R);else{let q=[],H=[];for(let W=0;W<g;W++){let ee=W/g,de=f*Math.cos(ee*Math.PI/2),fe=m*Math.sin(ee*Math.PI/2)+b;for(let be=0,Be=U.length;be<Be;be++){let We=k(U[be],te[be],fe);le(We.x,We.y,-de),ee===0&&q.push(We)}for(let be=0,Be=F;be<Be;be++){let We=R[be];ne=Q[be];let D=[];for(let E=0,Y=We.length;E<Y;E++){let O=k(We[E],ne[E],fe);le(O.x,O.y,-de),ee===0&&D.push(O)}ee===0&&H.push(D)}}Re=mi.triangulateShape(q,H)}let X=Re.length,re=m+b;for(let q=0;q<$;q++){let H=d?k(y[q],me[q],re):y[q];_?(A.copy(w.normals[0]).multiplyScalar(H.x),S.copy(w.binormals[0]).multiplyScalar(H.y),T.copy(x[0]).add(A).add(S),le(T.x,T.y,T.z)):le(H.x,H.y,0)}for(let q=1;q<=u;q++)for(let H=0;H<$;H++){let W=d?k(y[H],me[H],re):y[H];_?(A.copy(w.normals[q]).multiplyScalar(W.x),S.copy(w.binormals[q]).multiplyScalar(W.y),T.copy(x[q]).add(A).add(S),le(T.x,T.y,T.z)):le(W.x,W.y,h/u*q)}for(let q=g-1;q>=0;q--){let H=q/g,W=f*Math.cos(H*Math.PI/2),ee=m*Math.sin(H*Math.PI/2)+b;for(let de=0,fe=U.length;de<fe;de++){let be=k(U[de],te[de],ee);le(be.x,be.y,h+W)}for(let de=0,fe=R.length;de<fe;de++){let be=R[de];ne=Q[de];for(let Be=0,We=be.length;Be<We;Be++){let D=k(be[Be],ne[Be],ee);_?le(D.x,D.y+x[u-1].y,x[u-1].x+W):le(D.x,D.y,h+W)}}}V(),z();function V(){let q=i.length/3;if(d){let H=0,W=$*H;for(let ee=0;ee<X;ee++){let de=Re[ee];ue(de[2]+W,de[1]+W,de[0]+W)}H=u+g*2,W=$*H;for(let ee=0;ee<X;ee++){let de=Re[ee];ue(de[0]+W,de[1]+W,de[2]+W)}}else{for(let H=0;H<X;H++){let W=Re[H];ue(W[2],W[1],W[0])}for(let H=0;H<X;H++){let W=Re[H];ue(W[0]+$*u,W[1]+$*u,W[2]+$*u)}}n.addGroup(q,i.length/3-q,0)}function z(){let q=i.length/3,H=0;J(U,H),H+=U.length;for(let W=0,ee=R.length;W<ee;W++){let de=R[W];J(de,H),H+=de.length}n.addGroup(q,i.length/3-q,1)}function J(q,H){let W=q.length;for(;--W>=0;){let ee=W,de=W-1;de<0&&(de=q.length-1);for(let fe=0,be=u+g*2;fe<be;fe++){let Be=$*fe,We=$*(fe+1),D=H+ee+Be,E=H+de+Be,Y=H+de+We,O=H+ee+We;he(D,E,Y,O)}}}function le(q,H,W){c.push(q),c.push(H),c.push(W)}function ue(q,H,W){K(q),K(H),K(W);let ee=i.length/3,de=v.generateTopUV(n,i,ee-3,ee-2,ee-1);P(de[0]),P(de[1]),P(de[2])}function he(q,H,W,ee){K(q),K(H),K(ee),K(H),K(W),K(ee);let de=i.length/3,fe=v.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);P(fe[0]),P(fe[1]),P(fe[3]),P(fe[1]),P(fe[2]),P(fe[3])}function K(q){i.push(c[q*3+0]),i.push(c[q*3+1]),i.push(c[q*3+2])}function P(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new cd[i.type]().fromJSON(i)),new r(n,e.options)}},t1={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ce(s,a),new ce(o,c),new ce(l,u)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],b=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ce(a,1-c),new ce(l,1-h),new ce(d,1-m),new ce(b,1-p)]:[new ce(o,1-c),new ce(u,1-h),new ce(f,1-m),new ce(g,1-p)]}};function n1(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nl=class r extends Ar{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},il=class r extends Ke{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ze(i,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],u=1/t,h=new C,d=new ce,f=new C,m=new C,b=new C,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(m)}for(let v=0;v<=t;v++){let x=n+v*u*i,_=Math.sin(x),w=Math.cos(x);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*_,h.y=e[S].y,h.z=e[S].x*w,a.push(h.x,h.y,h.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let A=c[3*S+0]*_,T=c[3*S+1],M=c[3*S+0]*w;l.push(A,T,M)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let _=x+v*e.length,w=_,S=_+e.length,A=_+e.length+1,T=_+1;s.push(w,S,T),s.push(A,T,S)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},vo=class r extends Ar{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},sa=class r extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<u;p++){let v=p*d-a;for(let x=0;x<l;x++){let _=x*h-s;m.push(_,-v,0),b.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let x=v+l*p,_=v+l*(p+1),w=v+1+l*(p+1),S=v+1+l*p;f.push(x,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},rl=class r extends Ke{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/i,f=new C,m=new ce;for(let b=0;b<=i;b++){for(let g=0;g<=n;g++){let p=s+g/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let b=0;b<i;b++){let g=b*(n+1);for(let p=0;p<n;p++){let v=p+g,x=v,_=v+n+1,w=v+n+2,S=v+1;o.push(x,_,S),o.push(_,w,S)}}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sl=class r extends Ke{constructor(e=new Ki([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2));function l(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;mi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];mi.isClockWise(v)===!0&&(m[g]=v.reverse())}let b=mi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];f=f.concat(v)}for(let g=0,p=f.length;g<p;g++){let v=f[g];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let g=0,p=b.length;g<p;g++){let v=b[g],x=v[0]+h,_=v[1]+h,w=v[2]+h;n.push(x,_,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return i1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}};function i1(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var Zi=class r extends Ke{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new C,d=new C,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let v=[],x=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(i+S*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(i+S*s)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),g.push(S+_,1-x),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let x=u[p][v+1],_=u[p][v],w=u[p+1][v],S=u[p+1][v+1];(p!==0||a>0)&&f.push(x,_,S),(p!==n-1||c<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},al=class r extends Ar{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ol=class r extends Ke{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],u=new C,h=new C,d=new C;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let b=m/i*s,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(b),h.y=(e+t*Math.cos(g))*Math.sin(b),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let b=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;a.push(b,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},cl=class r extends Ke{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],u=[],h=new C,d=new C,f=new C,m=new C,b=new C,g=new C,p=new C;for(let x=0;x<=n;++x){let _=x/n*s*Math.PI*2;v(_,s,a,e,f),v(_+.01,s,a,e,m),g.subVectors(m,f),p.addVectors(m,f),b.crossVectors(g,p),p.crossVectors(b,g),b.normalize(),p.normalize();for(let w=0;w<=i;++w){let S=w/i*Math.PI*2,A=-t*Math.cos(S),T=t*Math.sin(S);h.x=f.x+(A*p.x+T*b.x),h.y=f.y+(A*p.y+T*b.y),h.z=f.z+(A*p.z+T*b.z),c.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),u.push(x/n),u.push(w/i)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let w=(i+1)*(x-1)+(_-1),S=(i+1)*x+(_-1),A=(i+1)*x+_,T=(i+1)*(x-1)+_;o.push(w,S,T),o.push(S,A,T)}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(u,2));function v(x,_,w,S,A){let T=Math.cos(x),M=Math.sin(x),y=w/_*x,R=Math.cos(y);A.x=S*(2+R)*.5*T,A.y=S*(2+R)*M*.5,A.z=S*Math.sin(y)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ll=class r extends Ke{constructor(e=new mo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new ce,u=new C,h=[],d=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function b(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),v(),p()}function g(x){u=e.getPointAt(x/t,u);let _=a.normals[x],w=a.binormals[x];for(let S=0;S<=i;S++){let A=S/i*Math.PI*2,T=Math.sin(A),M=-Math.cos(A);c.x=M*_.x+T*w.x,c.y=M*_.y+T*w.y,c.z=M*_.z+T*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){let w=(i+1)*(x-1)+(_-1),S=(i+1)*x+(_-1),A=(i+1)*x+_,T=(i+1)*(x-1)+_;m.push(w,S,T),m.push(S,A,T)}}function v(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)l.x=x/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new cd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ul=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],d=h.start,f=h.count;for(let m=d,b=d+f;m<b;m+=3)for(let g=0;g<3;g++){let p=o.getX(m+g),v=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),s.fromBufferAttribute(a,v),gb(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let u=3*o+l,h=3*o+(l+1)%3;i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,h),gb(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function gb(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var bb=Object.freeze({__proto__:null,BoxGeometry:Yi,CapsuleGeometry:Hc,CircleGeometry:Wc,ConeGeometry:uo,CylinderGeometry:ls,DodecahedronGeometry:qc,EdgesGeometry:Xc,ExtrudeGeometry:tl,IcosahedronGeometry:nl,LatheGeometry:il,OctahedronGeometry:vo,PlaneGeometry:sa,PolyhedronGeometry:Ar,RingGeometry:rl,ShapeGeometry:sl,SphereGeometry:Zi,TetrahedronGeometry:al,TorusGeometry:ol,TorusKnotGeometry:cl,TubeGeometry:ll,WireframeGeometry:ul}),hl=class extends zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},dl=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},fl=class extends zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},aa=class extends zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ml=class extends zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gl=class extends zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _e(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends Qt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Vs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Av(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ev(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Vp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Nm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function r1(r,e,t,n,i=30){let s=r.clone();s.name=e;let a=[];for(let c=0;c<s.tracks.length;++c){let l=s.tracks[c],u=l.getValueSize(),h=[],d=[];for(let f=0;f<l.times.length;++f){let m=l.times[f]*i;if(!(m<t||m>=n)){h.push(l.times[f]);for(let b=0;b<u;++b)d.push(l.values[f*u+b])}}h.length!==0&&(l.times=Vs(h,l.times.constructor),l.values=Vs(d,l.values.constructor),a.push(l))}s.tracks=a;let o=1/0;for(let c=0;c<s.tracks.length;++c)o>s.tracks[c].times[0]&&(o=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*o);return s.resetDuration(),s}function s1(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let l=r.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===c});if(l===void 0)continue;let u=0,h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0,f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let m=o.times.length-1,b;if(s<=o.times[0]){let p=u,v=h-u;b=o.values.slice(p,v)}else if(s>=o.times[m]){let p=m*h+u,v=p+h-u;b=o.values.slice(p,v)}else{let p=o.createInterpolant(),v=u,x=h-u;p.evaluate(s),b=p.resultBuffer.slice(v,x)}c==="quaternion"&&new Jt().fromArray(b).normalize().conjugate().toArray(b);let g=l.times.length;for(let p=0;p<g;++p){let v=p*f+d;if(c==="quaternion")Jt.multiplyQuaternionsFlat(l.values,v,b,0,l.values,v);else{let x=f-d*2;for(let _=0;_<x;++_)l.values[v+_]-=b[_]}}}return r.blendMode=rf,r}var ld=class{static convertArray(e,t){return Vs(e,t)}static isTypedArray(e){return Av(e)}static getKeyframeOrder(e){return Ev(e)}static sortedArray(e,t,n){return Vp(e,t,n)}static flattenJSON(e,t,n,i){Nm(e,t,n,i)}static subclip(e,t,n,i,s=30){return r1(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return s1(e,t,n,i)}},$i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends $i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zr,endingEnd:Zr}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $r:s=e,o=2*t-n;break;case eo:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $r:a=e,c=2*n-t;break;case eo:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*b+.5*m,_=f*g-f*b;for(let w=0;w!==o;++w)s[w]=p*a[u+w]+v*a[l+w]+x*a[c+w]+_*a[h+w];return s}},yo=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*h+a[c+d]*u;return s}},xl=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Av(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Rc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let b=t[h+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=is;var Qi=class extends Un{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ns;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Mo.prototype.ValueTypeName="color";var oi=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};oi.prototype.ValueTypeName="number";var _l=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Jt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Li=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Un{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ns;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Ui.prototype.ValueTypeName="vector";var vi=class{constructor(e="",t=-1,n=[],i=Au){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(o1(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Un.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=Ev(c);c=Vp(c,1,u),l=Vp(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new oi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,b){if(f.length!==0){let g=[],p=[];Nm(f,g,p,m),g.length!==0&&b.push(new h(d,g,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)f[d[m].morphTargets[b]]=-1;for(let b in f){let g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){let x=d[m];g.push(x.time),p.push(x.morphTarget===b?1:0)}i.push(new oi(".morphTargetInfluence["+b+"]",g,p))}c=f.length*a}else{let f=".bones["+t[h].name+"]";n(Ui,f+".position",d,"pos",i),n(Li,f+".quaternion",d,"rot",i),n(Ui,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function a1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return Ui;case"color":return Mo;case"quaternion":return Li;case"bool":case"boolean":return Qi;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function o1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=a1(r.type);if(r.times===void 0){let t=[],n=[];Nm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Pi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},us=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fm=new us,an=class{constructor(e){this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};an.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr={},Gp=class extends Error{constructor(e,t){super(e),this.response=t}},Nn=class extends an{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Pi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(vr[e]!==void 0){vr[e].push({onLoad:t,onProgress:n,onError:i});return}vr[e]=[],vr[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=vr[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:_})=>{if(x)p.close();else{b+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let S=0,A=u.length;S<A;S++){let T=u[S];T.onProgress&&T.onProgress(w)}p.enqueue(_),v()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Gp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Pi.add(`file:${e}`,l);let u=vr[e];delete vr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=vr[e];if(u===void 0)throw this.manager.itemError(e),l;delete vr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ud=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Nn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=vi.parse(e[n]);t.push(i)}return t}},hd=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=[],o=new ta,c=new Nn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(s.withCredentials);let l=0;function u(h){c.load(e[h],function(d){let f=s.parse(d,!0);a[h]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},l+=1,l===6&&(f.mipmapCount===1&&(o.minFilter=vt),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let h=0,d=e.length;h<d;++h)u(h);else c.load(e,function(h){let d=s.parse(h,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let m=0;m<f;m++){a[m]={mipmaps:[]};for(let b=0;b<d.mipmapCount;b++)a[m].mipmaps.push(d.mipmaps[m*d.mipmapCount+b]),a[m].format=d.format,a[m].width=d.width,a[m].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=vt),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Ya=new WeakMap,xi=class extends an{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Ya.get(a);h===void 0&&(h=[],Ya.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=io("img");function c(){u(),t&&t(this);let h=Ya.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ya.delete(this),s.manager.itemEnd(e)}function l(h){u(),i&&i(h),Pi.remove(`image:${e}`);let d=Ya.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Ya.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},dd=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=new rs;s.colorSpace=dt;let a=new xi(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function c(l){a.load(e[l],function(u){s.images[l]=u,o++,o===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return s}},So=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new jt,o=new Nn(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:In,a.wrapT=l.wrapT!==void 0?l.wrapT:In,a.magFilter=l.magFilter!==void 0?l.magFilter:vt,a.minFilter=l.minFilter!==void 0?l.minFilter:vt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=mn),l.mipmapCount===1&&(a.minFilter=vt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,i),a}},hs=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=new Nt,a=new xi(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ni=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yl=class extends Ni{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cp=new Oe,vb=new C,xb=new C,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vb.setFromMatrixPosition(e.matrixWorld),t.position.copy(vb),xb.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xb),t.updateMatrixWorld(),Cp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cp,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hp=class extends Ml{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Er=class extends Ni{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_b=new Oe,Tc=new C,Pp=new C,Wp=class extends Ml{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Tc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tc),Pp.copy(n.position),Pp.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pp),n.updateMatrixWorld(),i.makeTranslation(-Tc.x,-Tc.y,-Tc.z),_b.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_b,n.coordinateSystem,n.reversedDepth)}},Fi=class extends Ni{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ki=class extends Ys{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qp=class extends Ml{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Ni{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sl=class extends Ni{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},wl=class extends Ni{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Tl=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new C)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*s)),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],1.092548*(n*s)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*s),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],2*.429043*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Al=class extends Ni{constructor(e=new Tl,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},El=class r extends an{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,a=new Nn(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let a=e.uniforms[s];switch(i.uniforms[s]={},a.type){case"t":i.uniforms[s].value=n(a.value);break;case"c":i.uniforms[s].value=new _e().setHex(a.value);break;case"v2":i.uniforms[s].value=new ce().fromArray(a.value);break;case"v3":i.uniforms[s].value=new C().fromArray(a.value);break;case"v4":i.uniforms[s].value=new at().fromArray(a.value);break;case"m3":i.uniforms[s].value=new et().fromArray(a.value);break;case"m4":i.uniforms[s].value=new Oe().fromArray(a.value);break;default:i.uniforms[s].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new ce().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:hl,SpriteMaterial:co,RawShaderMaterial:dl,ShaderMaterial:ht,PointsMaterial:as,MeshPhysicalMaterial:fn,MeshStandardMaterial:Ln,MeshPhongMaterial:fl,MeshToonMaterial:pl,MeshNormalMaterial:aa,MeshLambertMaterial:ml,MeshDepthMaterial:xo,MeshDistanceMaterial:_o,MeshBasicMaterial:Tt,MeshMatcapMaterial:gl,LineDashedMaterial:bl,LineBasicMaterial:Qt,Material:zt};return new t[e]}},_i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rl=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cl=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Nn(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,m){if(t[m]!==void 0)return t[m];let g=f.interleavedBuffers[m],p=s(f,g.buffer),v=$a(g.type,p),x=new Ji(v,g.stride);return x.uuid=g.uuid,t[m]=x,x}function s(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let a=e.isInstancedBufferGeometry?new Rl:new Ke,o=e.data.index;if(o!==void 0){let f=$a(o.type,o.array);a.setIndex(new it(f,1))}let c=e.data.attributes;for(let f in c){let m=c[f],b;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);b=new Ii(g,m.itemSize,m.offset,m.normalized)}else{let g=$a(m.type,m.array),p=m.isInstancedBufferAttribute?bi:it;b=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(b.name=m.name),m.usage!==void 0&&b.setUsage(m.usage),a.setAttribute(f,b)}let l=e.data.morphAttributes;if(l)for(let f in l){let m=l[f],b=[];for(let g=0,p=m.length;g<p;g++){let v=m[g],x;if(v.isInterleavedBufferAttribute){let _=i(e.data,v.data);x=new Ii(_,v.itemSize,v.offset,v.normalized)}else{let _=$a(v.type,v.array);x=new it(_,v.itemSize,v.normalized)}v.name!==void 0&&(x.name=v.name),b.push(x)}a.morphAttributes[f]=b}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let f=0,m=h.length;f!==m;++f){let b=h[f];a.addGroup(b.start,b.count,b.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new Lt().fromJSON(d)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},fd=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=this.path===""?_i.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Nn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+e+".",h.message);return}let u=l.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?_i.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new Nn(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let a=await s.loadAsync(e,t),o=JSON.parse(a),c=o.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(l)}),o=this.parseTextures(e.textures,a),c=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,s,c,o,n),u=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,u),this.bindLightTargets(l),t!==void 0){let h=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,i,o,a,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new Ki().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new Qs().fromJSON(e[s],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Cl;for(let s=0,a=e.length;s<a;s++){let o,c=e[s];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(c);break;default:c.type in bb?o=bb[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}o.uuid=c.uuid,c.name!==void 0&&(o.name=c.name),c.userData!==void 0&&(o.userData=c.userData),n[c.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new El;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let c=e[a];n[c.uuid]===void 0&&(n[c.uuid]=s.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=vi.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function a(c){return n.manager.itemStart(c),s.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function o(c){if(typeof c=="string"){let l=c,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return a(u)}else return c.data?{data:$a(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new us(t);s=new xi(c),s.setCrossOrigin(this.crossOrigin);for(let l=0,u=e.length;l<u;l++){let h=e[l],d=h.url;if(Array.isArray(d)){let f=[];for(let m=0,b=d.length;m<b;m++){let g=d[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?f.push(p):f.push(new jt(p.data,p.width,p.height)))}i[h.uuid]=new Ci(f)}else{let f=o(h.url);i[h.uuid]=new Ci(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(a){if(typeof a=="string"){let o=a,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(c)}else return a.data?{data:$a(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new xi(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.url;if(Array.isArray(l)){let u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=await s(f);m!==null&&(m instanceof HTMLImageElement?u.push(m):u.push(new jt(m.data,m.width,m.height)))}n[c.uuid]=new Ci(u)}else{let u=await s(c.url);n[c.uuid]=new Ci(u)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let i={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let c=t[o.image],l=c.data,u;Array.isArray(l)?(u=new rs,l.length===6&&(u.needsUpdate=!0)):(l&&l.data?u=new jt:u=new Nt,l&&(u.needsUpdate=!0)),u.source=c,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=n(o.mapping,c1)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=n(o.wrap[0],yb),u.wrapT=n(o.wrap[1],yb)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=n(o.minFilter,Mb)),o.magFilter!==void 0&&(u.magFilter=n(o.magFilter,Mb)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.userData!==void 0&&(u.userData=o.userData),i[o.uuid]=u}return i}parseObject(e,t,n,i,s){let a;function o(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function c(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let m=0,b=d.length;m<b;m++){let g=d[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function l(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let u,h;switch(e.type){case"Scene":a=new Zs,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new _e(e.background):a.background=l(e.background)),e.environment!==void 0&&(a.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new kc(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Fc(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new At(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new ki(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Sl(e.color,e.intensity);break;case"DirectionalLight":a=new Rr(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Fi(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new wl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Er(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new yl(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Al().fromJSON(e);break;case"SkinnedMesh":u=o(e.geometry),h=c(e.material),a=new $s(u,h),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":u=o(e.geometry),h=c(e.material),a=new ft(u,h);break;case"InstancedMesh":u=o(e.geometry),h=c(e.material);let d=e.count,f=e.instanceMatrix,m=e.instanceColor;a=new wr(u,h,d),a.instanceMatrix=new bi(new Float32Array(f.array),16),m!==void 0&&(a.instanceColor=new bi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":u=o(e.geometry),h=c(e.material),a=new Vc(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),a.geometry=u,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(b=>{let g=null,p=null;return b.boundingBox!==void 0&&(g=new xt().fromJSON(b.boundingBox)),b.boundingSphere!==void 0&&(p=new Lt().fromJSON(b.boundingSphere)),{...b,boundingBox:g,boundingSphere:p}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=l(e.matricesTexture.uuid),a._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Lt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new xt().fromJSON(e.boundingBox));break;case"LOD":a=new Bc;break;case"Line":a=new ai(o(e.geometry),c(e.material));break;case"LineLoop":a=new ea(o(e.geometry),c(e.material));break;case"LineSegments":a=new Dn(o(e.geometry),c(e.material));break;case"PointCloud":case"Points":a=new Tr(o(e.geometry),c(e.material));break;case"Sprite":a=new Oc(c(e.material));break;case"Group":a=new ii;break;case"Bone":a=new ss;break;default:a=new ot}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],t,n,i,s))}if(e.animations!==void 0){let d=e.animations;for(let f=0;f<d.length;f++){let m=d[f];a.animations.push(s[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let d=e.levels;for(let f=0;f<d.length;f++){let m=d[f],b=a.getObjectByProperty("uuid",m.object);b!==void 0&&a.addLevel(b,m.distance,m.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new ot}})}},c1={UVMapping:Wl,CubeReflectionMapping:tr,CubeRefractionMapping:Cr,EquirectangularReflectionMapping:Io,EquirectangularRefractionMapping:Do,CubeUVReflectionMapping:la},yb={RepeatWrapping:Zt,ClampToEdgeWrapping:In,MirroredRepeatWrapping:ts},Mb={NearestFilter:Ut,NearestMipmapNearestFilter:Lo,NearestMipmapLinearFilter:Pr,LinearFilter:vt,LinearMipmapNearestFilter:ms,LinearMipmapLinearFilter:mn},Ip=new WeakMap,wo=class extends an{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Pi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(Ip.has(a)===!0)i&&i(Ip.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Pi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ip.set(c,l),Pi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bh,To=class{static getContext(){return Bh===void 0&&(Bh=new(window.AudioContext||window.webkitAudioContext)),Bh}static setContext(e){Bh=e}},pd=class extends an{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Nn(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{let l=c.slice(0);To.getContext().decodeAudioData(l,function(h){t(h)}).catch(o)}catch(l){o(l)}},n,i);function o(c){i?i(c):console.error(c),s.manager.itemError(e)}}},Sb=new Oe,wb=new Oe,Ns=new Oe,md=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new At,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new At,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Ns.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,a=t.near*Math.tan(Gs*t.fov*.5)/t.zoom,o,c;wb.elements[12]=-i,Sb.elements[12]=i,o=-a*t.aspect+s,c=a*t.aspect+s,Ns.elements[0]=2*t.near/(c-o),Ns.elements[8]=(c+o)/(c-o),this.cameraL.projectionMatrix.copy(Ns),o=-a*t.aspect-s,c=a*t.aspect-s,Ns.elements[0]=2*t.near/(c-o),Ns.elements[8]=(c+o)/(c-o),this.cameraR.projectionMatrix.copy(Ns)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(wb),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Sb)}},Pl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},oa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Fs=new C,Dp=new Jt,l1=new C,ks=new C,Os=new C,gd=class extends ot{constructor(){super(),this.type="AudioListener",this.context=To.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new oa}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Fs,Dp,l1),ks.set(0,0,-1).applyQuaternion(Dp),Os.set(0,1,0).applyQuaternion(Dp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Fs.x,n),t.positionY.linearRampToValueAtTime(Fs.y,n),t.positionZ.linearRampToValueAtTime(Fs.z,n),t.forwardX.linearRampToValueAtTime(ks.x,n),t.forwardY.linearRampToValueAtTime(ks.y,n),t.forwardZ.linearRampToValueAtTime(ks.z,n),t.upX.linearRampToValueAtTime(Os.x,n),t.upY.linearRampToValueAtTime(Os.y,n),t.upZ.linearRampToValueAtTime(Os.z,n)}else t.setPosition(Fs.x,Fs.y,Fs.z),t.setOrientation(ks.x,ks.y,ks.z,Os.x,Os.y,Os.z)}},Il=class extends ot{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Bs=new C,Tb=new Jt,u1=new C,zs=new C,bd=class extends Il{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Bs,Tb,u1),zs.set(0,0,1).applyQuaternion(Tb);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Bs.x,n),t.positionY.linearRampToValueAtTime(Bs.y,n),t.positionZ.linearRampToValueAtTime(Bs.z,n),t.orientationX.linearRampToValueAtTime(zs.x,n),t.orientationY.linearRampToValueAtTime(zs.y,n),t.orientationZ.linearRampToValueAtTime(zs.z,n)}else t.setPosition(Bs.x,Bs.y,Bs.z),t.setOrientation(zs.x,zs.y,zs.z)}},vd=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Dl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Jt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;Jt.multiplyQuaternionsFlat(e,a,e,t,e,n),Jt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},km="\\[\\]\\.:\\/",h1=new RegExp("["+km+"]","g"),Om="[^"+km+"]",d1="[^"+km.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",Om),p1=/(WCOD+)?/.source.replace("WCOD",d1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Om),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Om),b1=new RegExp("^"+f1+p1+m1+g1+"$"),v1=["material","materials","bones","map"],Xp=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(e){let t=b1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);v1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Xp;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xd=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ri(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length,o,c=e.length,l=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let d=arguments[u],f=d.uuid,m=t[f];if(m===void 0){m=c++,t[f]=m,e.push(d);for(let b=0,g=a;b!==g;++b)s[b].push(new gt(d,n[b],i[b]))}else if(m<l){o=e[m];let b=--l,g=e[b];t[g.uuid]=m,e[m]=g,t[f]=b,e[b]=d;for(let p=0,v=a;p!==v;++p){let x=s[p],_=x[b],w=x[m];x[m]=_,w===void 0&&(w=new gt(d,n[p],i[p])),x[b]=w}}else e[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let c=arguments[a],l=c.uuid,u=t[l];if(u!==void 0&&u>=s){let h=s++,d=e[h];t[d.uuid]=u,e[u]=d,t[l]=h,e[h]=c;for(let f=0,m=i;f!==m;++f){let b=n[f],g=b[h],p=b[u];b[u]=g,b[h]=p}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,c=arguments.length;o!==c;++o){let l=arguments[o],u=l.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<s){let d=--s,f=e[d],m=--a,b=e[m];t[f.uuid]=h,e[h]=f,t[b.uuid]=d,e[d]=b,e.pop();for(let g=0,p=i;g!==p;++g){let v=n[g],x=v[d],_=v[m];v[h]=x,v[d]=_,v.pop()}}else{let d=--a,f=e[d];d>0&&(t[f.uuid]=h),e[h]=f,e.pop();for(let m=0,b=i;m!==b;++m){let g=n[m];g[h]=g[d],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let a=this._paths,o=this._parsedPaths,c=this._objects,l=c.length,u=this.nCachedObjects_,h=new Array(l);i=s.length,n[e]=i,a.push(e),o.push(t),s.push(h);for(let d=u,f=c.length;d!==f;++d){let m=c[d];h[d]=new gt(m,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,c=a[o],l=e[o];t[l]=n,a[n]=c,a.pop(),s[n]=s[o],s.pop(),i[n]=i[o],i.pop()}}},Ll=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),c={endingStart:Zr,endingEnd:Zr};for(let l=0;l!==a;++l){let u=s[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=vm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case rf:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Au:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===xm;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===Tu){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=$r,i.endingEnd=$r):(e?i.endingStart=this.zeroSlopeAtStart?$r:Zr:i.endingStart=eo,t?i.endingEnd=this.zeroSlopeAtEnd?$r:Zr:i.endingEnd=eo)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},x1=new Float32Array(1),Ao=class extends si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==s;++h){let d=i[h],f=d.name,m=u[f];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;m=new Dl(gt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yo(new Float32Array(2),new Float32Array(2),1,x1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?vi.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Au),c!==void 0){let h=c.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new Ll(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,s),u}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?vi.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},_d=class extends so{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new js(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},yd=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},_1=0,Md=class extends si{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:_1++}),this.name="",this.usage=no,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}},Sd=class extends Ji{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},wd=class{constructor(e,t,n,i,s,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Ab=new Oe,ds=class{constructor(e,t,n=0,i=1/0){this.ray=new Mr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ab.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ab),this}intersectObject(e,t=!0,n=[]){return jp(e,this,n,t),n.sort(Eb),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)jp(e[i],this,n,t);return n.sort(Eb),n}};function Eb(r,e){return r.distance-e.distance}function jp(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)jp(s[a],e,t,!0)}}var Td=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=y1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function y1(){this._document.hidden===!1&&this.reset()}var Ad=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ed=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Rd=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},Rb=new ce,Cd=class{constructor(e=new ce(1/0,1/0),t=new ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rb.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rb).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cb=new C,zh=new C,Ja=new C,Za=new C,Lp=new C,M1=new C,S1=new C,Pd=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Cb.subVectors(e,this.start),zh.subVectors(this.end,this.start);let n=zh.dot(zh),s=zh.dot(Cb)/n;return t&&(s=Ze(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=M1,n=S1){let i=10000000000000001e-32,s,a,o=this.start,c=e.start,l=this.end,u=e.end;Ja.subVectors(l,o),Za.subVectors(u,c),Lp.subVectors(o,c);let h=Ja.dot(Ja),d=Za.dot(Za),f=Za.dot(Lp);if(h<=i&&d<=i)return t.copy(o),n.copy(c),t.sub(n),t.dot(t);if(h<=i)s=0,a=f/d,a=Ze(a,0,1);else{let m=Ja.dot(Lp);if(d<=i)a=0,s=Ze(-m/h,0,1);else{let b=Ja.dot(Za),g=h*d-b*b;g!==0?s=Ze((b*f-m*d)/g,0,1):s=0,a=(b*s+f)/d,a<0?(a=0,s=Ze(-m/h,0,1)):a>1&&(a=1,s=Ze((b-m)/h,0,1))}}return t.copy(o).add(Ja.multiplyScalar(s)),n.copy(c).add(Za.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Pb=new C,Id=class extends ot{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ke,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,c=32;a<c;a++,o++){let l=a/c*Math.PI*2,u=o/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new De(i,3));let s=new Qt({fog:!1,toneMapped:!1});this.cone=new Dn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Pb.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Pb),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Yr=new C,Vh=new Oe,Up=new Oe,Dd=class extends Dn{constructor(e){let t=Rv(e),n=new Ke,i=[],s=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new De(i,3)),n.setAttribute("color",new De(s,3));let a=new Qt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new _e(255),c=new _e(65280);this.setColors(o,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Up.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(Vh.multiplyMatrices(Up,o.matrixWorld),Yr.setFromMatrixPosition(Vh),i.setXYZ(a,Yr.x,Yr.y,Yr.z),Vh.multiplyMatrices(Up,o.parent.matrixWorld),Yr.setFromMatrixPosition(Vh),i.setXYZ(a+1,Yr.x,Yr.y,Yr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Rv(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...Rv(r.children[t]));return e}var Ld=class extends ft{constructor(e,t,n){let i=new Zi(t,4,2),s=new Tt({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},w1=new C,Ib=new _e,Db=new _e,Ud=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new vo(t);i.rotateY(Math.PI*.5),this.material=new Tt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),a=new Float32Array(s.count*3);i.setAttribute("color",new it(a,3)),this.add(new ft(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Ib.copy(this.light.color),Db.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Ib:Db;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(w1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Nd=class extends Dn{constructor(e=10,t=10,n=4473924,i=8947848){n=new _e(n),i=new _e(i);let s=t/2,a=e/t,o=e/2,c=[],l=[];for(let d=0,f=0,m=-o;d<=t;d++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);let b=d===s?n:i;b.toArray(l,f),f+=3,b.toArray(l,f),f+=3,b.toArray(l,f),f+=3,b.toArray(l,f),f+=3}let u=new Ke;u.setAttribute("position",new De(c,3)),u.setAttribute("color",new De(l,3));let h=new Qt({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Fd=class extends Dn{constructor(e=10,t=16,n=8,i=64,s=4473924,a=8947848){s=new _e(s),a=new _e(a);let o=[],c=[];if(t>1)for(let h=0;h<t;h++){let d=h/t*(Math.PI*2),f=Math.sin(d)*e,m=Math.cos(d)*e;o.push(0,0,0),o.push(f,0,m);let b=h&1?s:a;c.push(b.r,b.g,b.b),c.push(b.r,b.g,b.b)}for(let h=0;h<n;h++){let d=h&1?s:a,f=e-e/n*h;for(let m=0;m<i;m++){let b=m/i*(Math.PI*2),g=Math.sin(b)*f,p=Math.cos(b)*f;o.push(g,0,p),c.push(d.r,d.g,d.b),b=(m+1)/i*(Math.PI*2),g=Math.sin(b)*f,p=Math.cos(b)*f,o.push(g,0,p),c.push(d.r,d.g,d.b)}}let l=new Ke;l.setAttribute("position",new De(o,3)),l.setAttribute("color",new De(c,3));let u=new Qt({vertexColors:!0,toneMapped:!1});super(l,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Lb=new C,Gh=new C,Ub=new C,kd=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ke;i.setAttribute("position",new De([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new Qt({fog:!1,toneMapped:!1});this.lightPlane=new ai(i,s),this.add(this.lightPlane),i=new Ke,i.setAttribute("position",new De([0,0,0,0,0,1],3)),this.targetLine=new ai(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Lb.setFromMatrixPosition(this.light.matrixWorld),Gh.setFromMatrixPosition(this.light.target.matrixWorld),Ub.subVectors(Gh,Lb),this.lightPlane.lookAt(Gh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Gh),this.targetLine.scale.z=Ub.length()}},Hh=new C,Ht=new Ys,Od=class extends Dn{constructor(e){let t=new Ke,n=new Qt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,b){c(m),c(b)}function c(m){i.push(0,0,0),s.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}t.setAttribute("position",new De(i,3)),t.setAttribute("color",new De(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let l=new _e(16755200),u=new _e(16711680),h=new _e(43775),d=new _e(16777215),f=new _e(3355443);this.setColors(l,u,h,d,f)}setColors(e,t,n,i,s){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,s.r,s.g,s.b),o.setXYZ(41,s.r,s.g,s.b),o.setXYZ(42,s.r,s.g,s.b),o.setXYZ(43,s.r,s.g,s.b),o.setXYZ(44,s.r,s.g,s.b),o.setXYZ(45,s.r,s.g,s.b),o.setXYZ(46,s.r,s.g,s.b),o.setXYZ(47,s.r,s.g,s.b),o.setXYZ(48,s.r,s.g,s.b),o.setXYZ(49,s.r,s.g,s.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,a;if(Ht.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,a=0;else if(this.camera.coordinateSystem===Hn)s=-1,a=1;else if(this.camera.coordinateSystem===qs)s=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Xt("c",t,e,Ht,0,0,s),Xt("t",t,e,Ht,0,0,a),Xt("n1",t,e,Ht,-n,-i,s),Xt("n2",t,e,Ht,n,-i,s),Xt("n3",t,e,Ht,-n,i,s),Xt("n4",t,e,Ht,n,i,s),Xt("f1",t,e,Ht,-n,-i,a),Xt("f2",t,e,Ht,n,-i,a),Xt("f3",t,e,Ht,-n,i,a),Xt("f4",t,e,Ht,n,i,a),Xt("u1",t,e,Ht,n*.7,i*1.1,s),Xt("u2",t,e,Ht,-n*.7,i*1.1,s),Xt("u3",t,e,Ht,0,i*2,s),Xt("cf1",t,e,Ht,-n,0,a),Xt("cf2",t,e,Ht,n,0,a),Xt("cf3",t,e,Ht,0,-i,a),Xt("cf4",t,e,Ht,0,i,a),Xt("cn1",t,e,Ht,-n,0,s),Xt("cn2",t,e,Ht,n,0,s),Xt("cn3",t,e,Ht,0,-i,s),Xt("cn4",t,e,Ht,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Xt(r,e,t,n,i,s,a){Hh.set(i,s,a).unproject(n);let o=e[r];if(o!==void 0){let c=t.getAttribute("position");for(let l=0,u=o.length;l<u;l++)c.setXYZ(o[l],Hh.x,Hh.y,Hh.z)}}var Wh=new xt,Bd=class extends Dn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new Ke;s.setIndex(new it(n,1)),s.setAttribute("position",new it(i,3)),super(s,new Qt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Wh.setFromObject(this.object),Wh.isEmpty())return;let e=Wh.min,t=Wh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},zd=class extends Dn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Ke;s.setIndex(new it(n,1)),s.setAttribute("position",new De(i,3)),super(s,new Qt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Vd=class extends ai{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ke;a.setAttribute("position",new De(s,3)),a.computeBoundingSphere(),super(a,new Qt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Ke;c.setAttribute("position",new De(o,3)),c.computeBoundingSphere(),this.add(new ft(c,new Tt({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Nb=new C,qh,Np,Gd=class extends ot{constructor(e=new C(0,0,1),t=new C(0,0,0),n=1,i=16776960,s=n*.2,a=s*.2){super(),this.type="ArrowHelper",qh===void 0&&(qh=new Ke,qh.setAttribute("position",new De([0,0,0,0,1,0],3)),Np=new uo(.5,1,5,1),Np.translate(0,-.5,0)),this.position.copy(t),this.line=new ai(qh,new Qt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ft(Np,new Tt({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Nb.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Nb,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Hd=class extends Dn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ke;i.setAttribute("position",new De(t,3)),i.setAttribute("color",new De(n,3));let s=new Qt({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new _e,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Wd=class{constructor(){this.type="ShapePath",this.color=new _e,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ia,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let v=[];for(let x=0,_=p.length;x<_;x++){let w=p[x],S=new Ki;S.curves=w.curves,v.push(S)}return v}function n(p,v){let x=v.length,_=!1;for(let w=x-1,S=0;S<x;w=S++){let A=v[w],T=v[S],M=T.x-A.x,y=T.y-A.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(A=v[S],M=-M,T=v[w],y=-y),p.y<A.y||p.y>T.y)continue;if(p.y===A.y){if(p.x===A.x)return!0}else{let R=y*(p.x-A.x)-M*(p.y-A.y);if(R===0)return!0;if(R<0)continue;_=!_}}else{if(p.y!==A.y)continue;if(T.x<=p.x&&p.x<=A.x||A.x<=p.x&&p.x<=T.x)return!0}}return _}let i=mi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,c,l=[];if(s.length===1)return o=s[0],c=new Ki,c.curves=o.curves,l.push(c),l;let u=!i(s[0].getPoints());u=e?!u:u;let h=[],d=[],f=[],m=0,b;d[m]=void 0,f[m]=[];for(let p=0,v=s.length;p<v;p++)o=s[p],b=o.getPoints(),a=i(b),a=e?!a:a,a?(!u&&d[m]&&m++,d[m]={s:new Ki,p:b},d[m].s.curves=o.curves,u&&m++,f[m]=[]):f[m].push({h:o,p:b[0]});if(!d[0])return t(s);if(d.length>1){let p=!1,v=0;for(let x=0,_=d.length;x<_;x++)h[x]=[];for(let x=0,_=d.length;x<_;x++){let w=f[x];for(let S=0;S<w.length;S++){let A=w[S],T=!0;for(let M=0;M<d.length;M++)n(A.p,d[M].p)&&(x!==M&&v++,T?(T=!1,h[M].push(A)):p=!0);T&&h[x].push(A)}}v>0&&p===!1&&(f=h)}let g;for(let p=0,v=d.length;p<v;p++){c=d[p].s,l.push(c),g=f[p];for(let x=0,_=g.length;x<_;x++)c.holes.push(g[x].h)}return l}},qd=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function T1(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function A1(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function E1(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function cf(r,e,t,n){let i=R1(n);switch(t){case tf:return r*e;case Kl:return r*e/i.components*i.byteLength;case Uo:return r*e/i.components*i.byteLength;case No:return r*e*2/i.components*i.byteLength;case Yl:return r*e*2/i.components*i.byteLength;case nf:return r*e*3/i.components*i.byteLength;case dn:return r*e*4/i.components*i.byteLength;case Jl:return r*e*4/i.components*i.byteLength;case Fo:case ko:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Bo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $l:case eu:return Math.max(r,16)*Math.max(e,8)/4;case Zl:case Ql:return Math.max(r,8)*Math.max(e,8)/2;case tu:case nu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case iu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case uu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case du:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case mu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case vu:case xu:case _u:return Math.ceil(r/4)*Math.ceil(e/4)*16;case yu:case Mu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Su:case wu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R1(r){switch(r){case An:case Zd:return{byteLength:1,components:1};case ua:case $d:case Et:return{byteLength:2,components:1};case Xl:case jl:return{byteLength:2,components:4};case nr:case ql:case sn:return{byteLength:4,components:1};case Qd:case ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}var Xd=class{static contain(e,t){return T1(e,t)}static cover(e,t){return A1(e,t)}static fill(e){return E1(e)}static getByteLength(e,t,n,i){return cf(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function $v(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function C1(r){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(r.bindBuffer(l,o),h.length===0)r.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],b=h[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let b=h[f];r.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,eM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tM=`vec3 transformedNormal = objectNormal;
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
#endif`,nM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aM="gl_FragColor = linearToOutputTexel( gl_FragColor );",oM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bM=`#ifdef USE_GRADIENTMAP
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
}`,vM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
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
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,SM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,EM=`PhysicalMaterial material;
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
#endif`,RM=`struct PhysicalMaterial {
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
}`,CM=`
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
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
#endif`,IM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BM=`#if defined( USE_POINTS_UV )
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
#endif`,zM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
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
#endif`,XM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$M=`#ifdef USE_NORMALMAP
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
#endif`,QM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pS=`float getShadowMask() {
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
}`,mS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,bS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,xS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PS=`uniform sampler2D t2D;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`#include <common>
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
}`,FS=`#if DEPTH_PACKING == 3200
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
}`,kS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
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
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VS=`uniform float scale;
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
}`,GS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,WS=`uniform vec3 diffuse;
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
}`,qS=`#define LAMBERT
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
}`,XS=`#define LAMBERT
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
}`,jS=`#define MATCAP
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
}`,KS=`#define MATCAP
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
}`,YS=`#define NORMAL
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
}`,JS=`#define NORMAL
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
}`,ZS=`#define PHONG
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
}`,$S=`#define PHONG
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
}`,QS=`#define STANDARD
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
}`,ew=`#define STANDARD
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
}`,tw=`#define TOON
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
}`,nw=`#define TOON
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
}`,iw=`uniform float size;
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
}`,rw=`uniform vec3 diffuse;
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
}`,sw=`#include <common>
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
}`,aw=`uniform vec3 color;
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
}`,ow=`uniform float rotation;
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
}`,cw=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:P1,alphahash_pars_fragment:I1,alphamap_fragment:D1,alphamap_pars_fragment:L1,alphatest_fragment:U1,alphatest_pars_fragment:N1,aomap_fragment:F1,aomap_pars_fragment:k1,batching_pars_vertex:O1,batching_vertex:B1,begin_vertex:z1,beginnormal_vertex:V1,bsdfs:G1,iridescence_fragment:H1,bumpmap_pars_fragment:W1,clipping_planes_fragment:q1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:j1,clipping_planes_vertex:K1,color_fragment:Y1,color_pars_fragment:J1,color_pars_vertex:Z1,color_vertex:$1,common:Q1,cube_uv_reflection_fragment:eM,defaultnormal_vertex:tM,displacementmap_pars_vertex:nM,displacementmap_vertex:iM,emissivemap_fragment:rM,emissivemap_pars_fragment:sM,colorspace_fragment:aM,colorspace_pars_fragment:oM,envmap_fragment:cM,envmap_common_pars_fragment:lM,envmap_pars_fragment:uM,envmap_pars_vertex:hM,envmap_physical_pars_fragment:MM,envmap_vertex:dM,fog_vertex:fM,fog_pars_vertex:pM,fog_fragment:mM,fog_pars_fragment:gM,gradientmap_pars_fragment:bM,lightmap_pars_fragment:vM,lights_lambert_fragment:xM,lights_lambert_pars_fragment:_M,lights_pars_begin:yM,lights_toon_fragment:SM,lights_toon_pars_fragment:wM,lights_phong_fragment:TM,lights_phong_pars_fragment:AM,lights_physical_fragment:EM,lights_physical_pars_fragment:RM,lights_fragment_begin:CM,lights_fragment_maps:PM,lights_fragment_end:IM,logdepthbuf_fragment:DM,logdepthbuf_pars_fragment:LM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:NM,map_fragment:FM,map_pars_fragment:kM,map_particle_fragment:OM,map_particle_pars_fragment:BM,metalnessmap_fragment:zM,metalnessmap_pars_fragment:VM,morphinstance_vertex:GM,morphcolor_vertex:HM,morphnormal_vertex:WM,morphtarget_pars_vertex:qM,morphtarget_vertex:XM,normal_fragment_begin:jM,normal_fragment_maps:KM,normal_pars_fragment:YM,normal_pars_vertex:JM,normal_vertex:ZM,normalmap_pars_fragment:$M,clearcoat_normal_fragment_begin:QM,clearcoat_normal_fragment_maps:eS,clearcoat_pars_fragment:tS,iridescence_pars_fragment:nS,opaque_fragment:iS,packing:rS,premultiplied_alpha_fragment:sS,project_vertex:aS,dithering_fragment:oS,dithering_pars_fragment:cS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:uS,shadowmap_pars_fragment:hS,shadowmap_pars_vertex:dS,shadowmap_vertex:fS,shadowmask_pars_fragment:pS,skinbase_vertex:mS,skinning_pars_vertex:gS,skinning_vertex:bS,skinnormal_vertex:vS,specularmap_fragment:xS,specularmap_pars_fragment:_S,tonemapping_fragment:yS,tonemapping_pars_fragment:MS,transmission_fragment:SS,transmission_pars_fragment:wS,uv_pars_fragment:TS,uv_pars_vertex:AS,uv_vertex:ES,worldpos_vertex:RS,background_vert:CS,background_frag:PS,backgroundCube_vert:IS,backgroundCube_frag:DS,cube_vert:LS,cube_frag:US,depth_vert:NS,depth_frag:FS,distanceRGBA_vert:kS,distanceRGBA_frag:OS,equirect_vert:BS,equirect_frag:zS,linedashed_vert:VS,linedashed_frag:GS,meshbasic_vert:HS,meshbasic_frag:WS,meshlambert_vert:qS,meshlambert_frag:XS,meshmatcap_vert:jS,meshmatcap_frag:KS,meshnormal_vert:YS,meshnormal_frag:JS,meshphong_vert:ZS,meshphong_frag:$S,meshphysical_vert:QS,meshphysical_frag:ew,meshtoon_vert:tw,meshtoon_frag:nw,points_vert:iw,points_frag:rw,shadow_vert:sw,shadow_frag:aw,sprite_vert:ow,sprite_frag:cw},Pe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Bi={basic:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:En([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:En([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:En([Pe.points,Pe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:En([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:En([Pe.common,Pe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:En([Pe.sprite,Pe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:En([Pe.common,Pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:En([Pe.lights,Pe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Bi.physical={uniforms:En([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var lf={r:0,b:0,g:0},fa=new qn,lw=new Oe;function uw(r,e,t,n,i,s,a){let o=new _e(0),c=s===!0?0:1,l,u,h=null,d=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function b(x){let _=!1,w=m(x);w===null?p(o,c):w&&w.isColor&&(p(w,1),_=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===la)?(u===void 0&&(u=new ft(new Yi(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:da(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),fa.copy(_.backgroundRotation),fa.x*=-1,fa.y*=-1,fa.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fa.y*=-1,fa.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lw.makeRotationFromEuler(fa)),u.material.toneMapped=st.getTransfer(w.colorSpace)!==yt,(h!==w||d!==w.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=r.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ft(new sa(2,2),new ht({name:"BackgroundMaterial",uniforms:da(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(w.colorSpace)!==yt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(lf,Lm(r)),n.buffers.color.setClear(lf.r,lf.g,lf.b,_,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:b,addToRenderList:g,dispose:v}}function hw(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(y,R,L,N,F){let U=!1,k=h(N,L,R);s!==k&&(s=k,l(s.object)),U=f(y,N,L,F),U&&m(y,N,L,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,_(y,R,L,N),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return r.createVertexArray()}function l(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function h(y,R,L){let N=L.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let U=F[R.id];U===void 0&&(U={},F[R.id]=U);let k=U[N];return k===void 0&&(k=d(c()),U[N]=k),k}function d(y){let R=[],L=[],N=[];for(let F=0;F<t;F++)R[F]=0,L[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,R,L,N){let F=s.attributes,U=R.attributes,k=0,$=L.getAttributes();for(let B in $)if($[B].location>=0){let Q=F[B],ne=U[B];if(ne===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;k++}return s.attributesNum!==k||s.index!==N}function m(y,R,L,N){let F={},U=R.attributes,k=0,$=L.getAttributes();for(let B in $)if($[B].location>=0){let Q=U[B];Q===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),F[B]=ne,k++}s.attributes=F,s.attributesNum=k,s.index=N}function b(){let y=s.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){let L=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;L[y]=1,N[y]===0&&(r.enableVertexAttribArray(y),N[y]=1),F[y]!==R&&(r.vertexAttribDivisor(y,R),F[y]=R)}function v(){let y=s.newAttributes,R=s.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==y[L]&&(r.disableVertexAttribArray(L),R[L]=0)}function x(y,R,L,N,F,U,k){k===!0?r.vertexAttribIPointer(y,R,L,F,U):r.vertexAttribPointer(y,R,L,N,F,U)}function _(y,R,L,N){b();let F=N.attributes,U=L.getAttributes(),k=R.defaultAttributeValues;for(let $ in U){let B=U[$];if(B.location>=0){let te=F[$];if(te===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let Q=te.normalized,ne=te.itemSize,me=e.get(te);if(me===void 0)continue;let Re=me.buffer,X=me.type,re=me.bytesPerElement,V=X===r.INT||X===r.UNSIGNED_INT||te.gpuType===ql;if(te.isInterleavedBufferAttribute){let z=te.data,J=z.stride,le=te.offset;if(z.isInstancedInterleavedBuffer){for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue,z.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ue=0;ue<B.locationSize;ue++)g(B.location+ue);r.bindBuffer(r.ARRAY_BUFFER,Re);for(let ue=0;ue<B.locationSize;ue++)x(B.location+ue,ne/B.locationSize,X,Q,J*re,(le+ne/B.locationSize*ue)*re,V)}else{if(te.isInstancedBufferAttribute){for(let z=0;z<B.locationSize;z++)p(B.location+z,te.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let z=0;z<B.locationSize;z++)g(B.location+z);r.bindBuffer(r.ARRAY_BUFFER,Re);for(let z=0;z<B.locationSize;z++)x(B.location+z,ne/B.locationSize,X,Q,ne*re,ne/B.locationSize*z*re,V)}}else if(k!==void 0){let Q=k[$];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(B.location,Q);break;case 3:r.vertexAttrib3fv(B.location,Q);break;case 4:r.vertexAttrib4fv(B.location,Q);break;default:r.vertexAttrib1fv(B.location,Q)}}}}v()}function w(){T();for(let y in n){let R=n[y];for(let L in R){let N=R[L];for(let F in N)u(N[F].object),delete N[F];delete R[L]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let L in R){let N=R[L];for(let F in N)u(N[F].object),delete N[F];delete R[L]}delete n[y.id]}function A(y){for(let R in n){let L=n[R];if(L[y.id]===void 0)continue;let N=L[y.id];for(let F in N)u(N[F].object),delete N[F];delete L[y.id]}}function T(){M(),a=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function dw(r,e,t){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(r.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let m=0;for(let b=0;b<h;b++)m+=u[b]*d[b];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function fw(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==dn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let T=A===Et&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==An&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==sn&&!T)}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:S}}function pw(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Gn,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,p=r.get(h);if(!i||m===null||m.length===0||s&&!g)s?u(null):l();else{let v=s?0:n,x=v*4,_=p.clippingState||null;c.value=_,_=u(m,d,x,f);for(let w=0;w!==x;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==b;++x,_+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function mw(r){let e=new WeakMap;function t(a,o){return o===Io?a.mapping=tr:o===Do&&(a.mapping=Cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Io||o===Do)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Go=4,Cv=[.125,.215,.35,.446,.526,.582],ga=20,Bm=new ki,Pv=new _e,zm=null,Vm=0,Gm=0,Hm=!1,ma=(1+Math.sqrt(5))/2,Vo=1/ma,Iv=[new C(-ma,Vo,0),new C(ma,Vo,0),new C(-Vo,0,ma),new C(Vo,0,ma),new C(0,ma,-Vo),new C(0,ma,Vo),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],gw=new C,gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=gw}=s;zm=this._renderer.getRenderTarget(),Vm=this._renderer.getActiveCubeFace(),Gm=this._renderer.getActiveMipmapLevel(),Hm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zm,Vm,Gm),this._renderer.xr.enabled=Hm,e.scissorTest=!1,uf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zm=this._renderer.getRenderTarget(),Vm=this._renderer.getActiveCubeFace(),Gm=this._renderer.getActiveMipmapLevel(),Hm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Et,format:dn,colorSpace:$t,depthBuffer:!1},i=Dv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bw(s)),this._blurMaterial=vw(s,e,t)}return i}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Bm)}_sceneToCubeUV(e,t,n,i,s){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Pv),h.toneMapping=yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let b=new Tt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new ft(new Yi,b),p=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,p=!0):(b.color.copy(Pv),p=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));let w=this._cubeSize;uf(i,_*w,x>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===tr||e.mapping===Cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lv());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;uf(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Bm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Iv[(i-s-1)%Iv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ft(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ga-1),b=s/m,g=isFinite(s)?1+Math.floor(u*b):ga;g>ga&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ga}`);let p=[],v=0;for(let A=0;A<ga;++A){let T=A/b,M=Math.exp(-T*T/2);p.push(M),A===0?v+=M:A<g&&(v+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;let _=this._sizeLods[i],w=3*_*(i>x-Go?i-x+Go:0),S=4*(this._cubeSize-_);uf(t,w,S,3*_,2*_),c.setRenderTarget(t),c.render(h,Bm)}};function bw(r){let e=[],t=[],n=[],i=r,s=r-Go+1+Cv.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>r-Go?c=Cv[a-r+Go-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,b=3,g=2,p=1,v=new Float32Array(b*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,T=S>2?0:-1,M=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];v.set(M,b*m*S),x.set(d,g*m*S);let y=[S,S,S,S,S,S];_.set(y,p*m*S)}let w=new Ke;w.setAttribute("position",new it(v,b)),w.setAttribute("uv",new it(x,g)),w.setAttribute("faceIndex",new it(_,p)),e.push(w),i>Go&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dv(r,e,t){let n=new wt(r,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uf(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function vw(r,e,t){let n=new Float32Array(ga),i=new C(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:ga,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qm(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function Lv(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qm(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function Uv(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function Qm(){return`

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
	`}function xw(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Io||c===Do,u=c===tr||c===Cr;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new gs(r)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new gs(r)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _w(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yw(r,e,t,n){let i={},s=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],r.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,m=h.attributes.position,b=0;if(f!==null){let v=f.array;b=f.version;for(let x=0,_=v.length;x<_;x+=3){let w=v[x+0],S=v[x+1],A=v[x+2];d.push(w,S,S,A,A,w)}}else if(m!==void 0){let v=m.array;b=m.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let w=x+0,S=x+1,A=x+2;d.push(w,S,S,A,A,w)}}else return;let g=new(Im(d)?oo:ao)(d,1);g.version=b;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Mw(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,b,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sw(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ww(r,e,t){let n=new WeakMap,i=new at;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),b===!0&&(x=3);let _=o.attributes.position.count*x,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*w*4*h),A=new yr(S,_,w,h);A.type=sn,A.needsUpdate=!0;let T=x*4;for(let y=0;y<h;y++){let R=g[y],L=p[y],N=v[y],F=_*w*4*y;for(let U=0;U<R.count;U++){let k=U*T;f===!0&&(i.fromBufferAttribute(R,U),S[F+k+0]=i.x,S[F+k+1]=i.y,S[F+k+2]=i.z,S[F+k+3]=0),m===!0&&(i.fromBufferAttribute(L,U),S[F+k+4]=i.x,S[F+k+5]=i.y,S[F+k+6]=i.z,S[F+k+7]=0),b===!0&&(i.fromBufferAttribute(N,U),S[F+k+8]=i.x,S[F+k+9]=i.y,S[F+k+10]=i.z,S[F+k+11]=N.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new ce(_,w)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Tw(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Qv=new Nt,Nv=new cs(1,1),ex=new yr,tx=new js,nx=new rs,Fv=[],kv=[],Ov=new Float32Array(16),Bv=new Float32Array(9),zv=new Float32Array(4);function Wo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Fv[i];if(s===void 0&&(s=new Float32Array(i),Fv[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function on(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function cn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function df(r,e){let t=kv[e];t===void 0&&(t=new Int32Array(e),kv[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Aw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ew(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2fv(this.addr,e),cn(t,e)}}function Rw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;r.uniform3fv(this.addr,e),cn(t,e)}}function Cw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4fv(this.addr,e),cn(t,e)}}function Pw(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;zv.set(n),r.uniformMatrix2fv(this.addr,!1,zv),cn(t,n)}}function Iw(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Bv.set(n),r.uniformMatrix3fv(this.addr,!1,Bv),cn(t,n)}}function Dw(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Ov.set(n),r.uniformMatrix4fv(this.addr,!1,Ov),cn(t,n)}}function Lw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Uw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2iv(this.addr,e),cn(t,e)}}function Nw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;r.uniform3iv(this.addr,e),cn(t,e)}}function Fw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4iv(this.addr,e),cn(t,e)}}function kw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ow(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2uiv(this.addr,e),cn(t,e)}}function Bw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;r.uniform3uiv(this.addr,e),cn(t,e)}}function zw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4uiv(this.addr,e),cn(t,e)}}function Vw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Nv.compareFunction=af,s=Nv):s=Qv,t.setTexture2D(e||s,i)}function Gw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tx,i)}function Hw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nx,i)}function Ww(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ex,i)}function qw(r){switch(r){case 5126:return Aw;case 35664:return Ew;case 35665:return Rw;case 35666:return Cw;case 35674:return Pw;case 35675:return Iw;case 35676:return Dw;case 5124:case 35670:return Lw;case 35667:case 35671:return Uw;case 35668:case 35672:return Nw;case 35669:case 35673:return Fw;case 5125:return kw;case 36294:return Ow;case 36295:return Bw;case 36296:return zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Vw;case 35679:case 36299:case 36307:return Gw;case 35680:case 36300:case 36308:case 36293:return Hw;case 36289:case 36303:case 36311:case 36292:return Ww}}function Xw(r,e){r.uniform1fv(this.addr,e)}function jw(r,e){let t=Wo(e,this.size,2);r.uniform2fv(this.addr,t)}function Kw(r,e){let t=Wo(e,this.size,3);r.uniform3fv(this.addr,t)}function Yw(r,e){let t=Wo(e,this.size,4);r.uniform4fv(this.addr,t)}function Jw(r,e){let t=Wo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Zw(r,e){let t=Wo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $w(r,e){let t=Wo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Qw(r,e){r.uniform1iv(this.addr,e)}function eT(r,e){r.uniform2iv(this.addr,e)}function tT(r,e){r.uniform3iv(this.addr,e)}function nT(r,e){r.uniform4iv(this.addr,e)}function iT(r,e){r.uniform1uiv(this.addr,e)}function rT(r,e){r.uniform2uiv(this.addr,e)}function sT(r,e){r.uniform3uiv(this.addr,e)}function aT(r,e){r.uniform4uiv(this.addr,e)}function oT(r,e,t){let n=this.cache,i=e.length,s=df(t,i);on(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Qv,s[a])}function cT(r,e,t){let n=this.cache,i=e.length,s=df(t,i);on(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tx,s[a])}function lT(r,e,t){let n=this.cache,i=e.length,s=df(t,i);on(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||nx,s[a])}function uT(r,e,t){let n=this.cache,i=e.length,s=df(t,i);on(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ex,s[a])}function hT(r){switch(r){case 5126:return Xw;case 35664:return jw;case 35665:return Kw;case 35666:return Yw;case 35674:return Jw;case 35675:return Zw;case 35676:return $w;case 5124:case 35670:return Qw;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return iT;case 36294:return rT;case 36295:return sT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return uT}}var qm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qw(t.type)}},Xm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hT(t.type)}},jm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Wm=/(\w+)(\])?(\[|\.)?/g;function Vv(r,e){r.seq.push(e),r.map[e.id]=e}function dT(r,e,t){let n=r.name,i=n.length;for(Wm.lastIndex=0;;){let s=Wm.exec(n),a=Wm.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Vv(t,l===void 0?new qm(o,r,e):new Xm(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new jm(o),Vv(t,h)),t=h}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);dT(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Gv(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var fT=37297,pT=0;function mT(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hv=new et;function gT(r){st._getMatrix(Hv,st.workingColorSpace,r);let e=`mat3( ${Hv.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case to:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Wv(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+mT(r.getShaderSource(e),o)}else return s}function bT(r,e){let t=gT(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vT(r,e){let t;switch(e){case dm:t="Linear";break;case fm:t="Reinhard";break;case pm:t="Cineon";break;case Hl:t="ACESFilmic";break;case Po:t="AgX";break;case gm:t="Neutral";break;case mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hf=new C;function xT(){st.getLuminanceCoefficients(hf);let r=hf.x.toFixed(4),e=hf.y.toFixed(4),t=hf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _T(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eu).join(`
`)}function yT(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MT(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Eu(r){return r!==""}function qv(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ST=/^[ \t]*#include +<([\w\d./]+)>/gm;function Km(r){return r.replace(ST,TT)}var wT=new Map;function TT(r,e){let t=Qe[e];if(t===void 0){let n=wT.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Km(t)}var AT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jv(r){return r.replace(AT,ET)}function ET(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Kv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function RT(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function CT(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case tr:case Cr:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function PT(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Cr&&(e="ENVMAP_MODE_REFRACTION"),e}function IT(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Co:e="ENVMAP_BLENDING_MULTIPLY";break;case um:e="ENVMAP_BLENDING_MIX";break;case hm:e="ENVMAP_BLENDING_ADD";break}return e}function DT(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function LT(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=RT(t),l=CT(t),u=PT(t),h=IT(t),d=DT(t),f=_T(t),m=yT(s),b=i.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Eu).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Eu).join(`
`),p.length>0&&(p+=`
`)):(g=[Kv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eu).join(`
`),p=[Kv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==yi?vT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,bT("linearToOutputTexel",t.outputColorSpace),xT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eu).join(`
`)),a=Km(a),a=qv(a,t),a=Xv(a,t),o=Km(o),o=qv(o,t),o=Xv(o,t),a=jv(a),o=jv(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+g+a,_=v+p+o,w=Gv(i,i.VERTEX_SHADER,x),S=Gv(i,i.FRAGMENT_SHADER,_);i.attachShader(b,w),i.attachShader(b,S),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function A(R){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(b)||"",N=i.getShaderInfoLog(w)||"",F=i.getShaderInfoLog(S)||"",U=L.trim(),k=N.trim(),$=F.trim(),B=!0,te=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,w,S);else{let Q=Wv(i,w,"vertex"),ne=Wv(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Q+`
`+ne)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||$==="")&&(te=!1);te&&(R.diagnostics={runnable:B,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:$,prefix:p}})}i.deleteShader(w),i.deleteShader(S),T=new Ho(i,b),M=MT(i,b)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(b,fT)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pT++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=S,this}var UT=0,Ym=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jm(e),t.set(e,n)),n}},Jm=class{constructor(e){this.id=UT++,this.code=e,this.usedTimes=0}};function NT(r,e,t,n,i,s,a){let o=new Ks,c=new Ym,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,R,L,N){let F=L.fog,U=N.geometry,k=M.isMeshStandardMaterial?L.environment:null,$=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),B=$&&$.mapping===la?$.image.height:null,te=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ne=Q!==void 0?Q.length:0,me=0;U.morphAttributes.position!==void 0&&(me=1),U.morphAttributes.normal!==void 0&&(me=2),U.morphAttributes.color!==void 0&&(me=3);let Re,X,re,V;if(te){let _t=Bi[te];Re=_t.vertexShader,X=_t.fragmentShader}else Re=M.vertexShader,X=M.fragmentShader,c.update(M),re=c.getVertexShaderID(M),V=c.getFragmentShaderID(M);let z=r.getRenderTarget(),J=r.state.buffers.depth.getReversed(),le=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,he=!!M.map,K=!!M.matcap,P=!!$,q=!!M.aoMap,H=!!M.lightMap,W=!!M.bumpMap,ee=!!M.normalMap,de=!!M.displacementMap,fe=!!M.emissiveMap,be=!!M.metalnessMap,Be=!!M.roughnessMap,We=M.anisotropy>0,D=M.clearcoat>0,E=M.dispersion>0,Y=M.iridescence>0,O=M.sheen>0,se=M.transmission>0,ie=We&&!!M.anisotropyMap,Ae=D&&!!M.clearcoatMap,ge=D&&!!M.clearcoatNormalMap,Ce=D&&!!M.clearcoatRoughnessMap,Ie=Y&&!!M.iridescenceMap,ve=Y&&!!M.iridescenceThicknessMap,Ee=O&&!!M.sheenColorMap,Ge=O&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,ye=!!M.specularColorMap,qe=!!M.specularIntensityMap,G=se&&!!M.transmissionMap,xe=se&&!!M.thicknessMap,Te=!!M.gradientMap,Fe=!!M.alphaMap,Me=M.alphaTest>0,pe=!!M.alphaHash,Ve=!!M.extensions,ze=yi;M.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ze=r.toneMapping);let bt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:Re,fragmentShader:X,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:le,instancingColor:le&&N.instanceColor!==null,instancingMorph:le&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?r.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:$t,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:K,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:B,aoMap:q,lightMap:H,bumpMap:W,normalMap:ee,displacementMap:d&&de,emissiveMap:fe,normalMapObjectSpace:ee&&M.normalMapType===Mm,normalMapTangentSpace:ee&&M.normalMapType===Lr,metalnessMap:be,roughnessMap:Be,anisotropy:We,anisotropyMap:ie,clearcoat:D,clearcoatMap:Ae,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ce,dispersion:E,iridescence:Y,iridescenceMap:Ie,iridescenceThicknessMap:ve,sheen:O,sheenColorMap:Ee,sheenRoughnessMap:Ge,specularMap:Ne,specularColorMap:ye,specularIntensityMap:qe,transmission:se,transmissionMap:G,thicknessMap:xe,gradientMap:Te,opaque:M.transparent===!1&&M.blending===Qr&&M.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Me,alphaHash:pe,combine:M.combine,mapUv:he&&b(M.map.channel),aoMapUv:q&&b(M.aoMap.channel),lightMapUv:H&&b(M.lightMap.channel),bumpMapUv:W&&b(M.bumpMap.channel),normalMapUv:ee&&b(M.normalMap.channel),displacementMapUv:de&&b(M.displacementMap.channel),emissiveMapUv:fe&&b(M.emissiveMap.channel),metalnessMapUv:be&&b(M.metalnessMap.channel),roughnessMapUv:Be&&b(M.roughnessMap.channel),anisotropyMapUv:ie&&b(M.anisotropyMap.channel),clearcoatMapUv:Ae&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&b(M.sheenRoughnessMap.channel),specularMapUv:Ne&&b(M.specularMap.channel),specularColorMapUv:ye&&b(M.specularColorMap.channel),specularIntensityMapUv:qe&&b(M.specularIntensityMap.channel),transmissionMapUv:G&&b(M.transmissionMap.channel),thicknessMapUv:xe&&b(M.thicknessMap.channel),alphaMapUv:Fe&&b(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ee||We),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(he||Fe),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:ze,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(y,M),x(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let y=m[M.type],R;if(y){let L=Bi[y];R=jn.clone(L.uniforms)}else R=M.uniforms;return R}function w(M,y){let R;for(let L=0,N=u.length;L<N;L++){let F=u[L];if(F.cacheKey===y){R=F,++R.usedTimes;break}}return R===void 0&&(R=new LT(r,y,M,s),u.push(R)),R}function S(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:T}}function FT(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function kT(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Jv(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,f,m,b,g){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:b,group:g},r[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=b,p.group=g),e++,p}function o(h,d,f,m,b,g){let p=a(h,d,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,m,b,g){let p=a(h,d,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||kT),n.length>1&&n.sort(d||Yv),i.length>1&&i.sort(d||Yv)}function u(){for(let h=e,d=r.length;h<d;h++){let f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:u,sort:l}}function OT(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Jv,r.set(n,[a])):i>=s.length?(a=new Jv,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function BT(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new _e};break;case"SpotLight":t={position:new C,direction:new C,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function zT(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var VT=0;function GT(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function HT(r){let e=new BT,t=zT(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,s=new Oe,a=new Oe;function o(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,v=0,x=0,_=0,w=0,S=0,A=0;l.sort(GT);for(let M=0,y=l.length;M<y;M++){let R=l[M],L=R.color,N=R.intensity,F=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],N);A++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,B=t.get(R);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=k,f++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(L).multiplyScalar(N),k.distance=F,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[b]=k;let $=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,$.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[b]=$.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.spotShadow[b]=B,n.spotShadowMap[b]=U,_++}b++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(L).multiplyScalar(N),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=k,g++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let $=R.shadow,B=t.get(R);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=k,m++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(N),k.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==b||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==v||T.numPointShadows!==x||T.numSpotShadows!==_||T.numSpotMaps!==w||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=f,T.pointLength=m,T.spotLength=b,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=v,T.numPointShadows=x,T.numSpotShadows=_,T.numSpotMaps=w,T.numLightProbes=A,n.version=VT++)}function c(l,u){let h=0,d=0,f=0,m=0,b=0,g=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let x=l[p];if(x.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),b++}}}return{setup:o,setupView:c,state:n}}function Zv(r){let e=new HT(r),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function WT(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Zv(r),e.set(i,[o])):s>=a.length?(o=new Zv(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XT=`uniform sampler2D shadow_pass;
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
}`;function jT(r,e,t){let n=new Di,i=new ce,s=new ce,a=new at,o=new xo({depthPacking:ym}),c=new _o,l={},u=t.maxTextureSize,h={[gi]:pn,[pn]:gi,[Pt]:Pt},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:qT,fragmentShader:XT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ft(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kd;let p=this.type;this.render=function(S,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Kt),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==Oi&&this.type===Oi,F=p===Oi&&this.type!==Oi;for(let U=0,k=S.length;U<k;U++){let $=S[U],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let te=B.getFrameExtents();if(i.multiply(te),s.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/te.x),i.x=s.x*te.x,B.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/te.y),i.y=s.y*te.y,B.mapSize.y=s.y)),B.map===null||N===!0||F===!0){let ne=this.type!==Oi?{minFilter:Ut,magFilter:Ut}:{};B.map!==null&&B.map.dispose(),B.map=new wt(i.x,i.y,ne),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();let Q=B.getViewportCount();for(let ne=0;ne<Q;ne++){let me=B.getViewport(ne);a.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),L.viewport(a),B.updateMatrices($,ne),n=B.getFrustum(),_(A,T,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===Oi&&v(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,y,R)};function v(S,A){let T=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new wt(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(A,null,T,d,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(A,null,T,f,b,null)}function x(S,A,T,M){let y=null,R=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)y=R;else if(y=T.isPointLight===!0?c:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=y.uuid,N=A.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let U=F[N];U===void 0&&(U=y.clone(),F[N]=U,A.addEventListener("dispose",w)),y=U}if(y.visible=A.visible,y.wireframe=A.wireframe,M===Oi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=r.properties.get(y);L.light=T}return y}function _(S,A,T,M,y){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Oi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let N=e.update(S),F=S.material;if(Array.isArray(F)){let U=N.groups;for(let k=0,$=U.length;k<$;k++){let B=U[k],te=F[B.materialIndex];if(te&&te.visible){let Q=x(S,te,M,y);S.onBeforeShadow(r,S,A,T,N,Q,B),r.renderBufferDirect(T,null,N,Q,S,B),S.onAfterShadow(r,S,A,T,N,Q,B)}}}else if(F.visible){let U=x(S,F,M,y);S.onBeforeShadow(r,S,A,T,N,U,null),r.renderBufferDirect(T,null,N,U,S,null),S.onAfterShadow(r,S,A,T,N,U,null)}}let L=S.children;for(let N=0,F=L.length;N<F;N++)_(L[N],A,T,M,y)}function w(S){S.target.removeEventListener("dispose",w);for(let T in l){let M=l[T],y=S.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var KT={[Fl]:kl,[Ol]:Vl,[Bl]:Gl,[es]:zl,[kl]:Fl,[Vl]:Ol,[Gl]:Bl,[zl]:es};function YT(r,e){function t(){let G=!1,xe=new at,Te=null,Fe=new at(0,0,0,0);return{setMask:function(Me){Te!==Me&&!G&&(r.colorMask(Me,Me,Me,Me),Te=Me)},setLocked:function(Me){G=Me},setClear:function(Me,pe,Ve,ze,bt){bt===!0&&(Me*=ze,pe*=ze,Ve*=ze),xe.set(Me,pe,Ve,ze),Fe.equals(xe)===!1&&(r.clearColor(Me,pe,Ve,ze),Fe.copy(xe))},reset:function(){G=!1,Te=null,Fe.set(-1,0,0,0)}}}function n(){let G=!1,xe=!1,Te=null,Fe=null,Me=null;return{setReversed:function(pe){if(xe!==pe){let Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),xe=pe;let ze=Me;Me=null,this.setClear(ze)}},getReversed:function(){return xe},setTest:function(pe){pe?z(r.DEPTH_TEST):J(r.DEPTH_TEST)},setMask:function(pe){Te!==pe&&!G&&(r.depthMask(pe),Te=pe)},setFunc:function(pe){if(xe&&(pe=KT[pe]),Fe!==pe){switch(pe){case Fl:r.depthFunc(r.NEVER);break;case kl:r.depthFunc(r.ALWAYS);break;case Ol:r.depthFunc(r.LESS);break;case es:r.depthFunc(r.LEQUAL);break;case Bl:r.depthFunc(r.EQUAL);break;case zl:r.depthFunc(r.GEQUAL);break;case Vl:r.depthFunc(r.GREATER);break;case Gl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Fe=pe}},setLocked:function(pe){G=pe},setClear:function(pe){Me!==pe&&(xe&&(pe=1-pe),r.clearDepth(pe),Me=pe)},reset:function(){G=!1,Te=null,Fe=null,Me=null,xe=!1}}}function i(){let G=!1,xe=null,Te=null,Fe=null,Me=null,pe=null,Ve=null,ze=null,bt=null;return{setTest:function(_t){G||(_t?z(r.STENCIL_TEST):J(r.STENCIL_TEST))},setMask:function(_t){xe!==_t&&!G&&(r.stencilMask(_t),xe=_t)},setFunc:function(_t,dr,qi){(Te!==_t||Fe!==dr||Me!==qi)&&(r.stencilFunc(_t,dr,qi),Te=_t,Fe=dr,Me=qi)},setOp:function(_t,dr,qi){(pe!==_t||Ve!==dr||ze!==qi)&&(r.stencilOp(_t,dr,qi),pe=_t,Ve=dr,ze=qi)},setLocked:function(_t){G=_t},setClear:function(_t){bt!==_t&&(r.clearStencil(_t),bt=_t)},reset:function(){G=!1,xe=null,Te=null,Fe=null,Me=null,pe=null,Ve=null,ze=null,bt=null}}}let s=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,x=null,_=null,w=null,S=null,A=new _e(0,0,0),T=0,M=!1,y=null,R=null,L=null,N=null,F=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=$>=2);let te=null,Q={},ne=r.getParameter(r.SCISSOR_BOX),me=r.getParameter(r.VIEWPORT),Re=new at().fromArray(ne),X=new at().fromArray(me);function re(G,xe,Te,Fe){let Me=new Uint8Array(4),pe=r.createTexture();r.bindTexture(G,pe),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ve=0;Ve<Te;Ve++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(xe,0,r.RGBA,1,1,Fe,0,r.RGBA,r.UNSIGNED_BYTE,Me):r.texImage2D(xe+Ve,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Me);return pe}let V={};V[r.TEXTURE_2D]=re(r.TEXTURE_2D,r.TEXTURE_2D,1),V[r.TEXTURE_CUBE_MAP]=re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[r.TEXTURE_2D_ARRAY]=re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),V[r.TEXTURE_3D]=re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(r.DEPTH_TEST),a.setFunc(es),W(!1),ee(jd),z(r.CULL_FACE),q(Kt);function z(G){u[G]!==!0&&(r.enable(G),u[G]=!0)}function J(G){u[G]!==!1&&(r.disable(G),u[G]=!1)}function le(G,xe){return h[G]!==xe?(r.bindFramebuffer(G,xe),h[G]=xe,G===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=xe),G===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=xe),!0):!1}function ue(G,xe){let Te=f,Fe=!1;if(G){Te=d.get(xe),Te===void 0&&(Te=[],d.set(xe,Te));let Me=G.textures;if(Te.length!==Me.length||Te[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,Ve=Me.length;pe<Ve;pe++)Te[pe]=r.COLOR_ATTACHMENT0+pe;Te.length=Me.length,Fe=!0}}else Te[0]!==r.BACK&&(Te[0]=r.BACK,Fe=!0);Fe&&r.drawBuffers(Te)}function he(G){return m!==G?(r.useProgram(G),m=G,!0):!1}let K={[Wn]:r.FUNC_ADD,[Zp]:r.FUNC_SUBTRACT,[$p]:r.FUNC_REVERSE_SUBTRACT};K[Qp]=r.MIN,K[em]=r.MAX;let P={[ps]:r.ZERO,[Nl]:r.ONE,[tm]:r.SRC_COLOR,[Dc]:r.SRC_ALPHA,[sm]:r.SRC_ALPHA_SATURATE,[Ro]:r.DST_COLOR,[Eo]:r.DST_ALPHA,[nm]:r.ONE_MINUS_SRC_COLOR,[Hs]:r.ONE_MINUS_SRC_ALPHA,[rm]:r.ONE_MINUS_DST_COLOR,[im]:r.ONE_MINUS_DST_ALPHA,[am]:r.CONSTANT_COLOR,[om]:r.ONE_MINUS_CONSTANT_COLOR,[cm]:r.CONSTANT_ALPHA,[lm]:r.ONE_MINUS_CONSTANT_ALPHA};function q(G,xe,Te,Fe,Me,pe,Ve,ze,bt,_t){if(G===Kt){b===!0&&(J(r.BLEND),b=!1);return}if(b===!1&&(z(r.BLEND),b=!0),G!==ca){if(G!==g||_t!==M){if((p!==Wn||_!==Wn)&&(r.blendEquation(r.FUNC_ADD),p=Wn,_=Wn),_t)switch(G){case Qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fs:r.blendFunc(r.ONE,r.ONE);break;case Yd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,x=null,w=null,S=null,A.set(0,0,0),T=0,g=G,M=_t}return}Me=Me||xe,pe=pe||Te,Ve=Ve||Fe,(xe!==p||Me!==_)&&(r.blendEquationSeparate(K[xe],K[Me]),p=xe,_=Me),(Te!==v||Fe!==x||pe!==w||Ve!==S)&&(r.blendFuncSeparate(P[Te],P[Fe],P[pe],P[Ve]),v=Te,x=Fe,w=pe,S=Ve),(ze.equals(A)===!1||bt!==T)&&(r.blendColor(ze.r,ze.g,ze.b,bt),A.copy(ze),T=bt),g=G,M=!1}function H(G,xe){G.side===Pt?J(r.CULL_FACE):z(r.CULL_FACE);let Te=G.side===pn;xe&&(Te=!Te),W(Te),G.blending===Qr&&G.transparent===!1?q(Kt):q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let Fe=G.stencilWrite;o.setTest(Fe),Fe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?z(r.SAMPLE_ALPHA_TO_COVERAGE):J(r.SAMPLE_ALPHA_TO_COVERAGE)}function W(G){y!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),y=G)}function ee(G){G!==Yp?(z(r.CULL_FACE),G!==R&&(G===jd?r.cullFace(r.BACK):G===Jp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):J(r.CULL_FACE),R=G}function de(G){G!==L&&(k&&r.lineWidth(G),L=G)}function fe(G,xe,Te){G?(z(r.POLYGON_OFFSET_FILL),(N!==xe||F!==Te)&&(r.polygonOffset(xe,Te),N=xe,F=Te)):J(r.POLYGON_OFFSET_FILL)}function be(G){G?z(r.SCISSOR_TEST):J(r.SCISSOR_TEST)}function Be(G){G===void 0&&(G=r.TEXTURE0+U-1),te!==G&&(r.activeTexture(G),te=G)}function We(G,xe,Te){Te===void 0&&(te===null?Te=r.TEXTURE0+U-1:Te=te);let Fe=Q[Te];Fe===void 0&&(Fe={type:void 0,texture:void 0},Q[Te]=Fe),(Fe.type!==G||Fe.texture!==xe)&&(te!==Te&&(r.activeTexture(Te),te=Te),r.bindTexture(G,xe||V[G]),Fe.type=G,Fe.texture=xe)}function D(){let G=Q[te];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{r.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{r.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{r.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{r.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{r.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{r.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{r.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{r.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{r.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(G){Re.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),Re.copy(G))}function Ge(G){X.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function Ne(G,xe){let Te=l.get(xe);Te===void 0&&(Te=new WeakMap,l.set(xe,Te));let Fe=Te.get(G);Fe===void 0&&(Fe=r.getUniformBlockIndex(xe,G.name),Te.set(G,Fe))}function ye(G,xe){let Fe=l.get(xe).get(G);c.get(xe)!==Fe&&(r.uniformBlockBinding(xe,Fe,G.__bindingPointIndex),c.set(xe,Fe))}function qe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},te=null,Q={},h={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,x=null,_=null,w=null,S=null,A=new _e(0,0,0),T=0,M=!1,y=null,R=null,L=null,N=null,F=null,Re.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:z,disable:J,bindFramebuffer:le,drawBuffers:ue,useProgram:he,setBlending:q,setMaterial:H,setFlipSided:W,setCullFace:ee,setLineWidth:de,setPolygonOffset:fe,setScissorTest:be,activeTexture:Be,bindTexture:We,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:Ie,texImage3D:ve,updateUBOMapping:Ne,uniformBlockBinding:ye,texStorage2D:ge,texStorage3D:Ce,texSubImage2D:O,texSubImage3D:se,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ae,scissor:Ee,viewport:Ge,reset:qe}}function JT(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return f?new OffscreenCanvas(D,E):io("canvas")}function b(D,E,Y){let O=1,se=We(D);if((se.width>Y||se.height>Y)&&(O=Y/Math.max(se.width,se.height)),O<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ie=Math.floor(O*se.width),Ae=Math.floor(O*se.height);h===void 0&&(h=m(ie,Ae));let ge=E?m(ie,Ae):h;return ge.width=ie,ge.height=Ae,ge.getContext("2d").drawImage(D,0,0,ie,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ie+"x"+Ae+")."),ge}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(D,E,Y,O,se=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ie=E;if(E===r.RED&&(Y===r.FLOAT&&(ie=r.R32F),Y===r.HALF_FLOAT&&(ie=r.R16F),Y===r.UNSIGNED_BYTE&&(ie=r.R8)),E===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ie=r.R8UI),Y===r.UNSIGNED_SHORT&&(ie=r.R16UI),Y===r.UNSIGNED_INT&&(ie=r.R32UI),Y===r.BYTE&&(ie=r.R8I),Y===r.SHORT&&(ie=r.R16I),Y===r.INT&&(ie=r.R32I)),E===r.RG&&(Y===r.FLOAT&&(ie=r.RG32F),Y===r.HALF_FLOAT&&(ie=r.RG16F),Y===r.UNSIGNED_BYTE&&(ie=r.RG8)),E===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ie=r.RG8UI),Y===r.UNSIGNED_SHORT&&(ie=r.RG16UI),Y===r.UNSIGNED_INT&&(ie=r.RG32UI),Y===r.BYTE&&(ie=r.RG8I),Y===r.SHORT&&(ie=r.RG16I),Y===r.INT&&(ie=r.RG32I)),E===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ie=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(ie=r.RGB16UI),Y===r.UNSIGNED_INT&&(ie=r.RGB32UI),Y===r.BYTE&&(ie=r.RGB8I),Y===r.SHORT&&(ie=r.RGB16I),Y===r.INT&&(ie=r.RGB32I)),E===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ie=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(ie=r.RGBA16UI),Y===r.UNSIGNED_INT&&(ie=r.RGBA32UI),Y===r.BYTE&&(ie=r.RGBA8I),Y===r.SHORT&&(ie=r.RGBA16I),Y===r.INT&&(ie=r.RGBA32I)),E===r.RGB&&(Y===r.UNSIGNED_INT_5_9_9_9_REV&&(ie=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(ie=r.R11F_G11F_B10F)),E===r.RGBA){let Ae=se?to:st.getTransfer(O);Y===r.FLOAT&&(ie=r.RGBA32F),Y===r.HALF_FLOAT&&(ie=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(ie=Ae===yt?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return(ie===r.R16F||ie===r.R32F||ie===r.RG16F||ie===r.RG32F||ie===r.RGBA16F||ie===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(D,E){let Y;return D?E===null||E===nr||E===Ir?Y=r.DEPTH24_STENCIL8:E===sn?Y=r.DEPTH32F_STENCIL8:E===ua&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===nr||E===Ir?Y=r.DEPTH_COMPONENT24:E===sn?Y=r.DEPTH_COMPONENT32F:E===ua&&(Y=r.DEPTH_COMPONENT16),Y}function w(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ut&&D.minFilter!==vt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&u.delete(E)}function A(D){let E=D.target;E.removeEventListener("dispose",A),y(E)}function T(D){let E=n.get(D);if(E.__webglInit===void 0)return;let Y=D.source,O=d.get(Y);if(O){let se=O[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(D),Object.keys(O).length===0&&d.delete(Y)}n.remove(D)}function M(D){let E=n.get(D);r.deleteTexture(E.__webglTexture);let Y=D.source,O=d.get(Y);delete O[E.__cacheKey],a.memory.textures--}function y(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(E.__webglFramebuffer[O]))for(let se=0;se<E.__webglFramebuffer[O].length;se++)r.deleteFramebuffer(E.__webglFramebuffer[O][se]);else r.deleteFramebuffer(E.__webglFramebuffer[O]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[O])}else{if(Array.isArray(E.__webglFramebuffer))for(let O=0;O<E.__webglFramebuffer.length;O++)r.deleteFramebuffer(E.__webglFramebuffer[O]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let O=0;O<E.__webglColorRenderbuffer.length;O++)E.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[O]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=D.textures;for(let O=0,se=Y.length;O<se;O++){let ie=n.get(Y[O]);ie.__webglTexture&&(r.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(Y[O])}n.remove(D)}let R=0;function L(){R=0}function N(){let D=R;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),R+=1,D}function F(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function U(D,E){let Y=n.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let O=D.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,D,E);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+E)}function k(D,E){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){V(Y,D,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+E)}function $(D,E){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){V(Y,D,E);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+E)}function B(D,E){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){z(Y,D,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+E)}let te={[Zt]:r.REPEAT,[In]:r.CLAMP_TO_EDGE,[ts]:r.MIRRORED_REPEAT},Q={[Ut]:r.NEAREST,[Lo]:r.NEAREST_MIPMAP_NEAREST,[Pr]:r.NEAREST_MIPMAP_LINEAR,[vt]:r.LINEAR,[ms]:r.LINEAR_MIPMAP_NEAREST,[mn]:r.LINEAR_MIPMAP_LINEAR},ne={[Sm]:r.NEVER,[Cm]:r.ALWAYS,[wm]:r.LESS,[af]:r.LEQUAL,[Tm]:r.EQUAL,[Rm]:r.GEQUAL,[Am]:r.GREATER,[Em]:r.NOTEQUAL};function me(D,E){if(E.type===sn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===vt||E.magFilter===ms||E.magFilter===Pr||E.magFilter===mn||E.minFilter===vt||E.minFilter===ms||E.minFilter===Pr||E.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,te[E.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,te[E.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,te[E.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Q[E.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ut||E.minFilter!==Pr&&E.minFilter!==mn||E.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Re(D,E){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let O=E.source,se=d.get(O);se===void 0&&(se={},d.set(O,se));let ie=F(E);if(ie!==D.__cacheKey){se[ie]===void 0&&(se[ie]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),se[ie].usedTimes++;let Ae=se[D.__cacheKey];Ae!==void 0&&(se[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(E)),D.__cacheKey=ie,D.__webglTexture=se[ie].texture}return Y}function X(D,E,Y){return Math.floor(Math.floor(D/Y)/E)}function re(D,E,Y,O){let ie=D.updateRanges;if(ie.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,Y,O,E.data);else{ie.sort((ve,Ee)=>ve.start-Ee.start);let Ae=0;for(let ve=1;ve<ie.length;ve++){let Ee=ie[Ae],Ge=ie[ve],Ne=Ee.start+Ee.count,ye=X(Ge.start,E.width,4),qe=X(Ee.start,E.width,4);Ge.start<=Ne+1&&ye===qe&&X(Ge.start+Ge.count-1,E.width,4)===ye?Ee.count=Math.max(Ee.count,Ge.start+Ge.count-Ee.start):(++Ae,ie[Ae]=Ge)}ie.length=Ae+1;let ge=r.getParameter(r.UNPACK_ROW_LENGTH),Ce=r.getParameter(r.UNPACK_SKIP_PIXELS),Ie=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let ve=0,Ee=ie.length;ve<Ee;ve++){let Ge=ie[ve],Ne=Math.floor(Ge.start/4),ye=Math.ceil(Ge.count/4),qe=Ne%E.width,G=Math.floor(Ne/E.width),xe=ye,Te=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,qe),r.pixelStorei(r.UNPACK_SKIP_ROWS,G),t.texSubImage2D(r.TEXTURE_2D,0,qe,G,xe,Te,Y,O,E.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ge),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ce),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ie)}}function V(D,E,Y){let O=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(O=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(O=r.TEXTURE_3D);let se=Re(D,E),ie=E.source;t.bindTexture(O,D.__webglTexture,r.TEXTURE0+Y);let Ae=n.get(ie);if(ie.version!==Ae.__version||se===!0){t.activeTexture(r.TEXTURE0+Y);let ge=st.getPrimaries(st.workingColorSpace),Ce=E.colorSpace===ir?null:st.getPrimaries(E.colorSpace),Ie=E.colorSpace===ir||ge===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ve=b(E.image,!1,i.maxTextureSize);ve=Be(E,ve);let Ee=s.convert(E.format,E.colorSpace),Ge=s.convert(E.type),Ne=x(E.internalFormat,Ee,Ge,E.colorSpace,E.isVideoTexture);me(O,E);let ye,qe=E.mipmaps,G=E.isVideoTexture!==!0,xe=Ae.__version===void 0||se===!0,Te=ie.dataReady,Fe=w(E,ve);if(E.isDepthTexture)Ne=_(E.format===Dr,E.type),xe&&(G?t.texStorage2D(r.TEXTURE_2D,1,Ne,ve.width,ve.height):t.texImage2D(r.TEXTURE_2D,0,Ne,ve.width,ve.height,0,Ee,Ge,null));else if(E.isDataTexture)if(qe.length>0){G&&xe&&t.texStorage2D(r.TEXTURE_2D,Fe,Ne,qe[0].width,qe[0].height);for(let Me=0,pe=qe.length;Me<pe;Me++)ye=qe[Me],G?Te&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,ye.width,ye.height,Ee,Ge,ye.data):t.texImage2D(r.TEXTURE_2D,Me,Ne,ye.width,ye.height,0,Ee,Ge,ye.data);E.generateMipmaps=!1}else G?(xe&&t.texStorage2D(r.TEXTURE_2D,Fe,Ne,ve.width,ve.height),Te&&re(E,ve,Ee,Ge)):t.texImage2D(r.TEXTURE_2D,0,Ne,ve.width,ve.height,0,Ee,Ge,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,Ne,qe[0].width,qe[0].height,ve.depth);for(let Me=0,pe=qe.length;Me<pe;Me++)if(ye=qe[Me],E.format!==dn)if(Ee!==null)if(G){if(Te)if(E.layerUpdates.size>0){let Ve=cf(ye.width,ye.height,E.format,E.type);for(let ze of E.layerUpdates){let bt=ye.data.subarray(ze*Ve/ye.data.BYTES_PER_ELEMENT,(ze+1)*Ve/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,ze,ye.width,ye.height,1,Ee,bt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,ye.width,ye.height,ve.depth,Ee,ye.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Me,Ne,ye.width,ye.height,ve.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Te&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,ye.width,ye.height,ve.depth,Ee,Ge,ye.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Me,Ne,ye.width,ye.height,ve.depth,0,Ee,Ge,ye.data)}else{G&&xe&&t.texStorage2D(r.TEXTURE_2D,Fe,Ne,qe[0].width,qe[0].height);for(let Me=0,pe=qe.length;Me<pe;Me++)ye=qe[Me],E.format!==dn?Ee!==null?G?Te&&t.compressedTexSubImage2D(r.TEXTURE_2D,Me,0,0,ye.width,ye.height,Ee,ye.data):t.compressedTexImage2D(r.TEXTURE_2D,Me,Ne,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Te&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,ye.width,ye.height,Ee,Ge,ye.data):t.texImage2D(r.TEXTURE_2D,Me,Ne,ye.width,ye.height,0,Ee,Ge,ye.data)}else if(E.isDataArrayTexture)if(G){if(xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,Ne,ve.width,ve.height,ve.depth),Te)if(E.layerUpdates.size>0){let Me=cf(ve.width,ve.height,E.format,E.type);for(let pe of E.layerUpdates){let Ve=ve.data.subarray(pe*Me/ve.data.BYTES_PER_ELEMENT,(pe+1)*Me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,pe,ve.width,ve.height,1,Ee,Ge,Ve)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ee,Ge,ve.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ne,ve.width,ve.height,ve.depth,0,Ee,Ge,ve.data);else if(E.isData3DTexture)G?(xe&&t.texStorage3D(r.TEXTURE_3D,Fe,Ne,ve.width,ve.height,ve.depth),Te&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ee,Ge,ve.data)):t.texImage3D(r.TEXTURE_3D,0,Ne,ve.width,ve.height,ve.depth,0,Ee,Ge,ve.data);else if(E.isFramebufferTexture){if(xe)if(G)t.texStorage2D(r.TEXTURE_2D,Fe,Ne,ve.width,ve.height);else{let Me=ve.width,pe=ve.height;for(let Ve=0;Ve<Fe;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,Ne,Me,pe,0,Ee,Ge,null),Me>>=1,pe>>=1}}else if(qe.length>0){if(G&&xe){let Me=We(qe[0]);t.texStorage2D(r.TEXTURE_2D,Fe,Ne,Me.width,Me.height)}for(let Me=0,pe=qe.length;Me<pe;Me++)ye=qe[Me],G?Te&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,Ee,Ge,ye):t.texImage2D(r.TEXTURE_2D,Me,Ne,Ee,Ge,ye);E.generateMipmaps=!1}else if(G){if(xe){let Me=We(ve);t.texStorage2D(r.TEXTURE_2D,Fe,Ne,Me.width,Me.height)}Te&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee,Ge,ve)}else t.texImage2D(r.TEXTURE_2D,0,Ne,Ee,Ge,ve);g(E)&&p(O),Ae.__version=ie.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function z(D,E,Y){if(E.image.length!==6)return;let O=Re(D,E),se=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+Y);let ie=n.get(se);if(se.version!==ie.__version||O===!0){t.activeTexture(r.TEXTURE0+Y);let Ae=st.getPrimaries(st.workingColorSpace),ge=E.colorSpace===ir?null:st.getPrimaries(E.colorSpace),Ce=E.colorSpace===ir||Ae===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,ve=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let pe=0;pe<6;pe++)!Ie&&!ve?Ee[pe]=b(E.image[pe],!0,i.maxCubemapSize):Ee[pe]=ve?E.image[pe].image:E.image[pe],Ee[pe]=Be(E,Ee[pe]);let Ge=Ee[0],Ne=s.convert(E.format,E.colorSpace),ye=s.convert(E.type),qe=x(E.internalFormat,Ne,ye,E.colorSpace),G=E.isVideoTexture!==!0,xe=ie.__version===void 0||O===!0,Te=se.dataReady,Fe=w(E,Ge);me(r.TEXTURE_CUBE_MAP,E);let Me;if(Ie){G&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,qe,Ge.width,Ge.height);for(let pe=0;pe<6;pe++){Me=Ee[pe].mipmaps;for(let Ve=0;Ve<Me.length;Ve++){let ze=Me[Ve];E.format!==dn?Ne!==null?G?Te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,0,0,ze.width,ze.height,Ne,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,qe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,0,0,ze.width,ze.height,Ne,ye,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,qe,ze.width,ze.height,0,Ne,ye,ze.data)}}}else{if(Me=E.mipmaps,G&&xe){Me.length>0&&Fe++;let pe=We(Ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,qe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ve){G?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ee[pe].width,Ee[pe].height,Ne,ye,Ee[pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,qe,Ee[pe].width,Ee[pe].height,0,Ne,ye,Ee[pe].data);for(let Ve=0;Ve<Me.length;Ve++){let bt=Me[Ve].image[pe].image;G?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,0,0,bt.width,bt.height,Ne,ye,bt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,qe,bt.width,bt.height,0,Ne,ye,bt.data)}}else{G?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ne,ye,Ee[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,qe,Ne,ye,Ee[pe]);for(let Ve=0;Ve<Me.length;Ve++){let ze=Me[Ve];G?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,0,0,Ne,ye,ze.image[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,qe,Ne,ye,ze.image[pe])}}}g(E)&&p(r.TEXTURE_CUBE_MAP),ie.__version=se.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function J(D,E,Y,O,se,ie){let Ae=s.convert(Y.format,Y.colorSpace),ge=s.convert(Y.type),Ce=x(Y.internalFormat,Ae,ge,Y.colorSpace),Ie=n.get(E),ve=n.get(Y);if(ve.__renderTarget=E,!Ie.__hasExternalTextures){let Ee=Math.max(1,E.width>>ie),Ge=Math.max(1,E.height>>ie);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,ie,Ce,Ee,Ge,E.depth,0,Ae,ge,null):t.texImage2D(se,ie,Ce,Ee,Ge,0,Ae,ge,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),fe(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,O,se,ve.__webglTexture,0,de(E)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,O,se,ve.__webglTexture,ie),t.bindFramebuffer(r.FRAMEBUFFER,null)}function le(D,E,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,D),E.depthBuffer){let O=E.depthTexture,se=O&&O.isDepthTexture?O.type:null,ie=_(E.stencilBuffer,se),Ae=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=de(E);fe(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,ie,E.width,E.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,ie,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ie,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,D)}else{let O=E.textures;for(let se=0;se<O.length;se++){let ie=O[se],Ae=s.convert(ie.format,ie.colorSpace),ge=s.convert(ie.type),Ce=x(ie.internalFormat,Ae,ge,ie.colorSpace),Ie=de(E);Y&&fe(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie,Ce,E.width,E.height):fe(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ie,Ce,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Ce,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ue(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(E.depthTexture);O.__renderTarget=E,(!O.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let se=O.__webglTexture,ie=de(E);if(E.depthTexture.format===Ws)fe(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0,ie):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0);else if(E.depthTexture.format===Dr)fe(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0,ie):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function he(D){let E=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let O=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),O){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,O.removeEventListener("dispose",se)};O.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=O}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let O=D.texture.mipmaps;O&&O.length>0?ue(E.__webglFramebuffer[0],D):ue(E.__webglFramebuffer,D)}else if(Y){E.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[O]),E.__webglDepthbuffer[O]===void 0)E.__webglDepthbuffer[O]=r.createRenderbuffer(),le(E.__webglDepthbuffer[O],D,!1);else{let se=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[O];r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ie)}}else{let O=D.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),le(E.__webglDepthbuffer,D,!1);else{let se=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ie)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(D,E,Y){let O=n.get(D);E!==void 0&&J(O.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&he(D)}function P(D){let E=D.texture,Y=n.get(D),O=n.get(E);D.addEventListener("dispose",A);let se=D.textures,ie=D.isWebGLCubeRenderTarget===!0,Ae=se.length>1;if(Ae||(O.__webglTexture===void 0&&(O.__webglTexture=r.createTexture()),O.__version=E.version,a.memory.textures++),ie){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)Y.__webglFramebuffer[ge][Ce]=r.createFramebuffer()}else Y.__webglFramebuffer[ge]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<E.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let ge=0,Ce=se.length;ge<Ce;ge++){let Ie=n.get(se[ge]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&fe(D)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){let Ce=se[ge];Y.__webglColorRenderbuffer[ge]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[ge]);let Ie=s.convert(Ce.format,Ce.colorSpace),ve=s.convert(Ce.type),Ee=x(Ce.internalFormat,Ie,ve,Ce.colorSpace,D.isXRRenderTarget===!0),Ge=de(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge,Ee,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,Y.__webglColorRenderbuffer[ge])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),le(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ie){t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture),me(r.TEXTURE_CUBE_MAP,E);for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)J(Y.__webglFramebuffer[ge][Ce],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ce);else J(Y.__webglFramebuffer[ge],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(E)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ge=0,Ce=se.length;ge<Ce;ge++){let Ie=se[ge],ve=n.get(Ie),Ee=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ee=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ve.__webglTexture),me(Ee,Ie),J(Y.__webglFramebuffer,D,Ie,r.COLOR_ATTACHMENT0+ge,Ee,0),g(Ie)&&p(Ee)}t.unbindTexture()}else{let ge=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ge=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ge,O.__webglTexture),me(ge,E),E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)J(Y.__webglFramebuffer[Ce],D,E,r.COLOR_ATTACHMENT0,ge,Ce);else J(Y.__webglFramebuffer,D,E,r.COLOR_ATTACHMENT0,ge,0);g(E)&&p(ge),t.unbindTexture()}D.depthBuffer&&he(D)}function q(D){let E=D.textures;for(let Y=0,O=E.length;Y<O;Y++){let se=E[Y];if(g(se)){let ie=v(D),Ae=n.get(se).__webglTexture;t.bindTexture(ie,Ae),p(ie),t.unbindTexture()}}}let H=[],W=[];function ee(D){if(D.samples>0){if(fe(D)===!1){let E=D.textures,Y=D.width,O=D.height,se=r.COLOR_BUFFER_BIT,ie=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=n.get(D),ge=E.length>1;if(ge)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Ce=D.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),ge){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ie]);let ve=n.get(E[Ie]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ve,0)}r.blitFramebuffer(0,0,Y,O,0,0,Y,O,se,r.NEAREST),c===!0&&(H.length=0,W.length=0,H.push(r.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(H.push(ie),W.push(ie),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ge)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ie]);let ve=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.TEXTURE_2D,ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function de(D){return Math.min(i.maxSamples,D.samples)}function fe(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(D){let E=a.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Be(D,E){let Y=D.colorSpace,O=D.format,se=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==$t&&Y!==ir&&(st.getTransfer(Y)===yt?(O!==dn||se!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function We(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=B,this.rebindTextures=K,this.setupRenderTarget=P,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=J,this.useMultisampledRTT=fe}function ix(r,e){function t(n,i=ir){let s,a=st.getTransfer(i);if(n===An)return r.UNSIGNED_BYTE;if(n===Xl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Qd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zd)return r.BYTE;if(n===$d)return r.SHORT;if(n===ua)return r.UNSIGNED_SHORT;if(n===ql)return r.INT;if(n===nr)return r.UNSIGNED_INT;if(n===sn)return r.FLOAT;if(n===Et)return r.HALF_FLOAT;if(n===tf)return r.ALPHA;if(n===nf)return r.RGB;if(n===dn)return r.RGBA;if(n===Ws)return r.DEPTH_COMPONENT;if(n===Dr)return r.DEPTH_STENCIL;if(n===Kl)return r.RED;if(n===Uo)return r.RED_INTEGER;if(n===No)return r.RG;if(n===Yl)return r.RG_INTEGER;if(n===Jl)return r.RGBA_INTEGER;if(n===Fo||n===ko||n===Oo||n===Bo)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===$l||n===Ql||n===eu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Zl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tu||n===nu||n===iu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tu||n===nu)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===iu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ru||n===su||n===au||n===ou||n===cu||n===lu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===bu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ru)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===su)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===du)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bu)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vu||n===xu||n===_u)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vu)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_u)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Mu||n===Su||n===wu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var ZT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$T=`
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

}`,Zm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:ZT,fragmentShader:$T,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new sa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$m=class extends si{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new Zm,p={},v=t.getContextAttributes(),x=null,_=null,w=[],S=[],A=new ce,T=null,M=new At;M.viewport=new at;let y=new At;y.viewport=new at;let R=[M,y],L=new Pl,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let z=w[V];return z===void 0&&(z=new Js,w[V]=z),z.getTargetRaySpace()},this.getControllerGrip=function(V){let z=w[V];return z===void 0&&(z=new Js,w[V]=z),z.getGripSpace()},this.getHand=function(V){let z=w[V];return z===void 0&&(z=new Js,w[V]=z),z.getHandSpace()};function U(V){let z=S.indexOf(V.inputSource);if(z===-1)return;let J=w[z];J!==void 0&&(J.update(V.inputSource,V.frame,l||a),J.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",$);for(let V=0;V<w.length;V++){let z=S[V];z!==null&&(S[V]=null,w[V].disconnect(z))}N=null,F=null,g.reset();for(let V in p)delete p[V];e.setRenderTarget(x),f=null,d=null,h=null,i=null,_=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,le=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?Dr:Ws,le=v.stencil?Ir:nr);let he={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(he),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new wt(d.textureWidth,d.textureHeight,{format:dn,type:An,depthTexture:new cs(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new wt(f.framebufferWidth,f.framebufferHeight,{format:dn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(V){for(let z=0;z<V.removed.length;z++){let J=V.removed[z],le=S.indexOf(J);le>=0&&(S[le]=null,w[le].disconnect(J))}for(let z=0;z<V.added.length;z++){let J=V.added[z],le=S.indexOf(J);if(le===-1){for(let he=0;he<w.length;he++)if(he>=S.length){S.push(J),le=he;break}else if(S[he]===null){S[he]=J,le=he;break}if(le===-1)break}let ue=w[le];ue&&ue.connect(J)}}let B=new C,te=new C;function Q(V,z,J){B.setFromMatrixPosition(z.matrixWorld),te.setFromMatrixPosition(J.matrixWorld);let le=B.distanceTo(te),ue=z.projectionMatrix.elements,he=J.projectionMatrix.elements,K=ue[14]/(ue[10]-1),P=ue[14]/(ue[10]+1),q=(ue[9]+1)/ue[5],H=(ue[9]-1)/ue[5],W=(ue[8]-1)/ue[0],ee=(he[8]+1)/he[0],de=K*W,fe=K*ee,be=le/(-W+ee),Be=be*-W;if(z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Be),V.translateZ(be),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ue[10]===-1)V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let We=K+be,D=P+be,E=de-Be,Y=fe+(le-Be),O=q*P/D*We,se=H*P/D*We;V.projectionMatrix.makePerspective(E,Y,O,se,We,D),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ne(V,z){z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let z=V.near,J=V.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(J=g.depthFar)),L.near=y.near=M.near=z,L.far=y.far=M.far=J,(N!==L.near||F!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,F=L.far),L.layers.mask=V.layers.mask|6,M.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let le=V.parent,ue=L.cameras;ne(L,le);for(let he=0;he<ue.length;he++)ne(ue[he],le);ue.length===2?Q(L,M,y):L.projectionMatrix.copy(M.projectionMatrix),me(V,L,le)};function me(V,z,J){J===null?V.matrix.copy(z.matrixWorld):(V.matrix.copy(J.matrixWorld),V.matrix.invert(),V.matrix.multiply(z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Xs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(V){return p[V]};let Re=null;function X(V,z){if(u=z.getViewerPose(l||a),m=z,u!==null){let J=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let le=!1;J.length!==L.cameras.length&&(L.cameras.length=0,le=!0);for(let P=0;P<J.length;P++){let q=J[P],H=null;if(f!==null)H=f.getViewport(q);else{let ee=h.getViewSubImage(d,q);H=ee.viewport,P===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let W=R[P];W===void 0&&(W=new At,W.layers.enable(P),W.viewport=new at,R[P]=W),W.matrix.fromArray(q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(H.x,H.y,H.width,H.height),P===0&&(L.matrix.copy(W.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),le===!0&&L.cameras.push(W)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let P=h.getDepthInformation(J[0]);P&&P.isValid&&P.texture&&g.init(P,i.renderState)}if(ue&&ue.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<J.length;P++){let q=J[P].camera;if(q){let H=p[q];H||(H=new lo,p[q]=H);let W=h.getCameraImage(q);H.sourceTexture=W}}}}for(let J=0;J<w.length;J++){let le=S[J],ue=w[J];le!==null&&ue!==void 0&&ue.update(le,z,l||a)}Re&&Re(V,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let re=new $v;re.setAnimationLoop(X),this.setAnimationLoop=function(V){Re=V},this.dispose=function(){}}},pa=new qn,QT=new Oe;function eA(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Lm(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),b(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,_=v.envMapRotation;x&&(g.envMap.value=x,pa.copy(_),pa.x*=-1,pa.y*=-1,pa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pa.y*=-1,pa.z*=-1),g.envMapRotation.value.setFromMatrix4(QT.makeRotationFromEuler(pa)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tA(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=i[v.id];_===void 0&&(m(v),_=u(v),i[v.id]=_,v.addEventListener("dispose",g));let w=x.program;n.updateUBOMapping(v,w);let S=e.render.frame;s[v.id]!==S&&(d(v),s[v.id]=S)}function u(v){let x=h();v.__bindingPointIndex=x;let _=r.createBuffer(),w=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,_),_}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=i[v.id],_=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let S=0,A=_.length;S<A;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,y=T.length;M<y;M++){let R=T[M];if(f(R,S,M,w)===!0){let L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],F=0;for(let U=0;U<N.length;U++){let k=N[U],$=b(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,L+F,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,x,_,w){let S=v.value,A=x+"_"+_;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let T=w[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(v){let x=v.uniforms,_=0,w=16;for(let A=0,T=x.length;A<T;A++){let M=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,R=M.length;y<R;y++){let L=M[y],N=Array.isArray(L.value)?L.value:[L.value];for(let F=0,U=N.length;F<U;F++){let k=N[F],$=b(k),B=_%w,te=B%$.boundary,Q=B+te;_+=te,Q!==0&&w-Q<$.storage&&(_+=w-Q),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=$.storage}}}let S=_%w;return S>0&&(_+=w-S),v.__size=_,v.__cache={},this}function b(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){let x=v.target;x.removeEventListener("dispose",g);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function p(){for(let v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Ru=class{constructor(e={}){let{canvas:t=Dm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=dt;let S=0,A=0,T=null,M=-1,y=null,R=new at,L=new at,N=null,F=new _e(0),U=0,k=t.width,$=t.height,B=1,te=null,Q=null,ne=new at(0,0,k,$),me=new at(0,0,k,$),Re=!1,X=new Di,re=!1,V=!1,z=new Oe,J=new C,le=new at,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function K(){return T===null?B:1}let P=n;function q(I,j){return t.getContext(I,j)}try{let I={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),P===null){let j="webgl2";if(P=q(j,I),P===null)throw q(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let H,W,ee,de,fe,be,Be,We,D,E,Y,O,se,ie,Ae,ge,Ce,Ie,ve,Ee,Ge,Ne,ye,qe;function G(){H=new _w(P),H.init(),Ne=new ix(P,H),W=new fw(P,H,e,Ne),ee=new YT(P,H),W.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),de=new Sw(P),fe=new FT,be=new JT(P,H,ee,fe,W,Ne,de),Be=new mw(_),We=new xw(_),D=new C1(P),ye=new hw(P,D),E=new yw(P,D,de,ye),Y=new Tw(P,E,D,de),ve=new ww(P,W,be),ge=new pw(fe),O=new NT(_,Be,We,H,W,ye,ge),se=new eA(_,fe),ie=new OT,Ae=new WT(H),Ie=new uw(_,Be,We,ee,Y,f,c),Ce=new jT(_,Y,W),qe=new tA(P,de,W,ee),Ee=new dw(P,H,de),Ge=new Mw(P,H,de),de.programs=O.programs,_.capabilities=W,_.extensions=H,_.properties=fe,_.renderLists=ie,_.shadowMap=Ce,_.state=ee,_.info=de}G();let xe=new $m(_,P);this.xr=xe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=H.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=H.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(k,$,!1))},this.getSize=function(I){return I.set(k,$)},this.setSize=function(I,j,ae=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,$=j,t.width=Math.floor(I*B),t.height=Math.floor(j*B),ae===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(k*B,$*B).floor()},this.setDrawingBufferSize=function(I,j,ae){k=I,$=j,B=ae,t.width=Math.floor(I*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(ne)},this.setViewport=function(I,j,ae,oe){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,j,ae,oe),ee.viewport(R.copy(ne).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(me)},this.setScissor=function(I,j,ae,oe){I.isVector4?me.set(I.x,I.y,I.z,I.w):me.set(I,j,ae,oe),ee.scissor(L.copy(me).multiplyScalar(B).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(I){ee.setScissorTest(Re=I)},this.setOpaqueSort=function(I){te=I},this.setTransparentSort=function(I){Q=I},this.getClearColor=function(I){return I.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ae=!0){let oe=0;if(I){let Z=!1;if(T!==null){let we=T.texture.format;Z=we===Jl||we===Yl||we===Uo}if(Z){let we=T.texture.type,Le=we===An||we===nr||we===ua||we===Ir||we===Xl||we===jl,He=Ie.getClearColor(),ke=Ie.getClearAlpha(),Je=He.r,$e=He.g,je=He.b;Le?(m[0]=Je,m[1]=$e,m[2]=je,m[3]=ke,P.clearBufferuiv(P.COLOR,0,m)):(b[0]=Je,b[1]=$e,b[2]=je,b[3]=ke,P.clearBufferiv(P.COLOR,0,b))}else oe|=P.COLOR_BUFFER_BIT}j&&(oe|=P.DEPTH_BUFFER_BIT),ae&&(oe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ie.dispose(),ie.dispose(),Ae.dispose(),fe.dispose(),Be.dispose(),We.dispose(),Y.dispose(),ye.dispose(),qe.dispose(),O.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",qi),xe.removeEventListener("sessionend",m0),Es.stop()};function Te(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=de.autoReset,j=Ce.enabled,ae=Ce.autoUpdate,oe=Ce.needsUpdate,Z=Ce.type;G(),de.autoReset=I,Ce.enabled=j,Ce.autoUpdate=ae,Ce.needsUpdate=oe,Ce.type=Z}function Me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function pe(I){let j=I.target;j.removeEventListener("dispose",pe),Ve(j)}function Ve(I){ze(I),fe.remove(I)}function ze(I){let j=fe.get(I).programs;j!==void 0&&(j.forEach(function(ae){O.releaseProgram(ae)}),I.isShaderMaterial&&O.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ae,oe,Z,we){j===null&&(j=ue);let Le=Z.isMesh&&Z.matrixWorld.determinant()<0,He=E_(I,j,ae,oe,Z);ee.setMaterial(oe,Le);let ke=ae.index,Je=1;if(oe.wireframe===!0){if(ke=E.getWireframeAttribute(ae),ke===void 0)return;Je=2}let $e=ae.drawRange,je=ae.attributes.position,ut=$e.start*Je,Mt=($e.start+$e.count)*Je;we!==null&&(ut=Math.max(ut,we.start*Je),Mt=Math.min(Mt,(we.start+we.count)*Je)),ke!==null?(ut=Math.max(ut,0),Mt=Math.min(Mt,ke.count)):je!=null&&(ut=Math.max(ut,0),Mt=Math.min(Mt,je.count));let Gt=Mt-ut;if(Gt<0||Gt===1/0)return;ye.setup(Z,oe,He,ae,ke);let Ct,St=Ee;if(ke!==null&&(Ct=D.get(ke),St=Ge,St.setIndex(Ct)),Z.isMesh)oe.wireframe===!0?(ee.setLineWidth(oe.wireframeLinewidth*K()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(Z.isLine){let Ye=oe.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*K()),Z.isLineSegments?St.setMode(P.LINES):Z.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else Z.isPoints?St.setMode(P.POINTS):Z.isSprite&&St.setMode(P.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))St.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ye=Z._multiDrawStarts,kt=Z._multiDrawCounts,mt=Z._multiDrawCount,$n=ke?D.get(ke).bytesPerElement:1,Pa=fe.get(oe).currentProgram.getUniforms();for(let Qn=0;Qn<mt;Qn++)Pa.setValue(P,"_gl_DrawID",Qn),St.render(Ye[Qn]/$n,kt[Qn])}else if(Z.isInstancedMesh)St.renderInstances(ut,Gt,Z.count);else if(ae.isInstancedBufferGeometry){let Ye=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,kt=Math.min(ae.instanceCount,Ye);St.renderInstances(ut,Gt,kt)}else St.render(ut,Gt)};function bt(I,j,ae){I.transparent===!0&&I.side===Pt&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,nh(I,j,ae),I.side=gi,I.needsUpdate=!0,nh(I,j,ae),I.side=Pt):nh(I,j,ae)}this.compile=function(I,j,ae=null){ae===null&&(ae=I),p=Ae.get(ae),p.init(j),x.push(p),ae.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),I!==ae&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let oe=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){let He=we[Le];bt(He,ae,Z),oe.add(He)}else bt(we,ae,Z),oe.add(we)}),p=x.pop(),oe},this.compileAsync=function(I,j,ae=null){let oe=this.compile(I,j,ae);return new Promise(Z=>{function we(){if(oe.forEach(function(Le){fe.get(Le).currentProgram.isReady()&&oe.delete(Le)}),oe.size===0){Z(I);return}setTimeout(we,10)}H.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let _t=null;function dr(I){_t&&_t(I)}function qi(){Es.stop()}function m0(){Es.start()}let Es=new $v;Es.setAnimationLoop(dr),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(I){_t=I,xe.setAnimationLoop(I),I===null?Es.stop():Es.start()},xe.addEventListener("sessionstart",qi),xe.addEventListener("sessionend",m0),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(j),j=xe.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,j,T),p=Ae.get(I,x.length),p.init(j),x.push(p),z.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X.setFromProjectionMatrix(z,Hn,j.reversedDepth),V=this.localClippingEnabled,re=ge.init(this.clippingPlanes,V),g=ie.get(I,v.length),g.init(),v.push(g),xe.enabled===!0&&xe.isPresenting===!0){let we=_.xr.getDepthSensingMesh();we!==null&&Yf(we,j,-1/0,_.sortObjects)}Yf(I,j,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(te,Q),he=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,he&&Ie.addToRenderList(g,I),this.info.render.frame++,re===!0&&ge.beginShadows();let ae=p.state.shadowsArray;Ce.render(ae,I,j),re===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,Z=g.transmissive;if(p.setupLights(),j.isArrayCamera){let we=j.cameras;if(Z.length>0)for(let Le=0,He=we.length;Le<He;Le++){let ke=we[Le];b0(oe,Z,I,ke)}he&&Ie.render(I);for(let Le=0,He=we.length;Le<He;Le++){let ke=we[Le];g0(g,I,ke,ke.viewport)}}else Z.length>0&&b0(oe,Z,I,j),he&&Ie.render(I),g0(g,I,j);T!==null&&A===0&&(be.updateMultisampleRenderTarget(T),be.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(_,I,j),ye.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],re===!0&&ge.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Yf(I,j,ae,oe){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){oe&&le.setFromMatrixPosition(I.matrixWorld).applyMatrix4(z);let Le=Y.update(I),He=I.material;He.visible&&g.push(I,Le,He,ae,le.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||X.intersectsObject(I))){let Le=Y.update(I),He=I.material;if(oe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),le.copy(I.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),le.copy(Le.boundingSphere.center)),le.applyMatrix4(I.matrixWorld).applyMatrix4(z)),Array.isArray(He)){let ke=Le.groups;for(let Je=0,$e=ke.length;Je<$e;Je++){let je=ke[Je],ut=He[je.materialIndex];ut&&ut.visible&&g.push(I,Le,ut,ae,le.z,je)}}else He.visible&&g.push(I,Le,He,ae,le.z,null)}}let we=I.children;for(let Le=0,He=we.length;Le<He;Le++)Yf(we[Le],j,ae,oe)}function g0(I,j,ae,oe){let Z=I.opaque,we=I.transmissive,Le=I.transparent;p.setupLightsView(ae),re===!0&&ge.setGlobalState(_.clippingPlanes,ae),oe&&ee.viewport(R.copy(oe)),Z.length>0&&th(Z,j,ae),we.length>0&&th(we,j,ae),Le.length>0&&th(Le,j,ae),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function b0(I,j,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new wt(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Et:An,minFilter:mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let we=p.state.transmissionRenderTarget[oe.id],Le=oe.viewport||R;we.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),ke=_.getActiveCubeFace(),Je=_.getActiveMipmapLevel();_.setRenderTarget(we),_.getClearColor(F),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),he&&Ie.render(ae);let $e=_.toneMapping;_.toneMapping=yi;let je=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),re===!0&&ge.setGlobalState(_.clippingPlanes,oe),th(I,ae,oe),be.updateMultisampleRenderTarget(we),be.updateRenderTargetMipmap(we),H.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Mt=0,Gt=j.length;Mt<Gt;Mt++){let Ct=j[Mt],St=Ct.object,Ye=Ct.geometry,kt=Ct.material,mt=Ct.group;if(kt.side===Pt&&St.layers.test(oe.layers)){let $n=kt.side;kt.side=pn,kt.needsUpdate=!0,v0(St,ae,oe,Ye,kt,mt),kt.side=$n,kt.needsUpdate=!0,ut=!0}}ut===!0&&(be.updateMultisampleRenderTarget(we),be.updateRenderTargetMipmap(we))}_.setRenderTarget(He,ke,Je),_.setClearColor(F,U),je!==void 0&&(oe.viewport=je),_.toneMapping=$e}function th(I,j,ae){let oe=j.isScene===!0?j.overrideMaterial:null;for(let Z=0,we=I.length;Z<we;Z++){let Le=I[Z],He=Le.object,ke=Le.geometry,Je=Le.group,$e=Le.material;$e.allowOverride===!0&&oe!==null&&($e=oe),He.layers.test(ae.layers)&&v0(He,j,ae,ke,$e,Je)}}function v0(I,j,ae,oe,Z,we){I.onBeforeRender(_,j,ae,oe,Z,we),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(_,j,ae,oe,I,we),Z.transparent===!0&&Z.side===Pt&&Z.forceSinglePass===!1?(Z.side=pn,Z.needsUpdate=!0,_.renderBufferDirect(ae,j,oe,Z,I,we),Z.side=gi,Z.needsUpdate=!0,_.renderBufferDirect(ae,j,oe,Z,I,we),Z.side=Pt):_.renderBufferDirect(ae,j,oe,Z,I,we),I.onAfterRender(_,j,ae,oe,Z,we)}function nh(I,j,ae){j.isScene!==!0&&(j=ue);let oe=fe.get(I),Z=p.state.lights,we=p.state.shadowsArray,Le=Z.state.version,He=O.getParameters(I,Z.state,we,j,ae),ke=O.getProgramCacheKey(He),Je=oe.programs;oe.environment=I.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(I.isMeshStandardMaterial?We:Be).get(I.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Je===void 0&&(I.addEventListener("dispose",pe),Je=new Map,oe.programs=Je);let $e=Je.get(ke);if($e!==void 0){if(oe.currentProgram===$e&&oe.lightsStateVersion===Le)return _0(I,He),$e}else He.uniforms=O.getUniforms(I),I.onBeforeCompile(He,_),$e=O.acquireProgram(He,ke),Je.set(ke,$e),oe.uniforms=He.uniforms;let je=oe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(je.clippingPlanes=ge.uniform),_0(I,He),oe.needsLights=C_(I),oe.lightsStateVersion=Le,oe.needsLights&&(je.ambientLightColor.value=Z.state.ambient,je.lightProbe.value=Z.state.probe,je.directionalLights.value=Z.state.directional,je.directionalLightShadows.value=Z.state.directionalShadow,je.spotLights.value=Z.state.spot,je.spotLightShadows.value=Z.state.spotShadow,je.rectAreaLights.value=Z.state.rectArea,je.ltc_1.value=Z.state.rectAreaLTC1,je.ltc_2.value=Z.state.rectAreaLTC2,je.pointLights.value=Z.state.point,je.pointLightShadows.value=Z.state.pointShadow,je.hemisphereLights.value=Z.state.hemi,je.directionalShadowMap.value=Z.state.directionalShadowMap,je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,je.spotShadowMap.value=Z.state.spotShadowMap,je.spotLightMatrix.value=Z.state.spotLightMatrix,je.spotLightMap.value=Z.state.spotLightMap,je.pointShadowMap.value=Z.state.pointShadowMap,je.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=$e,oe.uniformsList=null,$e}function x0(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Ho.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function _0(I,j){let ae=fe.get(I);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function E_(I,j,ae,oe,Z){j.isScene!==!0&&(j=ue),be.resetTextureUnits();let we=j.fog,Le=oe.isMeshStandardMaterial?j.environment:null,He=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:$t,ke=(oe.isMeshStandardMaterial?We:Be).get(oe.envMap||Le),Je=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,$e=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),je=!!ae.morphAttributes.position,ut=!!ae.morphAttributes.normal,Mt=!!ae.morphAttributes.color,Gt=yi;oe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Gt=_.toneMapping);let Ct=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Ye=fe.get(oe),kt=p.state.lights;if(re===!0&&(V===!0||I!==y)){let Rn=I===y&&oe.id===M;ge.setState(oe,I,Rn)}let mt=!1;oe.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==kt.state.version||Ye.outputColorSpace!==He||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==ke||oe.fog===!0&&Ye.fog!==we||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==$e||Ye.morphTargets!==je||Ye.morphNormals!==ut||Ye.morphColors!==Mt||Ye.toneMapping!==Gt||Ye.morphTargetsCount!==St)&&(mt=!0):(mt=!0,Ye.__version=oe.version);let $n=Ye.currentProgram;mt===!0&&($n=nh(oe,j,Z));let Pa=!1,Qn=!1,fc=!1,Ot=$n.getUniforms(),di=Ye.uniforms;if(ee.useProgram($n.program)&&(Pa=!0,Qn=!0,fc=!0),oe.id!==M&&(M=oe.id,Qn=!0),Pa||y!==I){ee.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ot.setValue(P,"projectionMatrix",I.projectionMatrix),Ot.setValue(P,"viewMatrix",I.matrixWorldInverse);let Bn=Ot.map.cameraPosition;Bn!==void 0&&Bn.setValue(P,J.setFromMatrixPosition(I.matrixWorld)),W.logarithmicDepthBuffer&&Ot.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ot.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,Qn=!0,fc=!0)}if(Z.isSkinnedMesh){Ot.setOptional(P,Z,"bindMatrix"),Ot.setOptional(P,Z,"bindMatrixInverse");let Rn=Z.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ot.setValue(P,"boneTexture",Rn.boneTexture,be))}Z.isBatchedMesh&&(Ot.setOptional(P,Z,"batchingTexture"),Ot.setValue(P,"batchingTexture",Z._matricesTexture,be),Ot.setOptional(P,Z,"batchingIdTexture"),Ot.setValue(P,"batchingIdTexture",Z._indirectTexture,be),Ot.setOptional(P,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ot.setValue(P,"batchingColorTexture",Z._colorsTexture,be));let fi=ae.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ve.update(Z,ae,$n),(Qn||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,Ot.setValue(P,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(di.envMap.value=ke,di.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&j.environment!==null&&(di.envMapIntensity.value=j.environmentIntensity),Qn&&(Ot.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&R_(di,fc),we&&oe.fog===!0&&se.refreshFogUniforms(di,we),se.refreshMaterialUniforms(di,oe,B,$,p.state.transmissionRenderTarget[I.id]),Ho.upload(P,x0(Ye),di,be)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Ho.upload(P,x0(Ye),di,be),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ot.setValue(P,"center",Z.center),Ot.setValue(P,"modelViewMatrix",Z.modelViewMatrix),Ot.setValue(P,"normalMatrix",Z.normalMatrix),Ot.setValue(P,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Rn=oe.uniformsGroups;for(let Bn=0,Jf=Rn.length;Bn<Jf;Bn++){let Rs=Rn[Bn];qe.update(Rs,$n),qe.bind(Rs,$n)}}return $n}function R_(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function C_(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,j,ae){let oe=fe.get(I);oe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),fe.get(I.texture).__webglTexture=j,fe.get(I.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ae,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let ae=fe.get(I);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0};let P_=P.createFramebuffer();this.setRenderTarget=function(I,j=0,ae=0){T=I,S=j,A=ae;let oe=!0,Z=null,we=!1,Le=!1;if(I){let ke=fe.get(I);if(ke.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(P.FRAMEBUFFER,null),oe=!1;else if(ke.__webglFramebuffer===void 0)be.setupRenderTarget(I);else if(ke.__hasExternalTextures)be.rebindTextures(I,fe.get(I.texture).__webglTexture,fe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(ke.__boundDepthTexture!==je){if(je!==null&&fe.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(I)}}let Je=I.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Le=!0);let $e=fe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[j])?Z=$e[j][ae]:Z=$e[j],we=!0):I.samples>0&&be.useMultisampledRTT(I)===!1?Z=fe.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?Z=$e[ae]:Z=$e,R.copy(I.viewport),L.copy(I.scissor),N=I.scissorTest}else R.copy(ne).multiplyScalar(B).floor(),L.copy(me).multiplyScalar(B).floor(),N=Re;if(ae!==0&&(Z=P_),ee.bindFramebuffer(P.FRAMEBUFFER,Z)&&oe&&ee.drawBuffers(I,Z),ee.viewport(R),ee.scissor(L),ee.setScissorTest(N),we){let ke=fe.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke.__webglTexture,ae)}else if(Le){let ke=j;for(let Je=0;Je<I.textures.length;Je++){let $e=fe.get(I.textures[Je]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Je,$e.__webglTexture,ae,ke)}}else if(I!==null&&ae!==0){let ke=fe.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,ae)}M=-1},this.readRenderTargetPixels=function(I,j,ae,oe,Z,we,Le,He=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(ke=ke[Le]),ke){ee.bindFramebuffer(P.FRAMEBUFFER,ke);try{let Je=I.textures[He],$e=Je.format,je=Je.type;if(!W.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-oe&&ae>=0&&ae<=I.height-Z&&(I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+He),P.readPixels(j,ae,oe,Z,Ne.convert($e),Ne.convert(je),we))}finally{let Je=T!==null?fe.get(T).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(I,j,ae,oe,Z,we,Le,He=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(ke=ke[Le]),ke)if(j>=0&&j<=I.width-oe&&ae>=0&&ae<=I.height-Z){ee.bindFramebuffer(P.FRAMEBUFFER,ke);let Je=I.textures[He],$e=Je.format,je=Je.type;if(!W.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.bufferData(P.PIXEL_PACK_BUFFER,we.byteLength,P.STREAM_READ),I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+He),P.readPixels(j,ae,oe,Z,Ne.convert($e),Ne.convert(je),0);let Mt=T!==null?fe.get(T).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,Mt);let Gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await xv(P,Gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,we),P.deleteBuffer(ut),P.deleteSync(Gt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ae=0){let oe=Math.pow(2,-ae),Z=Math.floor(I.image.width*oe),we=Math.floor(I.image.height*oe),Le=j!==null?j.x:0,He=j!==null?j.y:0;be.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,ae,0,0,Le,He,Z,we),ee.unbindTexture()};let I_=P.createFramebuffer(),D_=P.createFramebuffer();this.copyTextureToTexture=function(I,j,ae=null,oe=null,Z=0,we=null){we===null&&(Z!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=Z,Z=0):we=0);let Le,He,ke,Je,$e,je,ut,Mt,Gt,Ct=I.isCompressedTexture?I.mipmaps[we]:I.image;if(ae!==null)Le=ae.max.x-ae.min.x,He=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,Je=ae.min.x,$e=ae.min.y,je=ae.isBox3?ae.min.z:0;else{let fi=Math.pow(2,-Z);Le=Math.floor(Ct.width*fi),He=Math.floor(Ct.height*fi),I.isDataArrayTexture?ke=Ct.depth:I.isData3DTexture?ke=Math.floor(Ct.depth*fi):ke=1,Je=0,$e=0,je=0}oe!==null?(ut=oe.x,Mt=oe.y,Gt=oe.z):(ut=0,Mt=0,Gt=0);let St=Ne.convert(j.format),Ye=Ne.convert(j.type),kt;j.isData3DTexture?(be.setTexture3D(j,0),kt=P.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(be.setTexture2DArray(j,0),kt=P.TEXTURE_2D_ARRAY):(be.setTexture2D(j,0),kt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,j.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,j.unpackAlignment);let mt=P.getParameter(P.UNPACK_ROW_LENGTH),$n=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Pa=P.getParameter(P.UNPACK_SKIP_PIXELS),Qn=P.getParameter(P.UNPACK_SKIP_ROWS),fc=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je);let Ot=I.isDataArrayTexture||I.isData3DTexture,di=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let fi=fe.get(I),Rn=fe.get(j),Bn=fe.get(fi.__renderTarget),Jf=fe.get(Rn.__renderTarget);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jf.__webglFramebuffer);for(let Rs=0;Rs<ke;Rs++)Ot&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(I).__webglTexture,Z,je+Rs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(j).__webglTexture,we,Gt+Rs)),P.blitFramebuffer(Je,$e,Le,He,ut,Mt,Le,He,P.DEPTH_BUFFER_BIT,P.NEAREST);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||fe.has(I)){let fi=fe.get(I),Rn=fe.get(j);ee.bindFramebuffer(P.READ_FRAMEBUFFER,I_),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,D_);for(let Bn=0;Bn<ke;Bn++)Ot?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fi.__webglTexture,Z,je+Bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fi.__webglTexture,Z),di?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rn.__webglTexture,we,Gt+Bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rn.__webglTexture,we),Z!==0?P.blitFramebuffer(Je,$e,Le,He,ut,Mt,Le,He,P.COLOR_BUFFER_BIT,P.NEAREST):di?P.copyTexSubImage3D(kt,we,ut,Mt,Gt+Bn,Je,$e,Le,He):P.copyTexSubImage2D(kt,we,ut,Mt,Je,$e,Le,He);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else di?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(kt,we,ut,Mt,Gt,Le,He,ke,St,Ye,Ct.data):j.isCompressedArrayTexture?P.compressedTexSubImage3D(kt,we,ut,Mt,Gt,Le,He,ke,St,Ct.data):P.texSubImage3D(kt,we,ut,Mt,Gt,Le,He,ke,St,Ye,Ct):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,we,ut,Mt,Le,He,St,Ye,Ct.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,we,ut,Mt,Ct.width,Ct.height,St,Ct.data):P.texSubImage2D(P.TEXTURE_2D,we,ut,Mt,Le,He,St,Ye,Ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$n),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pa),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,fc),we===0&&j.generateMipmaps&&P.generateMipmap(kt),ee.unbindTexture()},this.initRenderTarget=function(I){fe.get(I).__webglFramebuffer===void 0&&be.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?be.setTextureCube(I,0):I.isData3DTexture?be.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?be.setTexture2DArray(I,0):be.setTexture2D(I,0),ee.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,ee.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var rx={table_wood:{metres:.368,strength:1.56,files:["table_wood_detail.webp","table_wood_normal.webp","table_wood_roughness.webp"]},parquet_wood:{metres:.322,strength:1.17,files:["parquet_wood_detail.webp","parquet_wood_normal.webp","parquet_wood_roughness.webp"]},cabinet_wood:{metres:.41,strength:1.28,files:["cabinet_wood_detail.webp","cabinet_wood_normal.webp","cabinet_wood_roughness.webp"]},linen_fabric:{metres:.192,strength:1.32,files:["linen_fabric_detail.webp","linen_fabric_normal.webp","linen_fabric_roughness.webp"]},woven_textile:{metres:.336,strength:1.32,files:["woven_textile_detail.webp","woven_textile_normal.webp","woven_textile_roughness.webp"]},plaster_wall:{metres:.29,strength:.85,files:["plaster_wall_detail.webp","plaster_wall_normal.webp","plaster_wall_roughness.webp"]},hall_oak:{metres:1.536,strength:1.48,files:["hall_oak_detail.webp","hall_oak_normal.webp","hall_oak_roughness.webp"]}};var qo=Object.values(rx);async function ax(r,e,t){let n=t?512:1024,i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d",{willReadFrequently:!0}),a=new xi(r),o=new Uint8Array(n*n*4*qo.length);await Promise.all(qo.flatMap(({files:l},u)=>l.map(async(h,d)=>{let f=await a.loadAsync("./assets/pbr/"+h);s.drawImage(f,0,0,n,n);let m=s.getImageData(0,0,n,n).data,b=u*m.length+[2,0,3][d];for(let g=0;g<m.length;g+=4)o[b+g]=m[g],d===1&&(o[b+g+1]=m[g+1])})));let c=new yr(o,n,n,qo.length);return c.wrapS=c.wrapT=Zt,c.magFilter=vt,c.minFilter=mn,c.anisotropy=e,c.generateMipmaps=c.needsUpdate=!0,c}var sx=`
 flat varying vec2 finishID;
 varying vec3 metric,localN;
`,iA=`
 uniform highp sampler2DArray tiles;
 uniform mat3 normalMatrix;
 #ifdef USE_CLEARCOAT
  uniform vec3 skyColor;
  // Resolve the finite window solid angle lost in the low-frequency
  // room probe. Three's GGX clearcoat supplies the Fresnel response.
  vec3 windowRadiance(vec3 viewDir,vec3 N,float rough,vec3 pos){
   vec3 r=reflect(-viewDir,N)*mat3(viewMatrix);
   float t=(6.07-pos.x+.101*pos.z)/max(.1,r.x-.101*r.z);
   vec3 hit=pos+t*r;
   float d=min(abs(hit.z+1.),abs(hit.z+3.04));
   float edge=min(.55-d,min(hit.y-.86,2.59-.24*d*d-hit.y));
   float blur=max(.045,t*rough*rough*2.6);
   return skyColor*smoothstep(-blur,blur,edge)*smoothstep(.05,.45,r.x)*.82;
  }
 #endif
 const vec2 calibration[${qo.length}]=vec2[${qo.length}](${qo.map(r=>"vec2("+r.metres+","+r.strength+")").join(",")});

 // Project into a local tangent frame. Explicit gradients avoid sampling
 // coarse mip levels at a board boundary or a change of dominant axis.
 void projectTile(vec3 U,vec3 V,vec2 shift,float weight,float layer,float freq,
                  vec3 dx,vec3 dy,inout vec3 slope,inout vec2 pigment){
  mat3x2 frame=transpose(mat2x3(U,V))*freq;
  vec4 texel=textureGrad(tiles,vec3(frame*metric+shift,layer),frame*dx,frame*dy);
  vec2 n=texel.rg*2.-1.;
  slope+=weight*(n.x*U+n.y*V)*inversesqrt(max(.25,1.-dot(n,n)));
  pigment+=weight*texel.ba;
 }

 void applyFinish(inout vec3 albedo,inout float rough,inout vec3 normal,float face){
  vec3 dx=dFdx(metric),dy=dFdy(metric);
  int id=int(finishID.x);
  if(id==0)return;
  vec2 cal=calibration[id-1];
  float layer=float(id-1),freq=1./cal.x;
  int pattern=int(finishID.y);
  vec3 N=normalize(localN),w=N*N;
  w=w*w*w;w/=dot(w,vec3(1.));
  vec3 slope=vec3(0.);
  vec2 pigment=vec2(0.);
  vec3 X=vec3(1,0,0),Y=vec3(0,1,0),Z=vec3(0,0,1);
  float joint=0.;
  if(w.z>.0001){
   vec3 U=X,V=Y;
   vec2 shift=vec2(0.);
   if(pattern==1){
    // Berlin parquet shader, in units of one 73 mm stave. The two
    // directions alternate every five widths along the herringbone.
    vec3 A=vec3(.70650,.70771,0.),B=vec3(-.70771,.70650,0.);
    float x=dot(metric,A)/.073,y=dot(metric,B)/.073;
    float row=floor((x-y+1.)/10.);
    if(x<floor(y+row*5.)+row*5.)row-=1.;
    float strip=floor(y+row*5.);
    if(x-strip-row*5.<5.){U=B;V=A;}else{U=A;V=B;}
   }
   if(pattern==5){
    U=vec3(.99976,.02192,0.);
    V=vec3(-.02192,.99976,0.);
   }
   if(pattern>0&&pattern<6){
    float width=pattern==1?.073:pattern==5?.139:.15;
    float lengthM=pattern==1?.365:pattern==2?2.75:pattern==3?2.32:2.04;
    float a=dot(metric,U),b=dot(metric,V);
    if(pattern==3)a*=.95;
    if(pattern==5){a+=.417-dot(vec3(4.19,1.974,0.),U);b-=dot(vec3(4.19,1.974,0.),V);}
    float board=floor(a/width);
    if(pattern==1){
     // End joints start at the cross-stave's outside edge.
     b-=U.x<0.?board*.073:(board+1.)*.073;
    }else if(pattern!=5)b+=mod(board,2.)*.5*lengthM;
    float piece=pattern==5?sign(b)*step(.245,abs(b)):floor(b/lengthM);
    shift=fract(vec2(.75488,.56984)*board+vec2(.3313,.2171)*piece);
    vec2 edge=vec2(mod(a,width)-width*.5,mod(b,lengthM)-lengthM*.5);
    vec2 dist=.5*vec2(width,lengthM)-abs(edge);
    if(pattern==5){dist.y=abs(abs(b)-.245);edge.y=-sign(b)*(abs(b)-.245);}
    vec3 axis=dist.x<dist.y?U:V;
    float footprint=abs(dot(dx,axis))+abs(dot(dy,axis));
    float d=min(dist.x,dist.y);
    joint=(1.-smoothstep(.00012,.00135+footprint*.35,d))*.0015/(.0015+footprint);
    slope+=axis*sign(dist.x<dist.y?edge.x:edge.y)*.29*joint;
   }
   projectTile(U,V,shift,w.z,layer,freq,dx,dy,slope,pigment);
  }
  if(w.x>.0001)projectTile(Y,Z,vec2(0.),w.x,layer,freq,dx,dy,slope,pigment);
  if(w.y>.0001)projectTile(X,Z,vec2(0.),w.y,layer,freq,dx,dy,slope,pigment);
  float amount=pattern==6?.42:pattern==7?.34:1.;
  albedo*=max(.28,1.+amount*cal.y*(pigment.x-.5)-.32*joint);
  rough=clamp(pigment.y+.12*joint,.16,.97);
  if(id==6)rough=pattern==6?rough-.23:clamp(rough,.84,.92);
  if(pattern==3)rough+=.075;
  if(pattern==7)rough=clamp(pigment.y-.36,.48,.56);
  // Tangent slope to view space using the object's own moving basis.
  slope-=N*dot(N,slope);
  normal=normalize(normal+face*amount*(normalMatrix*vec3(slope.x,slope.z,-slope.y))/3200.);
 }
`;function ff(r,e){r.uniforms.tiles={value:e},r.vertexShader=`attribute vec2 _finish;
`+sx+r.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  finishID=_finish;
  metric=vec3(position.x,-position.z,position.y)/3200.;
  localN=vec3(normal.x,-normal.z,normal.y);`),r.fragmentShader=sx+iA+r.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",`
   applyFinish(diffuseColor.rgb,roughnessFactor,normal,faceDirection);
   #include <clearcoat_normal_fragment_begin>
   #ifdef USE_CLEARCOAT
    clearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.65));
   #endif`).replace("#include <lights_physical_fragment>",`
   #include <lights_physical_fragment>
   #ifdef USE_CLEARCOAT
    material.clearcoatRoughness=max(.14,material.roughness*.71);
   #endif`).replace("#include <lights_fragment_end>",`
   #ifdef USE_CLEARCOAT
    clearcoatRadiance+=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness)
      +windowRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness,at);
   #endif
   #include <lights_fragment_end>`).replace("#include <opaque_fragment>",`
   if(finishID.x==4.||finishID.x==5.){
    float rim=1.-max(0.,dot(normal,geometryViewDir));
    outgoingLight+=totalDiffuse*(finishID.x==4.?.38:.22)*rim*rim*rim;
   }
   #include <opaque_fragment>`)}var ox=["","#57c7dc","#edca60","#b18ae6","#70c68c","#e86d75","#628fea","#ed9e58"],cx=["1111","11/11","010/111","011/110","110/011","100/111","001/111"].map(r=>r.split("/").flatMap((e,t)=>[...e].flatMap((n,i)=>n==="1"?[[i,t]]:[]))),eg=r=>1+Math.max(...r.map(e=>e[0])),lx=r=>r.map(([e,t])=>[Math.max(...r.map(n=>n[1]))-t,e]),ux=()=>Array(10).fill(0),rA=r=>Math.floor((10-eg(r))/2);function hx(r=1,e={}){let t=document.createElement("canvas");t.width=640,t.height=400;let n=t.getContext("2d"),i=new os(t);i.colorSpace=dt,i.flipY=!1,i.anisotropy=r;let s={local:{position:[-2.944,1.11825,.198],target:[-2.944,1.11825,.878]},world:{position:[-.162,1.11825,10.234],target:[.518,1.11825,10.234]},fov:42},a=!1,o,c,l,u,h,d,f,m,b,g,p,v,x,_,w,S,A,T,M=()=>1+Math.floor(b/8);function y(){if(!c.length){c=[1,2,3,4,5,6,7];for(let he=6;he;he--){let K=Math.floor(Math.random()*(he+1));[c[he],c[K]]=[c[K],c[he]]}}return c.pop()}function R(he,K,P){return he.every(([q,H])=>K+q>=0&&K+q<10&&P+H>=0&&P+H<20&&!o[P+H][K+q])}function L(he,K,P){for(;R(he,K,P+1);)P++;return P}function N(){let he=1/0,K,P=h;for(let q=0;q<4;q++,P=lx(P))for(let H=0;H<=10-eg(P);H++){if(!R(P,H,0))continue;let W=L(P,H,0),ee=o.map(be=>be.slice());for(let[be,Be]of P)ee[W+Be][H+be]=u;let de=-9*ee.filter(be=>be.every(Boolean)).length,fe=0;for(let be=0;be<10;be++){let Be=0;ee.forEach((We,D)=>{We[be]?Be||=20-D:Be&&(de+=9)}),de+=Be+(be?Math.abs(Be-fe)*.7:0),fe=Be}de<he&&(he=de,K={s:P,u:H})}return K}function F(){u=l,l=y(),h=cx[u-1],d=rA(h),f=_=T=0,p=!R(h,d,f),p?a&&e.onGameOver?.(m):a||(S=N())}function U(){c=[],o=Array.from({length:20},ux),a||o.splice(16,4,...["0000000000","0000000060","0000220060","1111220660"].map(he=>[...he].map(Number))),b=m=v=w=0,x=[],g=!1,l=y(),F(),J()}function k(){for(let[he,K]of h)o[f+K][d+he]=u;x=o.flatMap((he,K)=>he.every(Boolean)?[K]:[]),x.length?(v=.23,a&&e.onClear?.(x.length)):F()}function $(){!a&&S&&(R(S.s,S.u,f)&&(h=S.s,d=S.u),S=null),R(h,d,f+1)?(f++,T=a?.075:0):k()}function B(he){if(!a)return!1;if(he==="exit")return ue(),!0;if(he==="restart"||p&&["drop","tap"].includes(he))return U(),!0;if(he==="pause"&&!p)g=!g;else if(!g&&!p&&!v){if(he==="left"||he==="right"){let K=d+(he==="left"?-1:1);R(h,K,f)&&(T=0,d=K,e.onMove?.())}else if(he==="rotate"){T=0;let K=lx(h);for(let[P,q]of[[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[0,-2]])if(R(K,d+P,f+q)){d+=P,f+=q,h=K,e.onRotate?.();break}}else if(he==="down")R(h,d,f+1)&&m++,$(),_=0;else if(he==="drop"){let K=L(h,d,f);m+=2*(K-f),f=K,e.onDrop?.(),k()}}return J(),!0}let te={a:"left",d:"right",s:"down",w:"rotate",arrowleft:"left",arrowright:"right",arrowup:"rotate",arrowdown:"down"," ":"drop",enter:"tap",escape:"exit",r:"restart",p:"pause"};function Q(he){let K=te[he.key.toLowerCase()];return!a||!K?!1:(he.preventDefault(),(!he.repeat||["left","right","down"].includes(K))&&B(K),!0)}function ne(he,K){if(!K||g||a&&p||(w+=Math.min(he,.25),!a&&w<1/15-1e-6))return;let P=w;if(w=0,v)v=Math.max(0,v-P),v||(o=[...x.map(ux),...o.filter((q,H)=>!x.includes(H))],m+=100*x.length**2*M(),b+=x.length,x=[],F());else{if(_+=P,p){_>1.5&&U();return}let q=a?Math.max(.085,.74*.83**(M()-1)):.134;if(T){let H=Math.round(18*(T/.075)**2);T=Math.max(0,T-P),_<q&&H!==Math.round(18*(T/.075)**2)&&J()}if(_<q)return;_-=q,$()}J()}let me="#111317",Re="#a3adba",X="#f3f5f8";function re(he,K,P,q,H){n.fillStyle=H,n.fillRect(he,K,P,q)}function V(he,K,P,q,H=Re,W=400){n.fillStyle=H,n.font=W+" "+q+'px "DejaVu Sans Mono",monospace',n.fillText(he,K,P)}function z(he,K,P,q=!1){q?(n.strokeStyle=ox[P],n.strokeRect(he+1.5,K+1.5,15,15)):re(he+1,K+1,17,17,ox[P])}function J(){re(0,0,640,400,me);for(let P=0;P<=10;P++)re(230+P*18,20,1,361,P===0||P===10?"#414957":"#22262d");for(let P=0;P<=20;P++)re(230,20+P*18,181,1,P===0||P===20?"#414957":"#22262d");if(o.forEach((P,q)=>{P.forEach((H,W)=>{H&&z(230+W*18,20+q*18,H)}),x.includes(q)&&re(231,21+q*18,179,17,"rgba(255,255,255,"+Math.sin(v/.23*Math.PI)+")")}),!v&&!p){let P=L(h,d,f);for(let[q,H]of h)z(230+(d+q)*18,20+(P+H)*18,u,!0);for(let[q,H]of h)z(230+(d+q)*18,20+(f+H)*18-Math.round(18*(T/.075)**2),u)}V("SCORE",444,35,14),V(String(m).padStart(6,"0"),442,70,34,X,700),V("LINES",444,106,14),V("LEVEL",534,106,14),V(b,443,134,24,X,700),V(M(),533,134,24,X,700),V("NEXT",444,171,14);let he=cx[l-1],K=206-9*(1+Math.max(...he.map(P=>P[1])));for(let[P,q]of he)z(480-eg(he)*9+P*18,K+q*18,l);V("\u2190 \u2192 Move \xB7 \u2191 Rotate",444,274,14),V("\u2193 Soft \xB7 Space Drop",444,298,14),V("Esc Exit",444,322,14),a||V("Click / F to Play",444,375,13),a&&(p||g)&&(re(231,164,179,72,me),n.textAlign="center",V(p?"Game over":"Paused",320,197,21,X,700),V(p?"Space / tap to retry":"P to resume",320,219,13),n.textAlign="left"),i.needsUpdate=!0}function le(){if(a)return;a=!0,U();let he=matchMedia("(any-pointer:coarse)").matches;A=document.createElement("div"),A.style.cssText="position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:4px;z-index:9999";for(let[K,P]of Object.entries({left:"\u25C0",rotate:"\u21BB",down:"\u25BC",drop:"\u2913",right:"\u25B6",pause:"\u2161",exit:"Exit"})){if(!he&&K!=="exit")continue;let q=document.createElement("button");q.textContent=P,q.setAttribute("aria-label",K),q.style.cssText="background:#111317;color:#f3f5f8;border:1px solid #ffffff50;border-radius:4px;min-width:min(12vw,48px);height:44px;touch-action:none;cursor:pointer;font-size:16px",q.onpointerdown=H=>H.stopPropagation(),q.onclick=H=>{H.stopPropagation(),B(p&&K!=="exit"?"tap":K),q.blur()},A.append(q)}document.body.append(A)}function ue(){a&&(a=!1,A?.remove(),U(),e.onExit?.())}return U(),{texture:i,cameraPose:s,get active(){return a},enter:le,exit:ue,handleKeyDown:Q,handleTouchAction:B,update:ne}}function dx(r,e,t,n){let i=e.getObjectByName("StudyMonitorScreen"),s=hx(t,n);return e.traverse(a=>{a.isMesh&&(a.castShadow=a.receiveShadow=a!==i)}),r.add(e),r.attach(i),i.material=new Tt({map:s.texture,toneMapped:!1}),i.userData.action="StudyGame",s}var _n=r=>({value:r}),sA=(r,e,t)=>new C(r,t,-e),ba={study:{mobileSizes:[1664,1280],origin:[-.36,-7.29,0],angle:Math.PI/2,center:[-1.51,1.45,9.84],low:[-3.86,0,6.11],high:[.72,3,13.15],lamps:["lamp_pendant_red","lamp_ceiling_flush","lamp_desk_brass","lamp_floor_black","lamp_floor_white"],maps:["red","flush","brass","black","white"]},bedroom:{mobileSizes:[1664,1280],origin:[-.9,-3.487,0],angle:Math.PI,center:[-3.95,1.45,2.997],low:[-7.07,0,1.49],high:[-.9,2.99,4.51],lamps:["ceiling_light","tripod_lamp"],maps:["rail","tripod","prints"]}};function mf(r,e){return e.study=Vt.smoothstep(r.z,5.48,6.31),e.bedroom=Vt.smoothstep(-r.x,.35,1.12)*(r.z<5?1:0)*(r.z>1?1:0),e}function tg(r){r.fragmentShader=r.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Qe.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );",`
   vec3 wall=mix(boxMin,boxMax,step(vec3(0.),reflectVec));
   vec3 travel=(wall-clamp(at,boxMin+.001,boxMax-.001))/reflectVec;
   vec3 hit=at+reflectVec*min(travel.x,min(travel.y,travel.z));
   vec4 envMapColor=textureCubeUV(envMap,normalize(hit-probeCenter),roughness);
   if(crossfade>.001){
    vec3 edge=mix(nextMin,nextMax,step(vec3(0.),reflectVec));
    vec3 pos=clamp(at,nextMin+.001,nextMax-.001);
    vec3 delta=(edge-pos)/reflectVec;
    vec3 r=pos+reflectVec*min(delta.x,min(delta.y,delta.z))-nextCenter;
    envMapColor=mix(envMapColor,textureCubeUV(nextProbe,normalize(r),roughness),crossfade);
   }`))}var ng=`
 uniform sampler2D nextProbe;
 uniform vec3 nextMin,nextMax,nextCenter,boxMin,boxMax,probeCenter;
 uniform float crossfade;
`,pf={low:[-.31,0,-3.82],high:[5.83,2.95,.8],center:[2.99,1.45,-1.74]};function ig(r,e=pf){return{nextProbe:_n(r),nextMin:_n(pf.low),nextMax:_n(pf.high),nextCenter:_n(pf.center),crossfade:_n(0),boxMin:_n(e.low),boxMax:_n(e.high),probeCenter:_n(e.center)}}function fx(r,e,t,n,i){let s=ba[r],a=r==="study";e.position.copy(sA(...s.origin)),e.rotation.y=s.angle;let[o,c,...l]=n;o.colorSpace=dt;for(let b of n)b.channel=b===o?0:1;let u=l.pop(),h=new Ln({side:Pt,map:o,envMap:t,lightMap:c,roughness:1});h.shadowSide=Pt;let d={...ig(i.env,s),hallMap:_n(u),hallPower:i.u.hallPower,openings:i.u.openings,skyColor:i.u.skyColor,ambientTint:i.u.ambientTint,toSun:i.u.toSun,torch:i.u.torch,aim:i.u.aim,shaft:i.u.shaft,dayGain:_n(1),lampGain:_n(new Float32Array(5)),sunWeight:_n(0)};for(let b=0;b<l.length;b++)d["bounce"+b]=_n(l[b]);for(let b of e.children)b.material=h,b.castShadow=b.receiveShadow=!0;let f;if(!a){let b=l.pop();b.colorSpace=dt,b.channel=0,f=new Tt({map:b,side:Pt}),e.getObjectByName("FloorPrints").material=f}let m=e.getObjectByName("Sky");return m.visible=!1,h.customProgramCacheKey=()=>r,h.onBeforeCompile=b=>{Object.assign(b.uniforms,d),tg(b),b.vertexShader=`attribute vec4 _surface; varying vec4 detail; varying vec3 at;
`+b.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   detail=_surface;at=(modelMatrix*vec4(position,1.)).xyz;`),b.fragmentShader=ng+`
   varying vec4 detail;varying vec3 at;
   uniform vec3 ambientTint,aim,shaft,toSun;
   uniform sampler2D hallMap;uniform float hallPower;uniform vec3 openings;
   uniform float dayGain,lampGain[5],torch,sunWeight;
   ${l.map((g,p)=>"uniform sampler2D bounce"+p+";").join(`
`)}
  `+b.fragmentShader.replace("#include <metalnessmap_fragment>",`
   #include <metalnessmap_fragment>
   float kind=floor(detail.z*255.+.5);
   metalnessFactor=detail.y;roughnessFactor=clamp(detail.x,.17,.98);
   if(kind==9.){
    diffuseColor.rgb=at.y>2.93?vec3(.724,.696,.605):vec3(.806,.775,.643);
    roughnessFactor=.93;metalnessFactor=0.;
   }
   if(kind==13.||kind==28.||kind==29.){
    float grain=.03*sin(at.y*145.+1.3*sin(at.z*17.+at.x*9.))+.02*sin(at.y*327.+sin(at.z*21.));
    diffuseColor.rgb=vec3(.34,.166,.08)*(.96+grain);
   }
   if(kind==15.)diffuseColor.rgb=vec3(.41,.207,.066);
   if(kind==12.){
    vec2 p=at.xz-vec2(-3.17,2.697);
    vec2 inset=vec2(.82,.45)-abs(p);
    float edge=min(inset.x,inset.y);
    float band=abs(edge-.052);
    float border=1.-smoothstep(.012,.017,band);
    float yarn=.04*sin(p.x*845.)+.035*sin(p.y*950.);
    float diamond=abs(fract(p.x*5.)-.5)+abs(fract(p.y*5.)-.5);
    float pattern=(1.-smoothstep(.02,.055,abs(diamond-.38)))*smoothstep(.08,.1,edge);
    diffuseColor.rgb=mix(vec3(.55,.41,.28),vec3(.25,.075,.049),border+pattern*.38)*(.95+yarn);
   }
   if(kind==27.)diffuseColor.rgb=vec3(.81,.775,.69);
   if(kind==17.&&metalnessFactor<.32)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.775,.67),.69);
   if(kind==24.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.315,.068,.065),.56);
   if(kind==25.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.805,.765,.68),.52);
   if(kind==26.){diffuseColor.rgb=vec3(.84,.805,.76);metalnessFactor=.97;roughnessFactor=.12;}
   if(kind==1.){
    float g=sin(at.z*296.+2.8*sin(at.z*62.+at.x*3.)+1.4*sin(at.x*8.));
    diffuseColor.rgb*=vec3(.89,.84,.8)*(.97+.03*g);
   }
   if(kind>=30.){
    float hot=lampGain[int(mod(kind,10.))];
    totalEmissiveRadiance+=vec3(1.,.49,.16)*hot*(kind<40.?6.:detail.w*1.65);
   }
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   float value=dot(diffuseColor.rgb,vec3(.3,.59,.11));
   vec3 r1=cross(dFdy(-vViewPosition),normal),r2=cross(normal,dFdx(-vViewPosition));
   float det=dot(dFdx(-vViewPosition),r1);
   vec3 slope=sign(det)*(dFdx(value)*r1+dFdy(value)*r2)/max(abs(det),1e-7);
   if(finishID.x==0.&&kind!=9.&&kind<11.){
    float bump=kind==1.?.0025:kind==3.?.0011:.00028;
    normal=normalize(normal-clamp(bump*slope,vec3(-.09),vec3(.09)));
    roughnessFactor+=clamp(.02-.07*value,-.035,.02);
   }
  `).replace("#include <lights_fragment_begin>",Qe.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`
    getPointLightInfo( pointLight, geometryPosition, directLight );
    #if UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS
     directLight.color=vec3(0.);
    #endif
    `).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=sunWeight;")).replace("#include <lights_fragment_maps>",`
   vec3 gi=texture2D(lightMap,vLightMapUv).rgb;
   vec3 practical=vec3(0.);
   float warmth=0.;
   ${l.map((g,p)=>`{
     vec3 v=texture2D(bounce${p},vLightMapUv).rgb;
     practical+=4.*v*v*lampGain[${p}];warmth+=lampGain[${p}]/${l.length}.;
    }`).join(`
`)}
   vec3 ambient=ambientTint*dayGain;
   vec3 fill=vec3(.18,.157,.119)*ambient+vec3(.135,.067,.031)*warmth;
   vec3 indirect=gi*gi*4.*ambient+practical;
   if(kind==9.)indirect=max(indirect,fill*.72);
   if(kind==13.||kind==15.)indirect=fill*1.85;
   if(kind==27.)indirect=fill*3.1;
   if(kind==23.)indirect=fill*2.76;
   if(kind==24.||kind==25.)indirect=max(indirect,fill*.83)+fill*.32;
   if(kind==17.)indirect=mix(fill*1.83,indirect,.32);
   vec3 hall=texture2D(hallMap,vLightMapUv).rgb;
   if(kind!=15.)indirect+=4.*hall*hall*hallPower*openings.${a?"y":"z"};
   irradiance+=PI*lightMapIntensity*(indirect+.14*fill);
   radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*mix(.48,.95,smoothstep(0.,.35,indirect.g));
  `).replace("#include <opaque_fragment>",`
   vec3 ray=at-cameraPosition;
   float span=length(ray);
   outgoingLight+=vec3(.008,.008,.006)*torch*pow(max(0.,dot(ray/span,aim)),18.)*min(span*.48,1.);
   // Keep the warm scatter close to the glazing and out of shadowed corners.
   float facing=max(0.,dot(ray/span,toSun));
   outgoingLight+=shaft*.17*span*facing*facing*smoothstep(0.,3.,${a?"at.z-10.":"-at.x-4."});
   #include <opaque_fragment>
  `),ff(b,i.tiles)},{id:r,model:e,env:t,u:d,plan:s,update(b,g,p){if(f){let v=d.lampGain.value[0]*.24+d.lampGain.value[1]*.12;f.color.setRGB(b.gi[0]*.58+v,b.gi[1]*.55+.5*v,b.gi[2]*.49+.22*v)}d.propGI.value=g.gi,h.lightMapIntensity=g.gi,h.envMapIntensity=b.reflect,d.crossfade.value=1-p,d.sunWeight.value=Vt.smoothstep(p,.02,.94),d.dayGain.value=a?1.75:.98;for(let v=0;v<s.lamps.length;v++)d.lampGain.value[v]=i.level(s.lamps[v],b)}}}function gf(r,e,t,n){let i=e==="living",s=i?"x":e==="study"?"y":"z",[a,o,...c]=n,l={propTint:t.ambientTint,propHall:_n(o),propOpen:t.openings,propHallGain:t.hallPower,propDayGain:i?_n(1):t.dayGain,propSun:i?t.homeSun:t.sunWeight,propPower:i?t.power:t.lampGain,propGI:_n(1)};t.propGI=l.propGI,c.forEach((f,m)=>l["propLamp"+m]=_n(f));let u=`
 uniform vec3 propTint,propOpen;
 uniform float propDayGain,propHallGain,propSun,propGI;
 uniform sampler2D propHall,${c.map((f,m)=>"propLamp"+m).join(",")};
 uniform ${i?"vec3 propPower":"float propPower[5]"};
 vec3 decodeProp(vec3 v){return 4.0*v*v;}
 `,h=`
 vec3 propLight=decodeProp(texture2D(lightMap,vLightMapUv).rgb)*propTint*propDayGain;
 propLight+=decodeProp(texture2D(propHall,vLightMapUv).rgb)*propHallGain*propOpen.${s};
 ${c.map((f,m)=>`propLight+=decodeProp(texture2D(propLamp${m},vLightMapUv).rgb)*propPower[${m}];`).join(`
`)}
 irradiance+=PI*propGI*propLight;
 #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
  radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*mix(.32,.95,smoothstep(0.,.35,propLight.g));
 #endif
 `,d=Qe.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=propSun;").replace("RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",`
  { vec3 beforePropDiffuse=reflectedLight.directDiffuse;
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  reflectedLight.directDiffuse=beforePropDiffuse; }
 `);r.traverse(f=>{if(!f.isMesh||f.name==="StudyMonitorScreen")return;let m=f.material;m.lightMap=a,m.customProgramCacheKey=()=>e+"-prop",m.onBeforeCompile=b=>{Object.assign(b.uniforms,l),b.fragmentShader=u+b.fragmentShader.replace("#include <lights_fragment_begin>",d).replace("#include <lights_fragment_maps>",h)}})}function px(r,e){let t=document.getElementById("time"),n=document.getElementById("scrub"),i=document.getElementById("rail"),s=[...t.querySelectorAll("button")],a=null,o=0;function c(l){let{left:u,width:h}=i.getBoundingClientRect();e(Math.max(0,Math.min(1,(l-u)/h)))}return s.forEach((l,u)=>l.onclick=h=>{h.detail||r(u)}),t.onpointerdown=l=>{if(a||l.button!==0)return;let u=s.indexOf(l.target.closest("button"));a={id:l.pointerId,x:l.clientX,stop:u},t.setPointerCapture(l.pointerId),u<0&&c(l.clientX)},t.onpointermove=l=>{a?.id===l.pointerId&&(a.stop>=0&&Math.abs(l.clientX-a.x)<5||(a.stop=-1,c(l.clientX)))},t.onpointerup=l=>{a?.id===l.pointerId&&(a.stop>=0?r(a.stop):c(l.clientX),a=null)},t.onpointercancel=t.onlostpointercapture=l=>{a?.id===l.pointerId&&(a=null)},n.onkeydown=l=>{let u={ArrowLeft:o-.01,ArrowDown:o-.01,ArrowRight:o+.01,ArrowUp:o+.01,Home:0,End:1}[l.key];u!==void 0&&(l.preventDefault(),l.stopPropagation(),e(Math.max(0,Math.min(1,u))))},l=>{o=l,i.style.setProperty("--position",100*l+"%"),n.setAttribute("aria-valuenow",l),s.forEach((u,h)=>u.setAttribute("aria-pressed",l===h/2))}}var mx=`
uniform float clockTime,gold,night;
uniform vec3 sunDir,skyColor;
float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise(vec2 p){
 vec2 q=fract(p),i=floor(p);q=q*q*(3.-2.*q);
 return mix(mix(hash(i),hash(i+vec2(1,0)),q.x),mix(hash(i+vec2(0,1)),hash(i+1.),q.x),q.y);
}
vec3 air(){return mix(mix(vec3(2.48,2.94,3.42),vec3(.71,.89,1.31),gold),vec3(.085,.126,.29),night);}
vec3 lightColor(){return mix(mix(vec3(1.81,1.78,1.65),vec3(2.84,2.14,1.26),gold),vec3(.043,.078,.17),night);}
`;async function gx(r,e,t){let n={},i=0;return await Promise.all(["stucco_col","stucco_nrm","roof_col","roof_nrm","bark_col","bark_nrm","cobble_col","cobble_nrm","foliage_col","planter_col"].map(async s=>{let a=await r.loadAsync("./assets/courtyard/"+(t?"touch/":"")+s+".webp"),{width:o,height:c}=a.image,l=s==="foliage_col"||s==="planter_col",u=t&&s.endsWith("_nrm");if(u){let h=document.createElement("canvas");h.width=o,h.height=c;let d=h.getContext("2d");d.drawImage(a.image,0,0);let f=d.getImageData(0,0,o,c).data,m=new Uint8Array(o*c*2);for(let b=0;b<m.length;b+=2)m[b]=f[b*2],m[b+1]=f[b*2+1];a=new jt(m,o,c,No),a.flipY=!0,a.generateMipmaps=!0,a.minFilter=mn,a.magFilter=vt,a.needsUpdate=!0}l||(a.wrapS=a.wrapT=Zt),s.endsWith("_col")&&(a.colorSpace=dt),a.anisotropy=e,i+=o*c*(u?2:4)*4/3,n[s]={value:a}})),{maps:n,bytes:Math.ceil(i)}}function bx(r,e,t){let n=1729,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s={skyColor:t,clockTime:{value:0},gold:{value:0},night:{value:0},sunDir:{value:new C},...e.maps,pools:{value:[]}},a=new ft(new Zi(83,32,16),new ht({uniforms:s,side:pn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",fragmentShader:mx+`
  varying vec3 dir;
  void main(){
   vec3 d=normalize(dir);
   // Elevation above the roofline. Keep the gold band visible above the mansards.
   float elevation=asin(clamp(d.y,-1.,1.));
   vec3 zenith=mix(vec3(.22,.70,1.68),vec3(.006,.012,.064),night);
   vec3 col=mix(air(),zenith,smoothstep(0.,.7,d.y));
   vec3 sunset=mix(skyColor,vec3(2.38,1.19,.79),smoothstep(.32,.54,elevation));
   sunset=mix(sunset,vec3(.24,.45,1.02),smoothstep(.54,.82,elevation));
   col=mix(col,sunset,gold);
   vec2 p=d.xz/max(.04,d.y+.08)*1.84+vec2(clockTime*.011,0.);
   float cloud=smoothstep(.52,.81,.53*noise(p)+.28*noise(p*2.4)+.14*noise(p*5.4)+.05*noise(p*14.));
   vec3 vapor=mix(air()*1.26,mix(vec3(3.6,2.52,1.63),vec3(1.21,1.24,1.66),smoothstep(.44,.95,elevation)),gold);
   col=mix(col,vapor,cloud*.72);
   float sun=max(0.,dot(d,sunDir));
   col+=(1.-night)*vec3(1.,.77,.46)*(pow(sun,24.)*.86+pow(sun,2200.)*6.);
   vec2 st=210.*vec2(atan(d.z,d.x),asin(d.y));
   col+=night*step(.991,hash(floor(st)))*(.52-.52*smoothstep(.0,.24,length(fract(st)-.5)));
   gl_FragColor=vec4(col,1.);
  }`}));a.userData.exterior=!0,a.frustumCulled=!1,a.renderOrder=5,r.add(a);let o={pos:[],uv:[],data:[],rgb:[],idx:[]},c={pos:[],uv:[],data:[],rgb:[],idx:[]};function l(S,A,T=0,M=0,y=1,R=o){let L=R.pos.length/3,N=new _e(A);for(let F of S)R.pos.push(...F),R.data.push(T,M,y),R.rgb.push(N.r,N.g,N.b);R.uv.push(0,0,1,0,1,1,0,1),R.idx.push(L,L+1,L+2,L,L+2,L+3)}let u=-7.25;l([[-41,u,-41],[41,u,-41],[41,u,45],[-41,u,45]],9736062,5);let h=0,d=0,f=0,m=0,b=[15848869,15251867,15459019,13932661,15056256,13157292,15915710];for(let[S,A,T,M]of[[24,5,0,1],[-24,5,0,-1],[0,29,-1,0],[0,-19,1,0]]){let L=function(F,U,k,$,B,te,Q=0,ne=0){R(F,U,k,k+$,B,te,ne);for(let[me,Re]of[[k,.44],[k+$,1.28]])l([y(F,me,Q),y(U,me,Q),y(U,me,B),y(F,me,B)],te,ne,0,Re);for(let me of[F,U])l([y(me,k,Q),y(me,k,B),y(me,k+$,B),y(me,k+$,Q)],te,ne,0,.72)},N=function(F,U,k,$,B,te){let Q=(ne,me,Re)=>{let X=2*ne/B-1;return y(F+k*X,U+me+$*(1-(B===2?Math.abs(X):X*X)),Re)};for(let ne=0;ne<B;ne++)l([Q(ne,0,.24),Q(ne+1,0,.24),Q(ne+1,.07,.24),Q(ne,.07,.24)],te),l([Q(ne,0,0),Q(ne+1,0,0),Q(ne+1,0,.24),Q(ne,0,.24)],te,0,0,.42),l([Q(ne,.07,0),Q(ne+1,.07,0),Q(ne+1,.07,.24),Q(ne,.07,.24)],te,0,0,1.18)},y=(F,U,k=0)=>[S+T*F-M*k,U,A+M*F+T*k],R=(F,U,k,$,B,te,Q,ne,me)=>l([y(F,k,B),y(U,k,B),y(U,$,B),y(F,$,B)],te,Q,ne,me);for(let F=0;F<4;F++){let U=-24+12*F,k=U+12,$=4+Math.floor(i()*3),B=3.35,te=b[Math.floor(i()*b.length)],Q=15720646,ne=u+$*B,me=i()<.68?5459790:9784886;for(let X=0;X<$*7;X++){let re=u+X*B/7,V=X%2?.22:.34;L(U-V,U+V,re,.455,.085,Q)}let Re=U+.45;g(y(Re,u,.14),y(Re,ne+.12,.14),.064,.064,6647920,11);for(let X=0;X<$;X++){let re=u+X*B;L(Re-.083,Re+.083,re+1,.067,.22,4277828,0,11),L(U,k,re+.14,X===1?.26:.088,X===1?.27:.145,Q),R(U,k,re+.015,re+.14,.009,8876899);for(let V=0;V<4;V++){let z=U+1.5+3*V,J=z-.718,le=z+.718,ue=re+.715,he=re+2.93,K=i(),P=X>0&&X<$-1&&(V===1||V===2)&&(F+X+V)%2===0;h++,K<.46&&d++;let q=X<4&&K<.2;X<4&&m++,q&&f++;let H=(P?1:0)+(X===$-1?2:0)+(X===1||X===2?4:0)+(F%2?8:0);R(z-1.5,J,re,re+B,0,te,1,H),R(le,z+1.5,re,re+B,0,te,1,H),R(J,le,re,ue,0,te,1,H),R(J,le,he,re+B,0,te,1,H);for(let W of[J,le])l([y(W,ue),y(W,ue,-.19),y(W,he,-.19),y(W,he)],Q,0,0,.49),R(W===J?W-.1:W,W===J?W:W+.1,ue,he+.09,.04,Q);for(let W of[ue,he])l([y(J,W),y(le,W),y(le,W,-.19),y(J,W,-.19)],Q,0,0,W===ue?1:.34);if(R(J,le,ue,he,-.19,15392973,2,K,q?2:1),X===1||X===$-1){let W=(ee,de)=>y(J+ee*(le-J)/8,he-.244*Math.pow(ee/4-1,2),de);for(let ee=0;ee<8;ee++)l([W(ee,.033),W(ee+1,.033),y(J+(ee+1)*(le-J)/8,he+.014,.033),y(J+ee*(le-J)/8,he+.014,.033)],Q),l([W(ee,-.188),W(ee+1,-.188),W(ee+1,.033),W(ee,.033)],Q,0,0,.51);R(z-.099,z+.099,he-.044,he+.128,.069,16379354)}L(J-.16,le+.16,ue-.082,.1,.23,Q,-.19),R(J-.15,le+.15,he,he+.104,.045,Q),(X===1||X===2)&&(L(J-.22,le+.22,he+.104,.087,.224,Q),R(J-.22,le+.22,he+.018,he+.105,.047,12100746));for(let W of[J+.09,le-.09])L(W-.081,W+.081,ue-(P?.48:.27),P?.31:.19,P?.54:.16,Q),(X===1||X===2)&&L(W-.084,W+.084,he-.07,.17,.16,Q);if(L(z-.028,z+.028,ue,he-ue,-.125,Q,-.188),L(J,le,ue+.68*(he-ue)-.032,.064,-.11,Q,-.188),(X===1||X===2)&&N(z,he+.19,.94,.13,F%2?6:2,Q),!P&&K>.78&&(L(z+.12,z+.36,ue+.02,.19,.195,11162679,-.06),L(z+.1,z+.38,ue+.18,.05,.21,13005128,-.07),R(z-.11,z+.62,ue+.09,ue+.52,.13,16777215,4,K)),P){L(J-.32,le+.32,ue-.17,.13,.68,Q),R(J-.29,le+.29,ue-.04,ue+.82,.65,2565928,3);for(let W of[J-.29,le+.29])l([y(W,ue),y(W,ue,.65),y(W,ue+.82,.65),y(W,ue+.82)],2499621,3);L(J-.13,le-.36,ue+.48,.213,.845,10047030,.58),L(J-.35,le+.35,ue-.081,.063,.72,Q),L(J-.31,le+.31,ue+.81,.046,.688,2697511,.61,11),L(J-.15,le-.34,ue+.65,.056,.87,12412229,.56);for(let W of[.59,.76,.91]){let ee=W-.76;l([y(J-.23+ee,ue+.25,W),y(le-.28+ee,ue+.25,W),y(le-.22,ue+1.09,W+ee*.44),y(J-.29,ue+1.09,W+ee*.44)],16777215,4,K,1+ee)}K>.52&&(L(z+.45,z+.91,ue+.61,.04,.55,3617067,.11,11),L(z+.66,z+.7,ue,.61,.37,3617067,.32,11))}}}for(let X=U+.16;X<k;X+=.31)L(X,X+.135,ne-.3,.15,.21,Q);g(y(U,ne+.11,.45),y(k,ne+.11,.45),.082,.082,6515050,11),L(U,k,ne-.15,.19,.34,Q),L(U,k,ne+.04,.11,.45,12233109);for(let[X,re,V,z]of[[ne,ne+2.4,.02,-1.1],[ne+2.4,ne+3.7,-1.1,-5.5]]){l([y(U,X,V),y(k,X,V),y(k,re,z),y(U,re,z)],me,6,me===5459790?1:0);for(let J of[U,k])l([y(J,X,V),y(J,X,-6),y(J,re,-6),y(J,re,z)],te)}for(let X=0;X<3;X++){let re=U+2+X*4;R(re-.62,re+.62,ne+.17,ne+1.67,.04,Q),R(re-.51,re+.51,ne+.29,ne+1.59,.06,Q,2,.72),N(re,ne+1.77,.78,.34,2,me);for(let V of[re-.62,re+.62])l([y(V,ne,.04),y(V,ne,-.9),y(V,ne+1.68,-.9),y(V,ne+1.68,.04)],me,6,1);L(re-.77,re+.77,ne+1.67,.15,.2,me,-.89)}for(let X of[U+1,k-2.8]){L(X,X+.73,ne+1.4,3,-2.35,8867383,-3,12);for(let re of[X+.18,X+.55])g(y(re,ne+4.5,-2.6),y(re,ne+4.96,-2.6),.137,.104,9521461,0);L(X-.05,X+.79,ne+4.35,.17,-2.27,6438708,-3.06)}}}function g(S,A,T,M,y,R=10,L=0){let N=new C().fromArray(A).sub(new C().fromArray(S)),F=L+N.length();N.normalize();let U=new C(Math.abs(N.x)>.94?0:1,0,Math.abs(N.x)>.94?1:0).cross(N).normalize(),k=N.clone().cross(U),$=(B,te,Q)=>new C().fromArray(B).addScaledVector(U,te*Math.cos(Q*Math.PI/4)).addScaledVector(k,te*Math.sin(Q*Math.PI/4)).toArray();for(let B=0;B<8;B++)l([$(S,T,B),$(S,T,B+1),$(A,M,B+1),$(A,M,B)],y,R),o.uv.splice(-8,8,B/8,L,(B+1)/8,L,(B+1)/8,F,B/8,F);return F}function p(S,A,T,M,y){let R=Math.atan2(T-5,S)+i()*1.55-.775,L=Math.cos(R)*M,N=Math.sin(R)*M,F=i()*1.5-.75,U=(k,$)=>[S-k*N+$*L*F,A+$*M,T+k*L+$*N*F];l([U(-1,-1),U(1,-1),U(1,1),U(-1,1)],i()<.35?8626243:4616247,7,i(),y,c)}for(let[S,A,T,M]of[[13,-6.75,8.4,2.7],[15,3.85,8.8,3.35],[19,-1,6.45,2.45],[13,11,10,3.2],[-13,.45,8.55,2.8],[-16,9,9.9,3.55],[-18,-7,11.5,4],[-6,20,8.4,2.65],[3.6,21,8.6,3.4],[10,22,13.3,4.1],[-13,22,12,4],[-5,-12,12,3],[6,-13,10.5,3.8]]){let y=u+T-M,R=U=>[S+.21*Math.sin(U*6),u+U*(y+.75-u),A+.14*Math.sin(U*8)],L=0;for(let U=0;U<6;U++)L=g(R(U/6),R((U+1)/6),.32-U*.04,.28-U*.04,5719604,10,L);for(let U=0;U<11;U++){let k=2.4*U,$=Math.cos(k),B=Math.sin(k),te=y+i()*M*1.15-.45*M,Q=[S+$*M*.67,te,A+B*M*.67],ne=[S+$*M*.38,te-.81,A+B*M*.31],me=g(R(Math.max(.14,1-(3.85-.18*U)/(y+.75-u))),ne,.111,.065,5719604);for(let Re of[-1,1])g(ne,[Q[0]+Re*B*.49,te,Q[2]-Re*$*.49],.065,.014,5719604,10,me);for(let Re=0;Re<21;Re++){let X=i()*Math.PI*2,re=M*Math.sqrt(i())*.53,V=(i()-.48)*M;p(Q[0]+Math.cos(X)*re,te+V,Q[2]+Math.sin(X)*re,M*(.12+.134*i()),.42+.76*(te+V-y)/M+.31*i())}}for(let U=0;U<55;U++)p(S+i()*3-1.5,y+M*(.47+i()*.55),A+i()*3-1.5,M*.26,1.08+i()*.35);for(let U=0;U<38;U++)p(S+i()*4-2,u+i()*1.25,A+i()*4-2,.83,.4+i()*.5);let N=S+2.6,F=u+3.98;s.pools.value.push(new ce(N,A)),g([N,u,A],[N,u+.58,A],.22,.14,2696485,11),g([N,u,A],[N,F,A],.115,.057,2631208,11);for(let U of[0,1]){let k=($,B)=>[N+(U?0:$),F+B,A+(U?$:0)];l([k(-.16,0),k(.16,0),k(.24,.49),k(-.24,.49)],16572076,8),l([k(-1.6,-1.4),k(1.6,-1.4),k(1.6,1.8),k(-1.6,1.8)],16763786,9,0,1,c)}g([N,F+.49,A],[N,F+.72,A],.35,.044,2696485,11)}let v=`
  attribute vec3 data,rgb;
  varying vec3 params,tone,world;varying vec2 st;uniform float clockTime;
  void main(){
   world=position;params=data;tone=rgb;st=uv;
   if(data.x==7.){
    float wind=sin(position.x*.87+position.z*.63+clockTime*1.24)+.33*sin(position.y*2.1+clockTime*2.4);
    world.xz+=vec2(.047,.026)*wind*(.4+uv.y);
   }
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,x=mx+`
 varying vec3 params,tone,world;varying vec2 st;
 uniform sampler2D foliage_col,planter_col,stucco_col,stucco_nrm,roof_col,roof_nrm,bark_col,bark_nrm,cobble_col,cobble_nrm;
 uniform vec2 pools[13];
 vec3 relief(vec3 n,vec2 uv,vec2 rg,float depth){
  vec3 a=cross(dFdy(world),n),b=cross(n,dFdx(world));
  vec3 t=a*dFdx(uv.x)+b*dFdy(uv.x),v=a*dFdx(uv.y)+b*dFdy(uv.y);
  vec2 m=(rg*2.-1.)*depth;
  return normalize(n*sqrt(max(.08,1.-dot(m,m)))+normalize(t+vec3(1e-10))*m.x+normalize(v+vec3(1e-10))*m.y);
 }
 float specular(vec3 n,vec3 view,float rough){
  vec3 h=normalize(view+sunDir);
  float nh=max(0.,dot(n,h)),a=pow(rough,4.);
  float d=nh*nh*(a-1.)+1.;
  return a/(3.14159*d*d)*(.04+.96*pow(1.-max(0.,dot(h,view)),5.))*max(0.,dot(n,sunDir));
 }
 // Distance from a projecting edge, with a short contact core and soft falloff.
 float castBand(float d,float depth,float slope){
  float end=depth*slope;
  return step(0.,d)*(1.-smoothstep(end-.024,end+.024,d));
 }
 float under(float d,float reach){
  return step(0.,d)*exp(-max(0.,d)/reach);
 }
 void main(){
  float kind=floor(params.x+.5),k=params.y;
  vec3 base=tone,glow=vec3(0.);
  float shade=params.z;
  vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
  vec3 view=normalize(cameraPosition-world);
  float mist=clamp((distance(world,cameraPosition)-4.)*.00036,.001,.16);
  if(kind==7.){
    vec4 leaf=texture2D(foliage_col,st);
    if(leaf.a<.315)discard;
    float crown=smoothstep(.62,1.39,params.z)*smoothstep(.24,.95,st.y+.24*k);
    float back=pow(max(0.,dot(-view,sunDir)),3.);
    float direct=.32+.43*crown+.18*abs(dot(normal,sunDir));
    vec3 dusk=vec3(.18,.32,.42)+crown*vec3(2.39,1.83,.67);
    vec3 light=mix(direct*lightColor(),dusk,gold);
    light+=(1.-night)*back*(.27+gold*1.4)*crown*vec3(2.3,1.32,.34);
    vec3 col=leaf.rgb*max(.16,shade)*(.67+.37*st.y+.22*k)*light;
    gl_FragColor=vec4(mix(col,air(),mist),1.);
    return;
  }
  float rough=.84,shadeSun=1.;
  vec2 wall=vec2(abs(normal.x)>.7?world.z-5.:world.x,world.y+7.25);
  if(abs(normal.y)>.75)wall=world.xz;
  if(kind<1.5){
   // Neutral White Stucco, 2 m repeat. Keep trim quieter than the painted field.
   vec2 uv=wall*.5;
   float grain=texture2D(stucco_col,uv).r*1.52;
   base*=mix(1.,grain,kind==1.?.72:.38);
   normal=relief(normal,uv,texture2D(stucco_nrm,uv).rg,kind==1.?1.14:.54);
   if(kind==1.){
    float x=abs(mod(wall.x,3.)-1.5),y=mod(wall.y,3.35);
    float flags=floor(k+.5),balcony=mod(flags,2.),eave=mod(floor(flags*.5),2.);
    float pediment=mod(floor(flags*.25),2.),arched=step(8.,flags);
    float course=mod(.14-y+3.35,3.35);
    float sill=1.-smoothstep(.86,.94,x),slab=balcony*(1.-smoothstep(1.,1.1,x));
    float head=3.12+.13*(1.-mix(x/.94,pow(x/.94,2.),arched));
    float jamb=under(x-.818,.043)*step(.715,y)*step(y,3.02);
    float corbel=under(abs(x-.628)-.081,.04)*step(.445-.21*balcony,y)*step(y,.633);
    corbel+=under(.445-.21*balcony-y,.046)*(1.-smoothstep(.08,.13,abs(x-.628)));
    float joint=abs(mod(wall.x+6.,12.)-6.);
    float stoneWidth=mix(.34,.22,mod(floor(wall.y*7./3.35),2.));
    float quoin=under(joint-stoneWidth,.035)+(1.-smoothstep(.21,.36,joint))*under(mod(-wall.y,3.35/7.),.024);
    float ao=.42*under(course,.095)+.46*sill*under(.633-y,.077)+.48*slab*under(.545-y,.157)
      +.37*pediment*(1.-smoothstep(.93,1.,x))*under(head-y,.081)
      +.32*jamb+.36*corbel+.32*quoin+.54*eave*under(3.20-y,.18);
    shade*=1.-min(.78,ao);
    // Project each ledge onto the receiving wall along the daylight direction.
    float slope=clamp(sunDir.y/max(.23,abs(dot(normal,sunDir))),.12,1.4);
    float ledgeShadow=max(castBand(course,.145,slope),eave*castBand(3.20-y,.34,slope));
    ledgeShadow=max(ledgeShadow,max(sill*castBand(.633-y,.23,slope),slab*castBand(.545-y,.68,slope)));
    ledgeShadow=max(ledgeShadow,pediment*(1.-smoothstep(.92,.98,x))*castBand(head-y,.24,slope));
    shadeSun=1.-.94*ledgeShadow;
    // Rain follows the drip lines. Keep the field clean between ledges.
    float rain=noise(vec2(wall.x*27.,wall.y*1.25))*.65+noise(vec2(wall.x*63.,wall.y*2.7))*.35;
    float runoff=max(sill*under(.633-y,.34),under(course,.24));
    float plinth=1.-smoothstep(.16,.63,wall.y);
    base*=1.-vec3(.91,.97,1.)*(.10+.08*rain)*smoothstep(.27,.81,rain)*max(runoff,plinth);
    base*=.982+.036*noise(wall*53.);
   }else{
    shade*=mix(.72,1.,smoothstep(.32,.94,shade));
   }
  }else if(kind==4.){
   vec4 leaf=texture2D(planter_col,st);
   if(leaf.a<.315)discard;
   base=leaf.rgb;
   shade=max(.21,shade)*(.76+.39*st.y+.22*k);
  }else if(kind==2.){
    vec2 edge=min(st,1.-st);
    float frame=min(min(edge.x-.05,edge.y-.035),min(abs(st.x-.5)-.018,abs(st.y-.68)-.017));
    frame=min(frame,abs(st.y-.35)-.009);
    float blind=step(.53+.61*fract(k*49.),st.y);
    float curtain=smoothstep(.03,.064,.06+.19*fract(35.*k)*st.y-edge.x+.028*sin(st.y*7.));
    float fabric=max(blind*(.82+.11*sin(st.y*150.)),curtain*(.71+.25*sin(st.x*63.)));
    fabric*=.63+.37*fract(k*46.);
    vec3 glass=mix(vec3(.029,.052,.062),vec3(.136,.207,.258),st.y*.77+.23*fract(k*88.));
    float lamp=(k<.46?night:0.)+(shade>1.5?.45*gold:0.);
    shade=1.;
    float shadow=.29+.71*smoothstep(.0,.15,min(edge.x,1.-st.y));
    glass*=.43+.56*fract(k*34.)+.22*noise(world.xz*.34+world.yy*.2);
    base=mix(tone*.83,mix(glass,vec3(.46,.382,.278),fabric)*shadow,step(.0,frame));
    glow=lamp*vec3(1.,.43+.21*fract(63.*k),.135)*(.5+2.3*fract(17.*k))*(1.-fabric*.54)*shadow*step(0.,frame);
    vec2 room=st-.24*vec2(dot(view,vec3(normal.z,0.,-normal.x)),view.y);
    vec2 delta=room-vec2(.31+.38*fract(k*19.),.69);
    float halo=exp(-14.*length(delta));
    float picture=step(max(abs(room.x-.32),abs(room.y-.47)*1.31),.096)*step(.48,fract(k*61.));
    float shelf=step(.66,room.x)*step(room.y,.49)*step(.32,fract(room.x*21.));
    float pendant=1.-smoothstep(.034,.049,length(delta*vec2(.6,1.)));
    glow*=.26+.6*room.y+.24*noise(room*3.+k*61.)+2.9*halo+1.6*pendant-.42*shelf-.37*picture;
    vec3 ray=reflect(-view,normal);
    float cloud=noise(ray.xz*4.+ray.y*9.);
    float fresnel=.023+.49*pow(1.-max(0.,dot(view,normal)),4.);
    glow+=step(0.,frame)*skyColor*fresnel*(.06+1.6*smoothstep(-.14,.36,ray.y+.37*cloud))*(.41+.9*fract(47.*k));
  }else if(kind==3.){
    float picket=abs(fract(st.x*15.)-.5);
    float ring=abs(length(vec2((fract(st.x*7.)-.5)*.36,st.y-.65))-.135);
    float scroll=abs(length(vec2((fract(st.x*7.)-.5)*.36,st.y-.29))-.068);
    if(min(st.y,1.-st.y)>.048&&abs(st.y-.45)>.022&&picket>.078&&ring>.014&&scroll>.011)discard;
    rough=.31;
  }else if(kind==5.){
    vec2 uv=world.xz*.39;
    base=texture2D(cobble_col,uv).rgb;
    normal=relief(normal,uv,texture2D(cobble_nrm,uv).rg,.83);
    rough=.38;
    if(night>0.)for(int i=0;i<13;i++){
     vec2 offset=world.xz-pools[i];
     glow+=night*vec3(2.5,1.21,.4)*base*exp(-.14*dot(offset,offset))*(.68+.54*normal.y);
    }
  }else if(kind==6.||kind==12.){
    // Reuse the chimney strip below the full clay tile field.
    bool brick=kind==12.;
    vec2 uv=brick?wall*vec2(.37,.14):wall*.25;
    vec2 scale=vec2(1.,brick?.226:.75);
    vec2 tile=vec2(uv.x,(brick?.012:.25)+scale.y*fract(uv.y));
    vec2 dx=dFdx(uv)*scale,dy=dFdy(uv)*scale;
    base=textureGrad(roof_col,tile,dx,dy).rgb;
    if(!brick){
     float value=dot(base,vec3(.299,.587,.114));
     base=k>.5?value*vec3(1.24,1.32,1.44):base*vec3(1.65,1.8,2.);
    }
    normal=relief(normal,uv,textureGrad(roof_nrm,tile,dx,dy).rg,.72);
    rough=kind==6.&&k>.5?.42:.78;
  }else if(kind==10.){
    vec2 uv=st*vec2(1.,.43);
    base=texture2D(bark_col,uv).rgb*mix(vec3(.61,.81,.46),vec3(1.),smoothstep(-7.25,-5.,world.y));
    normal=relief(normal,uv,texture2D(bark_nrm,uv).rg,.79);
  }else if(kind==11.){
    rough=.29;
    base+=.07*pow(1.-max(0.,dot(normal,view)),3.);
  }else if(kind==8.)glow=night*vec3(7.,3.1,.48);
  else if(kind==9.){
    float halo=night*pow(max(0.,1.-length(st-.5)*2.),4.);
    if(halo<.03)discard;
    gl_FragColor=vec4(vec3(1.,.47,.1)*halo*.57,0.);return;
  }
  float rim=dot(normal,sunDir);
  float cut=world.y+1.4+2.1*sin(.26*world.x+.19*world.z)+.14*world.z;
  float direct=(.36+.49*abs(rim)+.29*normal.y)*mix(.52,1.,smoothstep(-1.,.4,cut));
  direct*=.58+.42*smoothstep(-5.,.7,world.y+.32*world.x-.22*world.z);
  if(kind!=2.&&kind!=7.&&kind!=4.)glow+=lightColor()*direct*specular(normal,view,rough);

  // At dusk the roof shadow crosses the upper storeys. Cool skylight
  // remains in the recesses, with a narrow band of gold on projecting ledges.
  float roofShadow=smoothstep(5.8,7.1,cut);
  vec3 dusk=vec3(.27,.39,.67)+roofShadow*(.55+.32*abs(rim)+.35*normal.y)*vec3(2.43,1.56,.57);
  vec3 light=mix(direct*lightColor(),dusk,gold);
  if(kind<1.5){
   float exposure=smoothstep(.35,1.,shade);
   float sun=max(0.,-rim+1.46*max(normal.y,0.))*exposure*shadeSun;
   vec3 sky=vec3(.35,.46,.64)*(.64+.36*exposure);
   vec3 day=sky+vec3(1.56,1.28,.94)*sun*smoothstep(-1.,.5,cut);
   vec3 sunset=sky*.62+roofShadow*sun*vec3(3.5,1.84,.52);
   light=mix(mix(day,sunset,gold),light,night);
  }
  vec3 col=base*shade*light+glow;
  gl_FragColor=vec4(mix(col,air(),mist),1.);
 }`,_=0,w=a.geometry.index.count/3;a.onBeforeRender=()=>{_++};for(let S of[o,c]){let A=new Ke;for(let[y,R]of[["position","pos"],["uv","uv"],["data","data"],["rgb","rgb"]])A.setAttribute(y,new De(S[R],R==="uv"?2:3));A.setIndex(S.idx),w+=S.idx.length/3;let T=new ht({uniforms:s,vertexShader:v,fragmentShader:x,side:Pt,blending:ca,blendSrc:Nl,blendDst:Hs}),M=new ft(A,T);M.userData.exterior=!0,M.onBeforeRender=a.onBeforeRender,M.renderOrder=S===o?2:3,r.add(M)}return{update(S,A){_=0,s.clockTime.value=A,s.night.value=S.night,s.gold.value=S.gold;let T=S.az*Math.PI/180;s.sunDir.value.set(Math.cos(T),Math.tan(S.el*Math.PI/180),Math.sin(T)).normalize()},stats:()=>({calls:_,textureBytes:e.bytes,mapSize:e.maps.stucco_col.value.image.width,triangles:w,windows:h,lower:m,lit:s.night.value>0?d:s.gold.value>0?f:0,windowGain:d*s.night.value+f*.45*s.gold.value,night:s.night.value,gold:s.gold.value})}}var aA=[[-.41,.3,.98,2.69],[-.32,.85,2.76,3.85],[.72,1.33,3,3.85],[1.26,2.23,2.78,3.84],[.54,1.4,1.28,2.59],[1.83,2.93,.918,3.04],[1.96,2.87,.31,1.03],[.9,5.5,-1,-.23],[3.65,5.42,-1,.33],[3.34,5.01,.81,3.07],[3.42,5,3.22,3.85],[2.22,3.1,3.49,3.83],[-.4,.2,.035,1.075]],oA=[[-1.64,-.39,.48,3.6],[-1.98,-.13,-1.2,-.34],[-3.85,-2.08,-1.2,-.14],[-3.44,-2.49,-.4,.38],[-4.94,-3.8,-1.2,-.1],[-3.09,-2.07,1.31,2.25],[-4.39,-3.03,1.32,2.52],[-4.15,-2.27,2.46,3.6],[-2.55,-1.78,2.5,3.6],[-5.28,-4.34,1.3,2.99],[-4.63,-3.96,.74,1.45],[-5.7,-4.57,2.98,3.6],[.12,1.4,.49,.91],[.43,1.4,.76,3.6],[-.62,1.4,2.7,3.6],[.5,1.4,.045,.8],[-.1,.35,-1.2,-.61]],cA=[[.6,2.83,-2.2,-1.4],[3.02,4.93,-2.2,.14],[.56,3.02,.3,1.2],[0,.53,-2,-.58],[0,.8,-2,-1.25],[5,6.2,-2,-1.05]];function Cu(r,e,t){return!t.some(([n,i,s,a])=>{if(r<=n||r>=i||e<=s||e>=a)return!1;let o=Math.min(.09,(i-n)/2,(a-s)/2);return Math.hypot(Math.max(0,n+o-r,r-i+o),Math.max(0,s+o-e,e-a+o))<o})}var vx=[[-.6,-.12,-1.99,-1],[.39,.9,-1.92,-1.12],[.36,.9,-3.18,-2.37],[.207,.9,-3.32,-2.92],[.173,.9,-4.51,-3.1]],vf=.135,bf={HallwayDoor:[-.193,-.756,1,-1,.805],StudyDoor:[.514,-6.145,2,1,.86],BedroomDoor:[-.939,-3.852,1,1,.807]};function Pu(r,e,t,n){let[i,s,a,o,c]=bf[r],l=(a+o*e)*Math.PI/2,u=Math.cos(l),h=Math.sin(l);t-=i,n-=s;let d=Math.min(c,Math.max(0,t*u+n*h));return Math.hypot(t-u*d,n-h*d)}function rg(r,e,t,n,i){let s=Math.max(n-e,e-i,0);return s<.35&&Math.abs(r)<=t+.115*Math.min(1,s/.16)}function Xo(r,e,t,n){for(let i in bf){let s=t.parts.get(i);if(s&&!s.passThrough&&Pu(i,s.value,r,e)<vf)return!1}if(e>=-.62&&r>=.005&&r<=5.08&&e<=3.62&&Cu(r,e,aA)||e>=-5.5&&e<=-1.22&&r>=-.39&&r<=.63&&Cu(r,e,vx)||rg(r-.212,-e,.265,.76,1.08)&&Cu(r,e,vx)||rg(r-.085,-e,.298,5.63,6.14)&&(n.study||e>=-5.92)||rg(e+3.45,-r,.27,.525,.94)&&(n.bedroom||r>=-.71))return!0;if(n.study&&e<=-6.275){let i=7.29+e,s=-.36-r;return i>=(s>1.4?-5.33:-4.83)&&s>=-.91&&s<=3.31&&Cu(i,s,oA)}if(n.bedroom&&r<=-1.055){let i=-.9-r,s=-3.487-e;return i<=5.37&&s>=-1.79&&s<=.83&&Cu(i,s,cA)}return!1}function xx(r,e,t,n,i){let s=(a,o)=>Xo(r.x+a,-r.z-o,n,i);if(s(e,t)){r.x+=e,r.z+=t;return}if(e&&s(e,0)){r.x+=e;return}if(t&&s(0,t)){r.z+=t;return}for(let a in bf){let o=n.parts.get(a);if(!o||o.passThrough||Pu(a,o.value,r.x,-r.z)>.19)continue;let[,,c,l]=bf[a],u=(c+l*o.value)*Math.PI/2,h=Math.cos(u),d=-Math.sin(u),f=h*e+d*t;if(s(h*f,d*f)){r.x+=h*f,r.z+=d*f;return}}}function xf(r,e){return e>=-1.24?.0192*Math.max(0,Math.min(1,(-e-.736)/.309)):e<-5.47?.0192-.0208*Math.max(0,Math.min(1,(-e-5.609)/.523)):.0192-.0224*Math.max(0,Math.min(1,(-r-.504)/.418))}function _x(r,{controls:e,enable:t,walking:n,turn:i,tap:s,stand:a}){let o=document.getElementById("joystick"),c=document.getElementById("nub"),l=null,u=null,h={x:0,z:0,reset:d};function d(){u=null,m()}let f=(v,x)=>"translate3d("+v+"px,"+x+"px,0)";function m(){l=null,h.x=h.z=0,o.classList.remove("active"),o.style.transform=c.style.transform=""}function b(v,x){let{radius:_}=l,w=v-l.ox,S=x-l.oy,A=Math.hypot(w,S),T=w/(A||1),M=S/(A||1),y=Math.min(1,Math.max(0,(A/_-.085)/.915));A>_&&(l.ox=v-T*_,l.oy=x-M*_),o.style.transform=f(l.ox-_,l.oy-_),c.style.transform=f(v-l.ox,x-l.oy),h.x=T*y,h.z=M*y,y&&a()}r.addEventListener("pointerdown",v=>{if(v.pointerType!=="touch"||(t(),!n()))return;let x=r.getBoundingClientRect(),_=Math.min(x.width,x.height),{clientX:w,clientY:S}=v,A=!l&&w-x.left<x.width*.5;if(!A&&u)return;v.preventDefault(),r.setPointerCapture(v.pointerId);let T={id:v.pointerId,x:w,y:S,time:v.timeStamp,travel:0};if(A){let M=Math.max(40,Math.min(78,_*.14));l={...T,ox:w,oy:S,radius:M},o.style.setProperty("--diameter",2*M+"px"),o.classList.add("active"),b(w,S)}else u={...T,scale:2.7/Math.max(320,_)*e.sensitivity}});function g(v){let x=l?.id===v.pointerId?l:u?.id===v.pointerId?u:null;if(!x)return;let _=v.clientX-x.x,w=v.clientY-x.y,S=Math.hypot(_,w);return x.x=v.clientX,x.y=v.clientY,x.travel+=S,x===l?b(x.x,x.y):S&&S<=160&&i(_*x.scale,w*x.scale),x}function p(v){l?.id===v.pointerId&&m(),u?.id===v.pointerId&&(u=null)}r.addEventListener("pointermove",g),r.addEventListener("pointerup",v=>{let x=g(v);p(v),x&&x.travel<12&&v.timeStamp-x.time<300&&s(v.clientX,v.clientY)}),r.addEventListener("pointercancel",p),r.addEventListener("lostpointercapture",p);for(let v of document.querySelectorAll("#touch button,#quick>button")){let x=v.id==="interact"||v.id==="stand";x&&v.addEventListener("touchend",_=>_.preventDefault(),{passive:!1}),v.onpointerup=_=>{_.pointerType==="touch"&&(x||!_.isPrimary)&&document.elementFromPoint(_.clientX,_.clientY)===v&&v.click()}}return window.addEventListener("blur",d),window.addEventListener("resize",d),document.addEventListener("visibilitychange",d),h}var jo=[{filename:"chopin.mp3",composer:"Fr\xE9d\xE9ric Chopin",title:"Nocturne in E-flat major, Op. 9 No. 2",label:"Chopin \xB7 Nocturne Op. 9 No. 2",performer:"Frank Levy (piano), Musopen \u2014 Set Chopin Free",license:"Public Domain (Musopen dedication)",licenseURL:"https://creativecommons.org/publicdomain/mark/1.0/",source:"https://commons.wikimedia.org/wiki/File:Chopin_-_Nocturne_No._2_in_E-flat_major,_Op._9_No._2_%28Frank_Levy%29.flac",duration:268.53},{filename:"nocturne27.mp3",composer:"Fr\xE9d\xE9ric Chopin",title:"Nocturne in D-flat major, Op. 27 No. 2",label:"Chopin \xB7 Nocturne Op. 27 No. 2",performer:"Frank Levy (piano), Musopen \u2014 Set Chopin Free",license:"Public Domain (Musopen dedication)",licenseURL:"https://creativecommons.org/publicdomain/mark/1.0/",source:"https://commons.wikimedia.org/wiki/File:Chopin_-_Nocturne_No._8_in_D-flat_major,_Op._27_No._2_%28Frank_Levy%29.flac",duration:374.59},{filename:"rach23no4.mp3",composer:"Sergei Rachmaninoff",title:"Prelude in D major, Op. 23 No. 4 (Andante cantabile)",label:"Rachmaninoff \xB7 Prelude Op. 23 No. 4",performer:"Luis Kolodin (piano, 2020)",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://imslp.org/wiki/10_Preludes,_Op.23_(Rachmaninoff,_Sergei)#IMSLP848152",duration:297.5},{filename:"pavane.mp3",composer:"Maurice Ravel",title:"Pavane pour une infante d\xE9funte",label:"Ravel \xB7 Pavane pour une infante d\xE9funte",performer:"Th\xE9r\xE8se Dussaut (piano), recorded by Glenn White, Seattle 1976, Pandora Music",license:"CC BY-SA 2.0",licenseURL:"https://creativecommons.org/licenses/by-sa/2.0/",source:"https://commons.wikimedia.org/wiki/File:Maurice_Ravel_-_Th%C3%A9r%C3%A8se_Dussaut_-_Pavane_pour_une_infante_d%C3%A9funte.ogg",duration:306.6002},{filename:"jeux.mp3",composer:"Maurice Ravel",title:"Jeux d\u2019eau, M. 30",label:"Ravel \xB7 Jeux d\u2019eau",performer:"Anna Sutyagina (piano, 2016)",license:"CC BY 3.0",licenseURL:"https://creativecommons.org/licenses/by/3.0/",source:"https://commons.wikimedia.org/wiki/File:Ravel%27s_Jeux_d%27eau,_M._30_-_Anna_Sutyagina.ogg",duration:361.14},{filename:"clair.mp3",composer:"Claude Debussy",title:"Clair de lune, Suite bergamasque",label:"Debussy \xB7 Clair de lune",performer:"Laurens Goedhart (piano, 2011)",license:"CC BY 3.0",licenseURL:"https://creativecommons.org/licenses/by/3.0/",source:"https://commons.wikimedia.org/wiki/File:Clair_de_lune_%28Claude_Debussy%29_Suite_bergamasque.ogg",duration:302.4207},{filename:"arabesque.mp3",composer:"Claude Debussy",title:"Premi\xE8re Arabesque",label:"Debussy \xB7 Arabesque No. 1",performer:"Patrizia Prati (piano), Museo del Romanticismo, Madrid, Wikimedia Espa\xF1a / Rodelar",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://commons.wikimedia.org/wiki/File:Claude_Debussy_-_Premi%C3%A8re_Arabesque_-_Patrizia_Prati.ogg",duration:288.31},{filename:"fille.mp3",composer:"Claude Debussy",title:"La fille aux cheveux de lin, Pr\xE9ludes I, VIII",label:"Debussy \xB7 La fille aux cheveux de lin",performer:"Patrizia Prati (piano), Museo del Romanticismo, Madrid, Wikimedia Espa\xF1a / Rodelar",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://commons.wikimedia.org/wiki/File:Claude_Debussy_-_I_Livre_Prelude_VIII..._%28...La_fille_aux_cheveux_de_lin%29_-_Patrizia_Prati.ogg",duration:162.49},{filename:"nocturne20.mp3",composer:"Fr\xE9d\xE9ric Chopin",title:"Nocturne in C-sharp minor, Op. posth., B. 49",label:"Chopin \xB7 Nocturne in C\u266F minor",performer:"Frank Levy (piano), Musopen \u2014 Set Chopin Free",license:"Public Domain (Musopen dedication)",licenseURL:"https://creativecommons.org/publicdomain/mark/1.0/",source:"https://commons.wikimedia.org/wiki/File:Chopin_-_Nocturne_No._20_in_C-sharp_minor%2C_B._49_%28Frank_Levy%29.flac",duration:221.71},{filename:"raindrop.mp3",composer:"Fr\xE9d\xE9ric Chopin",title:"Prelude in D-flat major, Op. 28 No. 15, \u201CRaindrop\u201D",label:"Chopin \xB7 Raindrop Prelude",performer:"Ivan Ili\u0107 (piano), recorded by Judith Carpentier-Dupont, Paris 2005",license:"CC BY 3.0",licenseURL:"https://creativecommons.org/licenses/by/3.0/",source:"https://imslp.org/wiki/Preludes%2C_Op.28_%28Chopin%2C_Fr%C3%A9d%C3%A9ric%29#IMSLP110301",duration:263.57},{filename:"waltz64.mp3",composer:"Fr\xE9d\xE9ric Chopin",title:"Waltz in C-sharp minor, Op. 64 No. 2",label:"Chopin \xB7 Waltz Op. 64 No. 2",performer:"Olga Gurevich (piano), Musopen \u2014 Set Chopin Free",license:"Public Domain (Musopen dedication)",licenseURL:"https://creativecommons.org/publicdomain/mark/1.0/",source:"https://commons.wikimedia.org/wiki/File:Chopin_-_Waltz_No._7_in_C-sharp_minor%2C_Op._64_No._2_%28Olga_Gurevich%29.flac",duration:227.95},{filename:"reverie.mp3",composer:"Claude Debussy",title:"R\xEAverie, L. 68",label:"Debussy \xB7 R\xEAverie",performer:"Luis Kolodin (piano), 2020",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://imslp.org/wiki/R%C3%AAverie_%28Debussy%2C_Claude%29#IMSLP805131",duration:255.17},{filename:"arabesque2.mp3",composer:"Claude Debussy",title:"Deuxi\xE8me Arabesque",label:"Debussy \xB7 Arabesque No. 2",performer:"Patrizia Prati (piano), Museo del Romanticismo, Madrid 2016, Wikimedia Espa\xF1a / Rodelar",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://commons.wikimedia.org/wiki/File:Claude_Debussy_-_Deuxi%C3%A8me_Arabesque_-_Patrizia_Prati.ogg",duration:234.44},{filename:"menuet.mp3",composer:"Maurice Ravel",title:"Sonatine, M. 40, II. Mouvement de menuet",label:"Ravel \xB7 Sonatine \xB7 Menuet",performer:"Irene Posviatovska (piano), Lviv Conservatory / Wikimedia Ukraine, 2014",license:"CC BY-SA 3.0",licenseURL:"https://creativecommons.org/licenses/by-sa/3.0/",source:"https://commons.wikimedia.org/wiki/File:Maurice_Ravel_-_Sonatine_-_2._Mouvement_de_menuet.flac",duration:194.48},{filename:"gymnopedie.mp3",composer:"Erik Satie",title:"Gymnop\xE9die No. 1, Lent et douloureux",label:"Satie \xB7 Gymnop\xE9die No. 1",performer:"Robin Alciatore (piano), Musopen",license:"Public Domain (Robin Alciatore dedication)",licenseURL:"https://creativecommons.org/publicdomain/mark/1.0/",source:"https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg",duration:179.58},{filename:"gnossienne.mp3",composer:"Erik Satie",title:"Gnossienne No. 1",label:"Satie \xB7 Gnossienne No. 1",performer:"Luis Kolodin (piano), 2020",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://imslp.org/wiki/Gnossiennes_%28Satie%2C_Erik%29#IMSLP849067",duration:199.02},{filename:"consolation.mp3",composer:"Franz Liszt",title:"Consolation No. 3 in D-flat major, S. 172",label:"Liszt \xB7 Consolation No. 3",performer:"Benedict Kramer (piano), recorded by Tobias Lohner, 2005",license:"CC BY-SA 4.0",licenseURL:"https://creativecommons.org/licenses/by-sa/4.0/",source:"https://commons.wikimedia.org/wiki/File:Franz_Liszt_-_Consolation_No._3%2C_Lento_placido.ogg",duration:219.19},{filename:"liebestraum.mp3",composer:"Franz Liszt",title:"Liebestraum No. 3 in A-flat major, S. 541",label:"Liszt \xB7 Liebestraum No. 3",performer:"Martha Goldstein (piano), Al Goldstein collection, Pandora Music, Pan 109",license:"CC BY-SA 2.0",licenseURL:"https://creativecommons.org/licenses/by-sa/2.0/",source:"https://commons.wikimedia.org/wiki/File:Franz_Liszt_-_Liebestraum%2C_Ab_Major.ogg",duration:264.2},{filename:"traumerei.mp3",composer:"Robert Schumann",title:"Tr\xE4umerei, Kinderszenen, Op. 15 No. 7",label:"Schumann \xB7 Tr\xE4umerei",performer:"Chiara Bertoglio (piano)",license:"CC BY 3.0",licenseURL:"https://creativecommons.org/licenses/by/3.0/",source:"https://imslp.org/wiki/Kinderszenen%2C_Op.15_%28Schumann%2C_Robert%29#IMSLP297330",duration:158.47},{filename:"intermezzo.mp3",composer:"Johannes Brahms",title:"Intermezzo in A major, Op. 118 No. 2",label:"Brahms \xB7 Intermezzo Op. 118 No. 2",performer:"Carlos Gardels (piano), Piano Society / Musopen",license:"Public Domain (Musopen dedication)",licenseURL:"https://creativecommons.org/publicdomain/mark/1.0/",source:"https://commons.wikimedia.org/wiki/File:Johannes_Brahms_-_klavierstucke%2C_op._118_-_ii._intermezzo.ogg",duration:325.66}];function _f(r,e,t){let n=Math.min(1,Math.max(0,(t-1)/4.5));if(r==="living")return{lowpassHz:18e3-6e3*n,highpassHz:32+38*n,gain:1};let i=1-e.get("HallwayDoor").value;if(r==="hall")return{lowpassHz:900+3300*i,highpassHz:65+10*n+10*(1-i),gain:.3+.38*i};let s=e.get(r==="study"?"StudyDoor":"BedroomDoor"),a=s?Math.min(1,s.value/s.openAngle):0,o=.2*(i+a)+.6*i*a;return{lowpassHz:520+1080*o,highpassHz:105+10*n+15*(1-o),gain:.18+.24*o}}var yf={radios:{Radio:{room:"bedroom",source:"shelf_amplifier",box:[-1.092,-2.572,1.2195,-.9875,-2.394,1.3531],anchor:[-1.092,-2.483,1.265]},LivingRadio:{room:"living",source:"media_receiver",box:[-.2343,2.0911,.6,.1283,2.5029,.725],anchor:[.1283,2.297,.664]},StudyRadio:{room:"study",source:"speaker_underdesk",box:[.261,-9.44,-.008,.5645,-9.22,.356],anchor:[.261,-9.33,.162]}},bedroom:{WardrobeLeft:"WardrobeLeft",WardrobeCenter:"WardrobeCenter",WardrobeRight:"WardrobeRight",ceiling_light:"ceiling_light",tripod_lamp:"tripod_lamp",entry_switch:"ceiling_light"},study:{switch1:"lamp_ceiling_flush",switch2:"lamp_pendant_red",lamp_pendant_red:"lamp_pendant_red",lamp_ceiling_flush:"lamp_ceiling_flush",lamp_desk_brass:"lamp_desk_brass",lamp_floor_black:"lamp_floor_black",lamp_floor_white:"lamp_floor_white",StudyChair:"StudyChair"},living:{Armchair:"Armchair",Turntable:"Vinyl",Vinyl:"Vinyl",SuitcaseVinyl:"SuitcaseVinyl",RecordPlayer:"SuitcaseVinyl"},existing:{wardrobe:{axis:[0,1,0],degrees:{WardrobeLeft:-81,WardrobeCenter:-77,WardrobeRight:83},foley:["cabinet_open","cabinet_close"]},lights:"switch_click",StudyChair:"chair_swivel"}};var{radios:sg}=yf,ag=r=>Object.hasOwn(sg,r);function yx({unlock:r,bus:e,deckPlaying:t,setDeck:n,opening:i,decode:s}){let a,o,c,l,u,h,d,f,m,b=0,g=0,p=!1,v=new Map,x=[0,0,0];function _(N){return v.has(N)||v.set(N,fetch("./assets/audio/radio_"+N+".mp3").then(F=>{if(!F.ok)throw Error(F.statusText);return F.arrayBuffer()}).then(F=>s(a,F)).catch(F=>{throw v.delete(N),F})),v.get(N)}function w(){if(a)return;let N=e();a=N.context,o=a.createGain(),o.gain.value=N.volume/.8,c=a.createBiquadFilter(),c.type="lowpass",c.Q.value=.65,l=a.createGain(),u=a.createPanner(),u.panningModel="HRTF",u.distanceModel="inverse",u.refDistance=1.15,u.rolloffFactor=1.12,h=a.createGain(),h.gain.value=.21,o.connect(c),c.connect(l),l.connect(u),u.connect(N.master),u.connect(h),h.connect(N.ir)}let S=new WeakMap;function A(N,F,U){!U&&S.get(N)===F||(S.set(N,F),U?(N.cancelScheduledValues(a.currentTime),N.setValueAtTime(F,a.currentTime)):N.setTargetAtTime(F,a.currentTime,.08))}function T(N,F=!1){if(!m||!b&&!f&&!F)return;let U=sg[m].room,k=i(U),$=N==="hall"?1:i(N),B=.2*(k+$)+.6*k*$,te=U===N,Q=N==="hall",ne=te?1:Q?.3+.38*k:.18+.24*B,me=te?12e3:Q?900+3300*k:520+1080*B;A(l.gain,ne,F),A(c.frequency,me,F)}function M(N,F,U,k,$=0){let B=a.createBufferSource(),te=a.createGain();B.buffer=N,B.loop=F,B.connect(te),te.connect(o),te.gain.setValueAtTime(0,U),te.gain.linearRampToValueAtTime(k,U+(F?.18:.004));let Q={node:B,start:U,pos:$,env:te};return B.onended=()=>{B.disconnect(),te.disconnect(),f===Q&&(f=null)},B.start(U,$),Q}function y(){g++;for(let N of[d,f])if(N){let F=a.currentTime;N===d&&(x[b]=(N.pos+Math.max(0,F-N.start))%N.node.buffer.duration);let U=N.env.gain,k=U.value;U.cancelScheduledValues(F),U.setValueAtTime(k,F),U.linearRampToValueAtTime(0,F+.035),N.node.stop(F+.04)}d=f=null}function R(){b=0;let N=p;p=!1,N&&n(!0)}async function L(N){if(!r())return;w(),y();let F=g;b=m===N?(b+1)%3:1,m=N,t()&&(p=!0,n(!1));let[U,k,$]=sg[N].anchor;u.setPosition(U,$,-k),T(e().room,!0);let B=b,te=B?_("station"+B):null,Q=a.currentTime,ne=_("tune").then(me=>{F===g&&(f=M(me,!1,a.currentTime,.28),Q=a.currentTime+.53)}).catch(me=>console.warn("Radio tuning",me));B||R();try{let[,me]=await Promise.all([ne,te]);B&&F===g&&(d=M(me,!0,Math.max(Q,a.currentTime),.69,x[B]))}catch(me){F===g&&(y(),R(),console.error("Radio station",me))}}return{cycle:L,update:T,label:N=>["Play Radio \xB7 Chopin","Next Station \xB7 Satie","Turn Off Radio"][N===m?b:0],deckStart(){b&&(y(),b=0,p=!1)},volume(N){a&&o.gain.setTargetAtTime(N/.8,a.currentTime,.04)},state:()=>({device:m,station:b,playing:!!d,restore:p})}}var mg={wood:5,rug:5,acoustic:4,electric:3},Rx={door_open:.12,door_close:.125,cabinet_open:.105,cabinet_close:.105,drawer_open:.105,drawer_close:.105,chair_swivel:.46,switch_click:.1,sofa_sit:.115},gg={living:[.08,.11],bedroom:[.08,.11],study:[.1,.12],hall:[.14,.15]},cg,Cx=["room_tone","courtyard_day","courtyard_night"],bg=["bird1","bird2","bird3"],Px=["room_ir","music_ir",...Cx,...bg,...Object.keys(Rx),"fan_loop",...Object.entries(mg).flatMap(([r,e])=>Array.from({length:e},(t,n)=>r+(n+1))),"tape_motor"],ln={},Nu={},_a={},or={},Zo={},vg=[],Ko={},lg={AcousticGuitar:0,ElectricGuitar:0},Du={wood:0,rug:0},Fn=new C,rr=new C,sr=new C,vs=new C,Ef=new ds(new C,new C(0,-1,0),0,.25),ug=new C(NaN,NaN,NaN),Mx=[];function hA({box:r,mesh:e}){return Ef.ray.intersectsBox(r)?(Mx.length=0,Ef.intersectObject(e,!1,Mx).length>0):!1}var Fu,ku=1,Xe,_s,Nr,Iu,xg,Ix,Rf=.72,en="living",Ur="wood",Vi,Dx=0,Lx;function dA(r,e){Vi=e,ug.x=NaN;for(let t of r.children)t.userData.surface==="rug"&&vg.push({mesh:t,box:new xt().setFromObject(t,!0)});for(let[t,{mesh:n,kind:i}]of Vi)!Zo[t]&&(i==="guitar"||i==="motor")&&(Zo[t]=n.getWorldPosition(new C))}var Ou={},Lu=[],$o=new Set(["room_ir","wood1","wood2","rug1","rug2"]),Ux,Nx,og=0;function fA(r,e){Nx=e,Ux=r?2:4;for(let t of Px){let n=t+(t.endsWith("_ir")?".wav":".mp3");Nu[t]=fetch("./assets/audio/"+n).then(i=>{if(!i.ok)throw new Error(i.statusText);return i.arrayBuffer()}).then(i=>{Ou[t]=i}).catch(i=>{_a[t]=i.message})}}function Fx(r,e){return new Promise((t,n)=>{r.decodeAudioData(e.slice(0),t,n)?.then(t,n)})}function _g(){for(;og<Ux&&Lu.length;){let r=Lu.findIndex(i=>$o.has(i.name)),[{name:e,resolve:t,trackRevision:n}]=Lu.splice(Math.max(r,0),1);if(n!==void 0&&n!==Jo){t();continue}og++,Fx(Xe,Ou[e]).then(i=>{ln[e]=i,e==="room_ir"&&(Nr.buffer=i),e==="music_ir"&&(Iu.buffer=i)}).catch(i=>{_a[e]=String(i)}).finally(()=>{og--,t(),_g()})}}async function Pf(r){$o.add(r),await Nu[r],Xe.state!=="running"&&await yg()}function Kn(r,e){let t=Xe.createGain();return t.gain.value=r,t.connect(e),t}function va(r){return Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.z)}function hg(r,e){va(e)&&(r.positionX?(r.positionX.value=e.x,r.positionY.value=e.y,r.positionZ.value=e.z):r.setPosition(e.x,e.y,e.z))}function If(r,e,t=_s){let n=Xe.createPanner();try{n.panningModel="HRTF"}catch{n.panningModel="equalpower"}return n.distanceModel="inverse",n.refDistance=1.1,n.rolloffFactor=1.3,n.maxDistance=18,hg(n,r),n.connect(t),e&&n.connect(e),n}function Uu(r,e,t){let n=Xe.createBiquadFilter();return n.type=r,n.Q.value=.707,n.frequency.value=e,n.connect(t),n}var pA=[["living",6.16,1.76,-.99],["living",5.95,1.76,-3.03],["study",-.65,1.69,13.21],["study",-2.77,1.69,13.74],["bedroom",-7.48,1.68,3]],Fr=[],xa=0,Df=.8,wf,xs=0,kx=0,dg=null,Yo=0,bs,Sx=r=>r[Math.floor(Math.random()*r.length)];function mA(){let r=Xe.currentTime,e=xs>0&&ku>0&&Xe.state==="running";if(bs&&bs.factor!==xs&&(bs.factor=xs,pg(bs.level,xs)),!e||!Fr.length){Yo=0;return}if(Yo||(Yo=r+9+9*Math.random()),r<Yo||bs)return;let t=Sx(bg.filter(c=>ln[c]&&c!==dg?.clip));if(!t)return;let n=Fr.filter(c=>c.id===en),i=Sx(n.length?n:Fr),s=Xe.createBufferSource(),a=Kn(xs,i.filter);s.buffer=ln[t];let o=.97+.06*Math.random();s.playbackRate.value=o,s.connect(a),s.onended=()=>{s.disconnect(),a.disconnect(),bs=null},bs={level:a,factor:xs},s.start(),kx++,Yo=r+9+9*Math.random(),dg={clip:t,rate:o,at:r,window:Fr.indexOf(i),hz:i.filter.frequency.value}}function fg(r){if(r==="living")return 1-Vi.get("HallwayDoor").value;let e=Vi.get(r==="study"?"StudyDoor":"BedroomDoor");return e?Math.min(1,e.value/e.openAngle):0}function Ox(){let r=Xe.currentTime;for(let e of Fr){let t=e.id===en,n=Math.min(1,Math.max(0,Fn.distanceTo(e.p)-1)/5),i=fg(e.id),s=en==="hall"?1:fg(en),a=en==="hall"?i:.2*(i+s)+.6*i*s,o=t?1:en==="hall"?.3+.38*i:.18+.24*a,c=t?1050-300*n:420+240*a;e.hz!==c&&e.filter.frequency.setTargetAtTime(c,r,.08),e.transmission!==o&&e.level.gain.setTargetAtTime(.13*o,r,.08),e.night!==xa&&(e.day.gain.setTargetAtTime(1-xa,r,.15),e.evening.gain.setTargetAtTime(xa,r,.15)),e.hz=c,e.transmission=o,e.night=xa}}async function gA(){await Promise.all(Cx.map(t=>Nu[t]));function r(t,n,i){if(!ln[t])return;let s=Xe.createBufferSource();s.buffer=ln[t],s.loop=!0,s.connect(n),s.start(0,i)}let e=Kn(0,Fu);r("room_tone",e,0),e.gain.setTargetAtTime(.04,Xe.currentTime,.15),Fr=pA.map(([t,n,i,s],a)=>{let o=new C(n,i,s),c=If(o,null,Fu),l=Kn(0,c),u=Uu("lowpass",1050,l),h=Kn(1-xa,u),d=Kn(xa,u);return r("courtyard_day",h,a*3.71),r("courtyard_night",d,a*3.71),{id:t,p:o,level:l,filter:u,day:h,evening:d}}),Ox()}function wx(r,e){let t=r==="Vinyl"||r==="SuitcaseVinyl",n=Kn(r==="feet"?gg[en][0]:r==="FanRotor"?.065:t?.48:.1,t?wf:Nr),i=If(e,t?null:n);t&&(i.refDistance=1.45,i.rolloffFactor=1.05);let s=or[r]={panner:i,send:n,p:e,input:i,distance:0,voices:new Set};if(r==="feet"){s.input=s.lowpass=Uu("lowpass",220,i),s.lowpass.Q.value=.6;return}let a=_f(en,Vi,va(Fn)&&va(e)?Fn.distanceTo(e):0);s.level=Kn(a.gain,i),s.lowpass=Uu("lowpass",a.lowpassHz,s.level),s.input=s.highpass=Uu("highpass",a.highpassHz,s.lowpass),t&&(s.input=s.trim=Kn(Df/.8,s.input),s.level.connect(n))}var Mf,Tx=new Set;async function yg(){try{await Xe.resume()}catch{}}function Ax(){!document.hidden&&(Xe.state==="suspended"||Xe.state==="interrupted")&&yg()}function Qo(r){if(!Vi)return!1;let e=r?.type,t=e==="touchstart"||e==="touchend"||e==="click";try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}let n=!Xe;if(n){let s=window.AudioContext||window.webkitAudioContext;if(!s)return!1;Xe=new s,Xe.onstatechange=Ax,document.addEventListener("visibilitychange",Ax)}let i=Xe.state==="suspended"||Xe.state==="interrupted";if(n||i||t&&!Tx.has(e)){t&&Tx.add(e),yg();let s=Xe.createBufferSource();s.buffer=Xe.createBuffer(1,1,Xe.sampleRate),s.connect(Xe.destination),s.onended=()=>s.disconnect(),s.start()}if(t&&!Mf&&Nx&&!navigator.audioSession)try{Mf=new Audio("data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="),Mf.setAttribute("playsinline",""),Mf.play()?.catch(()=>{})}catch{}if(n){_s=Kn(Rf,Xe.destination),Fu=Kn(ku,_s),Nr=Xe.createConvolver(),Nr.normalize=!0,Nr.connect(_s),Iu=Xe.createConvolver(),Iu.normalize=!0,Iu.connect(_s);let s=Uu("highshelf",3800,Iu);s.gain.value=-2.5,wf=Xe.createDelay(.1),wf.delayTime.value=.024,wf.connect(s),xg=Kn(gg[en][1],Nr);for(let[a,o]of Object.entries(Zo))wx(a,o);wx("feet",vs),Bx();for(let a of new Set([...$o,...Px]))Nu[a]=Nu[a].then(()=>{if(Ou[a])return new Promise(o=>{Lu.push({name:a,resolve:o}),_g()})});gA()}return!0}function Bx(){if(!va(Fn)||!va(rr)||!va(sr)||rr.lengthSq()<=.001||sr.lengthSq()<=.001)return;if(en!==cg){cg=en;let[t,n]=gg[en];or.feet.send.gain.setTargetAtTime(t,Xe.currentTime,.08),xg.gain.setTargetAtTime(n,Xe.currentTime,.08)}Ox(),Bu.update(en);let r=Xe.listener;hg(r,Fn),r.forwardX?(r.forwardX.value=rr.x,r.forwardY.value=rr.y,r.forwardZ.value=rr.z,r.upX.value=sr.x,r.upY.value=sr.y,r.upZ.value=sr.z):r.setOrientation(rr.x,rr.y,rr.z,sr.x,sr.y,sr.z);let e=Xe.currentTime;for(let t in or){let n=or[t];if(!va(n.p))continue;if(n.distance=Fn.distanceTo(n.p),t==="feet"){hg(n.panner,vs);continue}let i=_f(en,Vi,n.distance);if(n.target?.lowpassHz!==i.lowpassHz&&n.lowpass.frequency.setTargetAtTime(i.lowpassHz,e,.08),n.target?.highpassHz!==i.highpassHz&&n.highpass.frequency.setTargetAtTime(i.highpassHz,e,.08),n.target?.gain!==i.gain&&n.level.gain.setTargetAtTime(i.gain,e,.08),n.target=i,t==="FanRotor")continue;let s=n.trim?en==="living"?.48+.17*Vt.clamp((n.distance-.6)/2.9,0,1):.72+.08*(.68-i.gain)/.5:.1+.035*Math.min(1,n.distance/6)+.04*(1-i.gain);n.wet!==s&&(n.wet=s,n.send.gain.setTargetAtTime(s,e,.08))}}var Ex=0;function bA(r,e,t,n,i,s=0){if(xs=s,xa=i,Fn.setFromMatrixPosition(r.matrixWorld),rr.setFromMatrixColumn(r.matrixWorld,2).normalize().negate(),sr.setFromMatrixColumn(r.matrixWorld,1).normalize(),en=Fn.z>5.92?"study":Fn.x<-.71&&Fn.z>1.4&&Fn.z<4.6?"bedroom":Fn.z>.9?"hall":"living",vs.copy(e),vs.y-=t,ug.equals(vs)||(ug.copy(vs),Ef.ray.origin.copy(vs),Ef.ray.origin.y+=.12,Ur=vg.some(hA)?"rug":"wood"),!!Xe&&((n||en!==cg||Xe.currentTime>=Ex)&&(Bx(),Ex=Xe.currentTime+1/60),mA(),Gx(),n&&Xe.state==="running")){let a=Ur+(Du[Ur]%mg[Ur]+1);if(!ln[a]){$o.add(a);return}let o=.96+.08*Math.random(),c=Ur==="wood"?.145:.095;or.feet.lowpass.frequency.value=Ur==="wood"?220:170,zu("feet",a,c,o),Du[Ur]++,Ix={clip:a,surface:Ur,rate:o,level:c,position:vs.toArray()}}}function zu(r,e,t,n=1,i=!1,s=null,a=0){let o=or[r],c=s?If(s,xg):o.input,l=Xe.createBufferSource(),u=Kn(t,c);return l.buffer=ln[e],l.loop=i,l.playbackRate.value=n,l.connect(u),o&&(o.voices.add(l),o.clip=e),l.onended=()=>{o?.voices.delete(l),l.disconnect(),u.disconnect(),s&&c.disconnect()},l.start(0,a),{source:l,env:u}}async function vA(r,e,t){if(!Qo()||(await Pf(e),!ln[e]))return;let n=Rx[e];zu(null,e,n,1,!1,t),Dx++,Lx={action:r,clip:e,level:n,position:t.toArray()}}var zi=0,Mi="Vinyl",ya=!1,Cf=0,ar,Jo=0,Sf=Promise.resolve(),gn,Tf,zx=r=>jo[r].filename.slice(0,-4);function Vx(){document.dispatchEvent(new CustomEvent("musicchange",{detail:{selected:zi,playing:ya}}))}function Gx(){if(!gn)return;let r=Vi.get(gn.key).value,t=.54*Vt.smoothstep(2.2-Fn.distanceTo(Zo[gn.key]),0,1.75)*r;if(t!==gn.level&&(gn.level=t,gn.env.gain.setTargetAtTime(t,Xe.currentTime,.045)),r!==gn.speed&&(gn.speed=r,gn.source.playbackRate.setTargetAtTime(.48+.52*r,Xe.currentTime,.06)),!r&&!ya){let n=gn;gn=null,n.source.stop(Xe.currentTime+.25)}}async function xA(){if(await Pf("tape_motor"),!ya||!ln.tape_motor||gn?.key===Mi)return;gn&&(gn.env.gain.setTargetAtTime(0,Xe.currentTime,.025),gn.source.stop(Xe.currentTime+.15));let r=Kn(.04,Nr),e=If(Zo[Mi],r);e.refDistance=.35;let t=Kn(0,e),n=Xe.createBufferSource();n.buffer=ln.tape_motor,n.loop=!0,n.connect(t),n.onended=()=>{n.disconnect(),t.disconnect(),e.disconnect(),r.disconnect()},gn={key:Mi,source:n,env:t},Gx(),n.start()}function Hx(r){let e=Xe.currentTime,t=r.env.gain,n=t.value;return t.cancelScheduledValues(e),t.setValueAtTime(n,e),t.linearRampToValueAtTime(0,e+.15),r.source.stop(e+.15),r.ended}async function _A(r){if(r!==Jo)return;let e=zx(zi);if(!ln[e]){Tf=new AbortController;let i=await fetch("./assets/audio/"+e+".mp3",{signal:Tf.signal});if(!i.ok)throw Error(i.statusText);let s=await i.arrayBuffer();if(Tf=null,r!==Jo)return;if($o.add(e),Ou[e]=s,await new Promise(a=>{Lu.push({name:e,resolve:a,trackRevision:r}),_g()}),delete Ou[e],$o.delete(e),r!==Jo){delete ln[e],delete _a[e];return}if(!ln[e])throw Error(_a[e]);delete _a[e];for(let a of jo){let o=a.filename.slice(0,-4);o!==e&&delete ln[o]}}let t=ar,n=zu(Mi,e,0,1,!1,null,Cf);ar=n,n.index=zi,n.key=Mi,n.started=Xe.currentTime-Cf,n.env.gain.linearRampToValueAtTime(.68,Xe.currentTime+.15),n.ended=new Promise(i=>n.source.addEventListener("ended",()=>{i(),ar===n&&(ar=null,zi===n.index&&Af(zi+1))})),Vx(),t&&await Hx(t)}function Vu(r,e){if(!Vi||!Qo())return;e&&Bu.deckStart(),Mi=r,ya=e;for(let n of["Vinyl","SuitcaseVinyl"])Vi.get(n).on=e&&r===n;let t=++Jo;if(Tf?.abort(),e)xA(),Sf=Sf.then(()=>_A(t)).catch(n=>{t===Jo&&(_a[zx(zi)]=String(n),Vu(Mi,!1))});else if(ar){let n=ar;ar=null,Cf=n.index===zi?(Xe.currentTime-n.started)%n.source.buffer.duration:0;let i=Hx(n);Sf=Sf.then(()=>i)}Vx()}function Af(r){zi=(r+jo.length)%jo.length,Cf=0,Vu(Mi,!0)}async function yA(r,e){if(r!=="FanRotor")return Vu(r,e);let t="fan_loop",n=Ko[t];if(n?.voice){let{source:s,env:a}=n.voice;a.gain.setTargetAtTime(0,Xe.currentTime,.08),s.stop(Xe.currentTime+.5)}if(delete Ko[t],!e||!Qo())return;let i=Ko[t]={key:r};if(await Pf(t),Ko[t]===i){if(!ln[t]){delete Ko[t];return}i.voice=zu(r,t,0,1,!0),i.voice.env.gain.setTargetAtTime(.55,Xe.currentTime,.12)}}async function MA(r){if(!Qo())return;let e=r==="AcousticGuitar"?"acoustic":"electric",t=e+(lg[r]++%mg[e]+1);await Pf(t),ln[t]&&zu(r,t,.74)}function SA(){let r=ar?.key,e=Object.fromEntries(Object.entries(or).map(([h,d])=>[h,{position:d.p.toArray(),distance:d.distance,model:d.panner.panningModel,refDistance:d.panner.refDistance,rolloffFactor:d.panner.rolloffFactor,maxDistance:d.panner.maxDistance,clip:d.clip,playing:d.voices.size,cutoffHz:d.lowpass?.frequency.value,lowpassHz:d.lowpass?.frequency.value,highpassHz:d.highpass?.frequency.value,gain:d.level?.gain.value??1,send:d.send.gain.value}])),t=r||Mi,n=e[t],i=r??Object.keys(lg).find(h=>e[h]?.playing)??null,s=n?.distance??Fn.distanceTo(Zo[t]),a=or[t]?.target??_f(en,Vi,s),o=n?.lowpassHz??a.lowpassHz,c=n?.highpassHz??a.highpassHz,l=ln.chopin?.duration??0,u=!!Nr?.buffer;return{radio:Bu.state(),morningFactor:xs,birdCount:kx,lastBird:dg,nextBird:Yo,audioTime:Xe?.currentTime,birdGain:(bs?.level.gain.value??0)*(Fu?.gain.value??0),birdDurations:bg.map(h=>ln[h]?.duration),ambienceVolume:ku,musicVolume:Df,musicGain:or.Vinyl?.trim.gain.value,courtyardDayGain:Fr[0]?.day.gain.value,courtyardNightGain:Fr[0]?.evening.gain.value,windows:Fr.map(h=>({room:h.id,position:h.p.toArray(),gain:h.level.gain.value,hz:h.filter.frequency.value})),player:ya?Mi:null,track:zi,currentTrack:ar?.index,tapeMotorGain:gn?.env.gain.value??0,tapePlayer:gn?.key,activeSource:i,context:Xe?.state??"inactive",volume:Rf,masterGain:_s?.gain.value??Rf,loadedBuffers:Object.keys(ln),errors:{..._a},bufferDuration:ar?.source.buffer.duration??0,chopinDuration:l,listener:{position:Fn.toArray(),forward:rr.toArray(),up:sr.toArray()},room:en,distanceToTurntable:s,cutoffHz:o,lowpassHz:o,highpassHz:c,occlusionGain:n?.gain??a.gain,target:{...a,cutoffHz:a.lowpassHz},convolver:u,irLoaded:u,foleyCount:Dx,lastFoley:Lx,fanPlaying:!!Ko.fan_loop?.voice,sources:e,strums:{...lg},surface:Ur,stepCount:Du.wood+Du.rug,steps:{...Du},lastStep:Ix,rugs:Object.fromEntries(vg.map(({mesh:h,box:d})=>[h.name,[d.min.toArray(),d.max.toArray()]]))}}function pg(r,e){if(!r)return;let t=r.gain,n=Xe.currentTime,i=t.value;t.cancelScheduledValues(n),t.setValueAtTime(i,n),t.linearRampToValueAtTime(e,n+.04)}var Bu=yx({unlock:Qo,opening:fg,decode:Fx,bus:()=>({context:Xe,master:_s,ir:Nr,volume:Df,room:en}),deckPlaying:()=>ya,setDeck:r=>Vu(Mi,r)}),pt={radio:Bu,playlist:jo,select:Af,prev:()=>Af(zi-1),next:(r=1)=>Af(zi+r),toggle:()=>Vu(Mi,!ya),register:dA,preload:fA,unlock:Qo,update:bA,play:yA,strum:MA,foley:vA,state:SA,musicVolume(r){Bu.volume(r),Df=r;for(let e of Object.values(or))e.trim&&e.trim.gain.setTargetAtTime(r/.8,Xe.currentTime,.04)},volume(r){Rf=r,pg(_s,r)},setAmbienceVolume(r){ku=Math.max(0,Math.min(1,r)),pg(Fu,ku)}};function Mg(r,e){if(e===sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ha||e===zo){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===ha)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Lf=class extends an{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new Bg(t)}),this.register(function(t){return new zg(t)}),this.register(function(t){return new Vg(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Ug(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new Fg(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new Gg(t)}),this.register(function(t){return new Hg(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=_i.extractUrlBase(e);a=_i.resolveURL(l,this.path)}else a=_i.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Nn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Kx){try{a[ct.KHR_BINARY_GLTF]=new Wg(e)}catch(h){i&&i(h);return}s=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:a[h]=new Eg;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new qg(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[h]=new Xg;break;case ct.KHR_MESH_QUANTIZATION:a[h]=new jg;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function wA(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ag=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],$t);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Rr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fi(u),l.distance=h;break;case"spot":l=new Er(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),cr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Eg=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let i=[];e.color=new _e(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,dt))}return Promise.all(i)}},Rg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Cg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(o,o)}return Promise.all(s)}},Pg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ig=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Dg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],$t)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,dt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Lg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Ug=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(o[0],o[1],o[2],$t),Promise.all(s)}},Ng=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Fg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(o[0],o[1],o[2],$t),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,dt)),Promise.all(s)}},kg=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Og=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Bg=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},zg=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vg=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Gg=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Hg=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Si.TRIANGLES&&l.mode!==Si.TRIANGLE_STRIP&&l.mode!==Si.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let b=new Oe,g=new C,p=new Jt,v=new C(1,1,1),x=new wr(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,b.compose(g,p,v));for(let _ in c)if(_==="_COLOR_0"){let w=c[_];x.instanceColor=new bi(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);ot.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Kx="glTF",Gu=12,Wx={JSON:1313821514,BIN:5130562},Wg=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Gu),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Gu,s=new DataView(e,Gu),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Wx.JSON){let l=new Uint8Array(e,Gu+a,o);this.content=n.decode(l)}else if(c===Wx.BIN){let l=Gu+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Yg[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Yg[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ec[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}h(f)},o,l,$t,d)})})}},Xg=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jg=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Uf=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,v=1-g,x=p-d+h;for(let _=0;_!==o;_++){let w=a[b+_+o],S=a[b+_+c]*u,A=a[m+_+o],T=a[m+_]*u;s[_]=v*w+x*S+g*A+p*T}return s}},TA=new Jt,Kg=class extends Uf{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return TA.fromArray(s).normalize().toArray(s),s}},Si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ec={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qx={9728:Ut,9729:vt,9984:Lo,9985:ms,9986:Pr,9987:mn},Xx={33071:In,33648:ts,10497:Zt},Sg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AA={CUBICSPLINE:void 0,LINEAR:is,STEP:ns},wg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function EA(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),r.DefaultMaterial}function Ma(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function RA(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function CA(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PA(r){let e,t=r.extensions&&r.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tg(t.attributes):e=r.indices+":"+Tg(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Tg(r.targets[n]);return e}function Tg(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Jg(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function IA(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DA=new Oe,Zg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new hs(this.options.manager):this.textureLoader=new wo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ma(s,o,i),cr(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(_i.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Sg[i.type],o=ec[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new it(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Sg[i.type],l=ec[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,b,g;if(f&&f!==h){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(v);x||(b=new l(o,p*f,i.count*f/u),x=new Ji(b,f/u),t.cache.add(v,x)),g=new Ii(x,c,d%f/u,m)}else o===null?b=new l(i.count*c):b=new l(o,d,i.count*c),g=new it(b,c,m);if(i.sparse!==void 0){let p=Sg.SCALAR,v=ec[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new v(a[1],x,i.sparse.count*p),S=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new it(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=w.length;A<T;A++){let M=w[A];if(g.setX(M,S[A*c]),c>=2&&g.setY(M,S[A*c+1]),c>=3&&g.setZ(M,S[A*c+2]),c>=4&&g.setW(M,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=qx[d.magFilter]||vt,u.minFilter=qx[d.minFilter]||mn,u.wrapS=Xx[d.wrapS]||Zt,u.wrapT=Xx[d.wrapT]||Zt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==vt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){let g=new Nt(b);g.needsUpdate=!0,d(g)}),t.load(_i.resolveURL(h,s.path),m,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),cr(h,a),h.userData.mimeType=a.mimeType||IA(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new as,zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qt,zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ln}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let h=i[ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],$t),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,dt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Pt);let u=s.alphaMode||wg.OPAQUE;if(u===wg.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===wg.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Tt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ce(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Tt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Tt){let h=s.emissiveFactor;o.emissive=new _e().setRGB(h[0],h[1],h[2],$t)}return s.emissiveTexture!==void 0&&a!==Tt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,dt)),Promise.all(l).then(function(){let h=new a(o);return s.name&&(h.name=s.name),cr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ma(i,h,s),h})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return jx(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=PA(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=jx(new Ke,l,t),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?EA(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let b=u[f],g=a[f],p,v=l[f];if(g.mode===Si.TRIANGLES||g.mode===Si.TRIANGLE_STRIP||g.mode===Si.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new $s(b,v):new ft(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Si.TRIANGLE_STRIP?p.geometry=Mg(p.geometry,zo):g.mode===Si.TRIANGLE_FAN&&(p.geometry=Mg(p.geometry,ha));else if(g.mode===Si.LINES)p=new Dn(b,v);else if(g.mode===Si.LINE_STRIP)p=new ai(b,v);else if(g.mode===Si.LINE_LOOP)p=new ea(b,v);else if(g.mode===Si.POINTS)p=new Tr(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&CA(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),cr(p,s),g.extensions&&Ma(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Ma(i,h[0],s),h[0];let d=new ii;s.extensions&&Ma(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Vt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Oe;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Qs(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],m=i.samplers[f.sampler],b=f.target,g=b.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],b=h[3],g=h[4],p=[];for(let x=0,_=d.length;x<_;x++){let w=d[x],S=f[x],A=m[x],T=b[x],M=g[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,S,A,T,M);if(y)for(let R=0;R<y.length;R++)p.push(y[R])}let v=new vi(s,void 0,p);return cr(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,DA)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new ss:l.length>1?u=new ii:l.length===1?u=l[0]:u=new ot,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=a),cr(u,s),s.extensions&&Ma(n,u,s),s.matrix!==void 0){let h=new Oe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ii;n.name&&(s.name=i.createUniqueName(n.name)),cr(s,n),n.extensions&&Ma(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof zt||d instanceof Nt)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];ys[s.path]===ys.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ys[s.path]){case ys.weights:l=oi;break;case ys.rotation:l=Li;break;case ys.translation:case ys.scale:l=Ui;break;default:n.itemSize===1?l=oi:l=Ui;break}let u=i.interpolation!==void 0?AA[i.interpolation]:is,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+ys[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jg(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Li?Kg:Uf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function LA(r,e,t){let n=e.attributes,i=new xt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let u=Jg(ec[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new C,c=new C;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=Jg(ec[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Lt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function jx(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Yg[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return st.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),cr(r,e),LA(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?RA(r,e.targets,t):r})}var Hu=class extends So{constructor(e){super(e),this.type=Et}parse(e){let a=function(T,M){switch(T){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},h=function(T,M,y){M=M||1024;let L=T.pos,N=-1,F=0,U="",k=String.fromCharCode.apply(null,new Uint16Array(T.subarray(L,L+128)));for(;0>(N=k.indexOf(`
`))&&F<M&&L<T.byteLength;)U+=k,F+=k.length,L+=128,k+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(L,L+128)));return-1<N?(y!==!1&&(T.pos+=F+N+1),U+k.slice(0,N)):!1},d=function(T){let M=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,k;for((T.pos>=T.byteLength||!(U=h(T)))&&a(1,"no header found"),(k=U.match(M))||a(3,"bad initial token"),F.valid|=1,F.programtype=k[1],F.string+=U+`
`;U=h(T),U!==!1;){if(F.string+=U+`
`,U.charAt(0)==="#"){F.comments+=U+`
`;continue}if((k=U.match(y))&&(F.gamma=parseFloat(k[1])),(k=U.match(R))&&(F.exposure=parseFloat(k[1])),(k=U.match(L))&&(F.valid|=2,F.format=k[1]),(k=U.match(N))&&(F.valid|=4,F.height=parseInt(k[1],10),F.width=parseInt(k[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||a(3,"missing format specifier"),F.valid&4||a(3,"missing image size specifier"),F},f=function(T,M,y){let R=M;if(R<8||R>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);R!==(T[2]<<8|T[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*M*y);L.length||a(4,"unable to allocate buffer space");let N=0,F=0,U=4*R,k=new Uint8Array(4),$=new Uint8Array(U),B=y;for(;B>0&&F<T.byteLength;){F+4>T.byteLength&&a(1),k[0]=T[F++],k[1]=T[F++],k[2]=T[F++],k[3]=T[F++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=R)&&a(3,"bad rgbe scanline format");let te=0,Q;for(;te<U&&F<T.byteLength;){Q=T[F++];let me=Q>128;if(me&&(Q-=128),(Q===0||te+Q>U)&&a(3,"bad scanline data"),me){let Re=T[F++];for(let X=0;X<Q;X++)$[te++]=Re}else $.set(T.subarray(F,F+Q),te),te+=Q,F+=Q}let ne=R;for(let me=0;me<ne;me++){let Re=0;L[N]=$[me+Re],Re+=R,L[N+1]=$[me+Re],Re+=R,L[N+2]=$[me+Re],Re+=R,L[N+3]=$[me+Re],N+=4}B--}return L},m=function(T,M,y,R){let L=T[M+3],N=Math.pow(2,L-128)/255;y[R+0]=T[M+0]*N,y[R+1]=T[M+1]*N,y[R+2]=T[M+2]*N,y[R+3]=1},b=function(T,M,y,R){let L=T[M+3],N=Math.pow(2,L-128)/255;y[R+0]=Sr.toHalfFloat(Math.min(T[M+0]*N,65504)),y[R+1]=Sr.toHalfFloat(Math.min(T[M+1]*N,65504)),y[R+2]=Sr.toHalfFloat(Math.min(T[M+2]*N,65504)),y[R+3]=Sr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),v=p.width,x=p.height,_=f(g.subarray(g.pos),v,x),w,S,A;switch(this.type){case sn:A=_.length/4;let T=new Float32Array(A*4);for(let y=0;y<A;y++)m(_,y*4,T,y*4);w=T,S=sn;break;case Et:A=_.length/4;let M=new Uint16Array(A*4);for(let y=0;y<A;y++)b(_,y*4,M,y*4);w=M,S=Et;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:x,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(a,o){switch(a.type){case sn:case Et:a.colorSpace=$t,a.minFilter=vt,a.magFilter=vt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,i)}};var Yx=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),x=0;x<p.length;++x){var _=p.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var w=0,x=0;x<p.length;++x)v[w++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,w)}function c(p,v,x,_,w,S,A){var T=p.exports.sbrk,M=_+3&-4,y=T(M*w),R=T(S.length),L=new Uint8Array(p.exports.memory.buffer);L.set(S,R);var N=v(y,_,w,R,S.length);if(N==0&&A&&A(y,M,w),x.set(L.subarray(y,y+_*w)),T(y-T(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),w=h.length;w<p;++w)h[w]=f(_);for(var w=p;w<h.length;++w)h[w].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function b(p,v,x,_,w){for(var S=h[0],A=1;A<h.length;++A)h[A].pending<S.pending&&(S=h[A]);return new Promise(function(T,M){var y=new Uint8Array(x),R=++d;S.pending+=p,S.requests[R]={resolve:T,reject:M},S.object.postMessage({id:R,count:p,size:v,source:y,mode:_,filter:w},[y.buffer])})}function g(p){var v=p.data;self.ready.then(function(x){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],_,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,x,_,w){c(s,s.exports.meshopt_decodeVertexBuffer,p,v,x,_,s.exports[l[w]])},decodeIndexBuffer:function(p,v,x,_){c(s,s.exports.meshopt_decodeIndexBuffer,p,v,x,_)},decodeIndexSequence:function(p,v,x,_){c(s,s.exports.meshopt_decodeIndexSequence,p,v,x,_)},decodeGltfBuffer:function(p,v,x,_,w,S){c(s,s.exports[u[w]],p,v,x,_,s.exports[l[S]])},decodeGltfBufferAsync:function(p,v,x,_,w){return h.length>0?b(p,v,x,u[_],l[w]):a.then(function(){var S=new Uint8Array(p*v);return c(s,s.exports[u[_]],S,p,v,x,s.exports[l[w]]),S})}}})();var lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},UA=new ki(-1,1,1,-1,0,1),$g=class extends Ke{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},NA=new $g,ur=class{constructor(e){this._mesh=new ft(NA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,UA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var tc=class extends ci{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=jn.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ur(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wu=class extends ci{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Nf=class extends ci{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ff=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Et}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tc(lr),this.copyPass.material.blending=Kt,this.clock=new oa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wu!==void 0&&(a instanceof Wu?n=!0:a instanceof Nf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qu=class extends ci{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _e}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Xu={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Oe},cameraProjectionMatrixInverse:{value:new Oe},cameraWorldMatrix:{value:new Oe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},ju={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},kf={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Jx(r=5){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=FA(e),n=t.length,i=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new C(Math.cos(c),Math.sin(c),0).normalize();i[a*4]=(l.x*.5+.5)*255,i[a*4+1]=(l.y*.5+.5)*255,i[a*4+2]=127,i[a*4+3]=255}let s=new jt(i,e,e);return s.wrapS=Zt,s.wrapT=Zt,s.needsUpdate=!0,s}function FA(r){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(i===-1&&s===e?(s=e-2,i=0):(s===e&&(s=0),i<0&&(i=e-1)),n[i*e+s]!==0){s-=2,i++;continue}else n[i*e+s]=a++;s++,i--}return n}var Ku={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Qg(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraProjectionMatrixInverse:{value:new Oe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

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
		}`};function Qg(r,e,t){let n=kA(r,e,t),i="vec3[SAMPLES](";for(let s=0;s<r;s++){let a=n[s];i+=`vec3(${a.x}, ${a.y}, ${a.z})${s<r-1?",":")"}`}return i}function kA(r,e,t){let n=[];for(let i=0;i<r;i++){let s=2*Math.PI*e*i/r,a=Math.pow(i/(r-1),t);n.push(new C(Math.cos(s),Math.sin(s),a))}return n}var Of=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(c+l)*u,d=c-h,f=l-h,m=e-d,b=t-f,g,p;m>b?(g=1,p=0):(g=0,p=1);let v=m-g+u,x=b-p+u,_=m-1+2*u,w=b-1+2*u,S=c&255,A=l&255,T=this.perm[S+this.perm[A]]%12,M=this.perm[S+g+this.perm[A+p]]%12,y=this.perm[S+1+this.perm[A+1]]%12,R=.5-m*m-b*b;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[T],m,b));let L=.5-v*v-x*x;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[M],v,x));let N=.5-_*_-w*w;return N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[y],_,w)),70*(n+i+s)}noise3d(e,t,n){let i,s,a,o,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),h=Math.floor(t+l),d=Math.floor(n+l),f=1/6,m=(u+h+d)*f,b=u-m,g=h-m,p=d-m,v=e-b,x=t-g,_=n-p,w,S,A,T,M,y;v>=x?x>=_?(w=1,S=0,A=0,T=1,M=1,y=0):v>=_?(w=1,S=0,A=0,T=1,M=0,y=1):(w=0,S=0,A=1,T=1,M=0,y=1):x<_?(w=0,S=0,A=1,T=0,M=1,y=1):v<_?(w=0,S=1,A=0,T=0,M=1,y=1):(w=0,S=1,A=0,T=1,M=1,y=0);let R=v-w+f,L=x-S+f,N=_-A+f,F=v-T+2*f,U=x-M+2*f,k=_-y+2*f,$=v-1+3*f,B=x-1+3*f,te=_-1+3*f,Q=u&255,ne=h&255,me=d&255,Re=this.perm[Q+this.perm[ne+this.perm[me]]]%12,X=this.perm[Q+w+this.perm[ne+S+this.perm[me+A]]]%12,re=this.perm[Q+T+this.perm[ne+M+this.perm[me+y]]]%12,V=this.perm[Q+1+this.perm[ne+1+this.perm[me+1]]]%12,z=.6-v*v-x*x-_*_;z<0?i=0:(z*=z,i=z*z*this._dot3(this.grad3[Re],v,x,_));let J=.6-R*R-L*L-N*N;J<0?s=0:(J*=J,s=J*J*this._dot3(this.grad3[X],R,L,N));let le=.6-F*F-U*U-k*k;le<0?a=0:(le*=le,a=le*le*this._dot3(this.grad3[re],F,U,k));let ue=.6-$*$-B*B-te*te;return ue<0?o=0:(ue*=ue,o=ue*ue*this._dot3(this.grad3[V],$,B,te)),32*(i+s+a+o)}noise4d(e,t,n,i){let s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,h,d,f,m,b=(e+t+n+i)*c,g=Math.floor(e+b),p=Math.floor(t+b),v=Math.floor(n+b),x=Math.floor(i+b),_=(g+p+v+x)*l,w=g-_,S=p-_,A=v-_,T=x-_,M=e-w,y=t-S,R=n-A,L=i-T,N=M>y?32:0,F=M>R?16:0,U=y>R?8:0,k=M>L?4:0,$=y>L?2:0,B=R>L?1:0,te=N+F+U+k+$+B,Q=a[te][0]>=3?1:0,ne=a[te][1]>=3?1:0,me=a[te][2]>=3?1:0,Re=a[te][3]>=3?1:0,X=a[te][0]>=2?1:0,re=a[te][1]>=2?1:0,V=a[te][2]>=2?1:0,z=a[te][3]>=2?1:0,J=a[te][0]>=1?1:0,le=a[te][1]>=1?1:0,ue=a[te][2]>=1?1:0,he=a[te][3]>=1?1:0,K=M-Q+l,P=y-ne+l,q=R-me+l,H=L-Re+l,W=M-X+2*l,ee=y-re+2*l,de=R-V+2*l,fe=L-z+2*l,be=M-J+3*l,Be=y-le+3*l,We=R-ue+3*l,D=L-he+3*l,E=M-1+4*l,Y=y-1+4*l,O=R-1+4*l,se=L-1+4*l,ie=g&255,Ae=p&255,ge=v&255,Ce=x&255,Ie=o[ie+o[Ae+o[ge+o[Ce]]]]%32,ve=o[ie+Q+o[Ae+ne+o[ge+me+o[Ce+Re]]]]%32,Ee=o[ie+X+o[Ae+re+o[ge+V+o[Ce+z]]]]%32,Ge=o[ie+J+o[Ae+le+o[ge+ue+o[Ce+he]]]]%32,Ne=o[ie+1+o[Ae+1+o[ge+1+o[Ce+1]]]]%32,ye=.6-M*M-y*y-R*R-L*L;ye<0?u=0:(ye*=ye,u=ye*ye*this._dot4(s[Ie],M,y,R,L));let qe=.6-K*K-P*P-q*q-H*H;qe<0?h=0:(qe*=qe,h=qe*qe*this._dot4(s[ve],K,P,q,H));let G=.6-W*W-ee*ee-de*de-fe*fe;G<0?d=0:(G*=G,d=G*G*this._dot4(s[Ee],W,ee,de,fe));let xe=.6-be*be-Be*Be-We*We-D*D;xe<0?f=0:(xe*=xe,f=xe*xe*this._dot4(s[Ge],be,Be,We,D));let Te=.6-E*E-Y*Y-O*O-se*se;return Te<0?m=0:(Te*=Te,m=Te*Te*this._dot4(s[Ne],E,Y,O,se)),27*(u+h+d+f+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,s){return e[0]*t+e[1]*n+e[2]*i+e[3]*s}};var nc=class r extends ci{constructor(e,t,n=512,i=512,s,a,o){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new wt(this.width,this.height,{type:Et}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ht({defines:Object.assign({},Xu.defines),uniforms:jn.clone(Xu.uniforms),vertexShader:Xu.vertexShader,fragmentShader:Xu.fragmentShader,blending:Kt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new aa,this.normalMaterial.blending=Kt,this.pdMaterial=new ht({defines:Object.assign({},Ku.defines),uniforms:jn.clone(Ku.uniforms),vertexShader:Ku.vertexShader,fragmentShader:Ku.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ht({defines:Object.assign({},ju.defines),uniforms:jn.clone(ju.uniforms),vertexShader:ju.vertexShader,fragmentShader:ju.fragmentShader,blending:Kt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ht({uniforms:jn.clone(lr.uniforms),vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ro,blendDst:ps,blendEquation:Wn,blendSrcAlpha:Eo,blendDstAlpha:ps,blendEquationAlpha:Wn}),this.blendMaterial=new ht({uniforms:jn.clone(kf.uniforms),vertexShader:kf.vertexShader,fragmentShader:kf.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ca,blendSrc:Ro,blendDst:ps,blendEquation:Wn,blendSrcAlpha:Eo,blendDstAlpha:ps,blendEquationAlpha:Wn}),this._fsQuad=new ur(null),this._originalClearColor=new _e,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new cs,this.depthTexture.format=Dr,this.depthTexture.type=Ir,this.normalRenderTarget=new wt(this.width,this.height,{minFilter:Ut,magFilter:Ut,type:Et,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Qg(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,i,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,s=t.clearAlpha||s,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Of,n=e*e*4,i=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;i[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,i[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,i[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,i[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new jt(i,e,e,dn,An);return s.wrapS=Zt,s.wrapT=Zt,s.needsUpdate=!0,s}};nc.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Zx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ic=class r extends ci{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wt(s,a,{type:Et}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new wt(s,a,{type:Et});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new wt(s,a,{type:Et});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=Zx;this.highPassUniforms=jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jn.clone(lr.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new Tt,this._fsQuad=new ur(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ic.BlurDirectionX=new ce(1,0);ic.BlurDirectionY=new ce(0,1);var Yu={BedroomBed:{room:"bedroom",prompt:"Sit on Bed",at:[-4.46,-3.29,1.13],cushion:.620984,front:[-4.55,-3.99],yaw:-1.86,arc:1.48,pitch:[-1.05,.91],source:"mattress",box:[-5.639,-3.425,.4306,-4.109,-1.565,.6125],cover:[-5.667,-3.436,.442,-4.081,-1.547,.945]},StudySofa:{room:"study",prompt:"Sit on Study Sofa",at:[-3.24,-10.49,.935],cushion:.391384,front:[-1.395,-10.49],yaw:-2.16,arc:1.56,pitch:[-1.08,1.02],source:"sofa_main",box:[-3.804,-11.291,.11,-2.975,-9.715,.719]},StudyPouf:{room:"study",prompt:"Sit on Pouf",at:[-2.282,-10.999,.795],cushion:.25903,front:[-1.4,-11.02],yaw:-2.69,arc:1.86,pitch:[-1.07,1.09],source:"seat_mustard",box:[-2.754,-11.551,.011,-1.811,-10.447,.477]},StudyDeskSeat:{room:"study",prompt:"Sit at Desk",at:[-.338125,-10.235,1.052],cushion:.524267,front:[-1.08,-10.235],yaw:-1.571,arc:1.46,pitch:[-1.08,.95],source:"StudyChair",padRadius:.203,padHeight:[.479,.527]},Armchair:{room:"living",prompt:"Sit in Armchair",at:[1.625,3.13,.96],cushion:.468981,front:[1.52,2.66],yaw:-2.38,arc:1.58,pitch:[-1.12,.99],source:"Armchair"}};var $x=(r,e,t)=>new C(r,t,-e);function e0(r,e){let t=r.getObjectByName("Interior"),n=[];for(let[i,s]of Object.entries({...Yu,...yf.radios})){if(s.room!==e||!s.box)continue;let a=[s.box,s.cover].filter(Boolean).map(([c,l,u,h,d,f])=>new xt($x(c,d,u),$x(h,l,f)).expandByScalar(4e-4)),o=new ot;o.userData.pickSphere=a.reduce((c,l)=>c.union(l),new xt).getBoundingSphere(new Lt),o.name=o.userData.action=i,o.raycast=(c,l)=>{if(!a.some(h=>c.ray.intersectsBox(h)))return;let u=c.intersectObject(t,!1)[0];u&&a.some(h=>h.containsPoint(u.point))&&l.push({...u,object:o})},n.push(o)}return n}function Qx(r){let e=r.object.userData.action;if(e!=="StudyChair")return e;let{at:t,padRadius:n,padHeight:[i,s]}=Yu.StudyDeskSeat,{x:a,y:o,z:c}=r.point;return o>=i&&o<=s&&Math.hypot(a-t[0],c+t[1])<=n?"StudyDeskSeat":e}function e_(r){let e=r.geometry,t=e.index.array,n=e.attributes.position,i=384,s=[],a=new C;r.updateWorldMatrix(!0,!1);for(let c=0;c<t.length;c+=i){let l=new xt,u=Math.min(t.length,c+i);for(let h=c;h<u;h++)l.expandByPoint(a.fromBufferAttribute(n,t[h]));s.push({start:c,box:l.applyMatrix4(r.matrixWorld)})}let o=[];return c=>{o.length=0;for(let{start:l,box:u}of s)if(c.ray.intersectsBox(u)&&(e.setDrawRange(l,i),r.raycast(c,o),o.length))break;return e.setDrawRange(0,1/0),o.length>0}}function t_(r,e,t,n,i,s){let a=new ds,o=new ce,c=[...e0(r,"living"),...r.children.filter(X=>X.userData.action),...e.emitters,...e.bases,...e.fixtures.meshes],l=["Interior","Hallway","DiningTable"].map(X=>e_(r.getObjectByName(X))),u=new Map,h=[],d=document.getElementById("interact"),f=document.getElementById("action"),m=document.getElementById("reticle"),b=S0(xn,c),g=w0(xn),p=[0,0],v="",x=null,_=!0,w=!1;function S(X){X.updateMatrixWorld(!0),l.push(e_(X.getObjectByName("Interior")));let re=X.children.filter(V=>V.userData.action);re.push(...e0(X,X.getObjectByName("StudyChair")?"study":"bedroom")),b.add(re),N(re),_=!0,pt.register(X,u),e.invalidateHallShadows()}N(c),pt.register(r,u);let A=s.getObjectByName("LegoBulldozer"),T=A.getObjectByName("LegoBucketArm");A.traverse(X=>{X.isMesh&&(X.userData.action=A.name,c.push(X))});let M=new oi(".rotation[z]",[0,.38,.53,.68,1.12],[0,24,16,21,0].map(Vt.degToRad)),y=new Ao(T),R=y.clipAction(new vi("Lift",1.12,[M]));R.setLoop(Tu,1);let L=()=>pt.foley(A.name,"switch_click",T.getWorldPosition(new C));y.addEventListener("finished",L),T.userData.dynamic=!0;function N(X){for(let re of X){let{kind:V,travel:z,axis:J,action:le}=re.userData;if(!V)continue;let ue={mesh:re,kind:V,travel:z,axis:new C(...J).normalize(),home:re.position.clone(),on:!1,value:0,velocity:0,angle:0};V==="passage"&&(ue.on=!0,ue.value=ue.openAngle=79/90,re.quaternion.setFromAxisAngle(ue.axis,ue.value*z)),V==="rocker"?h.push(ue):u.set(le,ue)}}function F(X,re,V){if(i.blocked()||i.moving()||!x&&!X&&!re)return"";let z=re?re[0]:X?innerWidth/2:x[0],J=re?re[1]:X?innerHeight/2:x[1];t.updateMatrixWorld(),o.set(2*z/innerWidth-1,1-2*J/innerHeight),a.setFromCamera(o,t),a.far=X?3.2:1/0;let le=b.nearest(a);if(!le)return"";let ue=Qx(le);if(i.active()&&i.targets[ue])return"";a.far=le.distance-.001;for(let he of l)if(he(a))return"";return V?.copy(le.point),ue}function U(X){if(X==="StudyGame")return"Play Tetris";if(X===A.name)return"Lift the Scoop";if(ag(X))return pt.radio.label(X);if(i.targets[X])return i.targets[X].prompt??"Sit on "+X;if(X==="tv")return e.switches.tv?"Turn Off TV":"Turn On TV";let re={HallwayLight:"Toggle Hallway Light",reading:"Toggle Reading Lamp",pendant:"Toggle Dining Pendant",sputnik:"Toggle Sputnik",HallwayDoor:u.get(X)?.on?"Open Living Room Door":"Close Living Room Door",lamp_pendant_red:"Toggle Red Pendant",lamp_ceiling_flush:"Toggle Study Ceiling Light",lamp_desk_brass:"Toggle Desk Lamp",lamp_floor_black:"Toggle Black Floor Lamp",lamp_floor_white:"Toggle White Floor Lamp",StudyChair:"Swivel Desk Chair",ceiling_light:"Toggle Bedroom Ceiling Light",tripod_lamp:"Toggle Tripod Lamp"};if(re[X])return re[X];let{on:V,kind:z}=u.get(X);return z==="passage"?(V?"Close ":"Open ")+(X==="StudyDoor"?"Study":"Bedroom")+" Door":z==="wardrobe"?(V?"Close":"Open")+" Wardrobe Door":z==="guitar"?X==="AcousticGuitar"?"Strum Acoustic Guitar":"Strum Electric Guitar":X==="FanRotor"?V?"Stop Fan":"Start Fan":z==="motor"?V?"Pause music":"Play music":z==="drawer"?V?"Push Drawer":"Pull Drawer":(V?"Close ":"Open ")+(z==="mediaDoor"?"Console Door":z==="flap"?"Drop Front":"Cabinet Door")}function k(X,re){if(v=re,m.hidden=!X,m.classList.toggle("ready",!!re),n.style.cursor=X?"none":re?"pointer":"",document.body.classList.contains("touch")){if(f.hidden=!0,d.hidden=!X||!re,!d.hidden){let J=U(re).split(" \xB7 ")[0];d.textContent!==J&&(d.textContent=J)}return}if(f.hidden=!re,!re)return;let V="Click / F \xB7 "+U(re);f.textContent!==V&&(f.textContent=V);let z=X?0:f.offsetWidth/2+4;f.style.left=(X?innerWidth/2:Vt.clamp(x[0],z,innerWidth-z))+"px",f.style.top=(X?innerHeight/2+18:x[1]+(x[1]>innerHeight-55?-42:18))+"px"}function $(){w||(k(!1,""),w=!0,g.force())}function B(X){if(i.blocked()){$();return}w=!1,g.due(t,X,_)&&(_=!1,k(X,F(X)))}function te(X,re){p[0]=X,p[1]=re,x=p,_=!0,g.force(),B(!1)}function Q(X=!1){x=null,_=!0,g.force(),k(X,"")}function ne(X,re,V){if(i.blocked())return!1;g.force();let z=new C,J=F(X,V,z);if(!J)return!1;if(J==="StudyGame")return i.focus(),!0;if(J===A.name)return R.reset().play(),L(),_=!0,!0;if(i.targets[J])return i.sit(J),!0;let le=u.get(J);if(ag(J))pt.radio.cycle(J);else if(le?.kind==="guitar")le.age=0,pt.strum(J);else if(le)if(le.on=!le.on,J==="Vinyl"||J==="SuitcaseVinyl")pt.play(J,le.on);else if(le.mesh.getWorldPosition(z),J==="FanRotor")pt.foley(J,"switch_click",z),pt.play(J,le.on);else if(J==="StudyChair")pt.foley(J,"chair_swivel",z);else{let ue=le.kind==="hall"?!le.on:le.on,he=le.kind==="passage"||le.kind==="hall"?"door":le.kind==="drawer"?"drawer":"cabinet";pt.foley(J,he+(ue?"_open":"_close"),z)}else e.toggle(J,re),pt.foley(J,"switch_click",z);return _=!0,k(X,V?F(X):J),!0}function me(X,re){R.isRunning()&&(y.update(X),T.updateMatrixWorld(),i.invalidate(),e.sun.shadow.needsUpdate=_=!0);for(let z of u.values()){let{mesh:J,kind:le,axis:ue,travel:he}=z,K=z.on?z.openAngle??1:0;if(le==="guitar"){if(z.age===void 0)continue;z.age+=X,z.value=he*Math.exp(-4.6*z.age)*Math.sin(z.age*22),z.age>=1.35&&(z.age=void 0,z.value=0),z.value?J.quaternion.setFromAxisAngle(ue,z.value):J.quaternion.identity(),J.updateMatrixWorld(),_=!0,e.sun.shadow.needsUpdate=!0;continue}if(le==="motor"){z.value=Vt.lerp(z.value,K,1-Math.exp(-5*X)),!K&&z.value<.001&&(z.value=0),z.value&&(z.angle=(z.angle+z.value*he*X)%(Math.PI*2),J.quaternion.setFromAxisAngle(ue,z.angle),J.updateMatrixWorld());continue}if(z.passThrough&&Pu(J.userData.action,z.value,t.position.x,-t.position.z)>vf+.018&&(z.passThrough=!1),z.value===K&&z.velocity===0)continue;let P=13,q=10,H=z.value-K,W=z.velocity,ee=Math.cos(q*X),de=Math.sin(q*X),fe=Math.exp(-P*X);z.value=K+fe*(H*ee+(W+P*H)*de/q),z.velocity=fe*(W*ee-(P*W+(P*P+q*q)*H)*de/q),Math.abs(z.value-K)<2e-4&&Math.abs(z.velocity)<.004&&(z.value=K,z.velocity=0),(le==="passage"||le==="hall")&&(z.value=Vt.clamp(z.value,0,1),z.value===K&&z.velocity===0&&e.invalidateHallShadows(),Pu(J.userData.action,z.value,t.position.x,-t.position.z)<vf+.005&&(z.passThrough=!0));let be=Math.max(0,z.value)*he;le==="drawer"?J.position.copy(z.home).addScaledVector(ue,be):J.quaternion.setFromAxisAngle(ue,be),J.updateMatrixWorld(),e.sun.shadow.needsUpdate=!0,_=!0}let V=e.levels(re);for(let{mesh:z,axis:J}of h)z.quaternion.setFromAxisAngle(J,V[z.userData.action==="sputnik"?0:1]>.1?.14:0)}function Re(){return{hover:v,parts:Object.fromEntries([...u].map(([X,re])=>[X,{on:re.on,overlap:!!re.passThrough,value:re.value,position:re.mesh.position.toArray(),rotation:re.mesh.quaternion.toArray()}])),...e.measure()}}return document.addEventListener("musicchange",()=>{_=!0}),{parts:u,add:S,point:te,clear:Q,activate:ne,aim:B,suspend:$,step:me,state:Re}}var n_=[{x:.1375,z:2.87,scale:1,watts:13},{x:.1375,z:4.64,scale:.8,watts:9}];var i_="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",t0=Qe.lights_fragment_begin.replace(i_,`
 #if UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS
  reflectedLight.directSpecular+=saturate(dot(geometryNormal,directLight.direction))*directLight.color*
    BRDF_GGX(directLight.direction,geometryViewDir,geometryNormal,material);
 #else
  ${i_}
 #endif
`);function r_(r,e,t,n,{hallPower:i,ambientTint:s,openings:a,roomPower:o},c,l){let u=[],h=new Set,d;r.add(t,n);for(let b of[t,n])b.traverse(g=>{if(!g.isMesh)return;let p=g.material;if(g.receiveShadow=!0,g.castShadow=!p.transparent,g.parent.userData.action==="HallwayLight"&&(g.userData.action="HallwayLight",u.push(g),g.castShadow=!1),h.has(p))return;h.add(p),p.envMap=e,p.map&&(p.map.anisotropy=l);let v=b===n;v&&(p.lightMap=c["hall-props-day"]),p.name==="Midnight melton"&&p.color.multiplyScalar(1.85),p.name==="Washed black canvas"&&p.color.multiplyScalar(1.48),p.name==="Fluted opaline"&&(d=p,p.emissive.setRGB(1,.65,.35),p.emissiveIntensity=0),p.onBeforeCompile=x=>{Object.assign(x.uniforms,{hallPower:i,ambientTint:s,openings:a,roomPower:o,propLight:{value:c["hall-props-light"]},propWarm:{value:c["hall-props-warm"]}}),x.fragmentShader=`uniform float hallPower; uniform vec3 ambientTint,openings,roomPower;uniform sampler2D propLight,propWarm;
`+x.fragmentShader.replace("#include <lights_fragment_begin>",t0.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color=vec3(0.);").replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`
      getPointLightInfo( pointLight, geometryPosition, directLight );
      #if UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS
       directLight.color=min(directLight.color,vec3(.65,.4,.24));
      #else
       directLight.color=vec3(0.);
      #endif
    `)).replace("#include <lights_fragment_maps>",v?`
     // Each channel stores the square root of one doorway's irradiance.
     vec3 sky=texture2D(lightMap,vLightMapUv).rgb;
     vec3 bulbs=texture2D(propLight,vLightMapUv).rgb;
     vec3 warm=texture2D(propWarm,vLightMapUv).rgb;
     vec3 gi=ambientTint*vec3(1.08,1.,.9)*dot(openings,sky*sky)
            +vec3(1.,.42,.16)*dot(roomPower*openings,warm*warm)+4.*hallPower*bulbs*bulbs;
     irradiance+=PI*gi;
     radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
    `:"#include <lights_fragment_maps>"),p.name==="Satin spun brass"&&(x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     vec3 brassPos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
     float radius=length(brassPos.xz-vec2(.1375,brassPos.z<3.75?2.87:4.64));
     float lathe=(radius+brassPos.y)*8900.;
     float strokes=sin(lathe+sin(lathe*.419)*2.3)*(1.-smoothstep(1.,5.,fwidth(lathe)));
     roughnessFactor+=.055*strokes;
     diffuseColor.rgb*=1.+.037*strokes;
   `)),p===d&&(x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>",`
     #include <emissivemap_fragment>
     float facing=max(0.,dot(normal,normalize(vViewPosition)));
     float core=pow(facing,2.);
     totalEmissiveRadiance*=mix(vec3(.33,.29,.255),vec3(1.,1.07,1.18),core);
   `))},p.customProgramCacheKey=()=>p===d?"opal":p.name==="Satin spun brass"?"spun":v?"hallProp":"fixture"});t.updateMatrixWorld(!0);let f=n_.map(({x:b,z:g,scale:p})=>{let v=new Fi(16764062,0,3.9,2);return v.position.set(b,9435/3200-.16*p,g),v.castShadow=!0,v.shadow.mapSize.set(256,256),v.shadow.camera.near=.05,v.shadow.normalBias=.009,v.shadow.bias=-4e-4,v.shadow.radius=2,v.shadow.autoUpdate=!1,r.add(v),{l:v,power:.21*p}});function m(b){d.emissiveIntensity=3.25*i.value;for(let g of h){let p=g.metalness>.6;g.envMapIntensity=p?b*1.1+i.value*.74:b*.42+i.value*.13}}return{meshes:u,points:f,opal:d,update:m}}function zA(){let r=document.createElement("canvas");r.width=1024,r.height=576;let e=r.getContext("2d"),t=(a,o,c)=>{let l=e.createLinearGradient(0,a,0,o);return c.forEach((u,h)=>l.addColorStop(h/(c.length-1),u)),l};e.fillStyle=t(0,380,["#85485a","#ee9160","#ffd596"]),e.fillRect(0,0,1024,576),e.fillStyle="#fff3c3",e.beginPath(),e.arc(646,257,101,0,2*Math.PI),e.fill();for(let[a,o]of["#d7724c","#a74937","#72323b","#3a2934"].entries()){e.beginPath(),e.moveTo(0,410);for(let c=0;c<=1024;c++){let l=318+a*24-Math.abs(c-660)*.17+42*Math.sin(c*.009+3.1*a)+8*Math.sin(c*.029+a);e.lineTo(c,l)}e.lineTo(1024,410),e.fillStyle=o,e.fill()}e.fillStyle=t(362,576,["#e18152","#863e46","#242536"]),e.fillRect(0,362,1024,214);let n=1976,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<2100;a++){let o=i()*1024,c=i()*207;e.fillStyle=Math.abs(o-640)<(32+c*.65)*i()?"#ffdf8daa":"#360e251c",e.fillRect(o,365+c,i()*48,i()*3)}e.fillStyle="#120e12",e.fillRect(0,0,1024,40),e.fillRect(0,536,1024,40);let s=new os(r);return s.colorSpace=dt,s}function s_(r,e,t,n,i){let{index:s,attributes:{position:a}}=r.geometry;r.updateWorldMatrix(!0,!1);let o=re=>new C().fromBufferAttribute(a,s.getX(re)).applyMatrix4(r.matrixWorld),c=0,l;for(let re=0;re<s.count;re+=3){let V=new ni(o(re),o(re+1),o(re+2));V.getArea()>c&&V.getNormal(new C).x>0&&(l=V,c=V.getArea())}let u=l.getNormal(new C),h=new Gn().setFromNormalAndCoplanarPoint(u,l.a),d=new xt().setFromObject(r,!0),f=new xt().setFromPoints([l.a,l.b,l.c]).getCenter(new C),m=new C(0,1,0).cross(u).normalize(),b=u.clone().cross(m),g=[l.a,l.b,l.c],p=re=>{let V=g.map(z=>z.dot(re));return Math.max(...V)-Math.min(...V)},v=p(m),x=p(b),_=zA();_.anisotropy=i;let S=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float")?Et:An,A=Math.min(n?2:4,t.capabilities.maxSamples),T=new wt(n?384:768,n?216:432,{type:S,samples:A}),M=()=>new wt(T.width/2,T.height/2,{type:S,depthBuffer:!1}),y=M(),R=M(),L={value:T.texture},N={value:new ce},F=new ur(new ht({depthTest:!1,depthWrite:!1,uniforms:{source:L,axis:N},vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D source;
   uniform vec2 axis;
   varying vec2 st;
   void main(){
    vec3 sum=vec3(0.);
    float total=0.;
    for(int i=-6;i<=6;i++){
     float x=float(i),weight=exp(-x*x/18.);
     sum+=weight*texture2D(source,st+x*axis).rgb;
     total+=weight;
    }
    gl_FragColor=vec4(sum/total,1.);
   }`}));function U(re,V,z,J){L.value=re.texture,N.value.set(z/V.width,J/V.height),t.setRenderTarget(V),F.render(t)}let k=new At,$=new Oe,B={tvReflectMatrix:{value:$},reflection:{value:R.texture},emissiveMap:{value:_},base:{value:new _e(789258)},center:{value:f},outward:{value:u},across:{value:m.multiplyScalar(1/v)},vertical:{value:b.multiplyScalar(1/x)},on:{value:0},clock:{value:0},live:{value:0}};r.material=new ht({uniforms:B,vertexShader:`
  uniform mat4 tvReflectMatrix;
  varying vec4 projected;
  varying vec3 world;
  void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   world=p.xyz;
   projected=tvReflectMatrix*p;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:`
  uniform sampler2D reflection,emissiveMap;
  uniform vec3 base,center,outward,across,vertical;
  uniform float on,clock,live;
  varying vec4 projected;
  varying vec3 world;
  void main(){
   vec3 color=base*.36;
   if(live>0.){
    vec3 room=texture2D(reflection,.5+.5*projected.xy/projected.w).rgb;
    float peak=max(room.r,max(room.g,room.b));
    room/=1.+peak*.16;
    float facing=clamp(dot(normalize(cameraPosition-world),outward),0.,1.);
    float fresnel=.035+.16*pow(1.-facing,5.);
    color+=room*fresnel*mix(1.,.25,on);
   }
   if(on>0.){
    vec3 d=world-center;
    vec2 st=.5+vec2(dot(d,across),dot(d,vertical));
    float water=smoothstep(.075,.1,st.y)*(1.-smoothstep(.32,.37,st.y));
    st.y+=water*.0025*sin(210.*st.y+clock*1.7+4.*st.x);
    color+=1.3*texture2D(emissiveMap,st).rgb;
   }
   gl_FragColor=vec4(color,1.);
  }`});let te=new C,Q=new Gn,ne=new at,me=new at,Re=0;function X(re,V){B.live.value=0;let z=h.distanceToPoint(re.position);if(z<=.05||re.position.z>=1.8||!V.intersectsBox(d))return;k.position.copy(re.position).addScaledVector(u,-2*z),k.up.set(0,1,0).applyQuaternion(re.quaternion).reflect(u),k.lookAt(re.getWorldDirection(te).reflect(u).add(k.position)),k.updateMatrixWorld();let J=k.projectionMatrix.copy(re.projectionMatrix);Q.copy(h),Q.constant-=.002,Q.applyMatrix4(k.matrixWorldInverse),ne.set(...Q.normal,Q.constant),me.set(Math.sign(ne.x),Math.sign(ne.y),1,1).applyMatrix4(re.projectionMatrixInverse),ne.multiplyScalar(2/ne.dot(me));let le=J.elements;le[2]=ne.x,le[6]=ne.y,le[10]=ne.z+1,le[14]=ne.w,k.projectionMatrixInverse.copy(J).invert(),$.multiplyMatrices(J,k.matrixWorldInverse);let ue=t.getRenderTarget(),he=t.toneMapping;r.visible=!1;try{t.toneMapping=yi,t.setRenderTarget(T),t.render(e,k),U(T,y,1,0),U(y,R,0,1),Re++,B.live.value=1}finally{t.setRenderTarget(ue),t.toneMapping=he,r.visible=!0}}return{reflect:X,update(re,V){B.on.value=Number(re),B.clock.value=V},measure:()=>({tvReflectionRenders:Re,tvTarget:[T.width,T.height,T.samples],tvBlur:[R.width,R.height],screen:1.3*B.on.value})}}function a_(r,e,t,n,i){let s=768,a=4,o,c=new Set,l={extensions:t.extensions,capabilities:t.capabilities,get toneMapping(){return t.toneMapping},set toneMapping(g){t.toneMapping=g},getRenderTarget(){return o=t.getRenderTarget()},setRenderTarget(g){g&&g!==o&&!c.has(g)&&(c.add(g),u(g)),t.setRenderTarget(g)},render:(g,p)=>t.render(g,p)};function u(g){let p=g.depthBuffer?s:s/2;g.setSize(p,p*9/16),g.depthBuffer&&g.samples!==a&&(g.dispose(),g.samples=a)}let h=s_(r,e,l,n,i),d=r.material.uniforms,f=d.reflection.value,m=new jt(new Uint8Array([18,21,26,255]),1,1);m.needsUpdate=!0;function b(g){if(s!==g.mirror){s=g.mirror,a=Math.min(s===768?4:s===512?2:0,t.capabilities.maxSamples),d.reflection.value=s?f:m,d.live.value=s?0:1,s||d.tvReflectMatrix.value.identity();for(let p of c)s?u(p):p.dispose()}}return{...h,configure:b}}var n0={reading:[[-.1594177185297012,3.15156372448802,1.3368452288508414,.026,-.7298650145530701,-.22457370162010193,-.6456498503684998]],pendant:[[4.203999996185303,2.1579999923706055,1.516000057220459,.038,0,0,1]],sputnik:[[1.9146856744289398,1.6509607301354408,2.423912490233779,.011,.9411875009536743,.33717474341392517,-.021892748773097992],[1.8081272188425064,1.4604708461165428,2.5757739244103433,.011,.8824600577354431,-.15693673491477966,.44343551993370056],[1.8101724499464036,1.4601071565151214,2.3053921424746515,.011,.9014990925788879,-.16032254695892334,-.40199014544487],[1.5981333295404911,1.9193239767551422,2.4239124928563833,.011,.17859195172786713,.9836796522140503,-.02189262956380844],[1.7098231352567672,1.7317967876195908,2.5757739316225052,.011,.5771411061286926,.6857643723487854,.4434358477592468],[1.7111607773303985,1.7333861490488052,2.305392145097256,.011,.5895928144454956,.7005600333213806,-.40199002623558044],[1.2074477014541627,1.7793632844686509,2.4239124928563833,.011,-.7625956535339355,.6465049386024475,-.02189262956380844],[1.425696088194847,1.7823259806632996,2.5757739270329476,.011,-.30531877279281616,.8427011966705322,.4434356391429901],[1.424988381266594,1.7842790231704713,2.305392137229443,.011,-.31190603971481323,.8608822822570801,-.4019903838634491],[1.1333144228458405,1.3710393435955048,2.4239124954789877,.011,-.9411875009536743,-.33717477321624756,-.02189251035451889],[1.239872878432274,1.5615292269587517,2.5757739270329476,.011,-.8824600577354431,.1569366753101349,.4434356391429901],[1.2378276460170745,1.5618929175436498,2.305392145097256,.011,-.9014991521835327,.16032253205776215,-.40199002623558044],[1.4498667667508125,1.1026760976314545,2.4239124954789877,.011,-.1785919964313507,-.9836796522140503,-.02189251035451889],[1.3381769593954087,1.290203288078308,2.5757739316225052,.011,-.5771412253379822,-.6857643127441406,.4434358477592468],[1.3368393133878709,1.2886139305830002,2.305392145097256,.011,-.5895931124687195,-.7005597949028015,-.40199002623558044],[1.8405523945093154,1.2426367899179458,2.4239124928563833,.011,.7625955939292908,-.6465049386024475,-.02189262956380844],[1.622304007768631,1.2396740963459014,2.5757739316225052,.011,.3053187131881714,-.8427010774612427,.4434358477592468],[1.6230117153525352,1.2377210472822189,2.305392145097256,.011,.31190600991249084,-.8608824610710144,-.40199002623558044]]};var Sa=(r,e,t)=>new C(r,t,-e),Wt=r=>({value:r}),o_=`
uniform vec3 toSun;
uniform float time;
float passage(vec3 p){
 float d=(6.07-p.x+.101*p.z)/max(.15,toSun.x-.101*toSun.z);
 vec2 q=vec2(-p.z,p.y)+vec2(-toSun.z,toSun.y)*d;
 float x=q.x-(q.x<2.0?1.0:3.04);
 float cap=2.59-.24*x*x;
 float rim=min(.55-abs(x),min(q.y-.86,cap-q.y));
 float pane=smoothstep(-.085,.08,rim)*smoothstep(-.02,.089,min(abs(x)-.02,abs(q.y-1.96)-.02));
 return pane*smoothstep(0.,.25,d)*(.91+.09*sin(q.x*47.+sin(q.y*31.)+.3*time));
}`;function c_(r,e,t,n,i,s,a,o,c,l,u,h,d,f,m,b,g){for(let[O,se]of Object.entries({Interior:0,MediaDrawerTop:108,ZebraDrawer11:113})){let ie=t.getObjectByName(O).geometry,{uv:Ae,normal:ge,_surface:Ce}=ie.attributes,Ie=new it(new Float32Array(Ae.count*2),2),ve=0;for(let Ee=0;Ee<Ae.count;Ee++){let Ge=Math.round(Ce.getZ(Ee)*255),Ne=Ae.getX(Ee),ye=Ae.getY(Ee);if((Ge===11||Ge===12||Ge===14)&&ge.getY(Ee)>.999){let qe=se+Math.floor(ve++/4);Ne=-2-(qe%11+.025+.95*Ne)/11,ye=(Math.floor(qe/11)+.025+.95*ye)/11}Ie.setXY(Ee,Ne,ye)}ie.setAttribute("uv1",Ie)}r.add(t);let p={reading:null,pendant:null,sputnik:null,hallLight:null,tv:!1},v=t.getObjectByName("HallwayDoor"),x={},_=Wt(0),w=Wt(new C),S={shelfAO:Wt(g),...ig(l),homeSun:Wt(1),doorSwing:Wt(0),toSun:Wt(Sa(1,0,.5)),time:Wt(0),hallMap:Wt(s),starMap:Wt(a),pendantMap:Wt(o),readingMap:Wt(c),power:Wt(new C),ambientTint:Wt(new _e),shaft:Wt(new _e),hallPower:_,openings:w,torch:Wt(0),aim:Wt(new C),skyColor:Wt(new _e)};S.roomPower=Wt(new C);let A=r_(r,l,h,d,S,f,u.anisotropy);for(let O of[n,i,s,a,o,c])O.channel=1;n.colorSpace=dt,n.channel=0;let T=new Ln({map:n,lightMap:i,lightMapIntensity:1,side:Pt,envMap:l,roughness:1});for(let O of t.children)O.material=T,O.castShadow=O.receiveShadow=!0;T.shadowSide=Pt;let M=(O,se=!1)=>{tg(O),O.fragmentShader=O.fragmentShader.replace("#include <lights_fragment_begin>",t0.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`
    getPointLightInfo( pointLight, geometryPosition, directLight );
    #if UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS
     if(kind!=23.&&kind!=20.&&metalnessFactor<.45)directLight.color=vec3(0.);
    #else
     directLight.color*=1.-smoothstep(.76,1.1,at.z)*(1.-openings.x);
    #endif
    `).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=homeSun*(1.-smoothstep(.68,1.04,at.z));")),Object.assign(O.uniforms,S),O.vertexShader=`attribute vec4 _surface; varying vec4 detail; varying vec3 at; varying vec2 localDisc;
`+O.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    localDisc=position.xz/3200.;detail=_surface;at=(modelMatrix*vec4(position,1.)).xyz;`),O.fragmentShader=ng+`
   uniform float homeSun; varying vec4 detail; varying vec3 at; varying vec2 localDisc;uniform sampler2D shelfAO,hallMap,starMap,pendantMap,readingMap;uniform vec3 power;
   uniform vec3 ambientTint,shaft,aim;
   uniform float hallPower,torch,doorSwing;uniform vec3 openings;
   ${o_}
   `+O.fragmentShader.replace("#include <metalnessmap_fragment>",`
    #include <metalnessmap_fragment>
    float kind=floor(detail.z*255.+.5);
    metalnessFactor=detail.y;
    roughnessFactor=clamp(detail.x,.12,.98);
    
    if(kind==2.){diffuseColor.rgb*=vec3(.73,.74,.9);roughnessFactor=.28;}
    if(kind==6.)diffuseColor.rgb=mix(vec3(.224,.224,.173),diffuseColor.rgb,.115);
    if(kind==7.)diffuseColor.rgb=mix(vec3(.39,.38,.33),diffuseColor.rgb,.14);
    if(kind==8.)diffuseColor.rgb=mix(vec3(.72,.565,.307),diffuseColor.rgb,.117);
    if(kind==3.)diffuseColor.rgb=max(diffuseColor.rgb,vec3(.01));
    if(kind==9.){
     diffuseColor.rgb=at.y>2.93?vec3(.724,.696,.605):vec3(.806,.775,.643);
     roughnessFactor=.93;metalnessFactor=0.;
    }
    if(kind>=11.&&kind<=15.){
     vec2 edge=min(vMapUv,1.-vMapUv);
     float grain=.004*sin(at.y*299.+3.*sin(at.x*17.+at.z*19.))+
       .003*sin(at.y*523.+sin(at.z*41.+at.x*39.));
     float rim=.84+.16*smoothstep(.0,.09,min(edge.x,edge.y));
     diffuseColor.rgb=kind==11.?vec3(.76,.67,.52)*rim:
      kind==12.?vec3(.62,.34,.16)*rim+grain:
      kind==15.?vec3(.14,.143,.135):vec3(.39,.15,.055)+grain;
    }
    // Keep the dark slats legible in the hall's low indirect light.
    if(kind==24.)diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.74,.72,.71));
    if(kind==23.||kind==20.){
     diffuseColor.rgb=vec3(.505,.288,.132);
     roughnessFactor=.47;metalnessFactor=0.;
    }
    if(kind==19.){
     diffuseColor.rgb=vec3(.806,.775,.643);
     roughnessFactor=.9;metalnessFactor=0.;
    }
    if(kind==18.||kind==21.){
     diffuseColor.rgb=vec3(.872,.82,.706);
     roughnessFactor=.52;metalnessFactor=0.;
    }
    if(kind==22.){diffuseColor.rgb=vec3(.66,.39,.14);roughnessFactor=.32;metalnessFactor=.55;}
    if(kind==16.){
     float radius=length(localDisc);
     float mark=1.-smoothstep(.004,.0048,length(localDisc-vec2(.02,.01)));
     if(radius<.037)diffuseColor.rgb=mix(vec3(.58,.16,.044),vec3(.94,.75,.47),mark);
     roughnessFactor=radius<.037?.55:.28+.05*sin(radius*1800.);
    }
    if(kind==10.)diffuseColor.rgb*=.58;
    if(kind==4.)totalEmissiveRadiance+=vec3(1.,.51,.17)*power.y*2.4;
    if(kind==5.)totalEmissiveRadiance+=vec3(1.,.51,.17)*power.x*6.;
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    // Height from high-frequency albedo, scaled down on ink and textiles.
    float value=dot(diffuseColor.rgb,vec3(.3,.59,.11));
    vec3 r1=cross(dFdy(-vViewPosition),normal),r2=cross(normal,dFdx(-vViewPosition));
    float det=dot(dFdx(-vViewPosition),r1);
    float bump=kind==1.?.0025:kind==2.?.0008:kind==3.?.0011:.00028;
    vec3 slope=sign(det)*(dFdx(value)*r1+dFdy(value)*r2)/max(abs(det),1e-7);
    if(finishID.x==0.&&kind!=9.&&kind<11.){
    normal=normalize(normal-clamp(bump*slope,vec3(-.09),vec3(.09)));
    roughnessFactor+=clamp(.02-.07*value,-.035,.02);
    }
   `).replace("#include <lights_fragment_maps>",se?`
    vec3 entry=texture2D(dayEntry,vLightMapUv).rgb;
    vec3 study=texture2D(dayStudy,vLightMapUv).rgb;
    vec3 bedroom=texture2D(dayBedroom,vLightMapUv).rgb;
    vec3 bulbs=texture2D(lightMap,vLightMapUv).rgb;
    vec3 warm=texture2D(roomWarm,vLightMapUv).rgb;
    vec3 indirect=ambientTint*(openings.x*entry*entry+openings.y*study*study+openings.z*bedroom*bedroom)
       +vec3(1.,.42,.16)*dot(roomPower*openings,warm*warm)+4.*hallPower*bulbs*bulbs;
    irradiance+=PI*lightMapIntensity*indirect;
    radiance+=clamp(dot(indirect,vec3(.55,1.1,.35)),0.,.86)*getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
   `:`
    vec3 skyGI=texture2D(lightMap,vLightMapUv).rgb;
    vec3 hall=texture2D(hallMap,vLightMapUv).rgb;
    vec3 hallBounce=4.*hall*hall*hallPower;
    vec3 star=texture2D(starMap,vLightMapUv).rgb;
    vec3 shade=texture2D(pendantMap,vLightMapUv).rgb;
    vec3 read=texture2D(readingMap,vLightMapUv).rgb;
    vec3 indirect=4.*(skyGI*skyGI*ambientTint+
     star*star*power.x+shade*shade*power.y+read*read*power.z);
    float evening=dot(power,vec3(.68,.2,.12));
    
    vec3 bounce=ambientTint*vec3(.18,.157,.119)+evening*vec3(.135,.067,.031);
    if(kind==6.||kind==7.)indirect=max(indirect,bounce*.73);
    if(kind==17.)indirect=mix(bounce*1.4,indirect,.35);
    if(kind==16.)indirect=max(indirect,bounce*1.85);
    if(kind==8.)indirect=max(indirect,bounce*1.12);
    if(kind==9.){
     indirect=max(indirect,bounce*.6);
     // The wall behind the white leaf was occluded at bake time. Blend
     // toward the neighbouring wall irradiance as the hinge moves away.
     if(doorSwing>0.&&at.x<-.28&&at.x>-.41&&at.z>-.2&&at.z<.78){
      float gap=max(0.,.756-at.z)*doorSwing;
      float mask=smoothstep(-.20,.02,at.z)*(1.-smoothstep(1.94,2.26,at.y));
      float edge=(.63+.37*smoothstep(.05,.96,at.y))*smoothstep(.0,.30,gap);
      vec3 exposed=vec3(.454,.416,.334)*ambientTint+
        vec3(.19,.083,.033)*evening;
      indirect=mix(indirect,max(indirect,exposed*edge),mask);
     }
    }
    if(kind==10.)indirect=min(indirect,bounce*2.8);
    indirect+=bounce*.115;
    if(kind>=11.&&kind<=15.){
     vec3 soft=ambientTint*vec3(.46,.409,.32)+evening*vec3(.29,.125,.055);
     float face=kind==13.||kind==15.?1.:.42+.58*detail.w;
     float up=inverseTransformDirection(normal,viewMatrix).y;
     indirect=soft*face*(.82+.25*up);
     if(vLightMapUv.x< -1.)
      indirect*=.18+.82*texture2D(shelfAO,vec2(-2.-vLightMapUv.x,vLightMapUv.y)).r;
    }
    float reflection=1.;
    if(kind<11.||kind>15.)indirect+=hallBounce*openings.x;
    irradiance+=PI*lightMapIntensity*indirect;
    radiance+=reflection*getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)
      *(kind==2.?1.58:kind==1.?.87:mix(.65,1.,smoothstep(.0,.35,indirect.g)));
   `).replace("#include <opaque_fragment>",`
    vec3 ray=at-cameraPosition;float extent=length(ray);ray/=extent;
    if(shaft.r>.0001&&homeSun>.5){
     float rays=0.;
     float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     for(int i=0;i<14;i++){
       vec3 p=cameraPosition+ray*(extent*(float(i)+jitter)/14.);
       rays+=passage(p)*smoothstep(.65,5.75,p.x);
     }
     outgoingLight+=shaft*(rays*extent/14.)*(.35+.65*pow(max(dot(ray,toSun),0.),3.));
    }
    outgoingLight+=vec3(.008,.008,.006)*torch*pow(max(0.,dot(ray,aim)),18.)*min(extent*.48,1.);
    #include <opaque_fragment>
   `),se&&(Object.assign(O.uniforms,{dayEntry:Wt(f["hall-day-entry"]),dayStudy:Wt(f["hall-day-study"]),dayBedroom:Wt(f["hall-day-bedroom"]),roomWarm:Wt(f["hall-warm"])}),O.fragmentShader=`uniform vec3 roomPower;uniform sampler2D dayEntry,dayStudy,dayBedroom,roomWarm;
`+O.fragmentShader),ff(O,u)};T.customProgramCacheKey=()=>"mat-baked",T.onBeforeCompile=O=>M(O);let y=T.clone();y.lightMap=f.hall,y.customProgramCacheKey=()=>"corridor-baked",y.onBeforeCompile=O=>M(O,!0),t.getObjectByName("Hallway").material=y;let R=new fn({map:n,lightMap:i,side:Pt,envMap:l,clearcoat:.46});R.shadowSide=Pt,R.customProgramCacheKey=()=>"table-baked",R.onBeforeCompile=T.onBeforeCompile,t.getObjectByName("DiningTable").material=R,t.getObjectByName("Sky").visible=!1;let L=t.getObjectByName("Glass");L.material=new Ln({color:12038052,metalness:.15,roughness:.11,transparent:!0,depthWrite:!1,opacity:.29,envMap:l,side:Pt});for(let O of["Glass","SputnikGlass","PendantGlass"]){let se=t.getObjectByName(O);se.material=L.material,se.castShadow=!1}let N=t.getObjectByName("Television"),F=a_(N,r,m,b,n.anisotropy),U=new Rr(16772552,1);U.target.position.copy(Sa(2.8,1.48,1.15)),r.add(U,U.target),U.castShadow=!0,Object.assign(U.shadow.camera,{left:-4.35,right:4.35,bottom:-3.85,top:3.85,near:.25,far:19}),U.shadow.camera.updateProjectionMatrix(),U.shadow.mapSize.set(2048,2048),U.shadow.bias=-14e-5,U.shadow.normalBias=.006,U.shadow.autoUpdate=!1,U.shadow.needsUpdate=!0;let k=new Er(16774362,0,10,.41,.76,1.8);r.add(k,k.target);let $=["sputnik","pendant","reading"],B=["reading","pendant"].map(O=>{let[se,ie,Ae,ge,Ce,Ie,ve]=n0[O][0],Ee=Sa(Ce,Ie,ve).normalize(),[Ge,Ne,ye]=O==="reading"?[-.07,-ge+.005,.013]:[ge-.005,.141,.017],qe=new ft(new ls(ye,ye,Ne-Ge,24),new Ln({color:O==="reading"?7758410:14997432,envMap:l,roughness:.43,metalness:.34}));return qe.position.copy(Sa(se,ie,Ae)).addScaledVector(Ee,(Ge+Ne)/2),qe.quaternion.setFromUnitVectors(new C(0,1,0),Ee),qe.userData.action=O,r.add(qe),qe.updateMatrixWorld(),qe}),te=$.map(O=>{let se=n0[O],ie=new Tt,Ae=new wr(new Zi(1,24,16),ie,se.length);return se.forEach(([ge,Ce,Ie,ve],Ee)=>Ae.setMatrixAt(Ee,new Oe().makeScale(ve,ve,ve).setPosition(Sa(ge,Ce,Ie)))),Ae.userData.action=O,r.add(Ae),Ae}),Q=[[1.524,1.511,2.32,.64],[4.204,2.158,1.36,.24],[-.14,3.1,1.16,.135],[.025,1.84,.956,.085]].map(([O,se,ie,Ae],ge)=>{let Ce=new Fi(ge===3?16748629:16760953,0,ge===3?1.25:4.2,2);return Ce.position.copy(Sa(O,se,ie)),r.add(Ce),{l:Ce,power:Ae}});Q.splice(3,0,A.points[0]),Q.push(A.points[1]);let ne=(O,se)=>O==="hallLight"?Vt.smoothstep(se.lamps,.2,.88):se.lamps;function me(O,se){return p[O]==null?ne(O,se):p[O]?O==="hallLight"?1:.88:0}let Re=[0,0,0],X=[0,0,0,0,0,0],re={},V=new C(0,1,0),z=Sa(2.8,1.48,1.15),J=[24,17,3,5,5],le=[27,12];function ue(O,se,ie){let Ae=x[O]?.u.lampGain.value;if(!Ae)return 0;let ge=0;for(let Ce=0;Ce<se.length;Ce++)ge+=se[Ce]*Ae[Ce];return ge/ie}function he(O){for(let se=0;se<$.length;se++)Re[se]=me($[se],O);return Re}function K(O,se){if(O==="tv"){p.tv=!p.tv;return}O==="HallwayLight"&&(O="hallLight");let ie=me(O,se)>=.1;p[O]=ie?!1:ne(O,se)>=.1?null:!0}function P(){for(let O in p)O!=="tv"&&(p[O]=null)}let q=new Ke,H=new Float32Array(3*1550),W=789,ee=()=>(W=Math.imul(1664525,W)+1013904223>>>0)/4294967296;for(let O=0;O<H.length;O+=3)H[O]=ee()*5.26,H[O+1]=ee()*2.9,H[O+2]=.42-ee()*4;q.setAttribute("position",new it(H,3));let de=new Tr(q,new ht({uniforms:S,transparent:!0,depthWrite:!1,blending:fs,vertexShader:`${o_}
 varying float opacity;uniform vec3 shaft;
 void main(){
  vec3 p=position+vec3(.065*sin(.18*time+position.z*8.),.07*sin(.24*time+position.x*5.),.04*cos(.33*time+position.y*12.));
  vec4 q=viewMatrix*vec4(p,1.);
  opacity=(.005+passage(p)*.17)*smoothstep(.18,.68,-q.z)*min(1.,shaft.r*28.);
  gl_PointSize=clamp(4./-q.z,1.,4.);gl_Position=projectionMatrix*q;
 }`,fragmentShader:"varying float opacity;void main(){float a=1.-smoothstep(.02,.49,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.81,.51,opacity*a);}"}));r.add(de);let fe=new C,be=new C,Be=new C,We=O=>O?Math.min(1,O.value/O.openAngle):0,D=!0;function E(O,se,ie,Ae,ge){let{toSun:Ce,aim:Ie}=S;S.doorSwing.value=Math.abs(Math.sin(v.rotation.y)),S.time.value=ie;let ve=O.az*Math.PI/180,Ee=O.el*Math.PI/180;Ce.value.set(Math.cos(ve),Math.tan(Ee),Math.sin(ve)).normalize();let Ge=mf(e.position,re),Ne=Ge.bedroom>0?"bedroom":"study",ye=x[Ne],qe=Ge[Ne];for(let ze in x)x[ze].update(O,Ae,Ge[ze]);S.crossfade.value=ye?qe:0,ye&&(S.nextProbe.value=ye.env,S.nextCenter.value=ye.plan.center,S.nextMin.value=ye.plan.low,S.nextMax.value=ye.plan.high);let xe=e.position.z>4.8||e.position.x<-.16&&e.position.z>1.2?e.position.z>4.8?"study":"bedroom":"living",Te=xe==="living";S.homeSun.value=Te?1:0,Te||Ce.value.applyAxisAngle(V,ba[xe].angle+(xe==="study"?Math.PI:0)),fe.distanceToSquared(Ce.value)>1e-8&&(Te?U.target.position.copy(z):U.target.position.fromArray(ba[xe].center),fe.copy(Ce.value),U.position.copy(U.target.position).addScaledVector(fe,9),U.shadow.needsUpdate=!0),U.intensity=O.sun,U.color.fromArray(O.tint),S.ambientTint.value.fromArray(O.gi),S.skyColor.value.fromArray(O.sky),w.value.set(1-S.doorSwing.value,We(ge.get("StudyDoor")),We(ge.get("BedroomDoor")));let Fe=me("hallLight",O);_.value=Vt.damp(_.value,Fe,16,se),Math.abs(_.value-Fe)<.001&&(_.value=Fe);let{x:Me,y:pe,z:Ve}=w.value;if(A.update(O.reflect*(Me+pe+Ve)/3),_.value>0&&D){for(let{l:ze}of A.points)ze.shadow.needsUpdate=!0;D=!1}S.shaft.value.copy(U.color).multiplyScalar(Ae.beams?O.beams:0),S.propGI.value=Ae.gi,y.lightMapIntensity=R.lightMapIntensity=T.lightMapIntensity=Ae.gi,y.envMapIntensity=R.envMapIntensity=T.envMapIntensity=O.reflect,L.material.envMapIntensity=O.reflect,he(O),S.power.value.fromArray(Re),S.roomPower.value.set((27*Re[0]+9*Re[1]+5*Re[2])/41,ue("study",J,54),ue("bedroom",le,39));for(let ze=0;ze<te.length;ze++)te[ze].material.color.setRGB(1,.55,.23).multiplyScalar(.14+Re[ze]*9);F.update(p.tv,ie),X[0]=Re[0],X[1]=Re[1],X[2]=Re[2],X[3]=X[5]=_.value,X[4]=Number(p.tv);for(let ze=0;ze<Q.length;ze++)Q[ze].l.intensity=Q[ze].power*X[ze];de.visible=Ae.dust&&O.sun>.05,e.getWorldDirection(Be),(Ie.value.lengthSq()<.01||se>=.2)&&(Ie.value.copy(Be),be.setScalar(0));for(let ze=se;ze>0;ze-=.01){let bt=Math.min(.01,ze);be.addScaledVector(Be,380*bt).addScaledVector(Ie.value,-380*bt).multiplyScalar(Math.exp(-32*bt)),Ie.value.addScaledVector(be,bt).normalize()}S.torch.value=O.torch,k.intensity=13*O.torch,k.position.set(.075,-.09,0).applyQuaternion(e.quaternion).add(e.position),k.target.position.copy(e.position).addScaledVector(Ie.value,3)}let Y=()=>({manual:p.hallLight,power:_.value,emissive:A.opal.emissiveIntensity,points:A.points.map(({l:O})=>O.intensity),openings:w.value.toArray()});return{bindSurprises:(O,se)=>gf(O,"living",S,se),update:E,level:me,configureTV:F.configure,reflect:F.reflect,sun:U,reset:P,toggle:K,switches:p,emitters:te,bases:B,levels:he,fixtures:A,hallState:Y,invalidateHallShadows(){D=!0},env:l,tiles:u,u:S,rooms:x,measure:()=>({hallLight:Y(),roomPowers:Object.fromEntries(Object.entries(x).map(([O,se])=>[O,Array.from(se.u.lampGain.value)])),probeMix:S.crossfade.value,points:Q.map(O=>O.l.intensity),bulbs:te.map(O=>O.material.color.r),...F.measure(),shaderPower:S.power.value.toArray()})}}var i0={sealed:!1,blocked:()=>nn?.active},Ta,nn,rc,GA={};function m_(){let{world:r,fov:e}=nn.cameraPose;Se.position.fromArray(r.position),Se.lookAt(...r.target),Se.zoom=1,Se.fov=Math.max(e,Vt.radToDeg(2*Math.atan(.58/(2*.68*.7*Se.aspect)))),Se.updateProjectionMatrix()}function HA(){Ca(),Wi.reset(),hi.clear(),qt=null,nt.clear(),dc(!1),rc={eye:Se.position.clone(),rotation:Se.rotation.clone(),zoom:Se.zoom,fov:Se.fov,hud:document.body.classList.contains("nohud")},Ti()&&document.exitPointerLock(),document.body.classList.add("nohud"),Dt.focus(),nn.enter(),m_()}function WA(){Se.position.copy(rc.eye),Se.rotation.copy(rc.rotation),Se.zoom=rc.zoom,Se.fov=ui=rc.fov,!rt&&!un&&v_(Se.position),rt=!0,bn.copy(Se.position),rn=Se.rotation.y,vn=Se.rotation.x,Se.updateProjectionMatrix(),hi.clear(),Wi.reset(),eh(),document.body.classList.toggle("nohud",rc.hud),Dt.focus(),On()}var Ue=r=>document.getElementById(r),Dt=Ue("room"),li=new Zs,Se=new At(60,1,.025,110),lt=new Ru({canvas:Dt,powerPreference:"high-performance"});lt.outputColorSpace=dt;lt.toneMapping=Po;lt.shadowMap.enabled=!0;lt.shadowMap.type=Ul;lt.info.autoReset=!1;var Yn="./assets/",ac=new us,g_=new hs(ac),Gf=/iP(hone|ad|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Jn=matchMedia("(pointer: coarse)").matches||Gf||/Android/i.test(navigator.userAgent)||new URLSearchParams(location.search).get("mobile")==="1",hr=M0(lt,Jn,Gf,Ue("quality"),Ue("qualityStatus")),kr=Math.min(hr.current.aniso,lt.capabilities.getMaxAnisotropy()),b_=[],u0=new Set;function a0(r,e){let t=e/Math.max(r.width,r.height);if(t>=1)return r;let n=document.createElement("canvas");return n.width=Math.round(r.width*t),n.height=Math.round(r.height*t),n.getContext("2d").drawImage(r,0,0,n.width,n.height),n}function zf(r){return Math.min(lt.capabilities.maxTextureSize,hr.current.name==="Low"?Math.min(r,1024):r)}function l_(r,e){return Promise.all(["day","hall",...e].map(async t=>{let n=await Ju(Yn+r+"-"+t+".webp",t==="day"?1024:512);return n.flipY=!1,n.channel=1,n}))}async function Ju(r,e=512,t=1/0){let n=await g_.loadAsync(r);if(u0.add(n),n.anisotropy=kr,Jn){let i=zf(e);n.image=a0(n.image,i),b_.push({texture:n,url:r,size:e,limit:i})}else n.image=a0(n.image,Math.min(lt.capabilities.maxTextureSize,t));return n}async function u_(){for(let r of b_){let{texture:e,url:t,size:n}=r,i=zf(n);if(r.limit===i)continue;let s=i<r.limit?e.image:await new xi().loadAsync(t);i===zf(n)&&await Ss(()=>{i===zf(n)&&(e.dispose(),e.image=a0(s,i),e.needsUpdate=!0,lt.initTexture(e),Ta?.invalidate(),r.limit=i)})}}var wa=new Lf(ac).setMeshoptDecoder(Yx),h_=0;ac.onProgress=(r,e,t)=>{let n=h_=Math.max(h_,Math.floor(88*e/t));Ue("bar").style.width=n+"%",Ue("progress").textContent="Loading Berlin Apartment... "+n+"%"};var Zu=[["Living \xB7 Overview",.15,1.54,1.43,3.85,1.36,1.06,57],["Living \xB7 Cabinet",1.56,2.71,1.29,1.81,-.62,1.02,53],["Living \xB7 Guitars",2.29,-.17,1.42,2.87,3.74,1.19,51],["Living \xB7 Lounge & TV",3.2,1.65,1.19,.2,1.88,.71,59],["Hallway",.17,-1.13,1.3992,.105,-4.57,1.79,84],["Study",-.28,-9.22,1.38,-2.05,-11.1,1.16,74],["Bedroom",-1.64,-3.545,1.38,-4.45,-2.84,1.32,76]],qA=["Living \xB7 Overview",.02,.18,1.42,3.9,2,1.76,73],Aa=[{name:"Afternoon",gold:0,night:0,az:-9,el:32,gi:[.97,.97,.93],lamps:0,sky:[2.72,2.89,3.22],tint:[1,.82,.58],sun:1.75,beams:.017,reflect:.67,exposure:1.18},{name:"Golden Hour",gold:1,night:0,az:7,el:14,gi:[.28,.38,.61],lamps:.2,sky:[4.1,3.26,1.84],tint:[1,.71,.36],sun:8.4,beams:.058,reflect:.34,exposure:1.12},{name:"Evening",gold:0,night:1,az:-25,el:5,gi:[.032,.071,.175],lamps:.88,sky:[.037,.107,.26],tint:[1,.48,.25],sun:0,beams:0,reflect:.114,exposure:1.21}],It={gtao:!0,beams:!0,bloom:!0,dust:!0,bob:!0,vignette:.52,grain:.014,gi:1,exposure:1},Rt={...Aa[0],torch:0},cc={az:Rt.az,el:Rt.el,torch:0};for(let r of["gi","sky","tint"])Rt[r]=Rt[r].slice();var XA=["az","el"],r0=new C,jA=new C(0,1,0),Bf=(r,e)=>Number(hi.has(r)||hi.has(e)),tn,nt,Ts=!1,uc=!0,hc=0,zr=0,rt=!0,Zn=!1,Vf=0,rn=0,vn=0,ui=60,qt,oc=!1,hi=new Set,yn=null,Hf=0,Vr=Vt.clamp,Hi=Vt.lerp,o0=(r,e,t)=>r+Math.atan2(Math.sin(e-r),Math.cos(e-r))*t,wi=(r,e,t)=>new C(r,t,-e);Se.rotation.order="YXZ";var Gi={},Ea=new Map;function v_(r){let e=r.x,t=-r.z;if(!Xo(e,t,nt,Gi))e:for(let n=.025;n<3;n+=.025)for(let i=0;i<32;i++){let s=e+n*Math.cos(i*Math.PI/16),a=t+n*Math.sin(i*Math.PI/16);if(Xo(s,a,nt,Gi)){r.x=e=s,r.z=-(t=a);break e}}r.y=ws+xf(e,t)}function x_(r,e,t){e.forEach((n,i)=>{let s=document.createElement("button");s.textContent=n,s.onclick=()=>t(i),Ue(r).append(s)})}var $u=Ue("musicTrack"),Or=Ue("nowPlaying"),Gr=Ue("playlist"),Qu=Ue("playlistToggle");function dc(r){Qu.setAttribute("aria-expanded",String(r)),Gr.inert=!r,r&&Gr.children[$u.selectedIndex].scrollIntoView({block:"center"})}Qu.onclick=()=>dc(Gr.inert);for(let[r,e]of pt.playlist.entries()){$u.add(new Option(e.label,r));let t=document.createElement("button");t.textContent=e.label,t.onclick=()=>{pt.select(r),dc(!1),Qu.focus({preventScroll:!0})},Gr.append(t)}for(let r of["pointerdown","pointermove","pointerup","pointercancel","touchstart","touchmove","touchend","touchcancel","wheel"])Gr.addEventListener(r,e=>e.stopPropagation(),{passive:!0});document.addEventListener("pointerdown",r=>{!Gr.inert&&!Or.contains(r.target)&&dc(!1)},!0);$u.onchange=()=>pt.select($u.selectedIndex);for(let r of document.querySelectorAll("[data-music]")){r.onclick=()=>{let t=Number(r.dataset.music);t?pt.next(t):pt.toggle()};let e;r.addEventListener("touchstart",t=>{e=t.changedTouches[0]},{passive:!0}),r.addEventListener("touchend",t=>{t.cancelable&&t.preventDefault();let n=Array.from(t.changedTouches).find(i=>i.identifier===e?.identifier);n&&Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY)<14&&r.click(),e=null},{passive:!1})}function __(r,e){Gr.querySelector("[aria-current]")?.removeAttribute("aria-current"),Gr.children[r].setAttribute("aria-current","true"),$u.selectedIndex=r,Or.hidden=!1,Ue("piece").textContent=pt.playlist[r].label,Ue("playMusic").textContent=e?"\u275A\u275A":"\u25B6",Ue("playMusic").setAttribute("aria-label",e?"Pause music":"Play music")}document.addEventListener("musicchange",({detail:r})=>__(r.selected,r.playing));var Ft=Ue("settings"),Ti=()=>document.pointerLockElement===Dt,ws=1.38,bn=new C,h0={Sofa:{at:[2.34,1.94,.92],cushion:.38,front:[1.61,1.94],yaw:1.36},...Yu},un=null,Mn=null;function y_(r,e){if(Mn)return;let t=h0[r],[n,i]=t.front;Xo(n,i,nt,Gi)&&(pt.foley(r,"sofa_sit",wi(t.at[0],t.at[1],t.cushion)),Ca(),hi.clear(),qt=null,e||Wi.reset(),un=r,Mn={standing:e,start:Se.position.clone(),end:e?wi(n,i,ws+xf(n,i)):wi(...t.at),rotation:Se.rotation.clone(),angle:Se.fov,time:0},Mn.duration=e?.67:Vr(.68+.17*Mn.start.distanceTo(Mn.end),.8,1.48),rn=e?Se.rotation.y:t.yaw,vn=e?Se.rotation.x:-.085,ui=60,eh(),nt.clear(),On())}function Wf(){un&&!Mn&&y_(un,!0)}function KA(r){if(!Mn){rt||A_(r);return}let e=Mn;e.time+=r;let t=Math.min(1,e.time/e.duration),n=t*t*(3-2*t);Se.position.lerpVectors(e.start,e.end,n),Se.position.y+=.09*Math.sin(n*Math.PI),Se.rotation.set(Hi(e.rotation.x,vn,n),o0(e.rotation.y,rn,n),0),Se.fov=Hi(e.angle,ui,n),bn.copy(Se.position),t===1&&(Se.rotation.set(vn,rn,0),e.standing&&(un=null),Mn=null,eh(),On())}function Xf(r,e){if(Mn)return;let{yaw:t,arc:n=1.86,pitch:[i,s]=[-1.12,.99]}=h0[un]??{};rn=un?Vr(r,t-n,t+n):r,vn=un?Vr(e,i,s):Vr(e,rt?-1.25:-1.45,rt?1.25:1.45),rt&&Se.rotation.set(vn,rn,0)}var sc=0,Ms=0,d_,d0=!1,kn=Jn,Wi=_x(Dt,{controls:It,stand:Wf,enable(){kn||Ti()||!nt||(kn=!0,rt?Kf():On())},walking:()=>!nn?.active&&kn&&rt&&!Ft.open,turn(r,e){Xf(rn-r,vn-e)},tap:(r,e)=>nt.activate(!0,Rt,[r,e])}),c0=Ue("joystick");function M_(){if(Or.hidden)return;let r=0;if(c0.classList.contains("active")){let e=c0.getBoundingClientRect(),t=Or.offsetTop;e.left<Or.offsetLeft+Or.offsetWidth&&e.right>Or.offsetLeft&&e.top<t+Or.offsetHeight&&e.bottom>t&&(r=e.bottom+8-t)}Or.style.transform=r?"translateY("+r+"px)":""}new MutationObserver(M_).observe(c0,{attributes:!0,attributeFilter:["style","class"]});document.addEventListener("musicchange",M_);var S_=Ue("quick"),qf=0,Br=null,lc=!1,YA=px(jf,r=>{Br=null,tn?.reset(),lc=lc&&r<.38,zr=r*2,f0(r),On()});Ue("stand").onclick=Wf;Ue("light").onclick=p0;function w_(){pt.unlock(),Ue("mute").click()}Ue("quickMute").onclick=w_;Ue("interact").onclick=()=>nt.activate(!0,Rt);function eh(){bn.copy(Se.position),sc=Ms=0}function JA(r){let e=r>0?Math.floor(zr):Math.ceil(zr);jf((e+r+Aa.length)%Aa.length);let t=Ue("toast");t.hidden=!1,t.textContent=Aa[zr].name,t.getAnimations().forEach(n=>{n.currentTime=0,n.play()}),clearTimeout(d_),d_=setTimeout(()=>t.hidden=!0,1500)}function On(){for(let[r,e]of[["views",uc&&!rt?hc:-1],["moods",lc?0:zr+1],["modes",rt?0:Zn?2:1]])Array.from(Ue(r).children).forEach((t,n)=>t.setAttribute("aria-pressed",e===n));Ue("flash").setAttribute("aria-pressed",oc),document.body.classList.toggle("touch",kn),Ue("touch").hidden=!kn||Ft.open||!nt,Ue("joystick").hidden=!rt,Ue("stand").hidden=!un||!!Mn,Ue("light").setAttribute("aria-pressed",oc),Qu.title=kn?"":"J / K \xB7 Prev / Next \xB7 N Next",Ue("keys").hidden=kn||Ft.open||Zn,Ue("keys").textContent=un?Mn?Mn.standing?"Standing up\u2026":"Sitting down\u2026":"WASD / F Stand Up  \xB7  Q / E Time  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  "+(rt?Ti()?"ESC Cursor":"Click room to look":"Drag to look"):rt?Ti()?"WASD Move  \xB7  Q / E Time  \xB7  F Interact  \xB7  R Flashlight  \xB7  J / K Track  \xB7  M Mute  \xB7  ESC Cursor":"Click room to walk  \xB7  Drag time bar or click Menu  \xB7  WASD Move  \xB7  J / K Track":"Drag to look  \xB7  Scroll to zoom  \xB7  Q / E Time  \xB7  J / K Track  \xB7  M Mute  \xB7  Menu",Ue("menu").setAttribute("aria-expanded",Ft.open)}function Ra(r,e=!1){let t=r>=5?Zu[r][0].toLowerCase():null;if(t&&!Gi[t]){Ea.clear(),Ea.set(t,()=>Ra(r,e)),Ue("stream").textContent="Loading "+Zu[r][0]+"\u2026",Ue("stream").hidden=!1;return}Ea.clear(),un=Mn=null,rt=!1,hi.clear(),qt=null,Wi.reset(),nt?.clear(),uc=!0,hc=r,e||(Zn=!1),Vf=0;let[,n,i,s,a,o,c,l]=r===0&&zr===2?qA:Zu[r],u=wi(n,i,s),h=wi(a,o,c).sub(u).normalize();rn=Math.atan2(-h.x,-h.z),vn=Math.asin(h.y),ui=l,yn={start:Se.position.clone(),end:u,from:Se.rotation.clone(),startFov:Se.fov,time:0,duration:e?5.8:1.65},(r>=4||Se.position.z>1||Se.position.x<-.6)&&(Se.position.copy(u),Se.rotation.set(vn,rn,0),Se.fov=ui,yn=null),On()}function f0(r){qf=r;let e=r<.5?0:1,t=Aa[e],n=Aa[e+1],i=r*2-e;for(let s in t)if(s!=="name")if(Array.isArray(t[s]))for(let a=0;a<t[s].length;a++)Rt[s][a]=Hi(t[s][a],n[s][a],i);else Rt[s]=Hi(t[s],n[s],i);for(let s of XA)cc[s]=Rt[s],Ue(s).value=Rt[s],Ue(s+"Out").value=Math.round(Rt[s])+"\xB0";YA(r)}function jf(r){lc=r===-1,lc&&(r=0);let e=hc===0&&!Zn&&!rt&&!qt&&uc&&(r===2||zr===2);tn?.reset(),zr=r,Br={from:qf,to:r/2,elapsed:0},e&&Ra(0),On()}function Ca(){uc=!1,(Zn||yn)&&(Zn=!1,yn=null,rn=Se.rotation.y,vn=Se.rotation.x,ui=Se.fov,On())}function T_(){hi.clear(),qt=null,Wi.reset(),Ts=!1,nt?.clear(),Ti()&&document.exitPointerLock(),Ft.prepend(S_),Ft.showModal(),kn&&(Ue("sheet").scrollTop=0),On()}function As(){Ft.open&&(Ft.close(),Ue("touch").before(S_)),Dt.focus(),On()}function l0(){Ts&&(Ts=!1,nt?.clear(),On())}function Kf(){if(Ea.clear(),Ca(),qt=null,hi.clear(),rt=!0,Ts=!kn,un||(Se.position.y=ws,v_(Se.position),eh()),Mn||(Xf(Se.rotation.y,Se.rotation.x),Se.fov=ui=60,Se.updateProjectionMatrix()),nt?.clear(),As(),!kn)try{Dt.requestPointerLock()?.catch(l0)}catch{l0()}}document.addEventListener("pointerlockerror",l0);document.addEventListener("pointerlockchange",()=>{if(Hf=2,!Ti()){hi.clear(),Ts=!1,nt?.clear(),On();return}if(dc(!1),nn?.active||!rt||Ft.open){document.exitPointerLock();return}Ts=!1,Dt.focus(),nt?.clear(!0),On()});document.addEventListener("mousemove",r=>{if(!rt||Ft.open||!Ti())return;if(Hf>0){Hf--;return}let{movementX:e,movementY:t}=r;if(!Number.isFinite(e+t)||Math.abs(e)>120||Math.abs(t)>120)return;let n=.0018*It.sensitivity;Xf(rn-Vr(e,-60,60)*n,vn-Vr(t,-60,60)*n)});function p0(){oc=!oc,cc.torch=Number(oc),On()}function ZA(){Ca(),rt=!1,nt?.clear(),As()}Ue("menu").onclick=()=>Ft.open?As():T_();Ft.oncancel=r=>{r.preventDefault(),As()};Ft.onclick=r=>{r.target===Ft&&As()};Ue("resume").onclick=Ue("walk").onclick=Kf;Ue("free").onclick=ZA;Ue("tour").onclick=()=>{Zn=!0,Ra(hc,!0),As()};Ue("flash").onclick=p0;x_("views",Zu.map(r=>r[0]),r=>{Ra(r),As()});x_("moods",["Morning",...Aa.map(r=>r.name)],r=>jf(r-1));Ue("moods").style.gridTemplateColumns="repeat(2,1fr)";Object.assign(It,{sensitivity:1,volume:.72,musicVolume:.8,ambienceVolume:1,mute:!1});for(let[r,e,t,n,i]of[["az","Sun Angle",-59,59,1],["el","Sun Elevation",4,66,1],["exposure","Exposure",.45,2,.01],["vignette","Vignette",0,1,.01],["grain","Film Grain",0,.05,.001],["beams","Sunbeams"],["dust","Dust"],["gtao","Contact AO"],["bloom","Bloom"],["bob","Head Bob"],["sensitivity","Mouse Sensitivity",.35,1.65,.05],["volume","Sound Volume",0,1,.01],["musicVolume","Music Volume",0,1,.01],["ambienceVolume","Ambience",0,1,.01],["mute","Mute"]]){let s=document.createElement("label"),a=t===void 0,o=["az","el"].includes(r),c=document.createElement("input"),l=document.createElement("output"),u=Ue(["bob","sensitivity","volume","musicVolume","ambienceVolume","mute"].includes(r)?"input":"adjust");s.className="row",s.textContent=r==="sensitivity"&&kn?"Look Sensitivity":e,s.htmlFor=r,c.id=r,l.id=r+"Out",a?(c.type="checkbox",c.checked=It[r],s.append(c)):(Object.assign(c,{type:"range",min:t,max:n,step:i,value:o?cc[r]:It[r]}),s.append(l)),u.append(s),a||u.append(c),c.oninput=()=>{let h=a?c.checked:Number(c.value);(o?cc:It)[r]=h,a||(l.value=o?h+"\xB0":r==="grain"?h.toFixed(3):Math.round(100*h)+"%"),o&&(Br=null),r==="ambienceVolume"&&pt.setAmbienceVolume(h),r==="musicVolume"&&(Ue("pillVolume").value=h,Ue("pillVolume").setAttribute("aria-valuetext",l.value),pt.musicVolume(h)),(r==="volume"||r==="mute")&&(pt.volume(It.mute?0:It.volume),Ue("quickMute").setAttribute("aria-pressed",It.mute),Ue("quickMute").title=It.mute?"Unmute":"Mute")},c.oninput()}Ue("pillVolume").oninput=r=>{Ue("musicVolume").value=r.target.value,Ue("musicVolume").oninput()};for(let r of[Ue("pillVolume"),Ue("musicVolume"),Ue("ambienceVolume")]){for(let e of["pointerdown","pointermove","pointerup","touchstart","touchmove","touchend"])r.addEventListener(e,t=>t.stopPropagation(),{passive:!0});r.onkeydown=e=>{e.key.startsWith("Arrow")&&e.stopPropagation()}}Se.position.copy(wi(.39,1.54,ws));Se.lookAt(wi(3.85,1.05,1.05));rn=Se.rotation.y;vn=Se.rotation.x;uc=!1;f0(0);On();Dt.onpointerdown=r=>{if(nn?.active){r.preventDefault(),nn.handleTouchAction("tap");return}r.button!==0||!r.isPrimary||rt||(Ca(),Dt.setPointerCapture(r.pointerId),qt={id:r.pointerId,x:r.clientX,y:r.clientY,yaw:rn,pitch:vn,moved:!1})};Dt.onpointermove=r=>{if(nn?.active||rt||Ft.open||Zn||!r.isPrimary)return;if(!qt){nt?.point(r.clientX,r.clientY);return}let e=r.clientX-qt.x,t=r.clientY-qt.y;if(!qt.moved&&Math.hypot(e,t)<5)return;qt.moved=!0,nt?.clear();let n=.0028*ui/60;Xf(qt.yaw-e*n,qt.pitch-t*n)};Dt.onpointerup=r=>{if(rt||qt?.id!==r.pointerId)return;let e=!qt.moved&&Math.hypot(r.clientX-qt.x,r.clientY-qt.y)<5;qt=null,nt?.point(r.clientX,r.clientY),e&&nt?.activate(!1,Rt),r.pointerType==="touch"&&nt?.clear()};Dt.onpointercancel=Dt.onlostpointercapture=()=>{qt=null};Dt.onpointerleave=()=>{rt||nt?.clear()};Dt.onmousedown=r=>{nn?.active||kn||r.button!==0||!rt||Ft.open||!nt||(Ti()?nt.activate(!0,Rt):Ts||Kf())};Dt.onwheel=r=>{r.preventDefault(),!nn?.active&&!rt&&(Ca(),ui=Vr(ui+.035*r.deltaY,29,85))};var f_=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"];window.onkeydown=r=>{if(nn?.active){nn.handleKeyDown(r);return}let e=r.key.toLowerCase();if(!(!nt||r.ctrlKey||r.metaKey||r.altKey)){if(e==="escape"){r.preventDefault(),r.repeat||(Gr.inert?Ft.open?As():Ti()?document.exitPointerLock():rt||T_():(dc(!1),Qu.focus({preventScroll:!0})));return}if(e==="r"&&!r.repeat&&p0(),e==="m"&&!r.repeat&&w_(),!(Ft.open||Ts)){if(!r.repeat&&e==="j"&&pt.prev(),!r.repeat&&(e==="k"||e==="n")&&pt.next(),!r.repeat&&e==="h"&&document.body.classList.toggle("nohud"),!r.repeat&&(e==="q"||e==="e")&&JA(e==="q"?-1:1),un&&f_.includes(e)){r.preventDefault(),Wf();return}if(un&&e==="f"&&!r.repeat){(rt&&!Ti()&&!kn||!nt.activate(rt,Rt))&&Wf();return}rt&&(f_.includes(e)&&(r.preventDefault(),hi.add(e)),!Ti())||r.repeat||(e==="f"&&nt.activate(rt,Rt),!rt&&/^[1-7]$/.test(e)&&Ra(Number(e)-1),!rt&&e==="t"&&(Zn?Ca():(Zn=!0,Ra(hc,!0))))}}};window.onkeyup=r=>hi.delete(r.key.toLowerCase());window.onblur=()=>{hi.clear(),qt=null};function $A(r){if(d0=!1,un&&!Ft.open?KA(r):!Ft.open&&!rt?A_(r):rt&&!Ft.open&&r>0&&QA(r),Se.updateProjectionMatrix(),Br){Br.elapsed+=r;let e=Math.min(1,Br.elapsed/.65);f0(Hi(Br.from,Br.to,e*e*(3-2*e))),e===1&&(Br=null)}for(let e in cc){let t=1-Math.exp(-r*(e==="torch"?10:3.5));Rt[e]=Hi(Rt[e],cc[e],t)}}function A_(r){let e=1-Math.exp(-r*12);if(Zn&&(Vf+=r,Vf>11&&Ra((hc+1)%Zu.length,!0)),yn){yn.time+=r;let t=Vr(yn.time/yn.duration,0,1),n=t*t*(3-2*t);Se.position.lerpVectors(yn.start,yn.end,n),Math.min(yn.start.y,yn.end.y)<.92&&(Se.position.y+=.54*Math.sin(n*Math.PI)),Se.rotation.set(Hi(yn.from.x,vn,n),o0(yn.from.y,rn,n),0),Se.fov=Hi(yn.startFov,ui,n),t>=1&&(yn=null)}else Se.rotation.set(Hi(Se.rotation.x,vn,e),o0(Se.rotation.y,rn+(Zn?.049*Math.sin(.61*Math.max(0,Vf-5.8)):0),e),0),Se.fov=Hi(Se.fov,ui,e)}function QA(r){if(!hi.size&&!Wi.x&&!Wi.z&&!Ms)return;r0.set(Bf("d","arrowright")-Bf("a","arrowleft")+Wi.x,0,Bf("s","arrowdown")-Bf("w","arrowup")+Wi.z).clampLength(0,1).applyAxisAngle(jA,Se.rotation.y);let e=bn.x,t=bn.z,n=Math.max(1,Math.ceil(r*1.28/.012));for(let o=0;o<n;o++)xx(bn,r0.x*r*1.28/n,r0.z*r*1.28/n,nt,Gi);let i=r>0?Math.min(1,Math.hypot(bn.x-e,bn.z-t)/(r*1.28)):0;Ms=It.bob?Hi(Ms,i,1-Math.exp(-r*11)):0,Ms<1e-4&&(Ms=0);let s=sc/Math.PI+.25;sc+=Math.PI*1.85*i*r,d0=i>0&&Math.floor(sc/Math.PI+.25)>Math.floor(s);let a=Math.sin(sc)*Ms;bn.y=ws+xf(bn.x,-bn.z),Se.position.set(bn.x+.005*a*Math.cos(rn),bn.y+.015*Ms*Math.sin(2*sc),bn.z-.005*a*Math.sin(rn)),Se.rotation.set(vn,rn,.0035*a)}async function eE(){let r=["hall","hall-day-entry","hall-day-study","hall-day-bedroom","hall-warm","hall-props-day","hall-props-light","hall-props-warm"];return Object.fromEntries(await Promise.all(r.map(async e=>{let t=await Ju(Yn+e+".webp");return t.channel=1,t.flipY=!e.startsWith("hall-props-"),[e,t]})))}var p_=Promise.resolve();function Ss(r){let e=p_.then(()=>new Promise(requestAnimationFrame)).then(r);return p_=e.catch(()=>{}),e}async function s0(r,e){let t=new Set(e);r.traverse(n=>{if(n.isMesh)for(let i of Object.values(n.material))i?.isTexture&&!i.isRenderTargetTexture&&t.add(i)});for(let n of t)n.anisotropy>1&&u0.add(n),await Ss(()=>lt.initTexture(n))}async function tE(){let[{scene:r},e,t,n,i,s,a,o,c,{scene:l},{scene:u},h,d,{scene:f},m,b,{scene:g}]=await Promise.all([wa.loadAsync(Yn+"berlin.glb"),...["base","day","living-hall","sputnik","pendant","reading"].map(K=>Ju(Yn+K+".webp",K==="base"?2048:K==="day"?1280:512)),new Hu(ac).loadAsync(Yn+"interior.hdr"),ax(ac,kr,Jn),wa.loadAsync(Yn+"hallway_lamps.glb"),wa.loadAsync(Yn+"hallway_props.glb"),eE(),gx(g_,kr,Jn),wa.loadAsync(Yn+"living_surprises.glb"),l_("living-surprises",["sputnik","pendant","reading"]),Ju(Yn+"living-shelves-ao.webp",1024),wa.loadAsync(Yn+"cornell_bunny.glb")]);Ue("progress").textContent="Loading Berlin Apartment... 94%",Ue("bar").style.width="94%";let p=new gs(lt),v=p.fromEquirectangular(o);if(o.dispose(),p.dispose(),tn=c_(li,Se,r,e,t,n,i,s,a,v.texture,c,l,u,h,lt,Jn,b),Jn)for(let{l:K}of tn.fixtures.points)K.shadow.mapSize.set(128,128);function x(K,P,q){K.traverse(H=>{H.isMesh&&(H.castShadow=H.receiveShadow=!0,H.material.envMap=q)}),P.add(K)}x(f,li,v.texture),tn.bindSurprises(f,m),await s0(li,[...m,b,t,n,i,s,a,c,...Object.values(h),...Object.values(d.maps).map(K=>K.value)]);for(let K of[...f.children])K.name.startsWith("DrawerProp_")&&r.getObjectByName(K.name.slice(11)).attach(K);nt=t_(r,tn,Se,Dt,{targets:h0,active:()=>un,moving:()=>Mn,sit:K=>y_(K,!1),blocked:()=>Ft.open||i0.blocked(),focus:HA,invalidate:()=>Ta.invalidate()},f),g.name="Bay02",f.add(g),await s0(g,[]),Ia(f),Ia(r),Ia(l),Ia(u);let _=T0(xn,nt.parts,Gi,l,u,r.getObjectByName("Television"),i0.sealed),w=bx(li,d,tn.u.skyColor),S=A0(li,f,nt.parts);Ta=R0(tn,nt.parts,S,lt,_),Dt.addEventListener("webglcontextrestored",Ta.invalidate),pt.preload(Jn,Gf);for(let K of["touchstart","touchend","click","pointerdown","pointerup","keydown"])document.addEventListener(K,pt.unlock,{capture:!0,passive:!0});window.__apartment={sound:pt,switches:tn.switches,get hallLight(){return tn.hallState()},state:()=>({hallLight:tn.hallState(),audio:{...pt.state(),muted:It.mute},eyeHeight:ws,walk:rt,tour:Zn,seat:un})};let A=new wt(1,1,{type:Et}),T=new Ff(lt,A),M=E0(nc,li),y=new M(li,Se,1,1);y.output=nc.OUTPUT.Default,y.blendIntensity=.4,y.updateGtaoMaterial({radius:.26,distanceExponent:1.9,thickness:.5,scale:1,distanceFallOff:1,screenSpaceRadius:!1}),y.updatePdMaterial({lumaPhi:9,depthPhi:2,normalPhi:3,radius:Jn?4:7,rings:2,samples:Jn?8:16});let R=new ic(new ce(1,1),.15,.32,1.22),L=new tc({uniforms:{tDiffuse:{value:null},strength:{value:1},grain:{value:0}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D tDiffuse;uniform float strength,grain;
 void main(){
  vec3 rgb=texture2D(tDiffuse,coord).rgb;
  rgb*=1.-strength*.36*dot(coord-.5,coord-.5);
  gl_FragColor=vec4(rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  vec3 c=gl_FragColor.rgb;
  c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08);
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor.rgb=clamp((c-.42)*1.022+.426+(noise-.5)*grain,0.,1.);
 }`});T.addPass(new qu(li,Se)),T.addPass(y),T.addPass(R),T.addPass(L);let N=lt.getContext(),F=N.getInternalformatParameter(N.RENDERBUFFER,N.RGBA16F,N.SAMPLES)||[];function U(K){let P=lt.getRenderTarget();try{return lt.setRenderTarget(T.readBuffer),lt.compileAsync(K,Se,li)}finally{lt.setRenderTarget(P)}}function k(K){for(let P of[T.renderTarget1,T.renderTarget2])P.samples!==K&&(P.dispose(),P.samples=K)}function $(){let K=hr.current,P=hr.ratio(innerWidth,innerHeight),q=K.ao>0&&!(Jn&&K.name==="Medium");Ta.configure(K);let H=Math.min(K.aniso,lt.capabilities.getMaxAnisotropy());if(H!==kr){kr=H;for(let de of u0)Ss(()=>{de.anisotropy!==kr&&(de.anisotropy=kr,de.needsUpdate=!0,lt.initTexture(de))})}Ue("gtao").disabled=!q,Ue("bloom").disabled=!K.ao,Ue("gtao").checked=q&&It.gtao,Ue("bloom").checked=!!K.ao&&It.bloom,y.scale=K.name==="Ultra"?1:.5,q&&y.updateGtaoMaterial({samples:K.ao}),k(F.find(de=>de<=K.msaa)||0),lt.setDrawingBufferSize(innerWidth,innerHeight,P),T.setSize(Dt.width,Dt.height),hr.display(Dt),Se.aspect=innerWidth/innerHeight,Se.updateProjectionMatrix(),nn?.active&&m_();let W=K.ao?K.name==="Medium"?1024:2048:512,ee=tn.sun;ee.shadow.mapSize.x!==W&&(ee.shadow.map?.dispose(),ee.shadow.map=null,ee.shadow.mapSize.set(W,W),ee.shadow.needsUpdate=!0)}let B=!0,te;window.onresize=()=>{clearTimeout(te),te=setTimeout(()=>{B=!0},160)},Ue("quality").onchange=()=>{hr.choose(),B=!0,Jn&&u_().catch(console.error)};let Q=performance.now(),ne=0,me;function Re(K){B&&($(),B=!1),y.enabled=It.gtao&&!Ue("gtao").disabled,ne+=K,nn?.active||$A(K),Se.updateMatrixWorld(),X.setFromProjectionMatrix(re.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse)),nn?.update(K,nn.active||mf(Se.position,GA).study>.5&&X.intersectsObject(me)),nt.step(K,Rt),S.update(),tn.update(Rt,K,ne,It,nt.parts),w.update(Rt,ne),pt.update(Se,rt?bn:Se.position,un?Se.position.y:ws,d0,Rt.night,lc?Math.max(0,1-qf/.38):0),Ft.open||i0.blocked()?nt.suspend():(!rt||kn||Ti())&&nt.aim(rt)}let X=new Di,re=new Oe;function V(K,P=!1){Re(K);let q=Se.position;if(!Ea.size){let W=q.z>4.65&&!Gi.study?"Study":q.x<-.12&&Math.abs(q.z-3.45)<.7&&!Gi.bedroom?"Bedroom":null;Ue("stream").hidden=!W,W&&(Ue("stream").textContent="Loading "+W+"\u2026")}L.uniforms.grain.value=It.grain,R.enabled=It.bloom&&!Ue("bloom").disabled,R.strength=.13+.14*Rt.lamps,lt.toneMappingExposure=Rt.exposure*It.exposure,L.uniforms.strength.value=It.vignette,lt.info.reset();let H=Zf(tn);Ta.draw(Se,X,Rt,It);try{!H&&!P&&_.apply(_.mask(Se,X)),T.render(K)}finally{_.restore()}}function z(K){let P=K-Q;Q=K,hr.sample(K,P)&&(B=!0,Jn&&u_().catch(console.error)),document.hidden||V(Vr(P/1e3,.001,.15)),window.__captureBerlin||requestAnimationFrame(z)}kn&&Kf(),$(),B=!1,await Ss(()=>U(li)),V(.25),hr.reset(),Ue("loader").remove(),__(0,!1),ac.onProgress=void 0;let J=[e,t,n,i,s,a,...Object.values(h),...m,b],le=d.bytes+c.image.data.byteLength*4/3+v.width*v.height*8;function ue(){return Math.round(le+J.reduce((K,P)=>K+P.image.width*P.image.height*4*4/3,0))}async function he(K){let P=ba[K],q=K==="study",H=new ft(new Yi(q?.88:.035,2.06,q?.035:.82),new Tt({color:8484971}));H.position.copy(q?wi(.085,-6.09,1.02):wi(-.88,-3.45,1.02)),li.add(H);let[{scene:W},{scene:ee},de,fe,...be]=await Promise.all([wa.loadAsync(Yn+(q?"study_computer_upgrade":"bedroom_wardrobe_props")+".glb"),wa.loadAsync(Yn+K+".glb"),l_(q?"study-desk":"bedroom-wardrobe",P.maps.filter(D=>D!=="prints")),new Hu().loadAsync(Yn+K+".hdr"),...["base","day",...P.maps,"hall"].map((D,E)=>Ju(Yn+K+"-"+D+".webp",P.mobileSizes[E],E<2?4096:2048))]);for(let[D,E]of be.entries())J.push(E),(D===0||P.maps[D-2]==="prints")&&(E.colorSpace=dt),await Ss(()=>lt.initTexture(E));await s0(W,[...de,fe]);let Be=await Ss(()=>{hr.reset();let D=new gs(lt),E=D.fromEquirectangular(fe);return D.dispose(),E});le+=Be.width*Be.height*8,fe.dispose();let We=fx(K,ee,Be.texture,be,tn);if(gf(W,K,We.u,de),J.push(...de),q){me=W.getObjectByName("StudyMonitorScreen"),nn=dx(ee,W,kr,{onExit:WA});let D=new Set;W.traverse(E=>{E.isMesh&&(E.material.envMap=We.env,E.material.map&&D.add(E.material.map))});for(let{image:E}of D)le+=E.width*E.height*4*4/3;le+=640*400*4*4/3}else x(W,ee,We.env);q&&await Ss(()=>lt.initTexture(nn.texture)),await Ss(()=>U(ee)),li.remove(H),H.geometry.dispose(),H.material.dispose(),li.add(ee),Gi[K]=tn.rooms[K]=We,nt.add(ee),q||S.register(W),S.update(),Ia(ee),tn.sun.shadow.needsUpdate=!0,Ta.invalidate(),hr.reset(),Ea.has(K)&&(Ea.get(K)(),Ue("stream").hidden=!0)}for(let K in ba)he(K).catch(P=>{console.error(P),Ue("stream").hidden=!1,Ue("stream").textContent="Please refresh to load "+K});window.__captureBerlin?window.testRoom={mask:()=>_.mask(Se),drawer:K=>nt.parts.get(K).mesh.getObjectByName("DrawerProp_"+K)?.getWorldPosition(new C).toArray(),game:()=>({active:nn.active,version:nn.texture.version}),bucket:()=>f.getObjectByName("LegoBucketArm").rotation.z*180/Math.PI,advance:Re,render:V,frame:z,setSamples:k,eyeHeight:ws,setMood:jf,toggle:K=>tn.toggle(K,Rt),graphics(){Re(0);let K=T.readBuffer,P=lt.getRenderTarget();lt.setRenderTarget(K);let q=N.getParameter(N.SAMPLES);return lt.setRenderTarget(P),{isTouchDevice:Jn,isAppleTouch:Gf,tileSize:c.image.width,layers:c.image.depth,hallShadows:tn.fixtures.points.map(({l:H})=>H.shadow.mapSize.x),bloom:R.enabled,atlasSizes:J.map(H=>[H.image.width,H.image.height]),quality:Ue("quality").value,dpr:lt.getPixelRatio(),composerDpr:T._pixelRatio,canvas:[Dt.width,Dt.height],buffers:[T.renderTarget1,T.renderTarget2].map(H=>[H.width,H.height,H.samples]),activeSamples:q,gtao:y.enabled,blendIntensity:y.blendIntensity,aoSamples:y.gtaoMaterial.defines.SAMPLES,aoSize:[y.width,y.height],toneMapping:lt.toneMapping===Po?"AgX":lt.toneMapping===Hl?"ACES Filmic":lt.toneMapping,halfFloat:K.texture.type===Et,anisotropy:kr,threshold:R.threshold,passes:T.passes.map(H=>H instanceof qu?"RenderPass":H===y?"GTAOPass":H===R?"UnrealBloomPass":H===L?"finish":"other"),shadow:tn.sun.shadow.mapSize.x}},pose(K,P,q,H,W,ee,de){Se.position.copy(wi(K,P,q)),eh(),Se.lookAt(wi(H,W,ee)),yn=null,uc=!1,rn=Se.rotation.y,vn=Se.rotation.x,Se.fov=ui=de,Re(0)},project(K,P,q){let H=wi(K,P,q).project(Se);return[(1+H.x)*innerWidth/2,(1-H.y)*innerHeight/2]},state:()=>({stick:[Wi.x,Wi.z],gtao:y.enabled,seat:un,moving:!!Mn,allowed:Xo(bn.x,-bn.z,nt,Gi),rooms:Object.keys(Gi),walk:rt,mood:zr,time:qf,lighting:Rt,flash:oc,tour:Zn,skipMoves:Hf,menu:Ft.open,audio:{...pt.state(),muted:It.mute},locked:document.pointerLockElement===Dt,drag:!!qt,grain:It.grain,vignette:It.vignette,bob:It.bob,player:bn.toArray(),outside:w.stats(),yaw:rn,pitch:vn,camera:Se.rotation.toArray(),eye:Se.position.toArray(),...nt.state()}),stats:()=>({...lt.info.render,textures:lt.info.memory.textures,textureBytes:ue()})}:requestAnimationFrame(z)}tE().catch(r=>{console.error(r),Ue("progress").textContent="The room could not load. Please refresh."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
