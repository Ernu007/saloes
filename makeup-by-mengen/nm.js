(()=>{const ph=window.NM.phone,date=document.getElementById('date'),days=document.getElementById('days');let ev='Casamento';
const t0=new Date();t0.setHours(0,0,0,0);const iso=d=>d.toISOString().slice(0,10);date.min=iso(new Date(t0.getTime()+864e5));
const fmt=d=>d.toLocaleDateString('pt-PT',{day:'numeric',month:'long',year:'numeric'});
function upd(){const v=date.value;let n=null,txt;if(v){const d=new Date(v+'T00:00:00');n=Math.round((d-t0)/864e5)}
 const cl=document.getElementById('cl'),msg=document.getElementById('msg');
 if(n===null||n<1){days.textContent='00';cl.textContent='Escolhe a data ao lado';msg.textContent='As datas de Dezembro e das festas enchem depressa. Reserva com tempo.'}
 else{days.textContent=String(n).padStart(2,'0');days.classList.remove('tick');void days.offsetWidth;days.classList.add('tick');
  document.getElementById('dl').textContent=n===1?'dia':'dias';cl.textContent=ev+' a '+fmt(new Date(v+'T00:00:00'));
  msg.textContent=n<=7?'Falta muito pouco. Manda mensagem hoje para garantir a tua hora.':n<=30?'Ainda dás tempo, mas as boas datas voam. Reserva já.':'Tens tempo para planear com calma. Reserva e combina o look.'}
 const ART={'Casamento':'O meu casamento','Formatura':'A minha formatura','Aniversário':'O meu aniversário','Sessão fotográfica':'A minha sessão fotográfica','Outro evento':'O meu evento'};const m=v&&n>0?'Olá Nini! '+ART[ev]+' é a '+fmt(new Date(v+'T00:00:00'))+' (faltam '+n+' dias). Quero reservar a maquilhagem. Tens disponibilidade?':'Olá Nini! Vi o teu site e quero marcar uma maquilhagem.';
 document.getElementById('send').href='https://wa.me/258'+ph+'?text='+encodeURIComponent(m)}
date.addEventListener('input',upd);
document.querySelectorAll('.ev button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.ev button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');ev=b.textContent;upd()}));
upd();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});document.querySelectorAll('.mas figure').forEach(f=>io.observe(f));
})();
