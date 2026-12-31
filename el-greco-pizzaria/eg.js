(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,C=window.Casa,lim=(a,b,x)=>Math.max(a,Math.min(b,x)),raiz=document.documentElement;
const letras=new Promise(r=>{const l=$('#letras');if(!l||l.media==='all')return r();l.addEventListener('load',r);setTimeout(r,2600)}).then(()=>document.fonts.ready);
/* aberto agora? segunda fecha; terça a sexta abre às 14:00, fim-de-semana às 11:00 */
const HR=[660,-1,840,840,840,840,660],DS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],hh=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const estado=()=>{const d=new Date(Date.now()+72e5),s=d.getUTCDay(),m=d.getUTCHours()*60+d.getUTCMinutes(),a=HR[s];if(a>=0&&m>=a&&m<1260)return['Forno aceso até às 21:00.',1];if(a>=0&&m<a)return['Abrimos hoje às '+hh(a)+'.',0];let k=1;while(HR[(s+k)%7]<0)k++;return[`${a<0?'À segunda descansamos.':'Já fechámos.'} Voltamos ${k===1?'amanhã':DS[(s+k)%7]}, às ${hh(HR[(s+k)%7])}.`,0]};
const diz=()=>{const e=estado();$('#est').textContent=e[0];$('#est2').textContent=e[0]};diz();setInterval(diz,6e4);
const ZR=[[0,.3,'crua'],[.3,.48,'clarinha'],[.48,.68,'no ponto'],[.68,.84,'bem passada'],[.84,1.01,'queimada']];
/* a encomenda */
const RC=Rec({ola:'Olá El Greco!',depois:'.fo',zona:'.ca,.la,.prt',espera:1200,aviso:()=>{const e=estado();return e[1]?'':e[0]+' O teu pedido fica guardado.'},mudou:p=>{raiz.classList.toggle('tem',p.length>0);$$('[data-p]').forEach(b=>{const n=p.filter(x=>x.k===b.dataset.p).reduce((a,x)=>a+x.q,0);n?b.dataset.n=n:delete b.dataset.n})}});
/* na lista: calzone e ponto escolhem-se uma vez e valem para todas */
const esc={f:'',p:'no ponto'},veste=()=>{const v=(esc.f?esc.f+', ':'')+esc.p;$$('.nomes [data-p]').forEach(b=>b.dataset.v=v)};$$('.op input').forEach(i=>i.addEventListener('change',()=>{esc[i.name==='fo'?'f':'p']=i.value;veste()}));veste();
/* ---------- o forno ---------- */
const fo=$('#topo'),pal=$('#pal'),jg=$('#jg'),caps=$$('.cp'),ab=$('.capa');const forca=location.search.includes('gl'),pode=!calmo&&(forca||!(navigator.connection&&navigator.connection.saveData)&&(navigator.deviceMemory||4)>2&&(navigator.hardwareConcurrency||4)>2),junta=s=>new Promise((o,r)=>{const e=document.createElement('script');e.src=s;e.onload=o;e.onerror=r;document.head.append(e)});
let G=null,act=-2,jogo=false;const semGL=()=>{G=null;raiz.classList.add('sem');raiz.classList.remove('gl')};
const CP=[[.17,.31],[.36,.47],[.48,.6],[.78,.86],[.89,1.01]];
const olha=()=>{if(!G)return;const h=pal.clientHeight,t=fo.offsetHeight-h,s=lim(0,1,-fo.getBoundingClientRect().top/t),p=lim(0,1,s/.84);if(s>.92&&!jogo){jogo=true;pal.classList.add('jj');jg.inert=false;G.jogo(true,K);estadoJ('a')}else if(s<.88&&jogo){jogo=false;pal.classList.remove('jj');jg.inert=true;para();G.jogo(false)}if(!jogo)G.hist(p);
 const o=1-lim(0,1,p/.09);ab.style.opacity=o;ab.style.visibility=o<.02?'hidden':'';ab.style.transform=`translateY(${-(1-o)*60}px)`;const n=jogo?-1:CP.findIndex(([a,b])=>p>=a&&p<b);if(n!==act){act=n;caps.forEach((c,i)=>{c.classList.toggle('on',i===n);c.inert=i!==n})}};
/* o jogo: escolhe, põe, mete no forno, tira no ponto */
let K='atum',fase='a',v=0,crono=0,ult=0,top={};const NT={azeitona:'azeitona',cebola:'cebola',atum:'atum',camarao:'camarão',pimento:'pimento'},ag=$('#agu'),zn=()=>ZR.find(z=>v<z[1])[2];
const estadoJ=f=>{fase=f;jg.dataset.f=f;jg.dataset.k=K;$$('#jg [data-em]').forEach(e=>{const s=e.dataset.em.includes(f);e.hidden=!s});$('#jIng').hidden=!(f==='a'&&K==='minha')};
const juntaT=()=>{const l=Object.keys(top).filter(k=>top[k]).map(k=>NT[k]);return l.length?'com '+(l.length>1?l.slice(0,-1).join(', ')+' e '+l[l.length-1]:l[0]):'só com queijo e tomate'};
const escolhe=k=>{K=k;top={};$$('#jIng button').forEach(b=>{b.setAttribute('aria-pressed',false)});$$('#jPz button').forEach(b=>b.setAttribute('aria-pressed',b.value===k));G&&G.escolhe(k);v=0;agu();estadoJ('a')};
const agu=()=>{ag.style.left=v*100+'%';$('#jZ').textContent=zn();jg.dataset.z=ZR.findIndex(z=>v<z[1])};
const coze=()=>{if(!G)return;G.coze(v<.68?Math.min(.8,v/.6*.74):.8,v<.66?0:v<.84?(v-.66)/.18*.13:.13+(v-.84)/.16*.87)};
const para=()=>{cancelAnimationFrame(crono);crono=0;ult=0};
const anda=t=>{if(!ult)ult=t;const d=Math.min(60,t-ult)/1000;ult=t;v=Math.min(1,v+d/9.5*(.8+v*.55));agu();coze();if(v>=1){tiraF();return}crono=requestAnimationFrame(anda)};
let ocup=false;const mete=async()=>{if(ocup||!G)return;ocup=true;estadoJ('b');$('#jTira').disabled=true;await G.entra();ocup=false;if(!jogo)return;$('#jTira').disabled=false;$('#jTira').focus({preventScroll:true});para();crono=requestAnimationFrame(anda)};
const FR={crua:['Ainda está crua.','Mais um bocadinho.'],clarinha:['Clarinha.','Macia, com a borda ainda loura.'],'no ponto':['No ponto.','Borda tostada, queijo a esticar.'],'bem passada':['Bem passada.','Estaladiça até ao meio.'],queimada:['Queimou.','Esta não sai do balcão. Faz outra.']};
const tiraF=async()=>{if(ocup||!G)return;ocup=true;para();const z=zn();$('#jTira').disabled=true;if(navigator.vibrate)try{navigator.vibrate(z==='no ponto'?[14,40,14]:14)}catch(e){}await G.sai();ocup=false;if(!jogo)return;$('#jR').textContent=FR[z][0];$('#jRt').textContent=FR[z][1];estadoJ(z==='crua'?'d':z==='queimada'?'q':'c');const b=$('#jg [data-em]:not([hidden]) .btn')||$('#jg .btn:not([hidden])');b&&b.focus({preventScroll:true})};
$('#jPz').addEventListener('click',e=>{const b=e.target.closest('button');b&&!ocup&&escolhe(b.value)});
$('#jIng').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||ocup)return;const on=!top[b.value];top[b.value]=on;b.setAttribute('aria-pressed',on);on?G.caem(b.value):G.tira(b.value)});
$('#jMete').addEventListener('click',mete);$('#jTira').addEventListener('click',tiraF);$$('.jVolta').forEach(b=>b.addEventListener('click',()=>{v=0;escolhe(K)}));$('#jMais').addEventListener('click',mete);
$('#jCaixa').addEventListener('click',e=>{if(fase!=='c')return;const z=zn();RC.poe(K==='minha'?'minha':'p-'+K,$('#jR'),K==='minha'?juntaT()+', '+z:z);$('#jR').textContent='Está na caixa.';$('#jRt').textContent='Fazes outra ou vais ver a carta?';estadoJ('e')});
const arranca=async()=>{await junta('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');await junta('forno3d.js?v='+C.cf.v);const a='assets/',g=await Forno3D($('#cvF'),{forca,logo:a+'logo-n.webp',pizzas:{atum:[a+'atum-crua.webp',a+'atum-assada.webp'],camarao:[a+'queijo-cru.webp',a+'camarao-assada.webp'],minha:[a+'queijo-cru.webp',a+'camarao-assada.webp']}});if(!g)throw 0;G=g;raiz.classList.add('gl');jg.inert=true;G.antes(olha);G.caiu(semGL);if(location.search.includes('medir')||forca){window.__g=g;window.__j={p:x=>{v=x;agu();coze()},get v(){return v},get f(){return fase},tiraF}}G.mede();G.arranca();addEventListener('resize',()=>G&&G.mede());addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&G)G.olha(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)})};
$$('.irJ').forEach(b=>b.addEventListener('click',e=>{if(!G)return;e.preventDefault();scrollTo({top:fo.offsetTop+(fo.offsetHeight-pal.clientHeight)*.97,behavior:'smooth'})}));
if(!pode)semGL();
/* abertura */
const pre=$('#pre');if(calmo)pre.hidden=true;else{const ini=performance.now(),max=pode?5200:1500;let f=0;const ok=()=>f++;letras.then(ok);(pode?arranca().catch(semGL):Promise.resolve()).then(ok);const ve=()=>{const t=performance.now()-ini;if((f<2||t<1100)&&t<max)return setTimeout(ve,80);pre.classList.add('fim');raiz.classList.add('ent');setTimeout(()=>pre.style.display='none',600)};ve()}
if(!calmo){const al=$$('.ca h2,.la-t,.prt h2,.ar,.an-t,.ond-t');al.forEach(e=>e.classList.add('rv'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vto');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rv','vto'),950)}}),{rootMargin:'0px 0px -6% 0px'});al.forEach(e=>io.observe(e))}
if(window.gsap&&window.ScrollTrigger&&!calmo){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.lar').forEach(i=>gsap.fromTo(i,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom center',scrub:true}}));gsap.fromTo('.ca-p',{rotation:-50},{rotation:70,ease:'none',scrollTrigger:{trigger:'.ca',start:'top bottom',end:'bottom top',scrub:true}});addEventListener('load',()=>ScrollTrigger.refresh())}
})();
