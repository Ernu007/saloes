(()=>{const G=window.GN;
const tz='Africa/Maputo';
const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:tz,weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m:+p.hour*60+ +p.minute,t:p.hour+':'+p.minute}};
const H=d=>d===0?null:d===6?[540,1080]:[540,1260];
const f=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const DN=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function nextOpen(n){for(let k=1;k<8;k++){const d=(n.d+k)%7;if(H(d))return{k,d}}}
function tick(){const n=now(),h=H(n.d),live=document.getElementById('live'),st=document.getElementById('cstate'),left=document.getElementById('cleft'),bar=document.getElementById('cbar'),end=document.getElementById('endmsg');
 document.getElementById('ctime').textContent=n.t;
 if(h&&n.m>=h[0]&&n.m<h[1]){const r=h[1]-n.m;st.textContent='Aberto agora, fecha às '+f(h[1]);left.textContent='Faltam '+Math.floor(r/60)+'h '+(r%60)+'min. Ainda dá tempo.';bar.style.width=((n.m-h[0])/(h[1]-h[0])*100)+'%';live.className='live on';live.querySelector('span').textContent='Aberto agora até às '+f(h[1]);end.textContent='Sim. Estamos abertos até às '+f(h[1])+'. Aparece.'}
 else{const o=h&&n.m<h[0]?{k:0,d:n.d}:nextOpen(n);const when=o.k===0?'hoje':o.k===1?'amanhã':DN[o.d];st.textContent='Fechado agora';left.textContent='Abrimos '+when+' às 09:00.';bar.style.width='0';live.className='live off';live.querySelector('span').textContent='Fechado. Abrimos '+when+' às 09:00';end.textContent='Hoje já fechámos. Abrimos '+when+' às 09:00.'}
 return n}
const n0=tick();setInterval(tick,30000);
// passo 2: horas possíveis
const sel=document.getElementById('hour'),dayl=document.getElementById('dayl'),hn=document.getElementById('hnote');
(function(){let d=n0.d,h=H(d),start;if(h&&n0.m<h[1]-60){start=Math.max(h[0],Math.ceil((n0.m+20)/30)*30);dayl.textContent='Hoje'}else{const o=nextOpen(n0);d=o.d;h=H(d);start=h[0];dayl.textContent=o.k===1?'Amanhã':'Na '+DN[d]}
 for(let m=start;m<=h[1]-60;m+=30){const op=document.createElement('option');op.value=f(m);op.textContent=f(m);sel.appendChild(op)}
 hn.textContent='Horário desse dia: '+f(h[0])+' às '+f(h[1])+'. Última chegada sugerida uma hora antes de fechar.'})();
// passo 1
let pick=null;const pr=document.getElementById('print');
document.querySelectorAll('.lk').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.lk').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');pick=+b.dataset.i;pr.disabled=false;pr.nextElementSibling.textContent='Pronto. Carrega para imprimir.'}));
document.querySelectorAll('.lk').forEach(b=>b.setAttribute('aria-pressed','false'));
// passo 3: imprimir a senha
pr.addEventListener('click',()=>{if(pick===null)return;const t=document.getElementById('ticket'),p=G.photos[pick],n=now();
 t.classList.remove('out');void t.offsetWidth;
 const num='GN '+String((n.m*7+pick*13)%1000).padStart(3,'0');
 document.getElementById('tnum').textContent=num;const im=document.getElementById('timg');im.src=p.s;im.alt='Look escolhido, publicado a '+p.d;
 document.getElementById('tlook').textContent='publicado a '+p.d;document.getElementById('thour').textContent=dayl.textContent+', '+sel.value;
 const msg='Olá Glamour Natural! Tirei a senha '+num+' no vosso site. Vou passar '+dayl.textContent.toLowerCase()+' por volta das '+sel.value+' para fazer este look (a vossa foto de '+p.d+'). Quanto fica?';
 document.getElementById('tsend').href='https://wa.me/258'+G.phone+'?text='+encodeURIComponent(msg);
 requestAnimationFrame(()=>t.classList.add('out'));
 if(innerWidth<900)setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'center'}),300)});
// mural: revelar + lightbox
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.wl').forEach(w=>io.observe(w));
const lb=document.getElementById('lb');
document.querySelectorAll('.wl button').forEach(b=>b.addEventListener('click',()=>{document.getElementById('lbi').src=b.dataset.src;document.getElementById('lbi').alt='Trabalho do Glamour Natural de '+b.dataset.d;document.getElementById('lbd').textContent='Publicado a '+b.dataset.d;
 document.getElementById('lbw').href='https://wa.me/258'+G.phone+'?text='+encodeURIComponent('Olá Glamour Natural! Quero este look da vossa foto de '+b.dataset.d+'. Quanto fica?');lb.showModal()}));
document.getElementById('lbx').addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
})();
