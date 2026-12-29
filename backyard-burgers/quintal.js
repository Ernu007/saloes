(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,Z='258842843254';
/* pratos em cima da mesa em cada dia: nome, posição, tamanho */
const P=(k,x,y,w)=>({k,x,y,w});
const D={
seg:{n:'Segunda',l:'dia',m:[P('burger',-.24,-.16,.47),P('burger',.27,.0,.43),P('batata',-.02,.22,.27)]},
ter:{n:'Terça',l:'tarde',m:[P('balde',.2,.04,.38),P('caneca',-.12,.06,.2),P('caipi',-.3,-.2,.42)]},
qua:{n:'Quarta',l:'tarde',m:[P('asas',-.24,-.14,.47),P('burger',.25,-.02,.44),P('batata',-.0,.24,.26)]},
qui:{n:'Quinta',l:'tarde',m:[P('duas',.13,-.06,.36),P('caipi',-.28,-.16,.42),P('balde',.42,.22,.27)]},
sex:{n:'Sexta',l:'noite',m:[P('asas',-.24,-.14,.5),P('caneca',.17,-.04,.2),P('caneca',.39,-.12,.2),P('caneca',.29,.18,.19)]},
sab:{n:'Sábado',l:'dia',m:[P('dobrada',-.05,-.2,.38),P('rabada',.3,-.02,.37),P('caneca',-.38,.02,.2),P('duas',.02,.24,.24)]},
dom:{n:'Domingo',l:'dia',m:[P('sandes',-.25,-.16,.45),P('taca',.31,-.02,.24),P('queijo',.02,.2,.36)]}};
const OR=['dom','seg','ter','qua','qui','sex','sab'],MS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const li={};$$('.sm li').forEach(e=>li[e.dataset.d]={t:e.querySelector('strong').textContent,p:e.querySelector('p').textContent,h:e.querySelector('em').textContent,b:e.querySelector('b').textContent});

/* ---------- datas em Maputo (UTC+2) ---------- */
const ag=new Date(Date.now()+72e5),dia0=Date.UTC(ag.getUTCFullYear(),ag.getUTCMonth(),ag.getUTCDate()),hoje=OR[ag.getUTCDay()],data=n=>new Date(dia0+n*864e5);
const chave=d=>`${d.getUTCFullYear()}-${d.getUTCMonth()+1}-${d.getUTCDate()}`,FEST={'2026-12-31':18,'2027-1-1':0,'2027-1-2':20,'2027-1-3':18},fecha=d=>chave(d)in FEST?FEST[chave(d)]:21,dt=d=>`${d.getUTCDate()} de ${MS[d.getUTCMonth()]}`;
const prox=k=>{for(let i=0;i<15;i++){const d=data(i);if(OR[d.getUTCDay()]===k&&fecha(d)&&!(i===0&&ag.getUTCHours()>=fecha(d)-1))return d}};
const wa=t=>`https://wa.me/${Z}?text=`+encodeURIComponent(t);
if(+ag>=Date.UTC(2027,0,4))$('#fes').hidden=true;
li[hoje]&&$(`.sm li[data-d=${hoje}]`).classList.add('hoje');$$('.dias label').forEach(l=>{if(l.dataset.d===hoje)l.querySelector('i').textContent='hoje'});

/* ---------- escolher o dia ---------- */
let G=null,sel=hoje,abriu=false;const plano=$('#plano'),hj=$('#hoje');
function mostra(k,ja){sel=k;const o=li[k],d=prox(k),e=D[k];$('#qd').textContent=(k===hoje?'Hoje é '+e.n.toLowerCase():e.n)+' no Backyard';$('#ofT').textContent=o.t;$('#ofD').textContent=o.p;$('#ofP').textContent=/\d/.test(o.b)?o.b:'';$('#ofH').textContent=o.h;$('#alm').hidden=k==='sab'||k==='dom';
 $('#cT').textContent=`Reservar para ${e.n.toLowerCase()}, ${d.getUTCDate()}`;$('#cA').href=wa(`Olá Backyard! Quero reservar mesa para ${e.n.toLowerCase()}, ${dt(d)}. Vi no site: ${o.t}${/\d/.test(o.b)?', '+o.b:''}. A que horas têm lugar?`);
 const i=$(`#dias input[value=${k}]`);if(i)i.checked=true;const op=[...$('#rD').options].find(x=>x.dataset.k===k);if(op){$('#rD').value=op.value;horas()}
 if(!ja&&!calmo){hj.classList.remove('muda');void hj.offsetWidth;hj.classList.add('muda')}
 if(G)G.dia(e.n,e.m,e.l,ja&&!abriu?false:ja);else{const im=plano.children,põe=()=>{[0,1,2].forEach(n=>im[n].src=`assets/${(e.m[[0,2,1][n]]||e.m[0]).k}.webp`);plano.classList.remove('sai')};if(ja||calmo)põe();else{plano.classList.add('sai');setTimeout(põe,320)}}}
$('#dias').addEventListener('change',e=>mostra(e.target.value));$('#dias').addEventListener('submit',e=>e.preventDefault());
$$('.sm li').forEach(e=>e.addEventListener('click',()=>{scrollTo({top:0,behavior:calmo?'auto':'smooth'});setTimeout(()=>mostra(e.dataset.d),calmo?0:650)}));

/* ---------- reserva ---------- */
const rD=$('#rD'),rH=$('#rH');let n=4;for(let i=0;i<14;i++){const d=data(i),f=fecha(d);if(!f||(i===0&&ag.getUTCHours()>=f-1))continue;const k=OR[d.getUTCDay()],o=document.createElement('option');o.value=chave(d);o.dataset.k=k;o.dataset.i=i;o.textContent=(i===0?'Hoje, ':i===1?'Amanhã, ':'')+D[k].n.toLowerCase()+', '+dt(d);rD.append(o)}
function horas(){const o=rD.selectedOptions[0];if(!o)return;const i=+o.dataset.i,f=fecha(data(i)),de=i===0?Math.max(10,ag.getUTCHours()+1):10,v=rH.value;rH.innerHTML='';for(let h=de;h<f;h++)rH.append(new Option(h+':00',h+':00'));rH.value=[...rH.options].some(x=>x.value===v)?v:[...rH.options].some(x=>x.value==='17:00')?'17:00':rH.options[0]?.value;resumo()}
function resumo(){const o=rD.selectedOptions[0];if(!o)return;const k=o.dataset.k,q=o.textContent.replace(/^(Hoje|Amanhã), /,''),p=n+(n>1?' pessoas':' pessoa');$('#rN').textContent=n;$('#rM').textContent=`${D[k].n} é dia de ${li[k].t}${/\d/.test(li[k].b)?', '+li[k].b:''}.`;$('#rA').href=wa(`Olá Backyard! Quero reservar mesa para ${p}, ${q}, às ${rH.value}.`)}
rD.addEventListener('change',horas);rH.addEventListener('change',resumo);$$('.ps button').forEach(b=>b.addEventListener('click',()=>{n=Math.max(1,Math.min(40,n+ +b.dataset.n));resumo()}));$('#rf').addEventListener('submit',e=>e.preventDefault());horas();

/* ---------- 3D, se o aparelho aguentar ---------- */
const forca=location.hash==='#gl',pode=!calmo&&(forca||!(navigator.connection&&navigator.connection.saveData)&&(navigator.deviceMemory||4)>2&&(navigator.hardwareConcurrency||4)>2),junta=s=>new Promise((o,r)=>{const e=document.createElement('script');e.src=s;e.onload=o;e.onerror=r;document.head.append(e)});
const ds=$('#desafio');function olha(){const r=ds.getBoundingClientRect(),h=innerHeight;if(!G)return;const s=$('#semana').getBoundingClientRect().top;G.ver(s>-20);const p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-h)));G.torre(r.top<h*.45?p:null);G.giro(Math.max(0,Math.min(1,scrollY/h)));const q=Math.max(0,Math.min(10,Math.floor(p*12.4)));$('#ctN').textContent=r.top<h*.45?q:0;$('#dsF').classList.toggle('ja',p>.9)}
addEventListener('scroll',olha,{passive:true});addEventListener('resize',olha);
const liga=async()=>{await junta('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');await junta('quintal3d.js?v=6');await window.letras;await document.fonts.load('900 80px "Big Shoulders Display"').catch(()=>0);const g=await Quintal3D($('#palco'),forca);if(!g)return;await Promise.all(D[sel].m.map(o=>g.forma(o.k)));G=g;g.caiu(()=>{G=null;mostra(sel,true);window.ScrollTrigger&&ScrollTrigger.refresh()});if(location.search.includes('medir'))window.__g=g;if(abriu)mostra(sel,true);olha();window.ScrollTrigger&&ScrollTrigger.refresh()};

/* ---------- abertura ---------- */
mostra(sel,true);const pre=$('#pre');if(calmo){pre.hidden=true;abriu=true}else{let f=0,v=0;const ok=()=>f++,ini=performance.now(),max=pode?4600:1500;(window.letras||document.fonts.ready).then(ok);(pode?liga().catch(()=>{G=null}):Promise.resolve()).then(ok);setTimeout(ok,650);const lg=$('.lg');const sobe=()=>{const al=f/3;v=Math.min(al,v+Math.max(.006,(al-v)*.09));if(performance.now()-ini>max)v=Math.min(1,v+.08);lg.style.setProperty('--o',(1-(1-v)**2).toFixed(3));if(v<.995)return requestAnimationFrame(sobe);setTimeout(()=>{pre.classList.add('fim');setTimeout(()=>{pre.style.display='none'},1000);if(G)G.dia(D[sel].n,D[sel].m,D[sel].l,false);abriu=true;hj.classList.add('muda')},230)};requestAnimationFrame(sobe)}

if(!calmo){const al=$$('.sm h2,.sm li,.mn h2,.mn-t li,.cx,.rs h2,.rs form,.ft-g');al.forEach(e=>e.classList.add('rv'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rv','vi'),900)}}),{rootMargin:'0px 0px -6% 0px'});al.forEach(e=>io.observe(e))}
if(window.gsap&&window.ScrollTrigger&&!calmo){document.documentElement.classList.add('mov');gsap.registerPlugin(ScrollTrigger);$$('.ft4 img').forEach((i,n)=>gsap.fromTo(i,{scale:1.260,yPercent:n%2?5:-5},{scale:1.080,yPercent:n%2?-4:4,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));gsap.fromTo('.cx img',{rotation:-4,y:50},{rotation:1,y:-30,ease:'none',scrollTrigger:{trigger:'.cx',start:'top bottom',end:'bottom top',scrub:true}});gsap.from('.ft img',{scale:.5,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:true}});addEventListener('load',()=>ScrollTrigger.refresh())}
})();
