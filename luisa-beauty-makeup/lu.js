(()=>{const D=window.LU,hr=document.getElementById('hr'),hv=document.getElementById('hv'),dt=document.getElementById('dt'),res=document.getElementById('res'),go=document.getElementById('go'),arc=document.getElementById('arc'),dot=document.getElementById('dot'),sm=document.getElementById('sm');let oc=0;
const C=2*Math.PI*140,pad=n=>String(n).padStart(2,'0'),M=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const t=new Date();dt.min=t.toISOString().slice(0,10);
function upd(){const h=+hr.value;hv.textContent=pad(h)+':00';const a=h/24*2*Math.PI;dot.setAttribute('cx',200+140*Math.sin(a));dot.setAttribute('cy',204-140*Math.cos(a));
arc.setAttribute('transform','rotate('+(h*15-90)+' 200 204)');arc.style.strokeDasharray='0 '+C;requestAnimationFrame(()=>requestAnimationFrame(()=>arc.style.strokeDasharray=(C-1)+' '+C));
sm.textContent='das '+pad(h)+':00 às '+pad(h)+':00 do dia seguinte';let d='';if(dt.value){const x=new Date(dt.value+'T12:00');d=' no dia '+x.getDate()+' de '+M[x.getMonth()]}
res.innerHTML='<b>'+D.o[oc]+'</b>'+d+', maquilhagem às '+pad(h)+':00. A Luisa promete +24H: ainda estás pronta às '+pad(h)+':00 do dia seguinte.';
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Luisa! Vi o vosso site. Quero marcar maquilhagem de '+D.o[oc]+d+', às '+pad(h)+':00. Tens disponibilidade?')}
const T=[...document.querySelectorAll('.ot:not(.o2)')],T2=[...document.querySelectorAll('.o2')],P=[...document.querySelectorAll('.pane')];
T.forEach((b,k)=>b.addEventListener('click',()=>{oc=k;T.forEach((x,j)=>x.setAttribute('aria-pressed',j===k));upd()}));
T2.forEach((b,k)=>b.addEventListener('click',()=>{T2.forEach((x,j)=>x.setAttribute('aria-pressed',j===k));P.forEach((p,j)=>p.hidden=j!==k)}));
hr.addEventListener('input',upd);dt.addEventListener('change',upd);upd();})();
