(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* cabecalho: esconde a descer, volta a subir */
const hd=$('#hd');let uy=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-uy)<8)return;hd.classList.toggle('sobe',y>uy&&y>500);uy=y},{passive:true});
hd.addEventListener('focusin',()=>hd.classList.remove('sobe'));
/* entradas suaves */
const alvos=$$('.ass-t,.tp-c,.tp-f figure,.cab-t,.cab-f1,.cab-f2,.unh-c,.unh-g>div,.eq-f,.eq-t,.on-t,.on-s,.faq');
if('IntersectionObserver'in window){alvos.forEach(e=>e.classList.add('rv'));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 alvos.concat($('#est')).forEach(e=>io.observe(e))}else $('#est').classList.add('vi');

/* ---------- a tranca ---------- */
const COMP=[{q:10,n:'10 polegadas, cerca de 25 cm',w:'de 10 polegadas (25 cm)',p:1200,t:180},{q:16,n:'16 polegadas, cerca de 41 cm',w:'de 16 polegadas (41 cm)',p:1500,t:195},{q:22,n:'22 polegadas, cerca de 56 cm',w:'de 22 polegadas (56 cm)',p:1800,t:255},{q:28,n:'28 polegadas, cerca de 71 cm',w:'de 28 polegadas (71 cm)',p:2200,t:315},{q:34,n:'34 polegadas, cerca de 86 cm',w:'de 34 polegadas (86 cm)',p:2600,t:345},{q:39,n:'Mais de 34 polegadas',w:'com mais de 34 polegadas',p:3000,t:375}];
const COR=[{p:0,t:0,w:''},{p:200,t:15,w:'mistura de 2 cores'},{p:300,t:20,w:'mistura de 3 ou mais cores'}];
const ENF={missangas:{p:150,t:30},linhas:{p:175,t:30},perolas:{p:200,t:30,w:'pérolas'},conchas:{p:250,t:60}};
const FECHO=19*60+30;
const f=$('#ctl'),mt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' MT',hr=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),du=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
let est={c:2,cor:0,enf:[]},precoV=1800,precoA=1800,pDe=1800,pT=0;
function ler(){const d=new FormData(f);est={c:+d.get('comp'),cor:+d.get('cor'),enf:d.getAll('enf')};const h=+d.get('hora'),C=COMP[est.c],K=COR[est.cor];
 let p=C.p+K.p,t=C.t+K.t;est.enf.forEach(e=>{p+=ENF[e].p;t+=ENF[e].t});
 $('#rC').textContent=C.n;if(p!==precoA){pDe=precoV;pT=performance.now()}precoA=p;if(calmo){precoV=p;$('#rP').textContent=mt(p)}
 const sai=h+t,ok=sai<=FECHO,max=Math.floor((FECHO-t)/30)*30;
 $('#rH').textContent=ok?`Cerca de ${du(t)}. Chegas às ${hr(h)}, sais por volta das ${hr(sai)}.`:`Cerca de ${du(t)}. Para acabarmos antes de fechar, chega até às ${hr(max)}.`;
 const ex=[K.w,...est.enf.map(e=>ENF[e].w||e)].filter(Boolean);
 const msg=`Olá boho! Quero box braids médias ${C.w}${ex.length?', com '+lista(ex):''}. Queria chegar às ${hr(ok?h:max)}. No site vi a partir de ${mt(p)} e cerca de ${du(t)}. Que dias têm livres?`;
 $('#mA').href='https://wa.me/258861205555?text='+encodeURIComponent(msg);
 $$('#regua li').forEach((l,i)=>l.classList.toggle('on',i===est.c));
 alvo=COMP[est.c].q;acorda()}
f.addEventListener('change',ler);f.addEventListener('submit',e=>e.preventDefault());

const tela=$('#tela'),palco=$('#palco'),pux=$('#puxa'),cx=tela.getContext('2d');
let W=0,H=0,R=1,esc=10,topo=0,alvo=22,comp=calmo?22:4,vel=0,bal=0,balV=0,pega=false,vis=false,corre=false,t0=0;
const TOM=[[['#1d120d','#3b261b','#6b4a38']],[['#22140e','#432a1d','#74503b'],['#7d4a22','#b87a43','#e3b27c']],[['#1f130d','#3f281b','#6e4b37'],['#6f3417','#a55a2c','#d58d58'],['#a87a40','#dcb074','#f7dfb4']]];
const cache={};
function gomo(tom,lado,w){const k=tom.join()+lado+w;if(cache[k])return cache[k];const c=document.createElement('canvas'),s=Math.ceil(w*1.5),z=R;c.width=s*z;c.height=s*z;const x=c.getContext('2d');x.scale(z,z);x.translate(s/2,s/2);x.rotate(lado*.62);
 const a=w*.6,b=w*.3,g=x.createLinearGradient(0,-b,0,b);g.addColorStop(0,tom[1]);g.addColorStop(.3,tom[2]);g.addColorStop(.62,tom[1]);g.addColorStop(1,tom[0]);
 x.beginPath();x.ellipse(0,0,a,b,0,0,7);x.fillStyle=g;x.fill();x.save();x.clip();x.lineWidth=.7;
 for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(-a,i*b*.28+b*.15);x.quadraticCurveTo(0,i*b*.34-b*.25,a,i*b*.28+b*.15);x.strokeStyle=i%2?tom[2]:tom[0];x.globalAlpha=i%2?.55:.5;x.stroke()}x.restore();
 x.globalAlpha=.55;x.lineWidth=1;x.strokeStyle='#120b07';x.beginPath();x.ellipse(0,0,a,b,0,0,7);x.stroke();return cache[k]=Object.assign(c,{s})}
function mede(){const r=palco.getBoundingClientRect();W=palco.clientWidth;H=palco.clientHeight;R=Math.min(devicePixelRatio||1,2);tela.width=W*R;tela.height=H*R;for(const k in cache)delete cache[k];
 topo=innerWidth<760?22:92;esc=(H-topo-(innerWidth<760?40:44))/41;
 $('#regua').innerHTML=COMP.map((c,i)=>`<li style="top:${topo+c.q*esc}px"${i===est.c?' class="on"':''}>${i===5?'+34':c.q}″</li>`).join('')}
const larg=()=>Math.max(15,Math.min(23,W/24));
function onda(y,i,t){const k=Math.max(0,y/(H||1));return calmo?0:Math.pow(k,1.4)*(Math.sin(t*.0011+i*.55+y*.004)*7+bal*(1+i*.02))}
const JX=[-.12,.2,-.22,.05,.18,-.16,.1,-.05,.14],JL=[-2.6,-.7,-1.5,.0,-.5,-1.900,-.2,-1.300,-3],JW=[.84,.96,.9,1.05,1,.92,1.04,.9,.82];
function varao(){const y=topo,g=cx.createLinearGradient(0,y-7,0,y+7);g.addColorStop(0,'#e9cd8c');g.addColorStop(.35,'#c79a4c');g.addColorStop(1,'#77531f');cx.fillStyle=g;cx.beginPath();cx.roundRect(W*.16,y-6,W*.68,12,6);cx.fill();[W*.16,W*.84].forEach(x=>{const q=cx.createRadialGradient(x-3,y-4,1,x,y,11);q.addColorStop(0,'#f6e3b0');q.addColorStop(.6,'#c2954a');q.addColorStop(1,'#6d4b1b');cx.fillStyle=q;cx.beginPath();cx.arc(x,y,10,0,7);cx.fill()})}
function desenha(t){cx.setTransform(R,0,0,R,0,0);cx.clearRect(0,0,W,H);const w0=larg(),N=innerWidth<760?7:9,o=(9-N)/2,tons=TOM[est.cor],gap=w0*1.72;
 varao();
 const ordem=[...Array(N).keys()].sort((a,b)=>(a%2)-(b%2));
 for(const i of ordem){const k=i+o,d=i-(N-1)/2,w=w0*JW[k],passo=w*.5,x0=W/2+(d+JX[k])*gap,L=topo+Math.max(4,comp+JL[k]*Math.min(1,comp/20))*esc,solto=Math.min(5*esc,(L-topo)*.27),fim=L-solto;
  for(let q=0;q<9;q++){const tom=tons[(i+q)%tons.length],lg=solto*(.72+((q*53+i*17)%10)*.032);cx.beginPath();for(let y=0;y<=lg;y+=3){const p=y/lg,xx=x0+onda(fim+y,i,t)+(q-4)*w*.085*(1+p*1.7)+Math.sin(y*.2+q*1.7+i)*w*(.05+.24*p);y?cx.lineTo(xx,fim+y-5):cx.moveTo(xx,fim+y-5)}cx.strokeStyle=tom[q%3===0?2:1];cx.globalAlpha=.95;cx.lineWidth=1.7;cx.lineCap='round';cx.stroke()}cx.globalAlpha=1;
  let n=0;for(let y=topo+2;y<fim;y+=passo,n++){const lado=n%2?1:-1,tom=tons[(tons.length===3?n%3:tons.length===2?n%2:0)],s=gomo(tom,lado,Math.round(w)),af=1-Math.max(0,(y-fim+esc*4)/(esc*4))*.34,xx=x0+onda(y,i,t);cx.drawImage(s,xx+lado*w*.19*af-s.s*af/2,y-s.s*af/2,s.s*af,s.s*af)}
  /* volta no varao */
  const vg=cx.createLinearGradient(x0-w*.6,0,x0+w*.6,0);vg.addColorStop(0,tons[0][0]);vg.addColorStop(.45,tons[0][2]);vg.addColorStop(1,tons[0][0]);cx.fillStyle=vg;cx.beginPath();cx.roundRect(x0-w*.56,topo-10,w*1.120,21,7);cx.fill();
  enfeita(i,d,x0,fim,w,t)}
 pux.style.transform=`translate(${onda(topo+comp*esc,4,t)}px,${topo+comp*esc}px)`}
function pos(i,fr,fim){return topo+(fim-topo)*fr}
function enfeita(i,d,x0,fim,w,t){const E=est.enf,at=(y)=>x0+onda(y,i,t);
 if(E.includes('linhas')&&i%3===1){const y1=pos(i,.3,fim),h=Math.min(58,(fim-topo)*.2);const cs=['#b4492c','#e2b35d','#f2e6c8'];for(let y=0;y<h;y+=3){cx.fillStyle=cs[Math.floor(y/9)%3];cx.beginPath();cx.roundRect(at(y1+y)-w*.56,y1+y,w*1.120,2.6,1.3);cx.fill()}}
 if(E.includes('missangas')&&i%2===0){[.5,.56,.9].forEach((r,k)=>{const y=pos(i,r,fim)+(i%4)*6,x=at(y),h=w*.62;const g=cx.createLinearGradient(x-w*.7,0,x+w*.7,0);const c=k%2?['#5a2f17','#a9683a','#4a2411']:['#8a6420','#f0cf7c','#7d5614'];g.addColorStop(0,c[0]);g.addColorStop(.4,c[1]);g.addColorStop(1,c[2]);cx.fillStyle=g;cx.beginPath();cx.roundRect(x-w*.66,y-h/2,w*1.320,h,h*.38);cx.fill()})}
 if(E.includes('perolas')&&i%2===1){[.2,.42,.64,.84].forEach((r,k)=>{const y=pos(i,r+(i%4)*.02,fim),x=at(y),a=w*.4,g=cx.createRadialGradient(x-a*.35,y-a*.4,a*.1,x,y,a);g.addColorStop(0,'#fff');g.addColorStop(.6,'#f1e8da');g.addColorStop(1,'#b9a88f');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,a,0,7);cx.fill()})}
 if(E.includes('conchas')&&(i%3===0||i===4)){[.36,.72].forEach((r,k)=>{const y=pos(i,r+(i%2)*.06,fim),x=at(y),a=w*.62,b=w*.92,g=cx.createRadialGradient(x-a*.3,y-b*.3,1,x,y,b);g.addColorStop(0,'#fffaf0');g.addColorStop(.7,'#ecd9b6');g.addColorStop(1,'#b8935e');cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y,a,b,.08,0,7);cx.fill();cx.strokeStyle='#5b3c22';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(x,y,a*.13,b*.72,.08,0,7);cx.stroke();cx.lineWidth=.9;for(let q=-3;q<=3;q++){cx.beginPath();cx.moveTo(x-a*.36,y+q*b*.19);cx.lineTo(x+a*.36,y+q*b*.19);cx.stroke()}})}}
function passo(t){if(!corre)return;const dt=Math.min(40,t-t0||16)/16;t0=t;
 if(!pega){vel+=(alvo-comp)*.035*dt;vel*=Math.pow(.8,dt);comp+=vel*dt}
 balV+=(-bal*.02+vel*.5)*dt;balV*=Math.pow(.95,dt);bal=Math.max(-46,Math.min(46,bal+balV*dt));
 if(precoV!==precoA){const k=Math.min(1,(performance.now()-pT)/380);precoV=k>=1?precoA:pDe+(precoA-pDe)*(1-Math.pow(1-k,3));$('#rP').textContent=mt(precoV===precoA?precoA:Math.round(precoV/10)*10)}
 desenha(t);requestAnimationFrame(passo)}
function acorda(){if(calmo){comp=alvo;if(W)desenha(0);return}if(vis&&!corre){corre=true;t0=0;requestAnimationFrame(passo)}else if(!vis){precoV=precoA;$('#rP').textContent=mt(precoA)}}
let id=null,oy=0,ox=0;
pux.addEventListener('pointerdown',e=>{id=e.pointerId;pux.setPointerCapture(id);pega=true;oy=e.clientY-comp*esc;ox=e.clientX;e.preventDefault();acorda()});
pux.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const c=Math.max(8,Math.min(40,(e.clientY-oy)/esc));vel=c-comp;comp=c;balV+=(e.clientX-ox)*.06;ox=e.clientX;let b=0;COMP.forEach((k,i)=>{if(Math.abs(k.q-c)<Math.abs(COMP[b].q-c))b=i});if(b!==est.c){f.elements.comp[b].checked=true;ler()}if(calmo)desenha(0)});
const larga=e=>{if(e.pointerId!==id)return;id=null;pega=false;alvo=COMP[est.c].q;if(calmo){comp=alvo;desenha(0)}};
pux.addEventListener('pointerup',larga);pux.addEventListener('pointercancel',larga);
mede();ler();desenha(0);
if('ResizeObserver'in window)new ResizeObserver(()=>{mede();desenha(performance.now())}).observe(palco);
if('IntersectionObserver'in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)acorda();else corre=false},{rootMargin:'80px'}).observe(palco);else{vis=true;acorda()}

/* ---------- estilos por tempo ---------- */
const fl=$('.filtro');fl.hidden=false;fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#est li').forEach(l=>l.hidden=b.dataset.f!=='t'&&l.dataset.g!==b.dataset.f);if(window.ScrollTrigger)ScrollTrigger.refresh()});
/* tira de unhas: arrastar com o rato */
const ti=$('#tira');let px0=null,sx=0;ti.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;px0=e.clientX;sx=ti.scrollLeft;ti.classList.add('pega')});addEventListener('pointermove',e=>{if(px0!==null)ti.scrollLeft=sx-(e.clientX-px0)});addEventListener('pointerup',()=>{px0=null;ti.classList.remove('pega')});ti.addEventListener('dragstart',e=>e.preventDefault());
/* paralaxe */
if(window.gsap&&window.ScrollTrigger&&!calmo){gsap.registerPlugin(ScrollTrigger);
 const s=(t,el)=>({trigger:t,start:'top bottom',end:'bottom top',scrub:true});
 gsap.to('.hero-f img',{yPercent:7,scale:1.05,transformOrigin:'70% 20%',ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.fromTo('.areia-f',{clipPath:'inset(14% 18% 14% 18%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:'.areia',start:'top 85%',end:'top 10%',scrub:true}});
 gsap.fromTo('.areia-f img',{yPercent:0},{yPercent:-9,ease:'none',scrollTrigger:s('.areia')});
 gsap.fromTo('.ass-f img',{scale:1.07},{scale:1,transformOrigin:'50% 100%',ease:'none',scrollTrigger:{trigger:'.ass',start:'top bottom',end:'top top',scrub:true}});
 gsap.from('.ft-l .logo',{yPercent:70,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:true}});
 addEventListener('load',()=>ScrollTrigger.refresh())}
})();
