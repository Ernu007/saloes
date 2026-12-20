(()=>{const D=window.EL,wk=document.getElementById('wk'),st=document.getElementById('st'),go=document.getElementById('go'),pv=document.getElementById('pv'),pvc=document.getElementById('pvc'),ch=[...document.querySelectorAll('.ch input')];
const N=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],M=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const t=new Date();t.setHours(12,0,0,0);const days=[];for(let k=1;k<=7;k++){const d=new Date(t);d.setDate(t.getDate()+k);days.push(d)}
let sel=days.findIndex(d=>d.getDay()===3);
days.forEach((d,k)=>{const b=document.createElement('button');b.type='button';b.className='dy'+(d.getDay()===3?' wed':'');b.innerHTML=N[d.getDay()].slice(0,3)+'<b>'+d.getDate()+'</b>'+M[d.getMonth()].slice(0,3);b.setAttribute('aria-label',N[d.getDay()]+', '+d.getDate()+' de '+M[d.getMonth()]+(d.getDay()===3?', 25% de desconto':''));b.addEventListener('click',()=>{sel=k;upd()});wk.appendChild(b)});
function upd(){const d=days[sel],w=d.getDay()===3,ds=N[d.getDay()].toLowerCase()+', '+d.getDate()+' de '+M[d.getMonth()];[...wk.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===sel));
st.innerHTML=w?'<b>'+ds+'.</b> Quarta Elegance: 25% em todos os serviços.':'<b>'+ds+'.</b> Marcação normal. A próxima quarta tem 25% de desconto.';
const s=ch.filter(c=>c.checked);if(s.length){const l=s[s.length-1];pv.src='assets/'+l.dataset.f;pvc.textContent=l.value}
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Salão Elegance! Vi o vosso site e quero marcar para '+ds+(s.length?': '+s.map(c=>c.value).join(', '):'')+'.'+(w?' Vi que às quartas há 25% de desconto, ainda está válido?':' Que horários têm?'))}
ch.forEach(c=>c.addEventListener('change',upd));upd();})();
