/* Sal numa pedra verde. O dedo deita, a luz bate em cada grão, a mão limpa. */
window.Sal=(cv,O={})=>{
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!O.forca,preserveDrawingBuffer:!!O.forca});if(!gl)return null;
const lim=(a,b,x)=>Math.max(a,Math.min(b,x));
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R,L;uniform float D,W,S;uniform sampler2D m;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n*17.3+3.1));}
float q(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*q(p);p=p*2.07+vec2(7.1,3.7);a*=.5;}return s;}
/* quanto sal há aqui; W é a mão que passa e empurra tudo para a direita */
float den(vec2 x){vec2 u=x/R;float d=texture2D(m,vec2(u.x,1.-u.y)).r;if(W>0.){float f=W*1.35-.15+(q(vec2(u.y*9.,2.))-.5)*.09+(q(vec2(u.y*60.,8.))-.5)*.018,a=u.x-f;float cr=exp(-a*a*5200.)*(.55+.4*q(vec2(u.y*26.,W*3.)))*smoothstep(0.,.12,W);float ra=step(a,0.)*step(.86,q(vec2(u.y*130.,5.)))*.16*exp(a*3.2);d=mix(ra,max(d,cr),smoothstep(-.012,.004,a));}return d;}
/* uma camada de cristais */
vec4 cri(vec2 x,float of,float s,float e,float lim_){vec2 g=(x+of)/s,c0=floor(g);vec4 o=vec4(0.);float z=-1.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=c0+vec2(float(i),float(j)),r=h2(c+e);vec2 p=c+.18+.64*r;float k=h1(c*1.7+e+9.);float d=den(p*s-of);
  if(d*1.25>lim_+k*(1.-lim_)*.98){vec2 v=g-p;float a=r.x*6.283+r.y;v=mat2(cos(a),-sin(a),sin(a),cos(a))*v;float t=.30+.20*r.y;vec2 w=abs(v)/vec2(t,t*(.72+.28*r.x));float b=max(w.x,w.y),al=smoothstep(1.12,.84,b);
   float zz=k+d;if(al>.02&&zz>z){z=zz;vec3 N=normalize(vec3((h2(c+e+5.)-.5)*1.5,1.));vec2 f=v/t;N=normalize(N+vec3(f.x*f.x*sign(f.x)*.7,f.y*f.y*sign(f.y)*.7,0.)*.8);float l=max(0.,dot(N,normalize(vec3(L*.9,.62)))),br=pow(max(0.,dot(N,normalize(vec3(L*.9,.62)+vec3(0.,0.,1.)))),60.);o=mix(o,vec4(.66+.50*l+br*1.5,br,d,1.),al);}}}
 return o;}
void main(){vec2 x=gl_FragCoord.xy,u=x/R;float mi=min(R.x,R.y);
 /* a pedra */
 vec2 p=x/D;float n=fb(p*.006),n2=fb(p*.05+9.),n3=q(p*.9),lu=exp(-dot((u-vec2(.5+L.x*.34,.5+L.y*.36))*vec2(R.x/mi,R.y/mi)*.62,(u-vec2(.5+L.x*.34,.5+L.y*.36))*vec2(R.x/mi,R.y/mi)*.62)*1.5);
 vec3 c=mix(vec3(.030,.098,.088),vec3(.050,.150,.134),n);c*=.72+.34*n2+.16*n3;c*=.42+1.25*lu;float ve=smoothstep(.985,1.,q(vec2(p.x*.02+n*4.,p.y*.22)))*.4;c+=vec3(.05,.09,.08)*ve*lu;
 /* sombra que o sal faz */
 vec2 sd=-L*D*3.4;float s1=den(x-sd*.5),s2=den(x-sd*1.3),d0=den(x);c*=1.-.62*clamp(max(s1,s2*.8),0.,1.);
 /* o monte: luz larga */
 float e=D*2.2;vec2 gr=vec2(den(x+vec2(e,0.))-den(x-vec2(e,0.)),den(x+vec2(0.,e))-den(x-vec2(0.,e)));float mo=clamp(1.+dot(gr,-L)*.62,.5,1.38);
 vec4 a=cri(x,0.,D*S,1.3,.10),b=cri(x,31.,D*S*1.55,71.7,.30);
 vec3 sal=vec3(1.,.985,.955);float ao=.52+.48*smoothstep(.0,.5,lu);
 c=mix(c,sal*a.x*.86*mo*ao+a.y*.3,a.w);c=mix(c,sal*b.x*.98*mo*ao+b.y*.5,b.w);
 c=c*1.12;c=pow(clamp(c,0.,1.),vec3(.86));
 gl_FragColor=vec4(c+(h1(x*.37)-.5)*.012,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lo=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(lo);gl.vertexAttribPointer(lo,2,gl.FLOAT,false,0,0);
const U={};['R','L','D','W','S','m'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
/* o mapa: um ponto por cada dois pixels de ecrã */
const PX=O.fino?1:2;let D=1,W=1,H=1,mw=1,mh=1,M=new Float32Array(1),B=new Uint8Array(1),sujo=true,rid=0,vivo=true,ult=0,tar=[],lx=-.5,ly=.6,ax=-.5,ay=.6,limpo=0,cbL=null;
const E={tinta:0,x0:1,y0:1,x1:0,y1:0};
const mede=()=>{const r=cv.getBoundingClientRect();if(r.width<2)return;D=O.dpr||Math.min(devicePixelRatio||1,2);if(r.width*r.height*D*D>2.6e6)D=Math.sqrt(2.6e6/(r.width*r.height));const w=Math.round(r.width*D),h=Math.round(r.height*D);if(w===W&&h===H)return;W=w;H=h;cv.width=W;cv.height=H;gl.viewport(0,0,W,H);const a=M,aw=mw,ah=mh;mw=Math.ceil(r.width/PX);mh=Math.ceil(r.height/PX);M=new Float32Array(mw*mh);B=new Uint8Array(mw*mh);if(aw>1){const ox=(mw-aw)>>1,oy=(mh-ah)>>1;for(let y=0;y<ah;y++)for(let x=0;x<aw;x++){const X=x+ox,Y=y+oy;if(X>=0&&Y>=0&&X<mw&&Y<mh)M[Y*mw+X]=a[y*aw+x]}}sujo=true};
/* um punhado: x,y,raio em pixels de página */
const deita=(x,y,r,f=1)=>{x/=PX;y/=PX;r/=PX;const R=Math.ceil(r*2.6),X=Math.round(x),Y=Math.round(y);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const a=X+i,b=Y+j;if(a<0||b<0||a>=mw||b>=mh)continue;const d=((a-x)**2+(b-y)**2)/(r*r),v=Math.exp(-d*1.15)*f;const k=b*mw+a;if(v>.01)M[k]=Math.min(1,M[k]+v*(1-M[k]*.55))}for(let n=0;n<(O.fino?2:3);n++){const t=Math.random()*6.283,q=r*(1.3+Math.random()*Math.random()*(O.fino?3.6:5.5)),a=Math.round(x+Math.cos(t)*q),b=Math.round(y+Math.sin(t)*q);if(a>0&&b>0&&a<mw-1&&b<mh-1){const k=b*mw+a;M[k]=Math.min(1,M[k]+.34);M[k+1]=Math.min(1,M[k+1]+.16)}}sujo=true};
const risca=(x0,y0,x1,y1,r,conta=true)=>{const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/(r*.5)));for(let i=1;i<=n;i++){const t=i/n;deita(x0+(x1-x0)*t,y0+(y1-y0)*t,r*(.86+Math.random()*.3),.62)}if(conta){E.tinta+=d;const w=mw*PX,h=mh*PX;E.x0=Math.min(E.x0,x1/w,x0/w);E.x1=Math.max(E.x1,x1/w,x0/w);E.y0=Math.min(E.y0,y1/h,y0/h);E.y1=Math.max(E.y1,y1/h,y0/h)}acorda()};
/* escreve um traço já conhecido (o logótipo) ao longo do tempo */
const escreve=(T,cx,dur,fim)=>{const e=cx.w/T.w;let i=0,t=0;const J={passo(dt){t+=dt/dur*T.t;while(i<T.p.length&&T.p[i][3]<=t){const[x,y,r]=T.p[i++];deita(cx.x+x*e,cx.y+y*e,Math.max(cx.m||3,r*e*(cx.g||1.3)),.72)}if(i>=T.p.length){fim&&fim();return true}}};tar.push(J);acorda();return{acaba(){const k=tar.indexOf(J);if(k>=0){J.passo(1e6);tar.splice(k,1)}}}};
const zera=()=>{M.fill(0);Object.assign(E,{tinta:0,x0:1,y0:1,x1:0,y1:0});sujo=true};
const desenha=()=>{if(sujo){for(let i=0;i<M.length;i++)B[i]=M[i]*255;gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,mw,mh,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,B);sujo=false}const n=Math.hypot(lx,ly)||1,k=Math.max(.55,Math.min(1,n));gl.uniform2f(U.R,W,H);gl.uniform2f(U.L,lx/n*k,ly/n*k);gl.uniform1f(U.D,D);gl.uniform1f(U.W,limpo);gl.uniform1f(U.S,O.grao||2.15);gl.drawArrays(gl.TRIANGLES,0,3)};
const passo=dt=>{tar=tar.filter(j=>!j.passo(dt));const k=Math.min(1,dt*6);lx+=(ax-lx)*k;ly+=(ay-ly)*k;if(limpo>0){limpo+=dt*1.25;if(limpo>=1.02){limpo=0;zera();const f=cbL;cbL=null;f&&f()}}return tar.length||limpo>0||Math.abs(ax-lx)+Math.abs(ay-ly)>.004};
const ciclo=a=>{rid=0;if(!vivo||document.hidden)return;const dt=lim(.001,.05,(a-ult)/1000);ult=a;const c=passo(dt);desenha();if(c||sujo)rid=requestAnimationFrame(ciclo)},acorda=()=>{if(!rid&&vivo&&!document.hidden){ult=performance.now()-16;rid=requestAnimationFrame(ciclo)}};
new IntersectionObserver(e=>{vivo=e[0].isIntersecting;if(vivo)acorda()}).observe(cv);document.addEventListener('visibilitychange',acorda);let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const w=mw*PX;const r=cv.getBoundingClientRect();if(Math.abs(r.width-w)<3&&Math.abs(r.height-mh*PX)<90&&r.height<=mh*PX+2){return}mede();O.mudou&&O.mudou();acorda()},160)});
mede();desenha();
return{E,risca,deita:(x,y,r,f)=>{deita(x,y,r,f);acorda()},escreve,luz(x,y){ax=x;ay=y;acorda()},limpa(f){if(limpo>0)return;cbL=f;limpo=.001;acorda()},zera(){zera();acorda()},corre(s){for(let i=0;i<s*60;i++)passo(1/60);desenha()},
foto(w=900){/* só o que foi escrito, recortado */const a=document.createElement('canvas'),mx=.03,x0=lim(0,1,E.x0-mx),x1=lim(0,1,E.x1+mx),y0=lim(0,1,E.y0-.05),y1=lim(0,1,E.y1+.05),sw=(x1-x0)*W,shh=(y1-y0)*H;desenha();a.width=Math.min(w,Math.round(sw));a.height=Math.round(a.width*shh/sw);a.getContext('2d').drawImage(cv,x0*W,y0*H,sw,shh,0,0,a.width,a.height);return a.toDataURL('image/jpeg',.86)}}};
