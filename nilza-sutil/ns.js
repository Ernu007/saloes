(()=>{const D=window.NS,cal=document.getElementById('cal'),cd=document.getElementById('cd'),pk=document.getElementById('pk'),go=document.getElementById('go'),svb=[...document.querySelectorAll('.svs button')];
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],DS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function st(d){const k=ymd(d);if(k==='2026-12-25'||k==='2026-12-26')return['x','Encerrado'];if(k==='2026-12-31')return['h','08:30 às 12:00'];
 if(k>='2027-01-01'&&k<='2027-01-10')return['f','Férias'];if(k==='2027-01-11')return['re','Reabre'];if(d.getDay()===0)return['n','Sem horário'];return['o','08:30 às 19:00']}
const today=new Date();today.setHours(12,0,0,0);let start=new Date('2026-12-20T12:00:00');if(today>start)start=today;const end=new Date('2027-01-11T12:00:00');
let sel=null,sv=0;['seg','ter','qua','qui','sex','sáb','dom'].forEach(w=>{const s=document.createElement('span');s.className='wd';s.textContent=w;cal.appendChild(s)});
for(let i=0;i<(start.getDay()+6)%7;i++)cal.appendChild(document.createElement('span'));
let n=0;const now=ymd(today);
for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){const [c,t]=st(d),b=document.createElement('button'),dd=new Date(d);b.className=c+(ymd(d)===now?' td':'');b.innerHTML=d.getDate()+'<small>'+t+'</small>';
 const ok=c==='o'||c==='h'||c==='re';b.disabled=!ok;b.setAttribute('aria-label',d.getDate()+' de '+MES[d.getMonth()]+': '+t);
 if(ok&&ymd(d)<'2027-01-01')n++;if(ok)b.addEventListener('click',()=>{sel={d:dd,t,b};cal.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');upd()});cal.appendChild(b)}
cd.textContent=n;
function upd(){if(!sel){go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Nilza! Vi o teu site e quero marcar '+D.s[sv].toLowerCase()+' antes das festas. Que dias tens?');return}
 const d=sel.d,txt=DS[d.getDay()]+', '+d.getDate()+' de '+MES[d.getMonth()];pk.innerHTML='<b>'+D.s[sv]+'</b> para '+txt+' ('+sel.t+').';
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Nilza! Vi o teu site e quero marcar '+D.s[sv].toLowerCase()+' para '+txt+'. Que horas tens livre?')}
svb.forEach((b,i)=>b.addEventListener('click',()=>{sv=i;svb.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});upd()}));upd();})();
