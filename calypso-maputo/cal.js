(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const N='https://wa.me/258875710190?text=',wa=t=>N+encodeURIComponent(t),suave=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FIM=Date.parse('2026-12-31T21:00:00+02:00'),falta=FIM-Date.now();
if(falta<=0)document.documentElement.classList.add('passou');
else{const d=Math.floor(falta/864e5),h=Math.floor(falta/36e5);$('#faltam').textContent=d>1?`faltam ${d} dias`:h>1?`faltam ${h} horas`:'é hoje'}
/* Dia dos Namorados: sai sozinho do site no dia 15 */
const NAM=Date.parse('2027-02-15T00:00:00+02:00'),dn=Math.ceil((Date.parse('2027-02-14T00:00:00+02:00')-Date.now())/864e5);if(Date.now()>=NAM)document.documentElement.classList.add('semnam');else $('#namF').textContent=dn>1?`Faltam ${dn} dias, e este ano cai num domingo.`:dn===1?'É já amanhã.':'É hoje.';
/* dia */
const S=[{h:12.5,c:['#a9d7ea','#f7ecd8'],fg:'#0b1f3a',sol:'#f5a623',e:0,t:'Almoço sem pressa',p:'Cozido à portuguesa na travessa de cobre, com carnes, enchidos, legumes e caldo bem quente.',m:'almoço'},
{h:16,c:['#8cc4d8','#fbd9a0'],fg:'#0b1f3a',sol:'#f08a24',e:0,t:'Tarde de sushi',p:'Uma travessa no meio da mesa, pauzinhos na mão e a conversa a render. O sushi é enrolado na hora.',m:'uma tarde de sushi'},
{h:18.5,c:['#5a3f78','#f28c4b'],fg:'#fff7ea',sol:'#ffd08a',e:.15,t:'After work com música',p:'Nas noites Friday Fusion Vibe, Faizal Dias pega na guitarra e a sala canta com ele.',m:'uma noite com música ao vivo'},
{h:24,c:['#07142a','#1c3c6e'],fg:'#fdf1dc',sol:'#fff3d6',e:1,t:'Mais um brinde',p:'O bar fecha a noite: maracujá, espumante ao lado e ninguém com pressa de ir embora.',m:'jantar e cocktails'}];
if(falta>0){S[3].t='Meia-noite de Réveillon';S[3].p='No dia 31, o brinde é com Prosecco, música ao vivo e DJ. Escolhe o teu menu já aqui em baixo.'}
const dia=$('#dia'),r=$('#hora'),im=$$('.arco-dia img'),arc=$('#arcoSol'),sol=$('#sol'),L=arc.getTotalLength();let ant=-1;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hx(a),y=hx(b);return`rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*t))})`};
function pinta(){const h=+r.value,q=arc.getPointAtLength(L*(h-12)/12);sol.setAttribute('transform',`translate(${q.x} ${q.y})`);
 let i=0;while(i<2&&h>S[i+1].h)i++;const a=S[i],b=S[i+1],t=Math.max(0,Math.min(1,(h-a.h)/(b.h-a.h)));
 dia.style.setProperty('--c1',mix(a.c[0],b.c[0],t));dia.style.setProperty('--c2',mix(a.c[1],b.c[1],t));dia.style.setProperty('--sol',mix(a.sol,b.sol,t));dia.style.setProperty('--est',a.e+(b.e-a.e)*t);
 const n=t<.5?i:i+1;dia.style.setProperty('--fg',S[n].fg);
 let mm=Math.round(h*12)*5;const ho=Math.floor(mm/60)%24,mi=mm%60,tx=String(ho).padStart(2,'0')+':'+String(mi).padStart(2,'0');$('#horaTxt').textContent=tx;r.setAttribute('aria-valuetext',tx+', '+S[n].t);
 $('#dA').href=n===3&&falta>0?wa('Olá Calypso! Quero reservar o Réveillon 2027, dia 31 de Dezembro.'):wa(`Olá Calypso! Quero reservar mesa para ${S[n].m}, por volta das ${tx}.`);
 if(n!==ant){ant=n;im.forEach((x,k)=>x.classList.toggle('on',k===n));$('#dT').textContent=S[n].t;$('#dP').textContent=S[n].p}}
r.addEventListener('input',pinta);pinta();
/* réveillon */
const f=$('#rev'),mt=n=>n.toLocaleString('de-DE')+' MT';let np=2;
function conta(){const m=+f.menu.value,t=np*(m===1?8000:8500);$('#np').textContent=np;$('#tT').textContent=mt(t);$('#tA').textContent=mt(t/2);
 $('#revA').href=wa(`Olá Calypso! Quero reservar o Réveillon 2027 (31 de Dezembro, 21h00).\nMenu ${m}, ${np} ${np===1?'pessoa':'pessoas'}.\nTotal: ${mt(t)}. Adiantamento de 50%: ${mt(t/2)}.\nAinda têm lugar?`)}
f.addEventListener('change',conta);f.addEventListener('submit',e=>e.preventDefault());$$('.step button').forEach(b=>b.onclick=()=>{np=Math.max(1,Math.min(30,np+ +b.dataset.d));conta()});conta();
/* lista de pratos */
const L2=new Set;$$('.quero').forEach(b=>b.onclick=()=>{const p=b.dataset.prato,on=!L2.has(p);on?L2.add(p):L2.delete(p);b.setAttribute('aria-pressed',on);b.firstElementChild.textContent=on?'Na tua lista':'Quero provar';
 const u=wa('Olá Calypso! Quero reservar uma mesa.'+(L2.size?'\nQueremos provar: '+[...L2].join(', ')+'.':''));$$('[data-reserva]').forEach(a=>a.href=u);$('#barraT').textContent=L2.size?`Reservar com ${L2.size} ${L2.size===1?'prato':'pratos'}`:'Reservar mesa'});
/* entradas */
$$('h2,.dia-topo p,.rev-cab p,.rev-form,.prog li,.mar-cab p,.terra figcaption,.sushi-t p,.sexta p,.fim h3,.onde dl').forEach(e=>e.classList.add('ap'));
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});$$('.ap,.arco').forEach(e=>io.observe(e));
const nam=$('#namorados'),cer=$('#cer'),hd=$('#hd'),br=$('.barra'),sc=()=>{hd.classList.toggle('sol',scrollY>40);br.classList.toggle('on',scrollY>innerHeight*.8);const q=nam.getBoundingClientRect();cer.classList.toggle('on',scrollY>innerHeight*.8&&(q.bottom<80||q.top>innerHeight*.9))};addEventListener('scroll',sc,{passive:true});sc();
if(!window.gsap||!window.ScrollTrigger)return;gsap.registerPlugin(ScrollTrigger);
if(!suave){gsap.fromTo('.nam-c path',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.nam',start:'top 78%',end:'top 18%',scrub:true}});gsap.fromTo('.nam-c .bg',{scale:0,transformOrigin:'50% 0%'},{scale:1,ease:'back.out(2)',scrollTrigger:{trigger:'.nam',start:'top 74%',end:'top 40%',scrub:true}})}
const m=$('#mani');m.setAttribute('aria-label',m.textContent);m.innerHTML=m.textContent.split(' ').map(w=>`<span class="w" aria-hidden="true">${w}</span>`).join(' ');
gsap.to('#mani .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:m,start:'top 82%',end:'bottom 45%',scrub:true}});
if(!suave)$$('.terra img,.sushi-f img,.sexta img').forEach(i=>{i.parentElement.style.overflow='hidden';gsap.fromTo(i,{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:i,start:'top bottom',end:'bottom 30%',scrub:true}})});
const mm=gsap.matchMedia();mm.add('(min-width:900px) and (min-height:620px)',()=>{const d=$('#drv'),s=$('#stg'),fl=$('#fila');s.classList.add('fix');fl.classList.add('fix');
 const dist=()=>Math.max(0,fl.offsetWidth-innerWidth),alt=()=>{d.style.height=s.offsetHeight+dist()+'px'};alt();ScrollTrigger.addEventListener('refreshInit',alt);
 const tw=gsap.to(fl,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:d,start:'top top',end:()=>'+='+dist(),scrub:true,invalidateOnRefresh:true}});
 return()=>{ScrollTrigger.removeEventListener('refreshInit',alt);tw.kill();d.style.height='';s.classList.remove('fix');fl.classList.remove('fix');gsap.set(fl,{clearProps:'all'})}});
addEventListener('load',()=>ScrollTrigger.refresh());
})();
