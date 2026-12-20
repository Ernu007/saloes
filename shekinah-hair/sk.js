(()=>{const P=window.SK.phone,pp=[...document.querySelectorAll('.pp')],days=[...document.querySelectorAll('.days button')],sm=document.getElementById('sm'),go=document.getElementById('go');
const DN=['segunda','terça','quarta','quinta','sexta','sábado','domingo'];let d=(new Date().getDay()+6)%7;
function upd(){days.forEach((b,i)=>{b.classList.toggle('on',i===d);b.setAttribute('aria-pressed',i===d)});
 const L=pp.filter(p=>p.querySelector('input').checked).map(p=>{let s=p.querySelector('select').value;if(s==='Pestanas fio a fio')s+=' ('+(d<4?400:500)+' MT)';return p.querySelector('b').textContent+': '+s});
 const m=L.length?'Olá Shekinah! Vi o vosso site e quero reservar para '+DN[d]+'.\n'+L.join('\n')+'\nQue horas têm vaga?':'Olá Shekinah! Vi o vosso site e quero fazer uma reserva.';
 sm.textContent=m;go.href='https://wa.me/258'+P+'?text='+encodeURIComponent(m)}
days.forEach((b,i)=>b.addEventListener('click',()=>{d=i;upd()}));pp.forEach(p=>{p.querySelector('input').addEventListener('change',upd);p.querySelector('select').addEventListener('change',upd)});upd();})();
