/* A Nossa Tasca: fósforo, brasas e espetada. three r128 */
window.Espeto3D=async forca=>{const T=THREE,V=(document.querySelector('#casa')&&JSON.parse(document.querySelector('#casa').textContent).v)||1,cv=document.createElement('canvas');cv.className='gl3';cv.setAttribute('aria-hidden','true');
let R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){return null}
const gi=R.getContext(),di=gi.getExtension('WEBGL_debug_renderer_info'),nome=di?gi.getParameter(di.UNMASKED_RENDERER_WEBGL):'';if(!forca&&/swiftshader|llvmpipe|basic render/i.test(nome))return null;
R.outputEncoding=T.sRGBEncoding;R.setClearColor(0,0);const mob=innerWidth<901;let pr=Math.min(devicePixelRatio||1,mob?1.6:1.5);
const cena=new T.Scene(),cam=new T.PerspectiveCamera(13,1,1,90);cam.position.z=30.6;let W=1,H=1,U=1;
const lin=h=>new T.Color(h).convertSRGBToLinear(),lim=(a,b,x)=>Math.max(a,Math.min(b,x)),mis=(a,b,t)=>a+(b-a)*t,sua=t=>t*t*(3-2*t);
/* ruído */
const ha=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)},ru=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=sua(x-i),g=sua(y-j),h=sua(z-k),m=(a,b,t)=>a+(b-a)*t;return m(m(m(ha(i,j,k),ha(i+1,j,k),f),m(ha(i,j+1,k),ha(i+1,j+1,k),f),g),m(m(ha(i,j,k+1),ha(i+1,j,k+1),f),m(ha(i,j+1,k+1),ha(i+1,j+1,k+1),f),g),h)*2-1};
/* luz de estúdio: brilho na gordura e no metal */
{const e=new T.Scene();e.background=new T.Color(.012,.01,.012);const cx=(w,h,c,i,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};cx(5,2.2,0xffffff,4.2,-3,5,4);cx(1.4,6,0xffe6cf,1.5,6,1,2);cx(12,3,0xff6a14,1.5,0,-5,1.5);const g=new T.PMREMGenerator(R);cena.environment=g.fromScene(e,.05).texture;g.dispose()}
const hemi=new T.HemisphereLight(0xffffff,0x40160a,.1),chave=new T.DirectionalLight(0xffe3c2,.1);chave.position.set(-4,6,7);const lu1=new T.PointLight(0xff7a1e,0,14,1.6),lu2=new T.PointLight(0xff4a10,0,14,1.6),lum=new T.PointLight(0xffb45a,0,9,1.8);cena.add(hemi,chave,lu1,lu2,lum);
const nz=(()=>{const n=128,d=new Uint8Array(n*n);const q=(x,y)=>ha(x&15,y&15,2),o=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=sua(x-i),g=sua(y-j);return mis(mis(q(i,j),q(i+1,j),f),mis(q(i,j+1),q(i+1,j+1),f),g)};for(let y=0;y<n;y++)for(let x=0;x<n;x++)d[y*n+x]=o(x/8,y/8)*255;const t=new T.DataTexture(d,n,n,T.LuminanceFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t})();
/* ---------- carne ---------- */
const tl=new T.TextureLoader(),carrega=n=>new Promise((o,r)=>tl.load('assets/'+n+'.webp?v='+V,t=>{t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=4;o(t)},0,r));
const peles={};[peles.porco,peles.alcatra]=await Promise.all([carrega('pele-porco'),carrega('pele-alcatra')]);
const NB=64,calor=new Float32Array(NB).map((_,i)=>.4+.17*Math.sin(i*.42)+.09*Math.sin(i*1.3)),cb=new Uint8Array(NB),ct=new T.DataTexture(cb,NB,1,T.LuminanceFormat);ct.wrapS=T.RepeatWrapping;ct.magFilter=ct.minFilter=T.LinearFilter;ct.needsUpdate=true;
const uC={uCal:{value:ct},uPig:{value:1},uN:{value:nz}};
const mCarne=new T.MeshStandardMaterial({map:peles.porco,bumpMap:peles.porco,bumpScale:.05,roughness:.46,metalness:0,envMapIntensity:.55});
mCarne.onBeforeCompile=s=>{Object.assign(s.uniforms,uC);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aO;varying vec3 vL;varying float vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vO=aO;');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D uCal;uniform float uPig;varying vec3 vL;varying float vO;float gCz;
float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}uniform sampler2D uN;float vr(vec3 p){return texture2D(uN,(p.xy+p.z*vec2(.73,.61))*.0625).r;}`)
.replace('#include <map_fragment>',`#include <map_fragment>
{float a=atan(vL.z,vL.y)/6.2831853;float c=texture2D(uCal,vec2(a,.5)).r*1.5;float n=vr(vL*3.1)*.6+vr(vL*9.)*.4;float l=dot(diffuseColor.rgb,vec3(.3,.5,.2));
vec3 cru=mix(mix(vec3(.13,.012,.007),vec3(.21,.026,.006),uPig),mix(vec3(.27,.052,.026),vec3(.4,.085,.018),uPig)/*marinada*/,smoothstep(.25,.75,vr(vL*vec3(1.6,5.,2.4)+3.)*.7+l*.5));
diffuseColor.b=min(diffuseColor.b,diffuseColor.g*.8);diffuseColor.r=max(diffuseColor.r,diffuseColor.g*1.12);float k=smoothstep(.12,.82,c+(n-.5)*.45);vec3 coz=mix(mix(vec3(l)*vec3(1.7,.86,.42),diffuseColor.rgb,.38)*.8,pow(diffuseColor.rgb,vec3(1.,1.18,1.5))*.92,uPig);diffuseColor.rgb=mix(cru,coz,k);
float q=smoothstep(.62,1.3,c*.9+(n-.5)*.9+vO*.75-.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.014,.009),q*.74);gCz=k;}`)
.replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.46,.4,gCz);')};
const NP=6,PASSO=1.02;
/* cubo mole e irregular, com a torção já dentro da malha */
function cubo(i,alc){const sg=mob?14:18,g=new T.BoxBufferGeometry(1,1,1,sg,sg,sg),p=g.attributes.position,n=g.attributes.normal,o=new Float32Array(p.count),tw=ha(i,3,alc?9:1)*6.28,ex=alc?3.6:5.2,sx=.47+.05*ha(i,1,2),sy=.62+.1*ha(i,2,alc?5:3),sz=.6+.1*ha(i,7,1),so=i*7.3+(alc?40:0),v=new T.Vector3,d=new T.Vector3,a=new T.Vector3,b=new T.Vector3,q=new T.Vector3,t1=new T.Vector3,t2=new T.Vector3,c=Math.cos(tw),s=Math.sin(tw);
const f=(d,z)=>{const m=Math.pow(Math.pow(Math.abs(d.x),ex)+Math.pow(Math.abs(d.y),ex)+Math.pow(Math.abs(d.z),ex),-1/ex);z.copy(d).multiplyScalar(m);const r=1+.13*ru(z.x*1.3+so,z.y*1.3,z.z*1.3)+.055*ru(z.x*3.4+so,z.y*3.4,z.z*3.4+5)+.018*ru(z.x*11,z.y*11+so,z.z*11);z.multiplyScalar(r);z.set(z.x*sx,z.y*sy,z.z*sz);const y=z.y*c-z.z*s,w=z.y*s+z.z*c;z.y=y;z.z=w;return m};
for(let k=0;k<p.count;k++){d.fromBufferAttribute(p,k).normalize();const m=f(d,v);t1.set(d.y,-d.x,0);if(t1.lengthSq()<.01)t1.set(0,d.z,-d.y);t1.normalize();t2.crossVectors(d,t1);f(q.copy(d).addScaledVector(t1,.03).normalize(),a);f(q.copy(d).addScaledVector(t2,.03).normalize(),b);a.sub(v);b.sub(v);a.cross(b).normalize();if(a.dot(v)<0)a.negate();p.setXYZ(k,v.x,v.y,v.z);n.setXYZ(k,a.x,a.y,a.z);o[k]=lim(0,1,(m-1.02)/.32)}
g.setAttribute('aO',new T.BufferAttribute(o,1));const u=g.attributes.uv,ou=ha(i,9,9),ov=ha(i,4,4);for(let k=0;k<u.count;k++)u.setXY(k,u.getX(k)*.62+ou*.5,u.getY(k)*.62+ov*.5);return g}
const gs={porco:[],alcatra:[]};for(let i=0;i<NP;i++){gs.porco.push(cubo(i,false));gs.alcatra.push(cubo(i,true))}
const esp=new T.Group,giro=new T.Group;esp.add(giro);cena.add(esp);const mMet=new T.MeshStandardMaterial({color:lin('#b9b3aa'),metalness:.92,roughness:.28,envMapIntensity:1.5});
{const f=new T.Shape;f.moveTo(-4.5,-.085);f.lineTo(3.85,-.085);f.lineTo(4.35,0);f.lineTo(3.85,.085);f.lineTo(-4.5,.085);const g=new T.ExtrudeBufferGeometry(f,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});g.translate(0,0,-.015);giro.add(new T.Mesh(g,mMet));const an=new T.Mesh(new T.TorusBufferGeometry(.26,.045,10,36),mMet);an.position.x=-4.74;giro.add(an)}
const pc=[];for(let i=0;i<NP;i++){const m=new T.Mesh(gs.porco[i],mCarne);m.position.x=(i-(NP-1)/2)*PASSO+.1;giro.add(m);pc.push({m,x0:m.position.x,e:0,s:0,v:new T.Vector3,w:new T.Vector3,t:0})}
/* ---------- brasas ---------- */
const uB={uT:{value:0},uF:{value:0},uN:{value:nz}},cama=new T.Group;cena.add(cama);
{const g=new T.IcosahedronBufferGeometry(1,1),p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),r=1+.3*ru(x*1.5+4,y*1.5,z*1.5);p.setXYZ(k,x*r,y*r,z*r)}g.computeVertexNormals();
const m=new T.MeshLambertMaterial({color:lin('#14100e')});m.onBeforeCompile=s=>{Object.assign(s.uniforms,uB);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vB;varying vec3 vI;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;vI=vec3(instanceMatrix[3]);');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uT,uF;varying vec3 vB,vI;float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}uniform sampler2D uN;float vr(vec3 p){return texture2D(uN,(p.xy+p.z*vec2(.73,.61))*.0625).r;}`)
.replace('#include <emissivemap_fragment>',`{float ps=hh(vI*3.7);float ac=smoothstep(ps*.8+abs(vI.x+1.5)*.1,ps*.8+abs(vI.x+1.5)*.1+.35,uF*1.7);float n=vr(vB*3.4+vI*17.)*.6+vr(vB.zxy*8.+vI*9.)*.4;float br=.72+.28*sin(uT*(1.1+ps*1.7)+ps*30.);float g=smoothstep(.26,.86,n);g=g*(.35+.65*g)*ac*br*1.25;
vec3 lv=mix(vec3(.34,.008,.0),vec3(.95,.13,.006),smoothstep(.08,.6,g));lv=mix(lv,vec3(1.,.29,.03),smoothstep(.66,1.1,g));totalEmissiveRadiance+=lv*g*1.5;}`)
.replace('#include <color_fragment>','#include <color_fragment>')};
/* a cinza muda a cor de base: o emissivo tem de vir antes das luzes */
const N=mob?130:210,ms=new T.InstancedMesh(g,m,N),o=new T.Object3D;for(let i=0;i<N;i++){const a=ha(i,1,1)*2-1,b=ha(i,2,2)*2-1,c=ha(i,3,3);o.position.set(a*4.7,-.3+c*.34-(a*a)*.3-Math.abs(b)*.16,b*1.05);o.rotation.set(c*9,a*9,b*9);const e=.15+.17*ha(i,5,5);o.scale.set(e*1.25,e*.85,e);o.updateMatrix();ms.setMatrixAt(i,o.matrix)}ms.frustumCulled=false;cama.add(ms)}
/* ---------- chamas ---------- */
const uF={uT:uB.uT},gCh=new T.PlaneBufferGeometry(1,1,1,1);gCh.translate(0,.5,0);
const chama=(sem)=>{const m=new T.ShaderMaterial({uniforms:{uT:uF.uT,uS:{value:sem},uA:{value:0},uV:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 vU;uniform float uT,uS,uA,uV;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=vU;float y=p.y;float w=n(vec2(p.x*2.6+uS*7.,y*2.4-uT*2.3+uS*13.))*.62+n(vec2(p.x*6.+uS,y*5.-uT*4.1))*.38;float x=(p.x-.5+uV*y*y)*2.+(w-.5)*y*1.25;float r=mix(.62,.06,pow(y,.8))*smoothstep(0.,.13,y+.05);float f=smoothstep(r,r*.12,abs(x))*smoothstep(1.,.35,y+w*.32);f*=uA;vec3 c=mix(vec3(.95,.10,.0),vec3(1.,.46,.05),smoothstep(.12,.55,f));c=mix(c,vec3(1.,.52,.11),smoothstep(.6,.98,f)*smoothstep(.55,.05,y));float azul=smoothstep(.16,.0,y)*f*.35;gl_FragColor=vec4((c*f+vec3(.0,.0,.0)*azul)*1.15,f);}`});const q=new T.Mesh(gCh,m);q.frustumCulled=false;return q};
const fogos=[],NF=mob?7:10;for(let i=0;i<NF;i++){const c=chama(i*.37+.1);c.position.set((i/(NF-1)*2-1)*3.9+(ha(i,8,8)-.5)*.5,-.2,(ha(i,6,1)-.5)*1.3);c.scale.set(1.15+ha(i,2,1)*.6,1.1+ha(i,3,1)*.8,1);c.userData.b=.4+.6*ha(i,4,1);cama.add(c);fogos.push(c)}
const clar=new T.Mesh(new T.PlaneBufferGeometry(1,1),new T.ShaderMaterial({uniforms:{uA:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float uA;void main(){float d=max(0.,1.-length(v));d=d*d*(1.4-.4*d);gl_FragColor=vec4(vec3(1.,.27,.035)*d*uA,d*uA*.6);}'}));clar.renderOrder=-2;cena.add(clar);
const fosf=chama(5.5);fosf.visible=false;cena.add(fosf);
/* ---------- faúlhas e gordura ---------- */
const NG=mob?70:120,gp=new Float32Array(NG*3),gc=new Float32Array(NG),gv=[],gg=new T.BufferGeometry;for(let i=0;i<NG;i++){gv.push({v:0,x:0,y:0,z:0,a:0});gp[i*3+1]=-99}gg.setAttribute('position',new T.BufferAttribute(gp,3));gg.setAttribute('aV',new T.BufferAttribute(gc,1));
const mG=new T.ShaderMaterial({uniforms:{uP:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'attribute float aV;varying float vV;uniform float uP;void main(){vV=aV;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=uP*(1.6+aV*3.2);gl_Position=projectionMatrix*q;}',fragmentShader:'varying float vV;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d)*vV;gl_FragColor=vec4(mix(vec3(1.,.22,.02),vec3(1.,.8,.4),vV)*a,a);}'}),fau=new T.Points(gg,mG);fau.frustumCulled=false;cena.add(fau);let gi0=0;
const faul=(x,y,z,n,f=1)=>{for(let k=0;k<n;k++){const i=gi0++%NG,g=gv[i],a=Math.random()*6.28;gp[i*3]=x+(Math.random()-.5)*.1;gp[i*3+1]=y;gp[i*3+2]=z;g.x=Math.cos(a)*(.3+Math.random()*1.1)*f;g.y=(.8+Math.random()*2.2)*f;g.z=Math.sin(a)*.5*f;g.v=1;g.a=.5+Math.random()*.9}};
const got=[],gGo=new T.SphereBufferGeometry(.055,8,8),mGo=new T.MeshStandardMaterial({color:lin('#ff8a1e'),roughness:.2,envMapIntensity:.5,emissive:lin('#b04a08'),emissiveIntensity:.8});for(let i=0;i<8;i++){const m=new T.Mesh(gGo,mGo);m.visible=false;cena.add(m);got.push({m,v:0,t:0})}
/* ---------- prato ---------- */
const prato=new T.Group;cena.add(prato);{const p=[[0,0],[1.5,0],[1.62,.03],[1.75,.12],[2.05,.24],[2.5,.34],[2.56,.36],[2.56,.4],[2.48,.41],[2.05,.32],[1.72,.2],[1.55,.1],[1.4,.075],[0,.07]].map(a=>new T.Vector2(a[0],a[1])),m=new T.Mesh(new T.LatheBufferGeometry(p,mob?48:80),new T.MeshStandardMaterial({color:lin('#a59c92'),roughness:.32,envMapIntensity:.34,side:T.DoubleSide}));prato.add(m);
const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(40,14,4,.85)');g.addColorStop(.5,'rgba(40,14,4,.4)');g.addColorStop(1,'rgba(40,14,4,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);pc.forEach(o=>{const s=new T.Mesh(new T.PlaneBufferGeometry(1.7,1.7),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:0}));s.rotation.x=-Math.PI/2;s.position.y=.085;prato.add(s);o.som=s})}
const SL=[[.72,.5,.12],[-.72,.5,.2],[-.02,.5,-.62],[.05,.5,.78],[.36,1.2,.02],[-.42,1.22,.28]];
/* ---------- estado ---------- */
let cx=0,ligado=false,ult=0,lig=false,rot=0,vr1=.0,fogo=0,fogoA=0,lab=0,A=null,B=null,visA=0,visB=0,tr=0,antes=null,caiu=null,meia=null,agarra=false,preso=0,sol=null,ftm=0,fn=0,lento=0,med=0,mini=0,queda=null,tipo='porco',prx=0,puxo=0,chv=1.;
const mede=()=>{W=innerWidth;H=innerHeight;R.setPixelRatio(pr);R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();U=2*Math.tan(6.5*Math.PI/180)*30.6/H;mG.uniforms.uP.value=pr*H/420};mede();addEventListener('resize',()=>{mede();passo(performance.now())});
const mx=x=>(x-W/2)*U,my=y=>-(y-H/2)*U;
function conta(){let s=0,m=9;for(let i=0;i<NB;i++){s+=Math.min(1,calor[i]);m=Math.min(m,calor[i]);cb[i]=lim(0,255,calor[i]/1.5*255)}med=s/NB;mini=m;ct.needsUpdate=true}conta();
const tv=new T.Vector3,qv=new T.Quaternion;
function solta(o){o.e=2;prato.attach(o.m);const i=pc.filter(z=>z.e>=2).length-1,s=SL[i];o.al=new T.Vector3(s[0],s[1],s[2]);o.p0=o.m.position.clone();o.q0=o.m.quaternion.clone();o.q1=new T.Quaternion().setFromEuler(new T.Euler(ha(i,1,7)*6.28,ha(i,2,7)*6.28,ha(i,3,7)*6.28));o.t=0;o.d=.34+.05*Math.sqrt(Math.max(0,o.p0.y-s[1]));if(sol)sol(i+1)}
function passo(t){t=t||performance.now();const dt=lim(.001,.05,(t-ult)/1000);ult=t;if(antes)antes();if(!A)return;const vivo=visA>0||visB>0;cv.style.visibility=vivo?'visible':'hidden';if(!vivo)return;uB.uT.value=t/1000;
/* fogo */
fogoA+=(fogo-fogoA)*(1-Math.exp(-dt*1.5));lab*=Math.exp(-dt*2.2);uB.uF.value=fogoA;const tm=.86+.14*Math.sin(t*.011)+.08*Math.sin(t*.023+1);
/* rotação da espetada */
if(!agarra){const al=fogo>.5&&tr<.4?.42:tr>.6?.0:.12;vr1+=(al-vr1)*(1-Math.exp(-dt*1.7))}rot+=vr1*dt;if(tr>.75&&!agarra){const al=Math.round(rot/6.283)*6.283+.35;rot+=(al-rot)*(1-Math.exp(-dt*3))}giro.rotation.x=rot;
/* assar: só o lado virado para a brasa */
if(fogoA>.35&&tr<.35){for(let i=0;i<NB;i++){const a=i/NB*6.2831853,c=Math.cos(a+rot-Math.PI);if(c>0){const v=calor[i]<.92?.36:.05;calor[i]=Math.min(1.12,calor[i]+dt*v*fogoA*Math.pow(c,1.35))}}conta();if(med>.28&&Math.random()<dt*(1.2+med*2.6)){const l=got.find(g=>!g.m.visible),o=pc[Math.random()*NP|0];if(l&&o.e===0){o.m.getWorldPosition(tv);l.m.position.set(tv.x+(Math.random()-.5)*.4*esp.scale.x,tv.y-.58*esp.scale.x,tv.z+.1);l.m.scale.setScalar(esp.scale.x);l.m.visible=true;l.v=0}}}
/* onde está cada coisa */
const s=mis(A.w,B.h,sua(tr))*U/9.3,x=mis(mx(A.x),mx(B.x),sua(tr)),y=mis(my(A.y),my(B.y),sua(tr));esp.position.set(x,y,mis(.2,0,tr));esp.scale.setScalar(s);prx+=((agarra?0:Math.sin(t*.0009)*.02)-prx)*.05;esp.rotation.set(mis(.0,.0,tr),mis(-.13,-.12,tr),mis(.05,-Math.PI/2+.035,sua(tr))+prx*tr);
const sa=A.w*U/9.3;cama.position.set(mx(A.x),my(A.b),0);cama.scale.setScalar(sa);cama.rotation.x=.42;cama.visible=visA>0;
prato.position.set(mx(B.x+(B.px||0)),my(B.b),0);prato.scale.setScalar(B.h*U/9.3*(mob?1.0:1.06));prato.rotation.x=.5;prato.visible=visB>0;
/* luzes */
const noA=visA*(1-tr);chv+=((tr>.5?1.35:1.0+.15*fogoA)-chv)*(1-Math.exp(-dt*4));chave.intensity=chv;hemi.intensity=.16+.1*fogoA*(1-tr)+.4*tr;lu1.position.set(mx(A.x)-1.6*sa,my(A.b)+.55*sa,1.1);lu2.position.set(mx(A.x)+2*sa,my(A.b)+.5*sa,1);lu1.intensity=(.82+lab*1.1)*fogoA*tm*noA*sa*1.6;lu2.intensity=(.66+lab*1.1)*fogoA*(1.7-tm)*noA*sa*1.6;mCarne.envMapIntensity=.2+.1*Math.max(fogoA,tr);mMet.envMapIntensity=.2+.8*Math.max(fogoA,tr);
clar.visible=noA>0&&fogoA>.02;clar.position.set(mx(A.x),my(A.b)+.3*sa,-2.4);clar.scale.set(14.5*sa,7.6*sa,1);clar.material.uniforms.uA.value=(.34*tm+lab*.22)*fogoA*noA;
/* chamas */
fogos.forEach((c,i)=>{const u=c.material.uniforms,k=Math.max(0,Math.sin(t*.0011*(1+i*.13)+i*2.4))*.6+.3;u.uA.value=lim(0,1,(k*(.5+c.userData.b*.6)+lab*.9)*fogoA);c.visible=u.uA.value>.02;c.scale.y=(.7+k*1.0+lab*1.3)*(.75+c.userData.b*.5);u.uV.value=.12*Math.sin(t*.0013+i)});
/* fósforo */
if(queda){const q=queda;q.t+=dt/q.d;const p=q.f(Math.min(1,q.t));fosf.visible=true;fosf.position.set(mx(p.x),my(p.y),1.4);const e=p.s*U;fosf.scale.set(e*.62,e,1);fosf.material.uniforms.uA.value=lim(0,1,q.t*9);fosf.material.uniforms.uV.value=p.v||0;lum.position.set(fosf.position.x,fosf.position.y+.3,2.2);lum.intensity=3.4*(.85+.15*Math.sin(t*.03));if(Math.random()<dt*14)faul(fosf.position.x,fosf.position.y,1.4,1,.5);if(q.t>=1){queda=null;fosf.visible=false;faul(mx(p.x),my(p.y),1,mob?22:40,1.25);lab=1.5;q.fim&&q.fim()}}else lum.intensity*=Math.exp(-dt*6);
/* faúlhas */
if(fogoA>.4&&visA>0&&Math.random()<dt*7)faul(mx(A.x)+(Math.random()-.5)*7*sa,my(A.b),.4,1,.75);for(let i=0;i<NG;i++){const g=gv[i];if(g.v>0){g.v-=dt/g.a*.7;g.y+=-dt*.35;gp[i*3]+=(g.x+Math.sin(t*.004+i)*.25)*dt;gp[i*3+1]+=g.y*dt;gp[i*3+2]+=g.z*dt;gc[i]=Math.max(0,g.v)}else gp[i*3+1]=-99}gg.attributes.position.needsUpdate=gg.attributes.aV.needsUpdate=true;
/* gordura a cair na brasa */
got.forEach(g=>{if(!g.m.visible)return;g.v+=dt*7;g.m.position.y-=g.v*dt;if(g.m.position.y<my(A.b)+.1*sa){g.m.visible=false;if(visA>0){faul(g.m.position.x,g.m.position.y,.6,5,.8);lab=Math.min(1.2,lab+.35)}}});
/* cubos */
let ulti=null;for(const o of pc)if(o.e===0)ulti=o;pc.forEach(o=>{if(o.e===0){const al=o===ulti?puxo:0;o.s+=(al-o.s)*(1-Math.exp(-dt*(agarra?22:7)));o.m.position.x=o.x0+o.s}else if(o.e===1){o.v.x+=dt*9;o.s+=o.v.x*dt;o.m.position.x=o.x0+o.s;if(o.m.position.x>4.7)solta(o)}else if(o.e===2){o.t+=dt/o.d;const k=Math.min(1,o.t);o.m.position.set(mis(o.p0.x,o.al.x,k),mis(o.p0.y,o.al.y,k*k),mis(o.p0.z,o.al.z,k));o.m.quaternion.copy(o.q0);T.Quaternion.slerp(o.q0,o.q1,o.m.quaternion,k);if(k>=1){o.e=3;o.t=0;if(navigator.vibrate&&agarra)try{navigator.vibrate(15)}catch(e){}}}else{o.t+=dt;const b=Math.exp(-o.t*7)*Math.abs(Math.sin(o.t*13))*.28;o.m.position.y=o.al.y+b;const q=1-Math.exp(-o.t*9)*Math.cos(o.t*26)*.1;o.m.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q))}
if(o.e>=2){o.som.position.x=o.al.x;o.som.position.z=o.al.z;o.som.material.opacity=o.al.y>1?0:o.e===3?.9:o.t*o.t*.8}else o.som.material.opacity=0});
R.render(cena,cam);if(!cx){cx=1;cv.classList.add('ok');document.documentElement.classList.add('g3')}}
function corre(t){if(!lig)return;const a=performance.now();passo(t);const d=t-ftm;ftm=t;if(d<200){fn++;lento+=(Math.min(120,d)-lento)*.05;if(fn>50&&lento>27&&pr>.8){pr=Math.max(.8,pr*.8);fn=0;mede()}}requestAnimationFrame(corre)}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lig=false;cv.remove();document.documentElement.classList.remove('g3');caiu&&caiu()});document.body.append(cv);
const api={passo,antes:f=>antes=f,caiu:f=>caiu=f,cubo:f=>sol=f,
lugares(a,b,va,vb,k){A=a;B=b;visA=va;visB=vb;tr=k},
comeca(){if(!lig){lig=true;ult=ftm=performance.now();requestAnimationFrame(corre)}},
fogo(v,ja){fogo=v;if(ja)fogoA=v},queda(f,d,fim){queda={f,d,t:0,fim}},pega(){agarra=true},gira(d){vr1=d;rot+=d*.016},larga(){agarra=false;puxo=0},
puxa(px){puxo=Math.max(0,px*U/esp.scale.x);if(puxo>1.15){api.tira();return true}return false},
tira(){let o=null;for(const z of pc)if(z.e===0)o=z;if(!o)return 0;o.e=1;o.v.x=2;puxo=0;return 1},
repoe(){pc.forEach(o=>{giro.attach(o.m);o.m.position.set(o.x0,0,0);o.m.quaternion.identity();o.m.scale.setScalar(1);o.e=0;o.s=0;o.v.set(0,0,0)})},
carne(k){if(k===tipo)return;tipo=k;pc.forEach((o,i)=>o.m.geometry=gs[k][i]);mCarne.map=mCarne.bumpMap=peles[k];uC.uPig.value=k==='porco'?1:0;calor.fill(.26);conta()},
assa(v){calor.fill(v);conta()},med:()=>med,mini:()=>mini,noPrato:()=>pc.filter(o=>o.e>=1).length,tr:()=>tr,tempo:()=>lento,gl:()=>R.info.render.triangles};
try{R.compile(cena,cam)}catch(e){}return api};
