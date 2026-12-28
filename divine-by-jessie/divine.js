(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,DV=window.DV,BASE='https://ernu007.github.io/saloes/divine-by-jessie/';
const zap=t=>'https://wa.me/258842554569?text='+encodeURIComponent(t);
const hd=$('#hd');let uy=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-uy)<8)return;hd.classList.toggle('sobe',y>uy&&y>600);uy=y},{passive:true});hd.addEventListener('focusin',()=>hd.classList.remove('sobe'));

/* ---------- cor ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
const lum=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
const lab=c=>{const [r,g,b]=c.map(lin),f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,x=f((.4124*r+.3576*g+.1805*b)/.95047),y=f(.2126*r+.7152*g+.0722*b),z=f((.0193*r+.1192*g+.9505*b)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]};
const cores=DV.cores.map(c=>({...c,r:rgb(c.h),l:lab(rgb(c.h))}));
function perto(c){const L=lab(c);let b=0,m=1e9;cores.forEach((k,i)=>{const d=(.6*(k.l[0]-L[0]))**2+(k.l[1]-L[1])**2+(k.l[2]-L[2])**2;if(d<m){m=d;b=i}});return b}
let idx=0,trio=cores[0].t.slice(),papel=[0,1,2],daFoto=false;
const sec=$('#topo'),tri=$('#tri'),cts=$$('.ct');
function escreve(){const k=trio[papel[0]],n=DV.nomes[k],cor=cores[idx].m;$('#esc').innerHTML='<b></b>';$('#esc b').textContent=n[0];
 $('#quero').href=zap(`Olá Jessie! Vou vestir ${daFoto?'uma cor parecida com '+cor:cor} e gostei destas unhas: ${n[0]}. ${BASE}assets/${k}.webp Quando me podes atender e quanto ficam?`)}
function fotos(anima){cts.forEach(b=>{const p=+b.dataset.p,k=trio[p],i=b.querySelector('img'),src=`assets/${k}.webp`;if(!i.src.endsWith('/'+src)){const nova=new Image();nova.alt=DV.nomes[k][1];nova.width=625;nova.height=833;nova.src=src;if(anima&&!calmo)nova.className='novo';i.replaceWith(nova)}const on=p===papel[0];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});escreve()}
function veste(i,c,foto){idx=i;daFoto=!!foto;const r=c||cores[i].r;trio=cores[i].t.slice();papel=[0,1,2];sec.style.setProperty('--c',hex(r));const cl=lum(r)>.2;sec.style.setProperty('--on',cl?'#17090f':'#fff');sec.style.setProperty('--in',cl?'#fff':'#17090f');$('#corN').textContent=foto?'Parecido com '+cores[i].m:cores[i].n;$$('.sw').forEach((b,n)=>b.setAttribute('aria-pressed',!foto&&n===i));fotos(true);pano(r)}
$('.sws').addEventListener('click',e=>{const b=e.target.closest('.sw');if(b)veste(+b.dataset.i)});
tri.addEventListener('click',e=>{const b=e.target.closest('.ct');if(!b)return;const p=+b.dataset.p;papel=[p,...[0,1,2].filter(x=>x!==p)];fotos(false)});
/* foto da roupa: lida so no aparelho */
const cv=$('#pano'),g=cv.getContext('2d',{willReadFrequently:true});let base=null;
function media(x,y,r){const d=g.getImageData(Math.max(0,x-r),Math.max(0,y-r),r*2,r*2).data;let s=[0,0,0],n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]){s[0]+=d[i];s[1]+=d[i+1];s[2]+=d[i+2];n++}return s.map(v=>v/Math.max(1,n))}
function marca(x,y){g.putImageData(base,0,0);const c=media(x,y,7);g.lineWidth=5;g.strokeStyle='#fff';g.beginPath();g.arc(x,y,15,0,7);g.stroke();g.lineWidth=2;g.strokeStyle='#17090f';g.beginPath();g.arc(x,y,18,0,7);g.stroke();veste(perto(c),c,true)}
$('#fich').addEventListener('change',e=>{const a=e.target.files[0];if(!a)return;const u=URL.createObjectURL(a),i=new Image();i.onload=()=>{const s=Math.min(i.width,i.height);g.drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,240,240);URL.revokeObjectURL(u);base=g.getImageData(0,0,240,240);$('#lupa').hidden=false;$('#fotoT').textContent='Trocar a foto';
 /* cor que mais ocupa o centro, com preferencia pelas cores vivas */
 const cx={};let mel=null;for(let y=54;y<200;y+=6)for(let x=48;x<192;x+=6){const o=(y*240+x)*4,p=[base.data[o],base.data[o+1],base.data[o+2]],mx=Math.max(...p),mn=Math.min(...p),k=p.map(v=>v>>5).join(),q=cx[k]||(cx[k]={n:0,x,y,d:1e9});q.n+=1+(mx-mn)/110;const dd=(x-120)**2+(y-130)**2;if(dd<q.d){q.d=dd;q.x=x;q.y=y}if(!mel||q.n>mel.n)mel=q}
 marca(mel.x,mel.y)};i.onerror=()=>{URL.revokeObjectURL(u);$('#fotoT').textContent='Não consegui abrir. Tenta outra foto'};i.src=u;e.target.value=''});
cv.addEventListener('click',e=>{if(!base)return;const r=cv.getBoundingClientRect();marca(Math.round((e.clientX-r.left)/r.width*240),Math.round((e.clientY-r.top)/r.height*240))});

/* ---------- cetim ---------- */
let pano=()=>{};
(()=>{const c=$('#cetim'),gl=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:location.hash!=='#gl'});if(!gl){c.remove();return}
const F=`precision mediump float;uniform vec2 r;uniform float t,k;uniform vec3 a,b;uniform vec2 m;
float h(vec2 p){vec2 q=mat2(.82,-.57,.57,.82)*p;for(int i=0;i<4;i++){float f=float(i);q+=vec2(sin(q.y*1.25+t*.16+f*1.7),cos(q.x*1.05-t*.13+f*2.3))*.52;}return sin(q.x*1.7+q.y*.9)+.42*sin(q.x*3.1-q.y*1.7+1.2);}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*2.1;p+=(m-.5)*.35*exp(-2.*length(u-m));float e=.02,z=h(p),dx=(h(p+vec2(e,0.))-z)/e,dy=(h(p+vec2(0.,e))-z)/e;vec3 n=normalize(vec3(-dx*.42,-dy*.42,1.));vec3 l=normalize(vec3(-.45,.62,.78));float d=max(dot(n,l),0.),s=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),13.);
float w=smoothstep(-.12,.12,k*1.5-.2-(u.x*.55+(1.-u.y)*.55)+z*.05);vec3 c=mix(a,b,w);vec3 o=c*(.46+.56*d)+mix(c,vec3(1.),.45)*s*.2;gl_FragColor=vec4(o,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c.remove();return}
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');const lo=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lo);gl.vertexAttribPointer(lo,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),ur=U('r'),ut=U('t'),uk=U('k'),ua=U('a'),ub=U('b'),um=U('m');let A=cores[0].r.map(v=>v/255),B=A,K=1,ini=0,mx=.5,my=.5,vis=true,corre=false,ult=0,q=.5;
const med=()=>{c.width=Math.max(2,Math.round(sec.clientWidth*q));c.height=Math.max(2,Math.round(sec.clientHeight*q));gl.viewport(0,0,c.width,c.height)};
const des=t=>{gl.uniform2f(ur,c.width,c.height);gl.uniform1f(ut,t/1000+20);gl.uniform1f(uk,K);gl.uniform3fv(ua,A);gl.uniform3fv(ub,B);gl.uniform2f(um,mx,my);gl.drawArrays(gl.TRIANGLES,0,3)};
let lento=0;const vai=t=>{if(!vis||document.hidden){corre=false;return}requestAnimationFrame(vai);if(t-ult<32)return;const g0=t-ult;ult=t;if(g0>90&&g0<900&&++lento===12&&q>.26){q=.26;med()}if(K<1)K=Math.min(1,(t-ini)/750);des(t)};
const liga=()=>{if(calmo){des(0);return}if(!corre){corre=true;requestAnimationFrame(vai)}};
pano=r=>{A=K<1&&K<.5?A:B;B=r.map(v=>v/255);K=calmo?1:0;ini=performance.now();liga()};
sec.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=sec.getBoundingClientRect();mx+=((e.clientX-r.left)/r.width-mx)*.2;my+=(1-(e.clientY-r.top)/r.height-my)*.2},{passive:true});
med();new ResizeObserver(()=>{med();des(performance.now())}).observe(sec);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)liga()}).observe(sec);document.addEventListener('visibilitychange',()=>{if(!document.hidden)liga()});c.addEventListener('webglcontextlost',()=>c.remove());liga()})();

/* ---------- trabalhos ---------- */
const lis=$$('#par li'),fl=$('.fil'),mais=$('#mais');let filtro='t',tudo=false;const MAX=innerWidth<760?8:15;
function lista(){let n=0;lis.forEach(l=>{const ok=filtro==='t'||l.dataset.g===filtro;l.hidden=!ok||(!tudo&&filtro==='t'&&++n>MAX)});mais.hidden=tudo||filtro!=='t';if(window.ScrollTrigger)ScrollTrigger.refresh()}
fl.hidden=false;fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filtro=b.dataset.f;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));lista()});mais.addEventListener('click',()=>{tudo=true;lista();lis[MAX].querySelector('a').focus({preventScroll:true})});lista();

/* ---------- marcar ---------- */
const mf=$('#mf'),dia=$('#dia'),hj=new Date(),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;dia.min=iso(hj);
const junta=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
function pedido(){const d=new FormData(mf),s=d.getAll('s'),x=d.get('d');let q='';if(x){const [a,m,b]=x.split('-').map(Number);q=' no dia '+new Date(a,m-1,b).toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'})}
 $('#envia').href=zap(`Olá Jessie! Quero marcar ${s.length?junta(s):'uma hora'}${q}, ${d.get('h')}. Tens vaga e quanto fica?`)}
mf.addEventListener('change',pedido);mf.addEventListener('submit',e=>e.preventDefault());pedido();

/* ---------- movimento ---------- */
const al=$$('.cab,.agua-t,.fm,.jes-t,.mf,.on,.faq');if('IntersectionObserver'in window&&!calmo){al.forEach(e=>e.classList.add('rv'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});al.forEach(e=>io.observe(e))}
if(window.gsap&&window.ScrollTrigger&&!calmo){gsap.registerPlugin(ScrollTrigger);gsap.from('h1',{yPercent:12,duration:.9,ease:'power3.out'});gsap.from('.ct',{y:46,duration:.9,stagger:.12,ease:'power3.out',clearProps:'all'});
 gsap.fromTo('.agua-f img',{yPercent:0},{yPercent:-13,ease:'none',scrollTrigger:{trigger:'.agua',start:'top bottom',end:'bottom top',scrub:true}});
 gsap.fromTo('.jes-f img',{scale:1.120},{scale:1,ease:'none',transformOrigin:'50% 20%',scrollTrigger:{trigger:'.jes',start:'top bottom',end:'top top',scrub:true}});
 gsap.from('.ft>img',{y:70,rotation:-4,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:true}});addEventListener('load',()=>ScrollTrigger.refresh())}
})();
