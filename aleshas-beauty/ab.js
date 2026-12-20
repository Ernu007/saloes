(()=>{const D=window.AB,dd=document.getElementById('dd'),hh=document.getElementById('hh'),fe=document.getElementById('fe'),ok=document.getElementById('ok'),go=document.getElementById('go'),st=document.getElementById('st');
const H=(d,f)=>d===0&&!f?null:(d===6||f?[510,990]:[510,1080]),fm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const pad=n=>String(n).padStart(2,'0'),now=new Date();dd.value=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());dd.min=dd.value;
const N=now.getHours()*60+now.getMinutes(),h0=H(now.getDay(),false);if(h0&&N>=h0[0]&&N<h0[1]){st.textContent='Aberto agora, até às '+fm(h0[1]);st.classList.add('op')}else{st.textContent='Fechado agora. Marque para mais tarde';st.classList.add('cl')}
let sel=new Set();const DN=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function chk(){const d=new Date(dd.value+'T12:00'),[a,b]=hh.value.split(':').map(Number),m=a*60+b,h=H(d.getDay(),fe.checked);
if(isNaN(d)){ok.textContent=' ';return false}if(!h){ok.textContent='O nosso horário não inclui o domingo. Escolha outro dia.';ok.className='ok n';return false}
if(m<h[0]||m>=h[1]){ok.textContent='Nesse dia abrimos das '+fm(h[0])+' às '+fm(h[1])+'. Escolha uma hora dentro do horário.';ok.className='ok n';return false}
ok.textContent='Perfeito: '+DN[d.getDay()]+' às '+hh.value+', estamos abertos.';ok.className='ok y';return true}
[dd,hh,fe].forEach(x=>x.addEventListener('input',chk));chk();
function show(n){[1,2,3].forEach(i=>{document.getElementById('a'+i).hidden=i!==n;document.querySelector('.act li[data-a="'+i+'"]').classList.toggle('on',i===n)});if(n===3)res()}
document.querySelectorAll('[data-to]').forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.to;if(n>1&&!chk()){show(1);return}if(n===3&&!sel.size){sel.add(0);mark()}show(n);document.getElementById('visita').scrollIntoView({behavior:'smooth'})}));
function mark(){document.querySelectorAll('.sv').forEach(b=>b.setAttribute('aria-pressed',sel.has(+b.dataset.i)))}
document.querySelectorAll('.sv').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);mark()}));
function res(){const L=[...sel].sort((a,b)=>a-b).map(i=>D.s[i]),f=L[0];document.getElementById('ri').src='assets/'+f.f;document.getElementById('rt').textContent=f.t;
const d=new Date(dd.value+'T12:00'),q=DN[d.getDay()]+', '+d.toLocaleDateString('pt-PT',{day:'numeric',month:'long'})+' às '+hh.value,ns=L.map(s=>s.n.toLowerCase()).join(', ');
document.getElementById('rs').textContent=L.map(s=>s.n).join(' + ')+' · '+q;go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent("Olá Alesha's! Vi o vosso site e quero marcar: "+ns+", para "+q+(fe.checked?' (feriado)':'')+'. Têm disponibilidade?')}
const cmp=document.getElementById('cmp'),rg=document.getElementById('rg');rg.addEventListener('input',()=>cmp.style.setProperty('--x',rg.value+'%'));})();
