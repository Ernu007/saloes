(()=>{const D=window.LS,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),60));setTimeout(()=>hero.classList.add('on'),2500);
const N=D.s.length,sel=new Set(),rot=document.getElementById('rot'),vimg=document.getElementById('vimg'),dl=document.getElementById('dl'),dd=document.getElementById('dd'),go=document.getElementById('go');let turn=0,pi={};
function show(i){const s=D.s[i];pi[i]=(pi[i]||0)%s.ph.length;const p=s.ph[pi[i]++];vimg.classList.add('fade');setTimeout(()=>{vimg.src='assets/'+p;vimg.alt=s.t+' no Lia Spa';vimg.classList.remove('fade')},220);
 document.getElementById('vk').textContent=s.n;document.getElementById('vh').textContent=s.t;document.getElementById('vd').textContent=s.d;
 const target=-((i+.5)/N)*360;let d=((target-turn)%360+540)%360-180;turn+=d;rot.style.transform='rotate('+turn+'deg)';
 rot.querySelectorAll('text').forEach(t=>t.setAttribute('transform','rotate('+(-turn)+' '+t.getAttribute('x')+' '+t.getAttribute('y')+')'));
 document.querySelectorAll('.sg').forEach(g=>g.classList.toggle('cur',+g.dataset.i===i))}
function upd(){const xs=[...sel].sort();document.getElementById('cnt').textContent=xs.length+(xs.length===1?' escolha':' escolhas');dl.innerHTML='';
 if(!xs.length)dl.innerHTML='<li class="em">Toca na roda para escolher.</li>';xs.forEach(i=>{const li=document.createElement('li');li.innerHTML='<b></b>';li.firstChild.textContent=D.s[i].n;li.append(D.s[i].t);dl.append(li)});
 let m='Olá Lia Spa! Vi o vosso site e quero marcar o meu SPA day';if(xs.length)m+=': '+xs.map(i=>D.s[i].t).join(', ');if(dd.value)m+='. Dia preferido: '+dd.value;m+='. Têm disponibilidade?';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
function tog(g){const i=+g.dataset.i,on=!sel.has(i);on?sel.add(i):sel.delete(i);g.setAttribute('aria-checked',on?'true':'false');show(i);upd()}
document.querySelectorAll('.sg').forEach(g=>{g.addEventListener('click',()=>tog(g));g.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();tog(g)}})});dd.addEventListener('change',upd);upd();show(0);
const H=document.getElementById('hrs'),DAYS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],n=new Date(Date.now()+new Date().getTimezoneOffset()*60000+7200000),td=n.getDay(),hh=n.getHours();
[1,2,3,4,5,6,0].forEach(d=>{const x=document.createElement('div');const cl=d===0;x.className=(cl?'cl ':'')+(d===td?'td':'');const op=d===td&&!cl&&hh>=9&&hh<19;
 x.innerHTML='<b></b><small></small>';x.firstChild.textContent=DAYS[d];x.lastChild.textContent=cl?'Sem horário publicado':(d===td?(op?'Aberto agora':'09h às 19h'):'09h às 19h');H.append(x)});
})();
