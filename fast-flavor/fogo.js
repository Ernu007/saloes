/* O Black Burguer às escuras. A chama segue o dedo e ilumina a fotografia da casa com luz verdadeira: relevo, brilho e sombra. */
window.Fogo=async(cv,O)=>{
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!O.forca,preserveDrawingBuffer:!!O.forca});if(!gl)return null;
const lim=(a,b,x)=>Math.max(a,Math.min(b,x)),mob=()=>innerWidth<901,foto=u=>new Promise((o,r)=>{const i=new Image;i.onload=()=>o(i);i.onerror=r;i.src=u});
const[cor,rel,fun]=await Promise.all(O.fotos.map(foto));
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R,P,V,T;uniform vec4 B;uniform float t,I,W,F,S;uniform sampler2D c,n,z,v;uniform vec3 K;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float q(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*q(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
void main(){
 vec2 x=gl_FragCoord.xy;float m=min(R.x,R.y);
 /* a onda de fogo que acende tudo */
 float dw=length(x-P)/m,fr=fb(vec2(atan(x.y-P.y,x.x-P.x)*2.6,dw*3.-t*1.4))*.16,w=smoothstep(-.015,.015,W-dw-fr),be=smoothstep(.16,.0,abs(W-dw-fr+.02))*step(.001,W)*(1.-smoothstep(1.6,2.6,W));
 vec3 esc=vec3(.026,.018,.015)+vec3(.20,.075,.018)*I*exp(-dot(x-P,x-P)/(m*m)*7.)*(1.-F*.6);
 float sol=length((x-vec2(B.x+B.z*.5,B.y+B.w*.5))/R.y);vec3 cla=mix(K*1.06,K*vec3(.97,.80,.42),smoothstep(.1,1.05,sol));
 vec3 o=mix(esc,cla,w);
 /* sombra no chão */
 vec2 sb=(x-vec2(B.x+B.z*.5,B.y+B.w*.035))/vec2(B.z*.56,B.w*.055);o*=1.-.62*w*exp(-dot(sb,sb)*1.7);
 /* o hamburguer */
 vec2 u=(x-B.xy)/B.zw;u.y=1.-u.y;
 if(u.x>-.05&&u.x<1.05&&u.y>-.05&&u.y<1.05){
  float d=texture2D(z,clamp(u,0.,1.)).r;u+=(d-.5)*T*.055;d=texture2D(z,clamp(u,0.,1.)).r;
  vec4 A=texture2D(c,clamp(u,0.,1.));float al=A.a*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);
  vec3 e=texture2D(n,clamp(u,0.,1.)).rgb;vec2 nn=e.rg*2.-1.;vec3 N=normalize(vec3(nn,sqrt(max(.02,1.-dot(nn,nn)))));float sp=e.b;
  vec3 pos=vec3(x/m,d*.34),L=vec3(P/m+vec2(0.,S*.55),.30),D=L-pos;float r2=dot(D,D);vec3 l=D/sqrt(r2),E=vec3(0.,0.,1.);
  float fl=.86+.2*q(vec2(t*7.,1.))+.1*q(vec2(t*19.,4.)),at=I*fl*.30/(.035+r2*1.9);
  float df=max(0.,dot(N,l))*.88+.1*max(0.,.5+.5*dot(N,l)),H=pow(max(0.,dot(N,normalize(l+E))),54.)*sp,H2=pow(max(0.,dot(N,normalize(l+E))),11.)*sp*.16;
  vec3 q1=vec3(1.,.60,.27),al3=A.rgb*A.rgb*1.05;
  float vi=texture2D(v,u).r;
  vec3 dk=al3*(vec3(.010,.008,.010)+q1*df*at*2.1+vec3(1.,.34,.10)*vi*(.10+.16*max(0.,dot(N,normalize(vec3(-.3,.7,.6))))))+vec3(1.,.74,.42)*(H*1.5+H2)*at;
  vec3 k1=normalize(vec3(-.5,.62,.62)),k2=normalize(vec3(.9,.15,.25));
  vec3 lt=al3*(vec3(.40,.34,.28)+vec3(1.5,1.36,1.12)*max(0.,dot(N,k1))+vec3(1.1,.66,.2)*max(0.,dot(N,k2))*.75)+vec3(1.,.95,.85)*(pow(max(0.,dot(N,normalize(k1+E))),48.)*sp*1.1);
  vec3 cc=mix(dk,lt,w);cc=1.-exp(-cc*1.45);cc=pow(cc,vec3(.4545));cc=mix(cc,cc*cc*(3.-2.*cc),.25);o=mix(o,cc,al);
 }
 o+=vec3(1.,.42,.08)*be*.9;
 /* a chama */
 float f=F;vec2 g=(x-P)/(m*S);g.y+=.16;g.x+=(-V.x*.42)*g.y*g.y;g.y*=1.-clamp(V.y*.16,-.25,.25);
 if(f<.999&&abs(g.x)<1.&&g.y>-.5&&g.y<1.9){
  float n1=fb(vec2(g.x*3.2,g.y*2.1-t*2.7)),n2=fb(vec2(g.x*6.+9.,g.y*4.-t*4.6));float y=clamp(g.y+.14,0.,1.6);
  float xx=g.x+(n1-.47)*.62*y*y+(n2-.47)*.2*y;float la=.64*pow(y,.52)*pow(clamp(1.-y/1.12-(n1-.5)*.62*smoothstep(.15,.8,y),0.,1.),1.15);
  float b=(1.-smoothstep(0.,la+.012,abs(xx)))*smoothstep(.0,.07,la);b*=smoothstep(0.,.1,y);b*=1.-f;
  vec3 fc=mix(vec3(.86,.10,.02),vec3(1.,.48,.04),smoothstep(.05,.42,b));fc=mix(fc,vec3(1.,.83,.30),smoothstep(.38,.74,b));fc=mix(fc,vec3(1.,.98,.86),smoothstep(.62,.95,b)*(1.-smoothstep(.16,.78,y)));
  o=mix(o,fc,smoothstep(.02,.3,b)*.9);o+=vec3(1.,.38,.08)*.24*exp(-dot(g-vec2(0.,.3),g-vec2(0.,.3))*3.4)*(1.-f);
 }
 /* faúlhas */
 if(f<.999){for(int i=0;i<7;i++){float k=float(i),s=fract(t*(.22+.07*h(vec2(k,1.)))+h(vec2(k,2.)));vec2 e=P+m*vec2((h(vec2(k,floor(t*(.22+.07*h(vec2(k,1.)))+h(vec2(k,2.)))))-.5)*.3+sin(t*2.+k*2.)*.03*s,s*.62);o+=vec3(1.,.55,.15)*(1.-f)*(1.-s)*smoothstep(2.6*R.x/1400.+2.2,0.,length(x-e))*1.4;}}
 gl_FragColor=vec4(o+(h(x*.37+fract(t))-.5)*.012,1.);}`;
const sh=(ty,s)=>{const q=gl.createShader(ty);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));return q},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lo=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(lo);gl.vertexAttribPointer(lo,2,gl.FLOAT,false,0,0);
const U={};['R','P','V','T','B','t','I','W','F','S','c','n','z','v','K'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
const tex=(i,im)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x};
tex(0,cor);tex(1,rel);tex(2,fun);
/* o que já foi visto: uma grelha pequena que fica em brasa */
const GX=30,GY=45,ve=new Float32Array(GX*GY),px=new Uint8Array(GX*GY*4),dentro=new Uint8Array(GX*GY);let ND=0;{const k=document.createElement('canvas');k.width=GX;k.height=GY;const g=k.getContext('2d',{willReadFrequently:true});g.drawImage(cor,0,0,GX,GY);const d=g.getImageData(0,0,GX,GY).data;for(let i=0;i<GX*GY;i++)if(d[i*4+3]>120){dentro[i]=1;ND++}}
const vt=tex(3,(()=>{const k=document.createElement('canvas');k.width=GX;k.height=GY;return k})());
['c','n','z','v'].forEach((k,i)=>gl.uniform1i(U[k],i));
let W=1,A=1,D=1,B=[0,0,1,1],vivo=true,rid=0,ult=0,t=0;const E={x:.5,y:.5,ax:.5,ay:.5,vx:0,vy:0,i:0,ia:1,w:0,aceso:false,mao:false,ja:false,tx:0,ty:0,vis:0,f:0},K=O.cor||[.976,.69,.07];
const mede=()=>{const r=cv.getBoundingClientRect(),m=mob();D=O.dpr||Math.min(devicePixelRatio||1,m?1.5:1.25);if(r.width*r.height*D*D>2.2e6)D=Math.sqrt(2.2e6/(r.width*r.height));W=Math.max(2,Math.round(r.width*D));A=Math.max(2,Math.round(r.height*D));cv.width=W;cv.height=A;gl.viewport(0,0,W,A);const q=O.caixa(r.width,r.height),pr_=cor.width/cor.height;let h=q.h,w=h*pr_;if(q.w&&w>q.w){w=q.w;h=w/pr_}B=[(q.x-w/2)*D,(r.height-q.y-h/2)*D,w*D,h*D]};
const marca=dt=>{/* ilumina a grelha à volta da chama */const ux=(E.x*W-B[0])/B[2],uy=1-(E.y*A+.09*Math.min(W,A)-B[1])/B[3],as=B[3]/B[2];let s=0;for(let y=0;y<GY;y++)for(let x=0;x<GX;x++){const i=y*GX+x,dx=(x+.5)/GX-ux,dy=((y+.5)/GY-uy)*as,d=dx*dx+dy*dy;if(d<.075)ve[i]=Math.min(1,ve[i]+(1-d/.075)*dt*(E.mao||E.ja?6.5:.55));if(dentro[i]&&ve[i]>.42)s++;px[i*4]=px[i*4+1]=px[i*4+2]=ve[i]*255;px[i*4+3]=255}E.vis=s/ND;gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,GX,GY,0,gl.RGBA,gl.UNSIGNED_BYTE,px)};
const desenha=()=>{gl.uniform2f(U.R,W,A);gl.uniform2f(U.P,E.x*W,E.y*A);gl.uniform2f(U.V,E.vx,E.vy);gl.uniform2f(U.T,E.tx,E.ty);gl.uniform4f(U.B,...B);gl.uniform1f(U.t,t%600);gl.uniform1f(U.I,E.i*(1-E.f));gl.uniform1f(U.W,E.w);gl.uniform1f(U.F,E.f);gl.uniform1f(U.S,mob()?.30:.235);gl.uniform3f(U.K,...K);gl.drawArrays(gl.TRIANGLES,0,3)};
const passo=dt=>{t+=dt;if(!E.mao&&!E.ja&&!E.aceso){const c=O.caixa(W/D,A/D),a=t*.55;E.ax=(c.x+Math.sin(a*1.3)*(c.w||c.h*.6)*.36)/(W/D);E.ay=1-(c.y+Math.cos(a)*c.h*.3)/(A/D)}const k=Math.min(1,dt*(E.mao?15:5)),x0=E.x,y0=E.y;E.x+=(E.ax-E.x)*k;E.y+=(E.ay-E.y)*k;const m=Math.min(W,A);E.vx+=(lim(-2.4,2.4,(E.x-x0)*W/m/dt*.7)-E.vx)*Math.min(1,dt*9);E.vy+=(lim(-2,2,(E.y-y0)*A/m/dt*.5)-E.vy)*Math.min(1,dt*9);E.i+=(E.ia-E.i)*Math.min(1,dt*3);
 const tx=(E.x-.5)*-1.3,ty=(E.y-.5)*.9;E.tx+=(tx-E.tx)*Math.min(1,dt*4);E.ty+=(ty-E.ty)*Math.min(1,dt*4);
 if(E.aceso){E.w=Math.min(4,E.w+dt*(1.1+E.w*1.5));E.f=Math.min(1,E.f+dt*1.5)}else{if(E.w>0){E.w=Math.max(0,E.w-dt*4.5)}E.f=Math.max(0,E.f-dt*2);marca(dt)}};
const ciclo=a=>{rid=0;if(!vivo||document.hidden)return;const dt=lim(.001,.04,(a-ult)/1000);ult=a;passo(dt);desenha();O.muda&&O.muda(E);if(!(E.aceso&&E.w>=4&&!E.mexe))rid=requestAnimationFrame(ciclo);else if(!E.fixo){E.fixo=1;rid=requestAnimationFrame(ciclo)}},acorda=()=>{E.fixo=0;if(!rid&&vivo&&!document.hidden){ult=performance.now()-16;rid=requestAnimationFrame(ciclo)}};
new IntersectionObserver(e=>{vivo=e[0].isIntersecting;if(vivo)acorda()}).observe(cv);document.addEventListener('visibilitychange',acorda);let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{mede();acorda()},120)});
mede();desenha();
return{E,arranca:acorda,leva(x,y,mao){const r=cv.getBoundingClientRect();E.ja=true;E.mao=mao;E.ax=lim(0,1,(x-r.left)/r.width);E.ay=lim(0,1,1-(y-r.top)/r.height);if(!E.aceso)acorda()},larga(){E.mao=false},solta(){E.ja=E.mao=false;acorda()},acende(){E.aceso=true;E.ja=false;acorda()},apaga(){E.aceso=false;ve.fill(0);E.w=Math.min(E.w,2.2);E.ja=false;acorda()},
corre(s){for(let i=0;i<s*60;i++)passo(1/60);desenha();O.muda&&O.muda(E)},poe(x,y){E.x=E.ax=x;E.y=E.ay=y;E.ja=true;E.vx=E.vy=0}}};
