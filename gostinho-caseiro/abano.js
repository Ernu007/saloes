/* A grelha vista de cima. Abana-se o carvão com o dedo: a brasa aviva ali e o frango assa exactamente por cima. */
window.Abano=async(cv,O)=>{
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!O.forca,preserveDrawingBuffer:!!O.forca});if(!gl)return null;
const lim=(a,b,x)=>Math.max(a,Math.min(b,x)),foto=u=>new Promise((o,r)=>{const i=new Image;i.onload=()=>o(i);i.onerror=r;i.src=u});
const[bra,our,cru,rel]=await Promise.all(O.fotos.map(foto));
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R,V;uniform vec4 B;uniform float t,A,L,G,X,Y,Z;uniform sampler2D b,o,c,n,h,k;
float ha(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float q(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*q(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
vec2 es(vec2 u){return abs(mod(u+1.,2.)-1.);}
vec2 pf(vec2 x){vec2 d=x-B.xy;float s=sin(A),z=cos(A);d=vec2(d.x*z+d.y*s,-d.x*s+d.y*z)/(B.zw*(1.+.10*L));return vec2(d.x+.5,.5-d.y);}
float al(vec2 u){return texture2D(o,clamp(u,0.,1.)).a*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
void main(){
 vec2 x=gl_FragCoord.xy,u=x/R;float m=min(R.x,R.y),M=max(R.x,R.y);
 float H=texture2D(h,u).r*1.6;
 /* brasas */
 vec2 bu=(x-R*.5)/(M*X)+vec2(.5,.5+Z);vec3 C=texture2D(b,es(vec2(bu.x,1.-bu.y))).rgb;
 float f=smoothstep(.07,.50,C.r-C.b),lu=dot(C,vec3(.3,.6,.1)),n1=fb(x/m*7.+vec2(t*.10,-t*.16)),n2=q(x/m*26.+vec2(-t*1.3,t*.9));
 float hh=H*(.72+.56*n1)+.13+.05*sin(t*1.3+n1*9.);
 vec3 e=C*C*(.15+.05*hh)*(1.-.5*f);
 vec3 fo=mix(vec3(.95,.10,.012),vec3(1.,.42,.06),clamp(hh*1.15,0.,1.));fo=mix(fo,vec3(1.,.66,.20),smoothstep(.95,1.9,hh));
 e+=fo*f*(.26+1.75*hh)*(.82+.3*n2);
 float as=smoothstep(.34,1.15,hh*(1.15-.62*lu)+n1*.22-.16);e+=mix(vec3(1.,.13,.015),vec3(1.,.34,.05),smoothstep(.7,1.6,hh))*as*(.10+.75*lu*lu+.35*n2*lu);
 /* línguas de fogo */
 float fl=fb(vec2(x.x/m*5.5,x.y/m*3.4-t*1.9)),f2=smoothstep(.52,.86,fl+.30*smoothstep(.5,1.35,H)-.06)*smoothstep(.52,1.2,H);e+=vec3(1.,.44,.09)*f2*.75;
 /* ferro */
 vec2 r=x-B.xy;float ga=A+.30,sa=sin(ga),ca=cos(ga);r=vec2(r.x*ca+r.y*sa,-r.x*sa+r.y*ca);float P=m*Y;
 float by=(fract(r.y/P)-.5)*P,w=P*.155,bt=by/w;float ba=smoothstep(1.,.90,abs(bt));
 e*=1.-.55*smoothstep(2.3,1.,abs((by+w*.9)/w))*(1.-ba);
 float nz=sqrt(max(0.,1.-bt*bt)),ru=q(vec2(r.x/m*46.,floor(r.y/P)*7.+bt*2.))*.6+q(vec2(r.x/m*13.,floor(r.y/P)*3.))*.5;
 vec3 fe=vec3(.030,.027,.026)*(.55+ru)+vec3(.40,.36,.33)*pow(max(0.,dot(vec2(bt,nz),normalize(vec2(-.55,.84)))),22.)*(.25+.55*ru)+fo*(.06+.62*hh)*pow(abs(bt),3.5)*.8+vec3(1.,.2,.03)*smoothstep(.9,1.7,H)*.35;
 e=mix(e,fe,ba);
 /* sombra do frango na grelha */
 float so=0.;vec2 so0=vec2(.012,-.028)*m*(1.+3.*L);for(int i=0;i<8;i++){float an=float(i)*.785;so+=al(pf(x-so0+vec2(cos(an),sin(an))*m*(.018+.03*L)));}e*=1.-.62*so/8.;
 /* o frango */
 vec2 p=pf(x);float a=al(p);
 if(a>.004){
  vec3 N3=texture2D(n,p).rgb;vec2 nn=N3.rg*2.-1.;float s=sin(A),z=cos(A);nn=vec2(nn.x*z-nn.y*s,nn.x*s+nn.y*z);float K=texture2D(k,p).r*1.6;vec3 N=normalize(vec3(nn*mix(.40,.86,smoothstep(.25,.75,K)),sqrt(max(.05,1.-dot(nn,nn)))));float es2=N3.b;
  float nk=fb(p*vec2(15.,10.)),nf=q(p*vec2(120.,78.));
  float co=K+(nk-.47)*.34*smoothstep(.1,.5,K)+(es2-.35)*.30*smoothstep(.2,.7,K)+(nf-.5)*.09;
  vec3 ou=texture2D(o,p).rgb,cr=texture2D(c,p).rgb;ou*=ou;cr*=cr;
  float du=dot(ou,vec3(.3,.6,.1));vec3 li=mix(ou,vec3(.60,.27,.055)*(.75+.5*nk),smoothstep(.12,.015,du)*.86);
  vec3 go=mix(li,ou*1.12,smoothstep(.62,.95,co));vec3 pa=mix(cr,cr*vec3(1.,.80,.50),.75);
  vec3 cl=mix(cr,pa,smoothstep(.10,.34,co));cl=mix(cl,go,smoothstep(.30,.60,co));
  cl=mix(cl,ou*vec3(.60,.34,.22)*(.85+.3*nk),smoothstep(.96,1.28,co));cl=mix(cl,vec3(.016,.012,.010)+ou*.07,smoothstep(1.34,1.58,co+(nf-.5)*.12));
  vec3 l1=normalize(vec3(-.45,.60,.66)),V3=vec3(0.,0.,1.);float d1=max(0.,dot(N,l1));
  float mo=smoothstep(.2,.55,co)*(1.-.7*smoothstep(1.15,1.5,co)),bo=q(p*vec2(90.,58.)+vec2(t*2.2,-t*1.7));
  vec3 cc=cl*(.34+1.28*d1)+cl*fo*(.20+1.25*hh)*pow(1.-N.z,1.1)*1.9;
  float sp=pow(max(0.,dot(N,normalize(l1+V3))),34.);cc+=vec3(1.,.90,.76)*sp*(.10+.55*mo)*(1.+.7*(bo-.5)*smoothstep(.3,1.,H));
  cc+=vec3(1.,.93,.8)*smoothstep(.86,.97,bo)*smoothstep(.35,1.,H)*mo*.30;
  cc*=1.+.10*L;e=mix(e,cc,a);
 }
 /* fumo */
 vec2 sx=x/m;float fu=fb(vec2(sx.x*2.3+V.x*.4,sx.y*1.7-t*.30)+fb(sx*1.6+vec2(t*.07,-t*.13))*1.2);e+=vec3(.50,.44,.40)*smoothstep(.44,.95,fu)*G*.15;
 /* escurece para o texto */
 float vi=length((u-vec2(.5,.5))*vec2(1.05,1.05));e*=1.-.46*smoothstep(.30,.86,vi);
 e*=O_;
 e=1.-exp(-e*1.55);e=pow(e,vec3(.4545));gl_FragColor=vec4(e+(ha(x*.37+fract(t))-.5)*.014,1.);}`.replace('O_',O.veu||'1.');
const VP='attribute vec4 a;uniform vec2 R;uniform float D;varying float l;void main(){l=a.z;gl_Position=vec4(a.xy*2.-1.,0.,1.);gl_PointSize=a.w*D;}',FP='precision mediump float;varying float l;void main(){float d=length(gl_PointCoord-.5)*2.;float g=smoothstep(1.,.0,d);gl_FragColor=vec4(mix(vec3(1.,.22,.03),vec3(1.,.82,.45),l*g)*g*l,1.);}';
const sh=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pro=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};
const P1=pro(VS,FS),P2=pro(VP,FP),b1=gl.createBuffer(),b2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);
const U={};['R','V','B','t','A','L','G','X','Y','Z','b','o','c','n','h','k'].forEach(i=>U[i]=gl.getUniformLocation(P1,i));const u2={R:gl.getUniformLocation(P2,'R'),D:gl.getUniformLocation(P2,'D')};
const tex=(i,im)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(im)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)};
tex(0,bra);tex(1,our);tex(2,cru);tex(3,rel);
/* calor (no ecrã) e cozedura (no frango) */
const HX=40,HY=40,he=new Float32Array(HX*HY),hp=new Uint8Array(HX*HY*4),KX=54,KY=36,ko=new Float32Array(KX*KY),kp=new Uint8Array(KX*KY*4),de=new Uint8Array(KX*KY);let ND=0;
{const k=document.createElement('canvas');k.width=KX;k.height=KY;const g=k.getContext('2d',{willReadFrequently:true});g.drawImage(our,0,0,KX,KY);const d=g.getImageData(0,0,KX,KY).data;for(let i=0;i<KX*KY;i++)if(d[i*4+3]>140){de[i]=1;ND++}}
tex(4);tex(5);gl.useProgram(P1);['b','o','c','n','h','k'].forEach((k,i)=>gl.uniform1i(U[k],i));
const NP=90,pt=new Float32Array(NP*4),pv=Array.from({length:NP},()=>({v:0,x:0,y:0,vx:0,vy:0,d:1,s:3}));let pi=0;
let W=2,Al=2,D=1,cx={x:0,y:0,w:1,h:1,a:0},vivo=true,rid=0,ult=0,t=3,parado=0;const E={L:0,La:0,vx:0,vy:0,calor:0,p:{cru:1,dourado:0,torrado:0,queimado:0,media:0,igual:0},mao:false,auto:O.auto||0};
const inicio=c=>{for(let y=0;y<KY;y++)for(let x=0;x<KX;x++)ko[y*KX+x]=c+.05*Math.sin(x*.7+y*.3)*Math.cos(y*.9-x*.2);conta()};
const conta=()=>{let a=0,b=0,c=0,d=0,s=0,s2=0;for(let i=0;i<KX*KY;i++)if(de[i]){const v=ko[i];s+=v;s2+=v*v;if(v<.5)a++;else if(v<1.0)b++;else if(v<1.38)c++;else d++}const m=s/ND,sd=Math.sqrt(Math.max(0,s2/ND-m*m));E.p={cru:a/ND,dourado:b/ND,torrado:c/ND,queimado:d/ND,media:m,igual:lim(0,1,1-Math.max(0,sd-.035)/.42)}};
const mede=()=>{const r=cv.getBoundingClientRect(),mb=innerWidth<901;D=O.dpr||Math.min(devicePixelRatio||1,mb?1.6:1.25);const lm=mb?1.1e6:1.9e6;if(r.width*r.height*D*D>lm)D=Math.sqrt(lm/(r.width*r.height));W=Math.max(2,Math.round(r.width*D));Al=Math.max(2,Math.round(r.height*D));cv.width=W;cv.height=Al;gl.viewport(0,0,W,Al);const q=O.caixa(r.width,r.height),pr=our.width/our.height;cx={x:q.x*D,y:(r.height-q.y)*D,w:q.w*D,h:q.w/pr*D,a:q.a||0,X:q.X||1,Y:q.Y||.07,Z:q.Z||0}};
const sobe=()=>{for(let i=0;i<HX*HY;i++){const v=lim(0,255,he[i]/1.6*255);hp[i*4]=hp[i*4+1]=hp[i*4+2]=v;hp[i*4+3]=255}for(let i=0;i<KX*KY;i++){const v=lim(0,255,ko[i]/1.6*255);kp[i*4]=kp[i*4+1]=kp[i*4+2]=v;kp[i*4+3]=255}gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,HX,HY,0,gl.RGBA,gl.UNSIGNED_BYTE,hp);gl.activeTexture(gl.TEXTURE5);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,KX,KY,0,gl.RGBA,gl.UNSIGNED_BYTE,kp)};
/* abana: x,y de 0 a 1 (y para cima); f = força */
const sopra=(x,y,dx,dy,f)=>{const as=W/Al,ra=.20*Math.min(1,1/as)+.055;let n=0;for(let j=0;j<HY;j++)for(let i=0;i<HX;i++){const a=((i+.5)/HX-x)*(as>1?as:1),b=((j+.5)/HY-y)*(as>1?1:1/as),d=(a*a+b*b)/(ra*ra*(as>1?1.9:1.5));if(d<4){he[j*HX+i]=Math.min(1.5,he[j*HX+i]+f*Math.exp(-d*1.4))}}E.vx+=dx;E.vy+=dy;n=Math.min(5,Math.floor(f*16+Math.random()));while(n-->0)faisca(x+(Math.random()-.5)*.16,y+(Math.random()-.5)*.1,dx*.5+(Math.random()-.5)*.22,dy*.4+.12+Math.random()*.3)};
const faisca=(x,y,vx,vy)=>{const p=pv[pi=(pi+1)%NP];p.v=1;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.d=.7+Math.random()*1.1;p.s=2+Math.random()*4.5};
const passo=dt=>{t+=dt;const dec=Math.exp(-dt/(E.La?.7:2.1));let s=0;for(let i=0;i<HX*HY;i++){he[i]*=dec;s+=he[i]}E.calor=s/(HX*HY);
 if(!E.La){const sa=Math.sin(cx.a),ca=Math.cos(cx.a);for(let y=0;y<KY;y++)for(let x=0;x<KX;x++){const i=y*KX+x;if(!de[i])continue;const a=((x+.5)/KX-.5)*cx.w,b=(.5-(y+.5)/KY)*cx.h,X=(cx.x+a*ca-b*sa)/W*HX-.5,Y=(cx.y+a*sa+b*ca)/Al*HY-.5,xi=lim(0,HX-2,Math.floor(X)),yi=lim(0,HY-2,Math.floor(Y)),fx=lim(0,1,X-xi),fy=lim(0,1,Y-yi),j=yi*HX+xi,h=(he[j]*(1-fx)+he[j+1]*fx)*(1-fy)+(he[j+HX]*(1-fx)+he[j+HX+1]*fx)*fy;if(h>.2)ko[i]=Math.min(1.5,ko[i]+(h-.2)*dt*.46*(1.12-.34*ko[i]))}conta()}
 E.L+=(E.La-E.L)*Math.min(1,dt*6);E.vx*=Math.exp(-dt*2);E.vy*=Math.exp(-dt*2);if(E.calor>.1&&Math.random()<dt*E.calor*16)faisca(cx.x/W+(Math.random()-.5)*.7*cx.w/W,cx.y/Al+(Math.random()-.5)*.5,(Math.random()-.5)*.1,.1+Math.random()*.2);
 pv.forEach((p,i)=>{if(p.v>0){p.v-=dt/p.d;p.x+=p.vx*dt+Math.sin(t*5+i)*.0009;p.y+=p.vy*dt;p.vx*=1-dt*1.2}pt[i*4]=p.x;pt[i*4+1]=p.y;pt[i*4+2]=Math.max(0,p.v);pt[i*4+3]=p.v>0?p.s*(.5+p.v*.5):0})};
const desenha=()=>{sobe();gl.disable(gl.BLEND);gl.useProgram(P1);gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform2f(U.R,W,Al);gl.uniform2f(U.V,E.vx,E.vy);gl.uniform4f(U.B,cx.x,cx.y,cx.w,cx.h);gl.uniform1f(U.t,t%900);gl.uniform1f(U.A,cx.a);gl.uniform1f(U.L,E.L);gl.uniform1f(U.G,lim(0,1,.16+E.calor*2.6));gl.uniform1f(U.X,cx.X);gl.uniform1f(U.Y,cx.Y);gl.uniform1f(U.Z,cx.Z);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(P2);gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.bufferData(gl.ARRAY_BUFFER,pt,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.uniform2f(u2.R,W,Al);gl.uniform1f(u2.D,D);gl.drawArrays(gl.POINTS,0,NP)};
const ciclo=a=>{rid=0;if(!vivo||document.hidden||parado)return;const dt=lim(.001,.045,(a-ult)/1000);ult=a;passo(dt);desenha();O.muda&&O.muda(E,dt);rid=requestAnimationFrame(ciclo)},acorda=()=>{if(!rid&&vivo&&!document.hidden&&!parado){ult=performance.now()-16;rid=requestAnimationFrame(ciclo)}};
new IntersectionObserver(e=>{vivo=e[0].isIntersecting;if(vivo)acorda()}).observe(cv);document.addEventListener('visibilitychange',acorda);let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{mede();desenha();acorda()},120)});
inicio(O.c0??.3);mede();passo(.016);desenha();
return{E,arranca:acorda,para(v=1){parado=v;if(!v)acorda()},sopra,inicio,poe(f){for(let y=0;y<KY;y++)for(let x=0;x<KX;x++)ko[y*KX+x]=f((x+.5)/KX,(y+.5)/KY);conta();desenha()},levanta(v){E.La=v?1:0;acorda()},mede,desenha,corre(s){for(let i=0;i<s*60;i++)passo(1/60);desenha();O.muda&&O.muda(E,.016)}}};
