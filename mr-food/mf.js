(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,C=window.Casa,IT=C.cf.itens,LJ=C.cf.lojas.m1,mt=C.mt,lim=(a,b,x)=>Math.max(a,Math.min(b,x)),sua=t=>t*t*(3-2*t),raiz=document.documentElement;let peq=innerWidth<901;addEventListener('resize',()=>peq=innerWidth<901);
const letras=new Promise(r=>{const l=$('#letras');if(!l||l.media==='all')return r();l.addEventListener('load',r);setTimeout(r,2600)}).then(()=>document.fonts.ready);
const avisa=t=>window.CasaUI?CasaUI.chama(t):0,preco=k=>C.st().menu[k]?.p??IT[k].p,px=n=>n?mt(n):'preço a confirmar',esg=k=>!!C.st().menu[k]?.esg;
let G=null,abriu=false;const he=$('.he'),hz=$('#hz'),rg=$('#regua'),fita=$('#fita'),sg=$('#sg'),dz=$('#dz'),vt=$('#vt');
/* ---------- as horas ---------- */
const agora=()=>{const d=new Date,m=new Date(d.getTime()+(d.getTimezoneOffset()+120)*6e4);return m.getHours()*60+m.getMinutes()};
let min=agora(),des=0,vel=0,prato='',pux=null,anim=0;const dois=n=>String(n).padStart(2,'0');
const DIZ=[[5,'A rua dorme. A grelha não.'],[8,'A rua acorda. Nós não chegámos a dormir.'],[12,'A manhã já cheira a pão torrado.'],[15,'Há fila de fome a esta hora.'],[18,'A meio da tarde também conta.'],[21,'A rua acende as luzes. As nossas já estavam.'],[24,'Começam a apagar as luzes. Nós não.']];
const SUG=[[2,'mrburger'],[5,'rabada'],[8,'tmista'],[11,'smista'],[15,'malta4'],[18,'hotdog'],[21,'tabua'],[24,'mrburger']];
const mostra=(m,auto)=>{min=((m%1440)+1440)%1440;const t=Math.round(min)%1440,h=t/60|0,q=t%60,l=(h===1?'É ':'São ')+h+'h'+dois(q)+'.';if(hz.textContent!==l)hz.textContent=l;const d=DIZ.find(x=>h<x[0])[1];if(dz.textContent!==d)dz.textContent=d;if(!auto){rg.value=t;rg.setAttribute('aria-valuetext',l+' Estamos abertos.')}fita.style.setProperty('--m',min);const k=SUG.find(x=>h<x[0])[1];if(k!==prato){prato=k;suger()}pinta();vt.hidden=Math.abs(((min-agora()+2160)%1440)-720)<3};
const suger=()=>{const o=IT[prato],f=esg(prato);sg.querySelector('img').src='assets/'+o.i+'.webp';$('#sN').textContent=o.n;$('#sP').textContent=f?'Esgotado hoje':px(preco(prato));sg.disabled=f;sg.classList.toggle('esg',f)};
const CS=[[0,'#170e22'],[4.1,'#1b1128'],[4.9,'#7d4b62'],[5.7,'#f4ab84'],[7.4,'#ffdcb4'],[10,'#cbe7ea'],[15,'#cfe6e4'],[17.2,'#ffd59a'],[18.3,'#f98a4e'],[18.95,'#9c465c'],[19.8,'#2e1a3c'],[21.5,'#170e22'],[24,'#170e22']],hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function pinta(){const h=min/60;let i=0;while(CS[i+1][0]<h)i++;const t=(h-CS[i][0])/(CS[i+1][0]-CS[i][0]),a=hx(CS[i][1]),b=hx(CS[i+1][1]),c=a.map((v,j)=>Math.round(v+(b[j]-v)*t));raiz.style.setProperty('--ceu',`rgb(${c})`);raiz.style.setProperty('--ceu0',`rgba(${c},0)`);raiz.classList.toggle('ocaso',h>17&&h<19.1||h>4.7&&h<7.6);raiz.classList.toggle('escuro',c[0]*.3+c[1]*.59+c[2]*.11<128);if(G)G.hora(h)}
rg.addEventListener('input',()=>{anim++;mostra(+rg.value)});
const vai=(a,ms,fim)=>{const id=++anim,de=min,t0=performance.now();let d=((a-de+2160)%1440)-720;const f=t=>{if(id!==anim)return;const k=lim(0,1,(t-t0)/ms),e=1-Math.pow(1-k,3);mostra(de+d*e);k<1?requestAnimationFrame(f):fim&&fim()};requestAnimationFrame(f)};
vt.addEventListener('click',()=>vai(agora(),calmo?1:900));
/* arrastar a rua, ou a fita das horas, roda o dia */
const arr=(el,k)=>{el.addEventListener('pointerdown',e=>{if(e.button)return;pux={id:e.pointerId,x:e.clientX,m:min,v:0,t:performance.now()};anim++;try{el.setPointerCapture(e.pointerId)}catch(x){}he.classList.add('mexe')});el.addEventListener('pointermove',e=>{if(G&&e.pointerType==='mouse'&&!pux)G.olhar(e.clientX/innerWidth*2-1);if(!pux||pux.id!==e.pointerId)return;const n=performance.now(),dx=e.clientX-(pux.u??pux.x);pux.u=e.clientX;pux.v=dx/Math.max(8,n-pux.t);pux.t=n;vel=lim(-1,1,pux.v*.5);mostra(pux.m-(e.clientX-pux.x)*k())});
const larga=()=>{if(!pux)return;const v=pux.v;pux=null;he.classList.remove('mexe');if(!calmo&&Math.abs(v)>.25)vai(min-lim(-1,1,v/2)*170,900)};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,larga))};
const passoF=()=>1440/fita.offsetWidth*1;arr($('#rua'),()=>1440/Math.max(620,innerWidth*1.05));arr($('#fitaB'),()=>1440/fita.offsetWidth);
setInterval(()=>{if(!pux&&vt.hidden&&!document.hidden)mostra(agora())},2e4);
sg.addEventListener('click',()=>R.poe(prato,sg));
/* ---------- 3D ---------- */
const forca=location.search.includes('gl'),pode=!calmo&&(forca||!(navigator.connection&&navigator.connection.saveData)&&(navigator.deviceMemory||4)>2&&(navigator.hardwareConcurrency||4)>2),junta=s=>new Promise((o,r)=>{const e=document.createElement('script');e.src=s;e.onload=o;e.onerror=r;document.head.append(e)});
const semGL=()=>{G=null;raiz.classList.add('sem')},pist=$('.he-p'),onde=$('#onde');let largo=0;
function olha(){const H=innerHeight,a=pist.getBoundingClientRect(),b=onde.getBoundingClientRect(),k=lim(0,1,-a.top/Math.max(1,a.height-H)),va=a.bottom>0,vb=b.top<H&&b.bottom>0;he.style.setProperty('--k',k.toFixed(3));vel*=.9;const w=100+Math.abs(vel)*50;if(Math.abs(w-largo)>.4){largo=w;hz.style.setProperty('--w',w.toFixed(1))}if(!G)return;G.vista(vb&&!va?0:lim(0,1,k*1.05),vb&&!va?1:0,va||vb?1:0)}
const arranca=async()=>{await junta('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');await letras;await junta('cidade3d.js?v='+C.cf.v);const g=await Cidade3D(forca);if(!g)throw 0;G=g;G.antes(olha);G.caiu(semGL);if(location.search.includes('medir'))window.__g=g;G.hora(min/60);olha();G.passo(performance.now())};
if(!pode){semGL();addEventListener('scroll',olha,{passive:true})}
/* à chegada passam 24 horas num instante, e param na hora que é */
const entra3=()=>{if(!G)return;G.comeca();const a=agora();if(!abriu.f){abriu={f:1};const id=++anim,t0=performance.now(),D=3600,f=t=>{if(id!==anim)return;const k=lim(0,1,(t-t0)/D);mostra(a-1440*(1-sua(k)));if(k<1)requestAnimationFrame(f);else mostra(agora())};mostra(a-1439);requestAnimationFrame(f)}};
/* ---------- pedido: a caixa da mota enche-se ---------- */
const R=Rec({ola:'Olá Mr. Food!',depois:'.he-p',espera:pode?3600:900,mudou:p=>{$$('.pf button[data-p],.fa button[data-p]').forEach(b=>{const n=p.filter(x=>x.k===b.dataset.p).reduce((a,x)=>a+x.q,0);n?b.dataset.n=n:delete b.dataset.n})}});
C.on(()=>prato&&suger());mostra(min);
const pre=$('#pre');if(calmo){pre.hidden=true;abriu={f:1}}else{const ini=performance.now(),max=pode?5200:1500;let f=0;const ok=()=>f++;letras.then(ok);(pode?arranca().then(()=>abriu&&entra3()).catch(semGL):Promise.resolve()).then(ok);const ve=()=>{const t=performance.now()-ini;if((f<2||t<1100)&&t<max)return setTimeout(ve,80);pre.classList.add('fim');abriu={};if(G)entra3();setTimeout(()=>pre.style.display='none',600)};ve()}
if(!calmo){const al=$$('.bd h2,.bd .rvl,.pf,.fa li,.os-t');al.forEach(e=>e.classList.add('rv'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vto');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rv','vto'),900)}}),{rootMargin:'0px 0px -6% 0px'});al.forEach(e=>io.observe(e))}
if(window.gsap&&window.ScrollTrigger&&!calmo){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.lar').forEach(i=>gsap.fromTo(i,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom center',scrub:true}}));addEventListener('load',()=>ScrollTrigger.refresh())}
})();
