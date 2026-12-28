(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,larga=matchMedia('(min-width:901px)');
const P={inteiro:695,metade:375,dose:225,cru:595,molho:65,asa:195,batata:95},NM={yummy:'Yummy',chimi:'Chimichurri',sweet:'Sweet Chilli'},PT=[[0,'Cru, temperado'],[45,'Dourado'],[72,'Torrado'],[100,'Bem torradinho']];
const mf=$('#mf'),palco=$('#palco'),fr=$('#fr'),rg=$('#ponto'),conta=$('#conta');
const E={g:45,tam:'inteiro',corte:'sem trinchar',molho:new Set,asa:new Set,modo:'de lado',batata:0,via:'entrega',mexeu:false};
let cena='tu',vG=0,alvo=45,cenaCopos=false;
const nome=g=>g<18?0:g<59?1:g<87?2:3,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function pinta(g){vG=g;palco.style.setProperty('--p',(.12+.88*g/100).toFixed(3));palco.style.setProperty('--cru',(1-sm(4,42,g)).toFixed(3));palco.style.setProperty('--tor',sm(48,100,g).toFixed(3));$('#etq').textContent=PT[nome(g)][1]}
let anda=0;function vai(g,ms=900){alvo=g;cancelAnimationFrame(anda);if(calmo){pinta(g);return}const a=vG,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms),e=1-(1-k)**3;pinta(a+(g-a)*e);if(k<1)anda=requestAnimationFrame(f)};anda=requestAnimationFrame(f)}
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
function mostra(){const cru=cena==='tu'?E.g<18:false,tam=cena==='tu'&&!cru?E.tam:'inteiro';fr.classList.toggle('met',tam==='metade');fr.classList.toggle('dos',tam==='dose');fr.classList.toggle('trin',cena==='tu'&&!cru&&E.corte==='trinchado');$$('.cp').forEach(c=>c.classList.toggle('on',cenaCopos||Object.keys(NM).some(k=>c.classList.contains(k)&&E.molho.has(k))))}
function faz(){const n=nome(E.g),cru=n===0;rg.setAttribute('aria-valuetext',PT[n][1]);$$('.pts button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 $('#fTam').hidden=$('#fCorte').hidden=cru;$('#aviso').hidden=!cru;$('#lado').hidden=!E.molho.size;$('#bat').textContent=E.batata;
 const total=(cru?P.cru:P[E.tam])+E.molho.size*P.molho+E.asa.size*P.asa+E.batata*P.batata,ml=[...E.molho].map(k=>NM[k]),as=[...E.asa].map(k=>NM[k]);
 const base=cru?'1 frango cru, temperado':(E.tam==='inteiro'?'1 frango inteiro':E.tam==='metade'?'Meio frango':'1 dose de frango')+', '+PT[n][1].toLowerCase()+(E.corte==='trinchado'?', trinchado':'');
 const ex=[...ml.map(m=>'molho '+m),...as.map(m=>'asinhas '+m)];if(E.batata)ex.push(E.batata+(E.batata>1?' batatas extra':' batata extra'));
 $('#cT').textContent=base+(ex.length?' + '+ex.join(', '):'');$('#cP').textContent=total.toLocaleString('pt-PT').replace(/\s/g,'.')+' MT';
 const L=['Olá Gostinho Caseiro! Quero pedir:','• '+base];if(ml.length)L.push('• Molho especial: '+lista(ml)+' ('+E.modo+')');if(as.length)L.push('• Asinhas: '+lista(as));if(E.batata)L.push('• Batata extra: '+E.batata);L.push('Total pelo menu: '+$('#cP').textContent);
 L.push(E.via==='entrega'?'É para entregar. Vou mandar a minha localização. Quanto fica a entrega?':'Vou buscar à Rua Faustino Vanombe.'+(cru?' Para quando fica pronto?':' A que horas fica pronto?'));
 $('#cA').href='https://wa.me/258873783504?text='+encodeURIComponent(L.join('\n'));
 $$('[data-add]').forEach(b=>{const [t,v]=b.dataset.add.split(':');b.setAttribute('aria-pressed',t==='molho'||t==='asa'?E[t].has(v):t==='batata'?E.batata>0:t==='cru'?cru:!cru&&E.tam===v)});mostra()}
function salto(){if(calmo)return;fr.classList.remove('vira');void fr.offsetWidth;fr.classList.add('vira')}
function poe(g,ms){E.g=g;rg.value=g;if(cena==='tu')vai(g,ms);faz()}
rg.addEventListener('input',()=>{E.g=+rg.value;cancelAnimationFrame(anda);pinta(E.g);faz()});
rg.addEventListener('change',()=>{const n=PT[nome(+rg.value)][0];poe(n,350);if(n)salto()});
rg.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();poe(PT[Math.max(0,Math.min(3,nome(E.g)+d))][0],450)});
$$('.pts button').forEach(b=>b.addEventListener('click',()=>poe(+b.dataset.v)));
const ck=(n,v,on)=>{const i=$(`#mf [name=${n}][value="${v}"]`);if(i)i.checked=on};
mf.addEventListener('change',e=>{const i=e.target;if(i.type==='checkbox'){i.checked?E[i.name].add(i.value):E[i.name].delete(i.value)}else if(i.type==='radio'){E[i.name]=i.value;if(i.name==='tam'||i.name==='corte')salto()}else return;faz()});
mf.addEventListener('submit',e=>e.preventDefault());$$('[data-st]').forEach(b=>b.addEventListener('click',()=>{E.batata=Math.max(0,Math.min(9,E.batata+ +b.dataset.st));faz()}));
$$('[data-add]').forEach(b=>b.addEventListener('click',()=>{const [t,v]=b.dataset.add.split(':');if(t==='molho'||t==='asa'){const on=!E[t].has(v);on?E[t].add(v):E[t].delete(v);ck(t,v,on)}else if(t==='batata')E.batata=E.batata?0:1;else if(t==='cru')poe(nome(E.g)?0:45);else{E.tam=v;ck('tam',v,true);if(E.g<18)poe(45)}faz();conta.animate&&!calmo&&$('#cP').animate([{transform:'scale(1)'},{transform:'scale(1.180)'},{transform:'scale(1)'}],{duration:320})}));
mf.reset();rg.value=45;pinta(calmo?45:0);faz();if(!calmo)setTimeout(()=>{if(cena==='tu'&&E.g===45)vai(45,2300)},450);

/* o frango acompanha a pagina (computador) */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||!larga.matches)return;const s=e.target;cena=s.dataset.g==='tu'?'tu':+s.dataset.g;cenaCopos='copos'in s.dataset;vai(cena==='tu'?E.g:cena===1?100:cena,1100);mostra()}),{rootMargin:'-48% 0px -48% 0px'});$$('[data-g]').forEach(s=>cio.observe(s));
larga.addEventListener('change',()=>{cena='tu';cenaCopos=false;vai(E.g,300);mostra()});

/* fumo e fagulhas */
(()=>{const c=$('#fumo'),x=c.getContext('2d');if(calmo||!x)return;let w,h,ps=[],ult=0,vis=true,on=false;const med=()=>{w=c.width=Math.round(c.clientWidth*.5);h=c.height=Math.round(c.clientHeight*.5)};med();new ResizeObserver(med).observe(c);
const nv=document.createElement('canvas');nv.width=nv.height=64;const n=nv.getContext('2d'),gr=n.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(235,225,215,.55)');gr.addColorStop(1,'rgba(235,225,215,0)');n.fillStyle=gr;n.fillRect(0,0,64,64);
const f=t=>{if(!vis||document.hidden){on=false;return}requestAnimationFrame(f);if(t-ult<33)return;const d=Math.min(60,t-ult)/33;ult=t;x.clearRect(0,0,w,h);const q=vG/100;if(ps.length<34&&Math.random()<.16+q*.5)ps.push(Math.random()<.62?{f:0,x:w*(.25+Math.random()*.5),y:h*(.42+Math.random()*.25),r:w*(.035+Math.random()*.05),v:.45+Math.random()*.6,a:0,l:1}:{f:1,x:Math.random()*w,y:h*(.8+Math.random()*.2),r:.7+Math.random()*1.100,v:1+Math.random()*1.800,a:0,l:1});
ps=ps.filter(p=>{p.l-=(p.f?.011:.0085)*d;p.y-=p.v*d;p.x+=Math.sin(p.y*.045+p.r)*.5*d;if(p.l<=0)return false;if(p.f){x.globalAlpha=p.l*(.35+q*.65);x.fillStyle=p.l>.5?'#ffd27a':'#ff7a22';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}else{p.r+=w*.0013*d;x.globalAlpha=Math.sin(p.l*Math.PI)*(.05+q*.27);x.drawImage(nv,p.x-p.r,p.y-p.r,p.r*2,p.r*2)}return true});x.globalAlpha=1};
const liga=()=>{if(!on){on=true;requestAnimationFrame(f)}};new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)liga()}).observe(c);document.addEventListener('visibilitychange',liga);
/* no telemovel o palco fica por baixo das seccoes: parar quando ja nao se ve */
addEventListener('scroll',()=>{if(larga.matches){if(!vis){vis=true;liga()}return}const v=$('#pedir').getBoundingClientRect().bottom>0;if(v!==vis){vis=v;if(v)liga()}},{passive:true})})();

/* cabecalho, conta, horario */
const hd=$('#hd');let uy=0;const rol=()=>{const y=scrollY;hd.classList.toggle('f',y>40&&larga.matches);if(Math.abs(y-uy)>8){hd.classList.toggle('s',y>uy&&y>260);uy=y}};addEventListener('scroll',rol,{passive:true});rol();hd.addEventListener('focusin',()=>hd.classList.remove('s'));
new IntersectionObserver(e=>conta.classList.toggle('fora',e[0].isIntersecting),{rootMargin:'0px 0px -80px 0px'}).observe($('#ft'));
const ag=new Date(Date.now()+72e5),mi=ag.getUTCHours()*60+ag.getUTCMinutes(),ab=$('#ab');ab.hidden=false;ab.textContent=mi>=660&&mi<1290?'Estamos abertos agora':mi<660?'Abrimos hoje às 11:00':'Abrimos amanhã às 11:00';

if(!calmo&&'IntersectionObserver'in window){const al=$$('.tx,.gr h2,.gr p,.bd-t,.cs>*,.mn,.on-g>div,.fq,section>h2');al.forEach(e=>e.classList.add('rv'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});al.forEach(e=>io.observe(e))}
if(window.gsap&&window.ScrollTrigger&&!calmo){gsap.registerPlugin(ScrollTrigger);const pl=(s,a,b,t)=>$(s)&&gsap.fromTo(s,a,{...b,ease:'none',scrollTrigger:{trigger:t||s,start:'top bottom',end:'bottom top',scrub:true}});pl('.tp-f img',{yPercent:0},{yPercent:-13},'.tp-f');pl('.gr-g',{y:60},{y:-60},'.gr');$$('.bd-f img').forEach(i=>gsap.fromTo(i,{scale:1.180},{scale:1,ease:'none',scrollTrigger:{trigger:i,start:'top bottom',end:'bottom top',scrub:true}}));gsap.from('.ft-c>img',{rotation:-24,scale:.6,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:true}});addEventListener('load',()=>ScrollTrigger.refresh())}
})();
