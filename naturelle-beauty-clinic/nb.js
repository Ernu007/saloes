(()=>{const D=window.NB,q=document.getElementById('q'),sum=document.getElementById('sum'),go=document.getElementById('go');let z=null,s=null;
function upd(){document.querySelectorAll('.z').forEach(p=>p.classList.toggle('on',p.dataset.z===z));document.querySelectorAll('.zb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===z));
document.querySelectorAll('.sb').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===s));document.querySelectorAll('.pst img').forEach(i=>i.classList.toggle('on',+i.dataset.s===s));
if(s!==null)q.textContent='"'+D.s[s].q+'"';const parts=[];if(z)parts.push('Zona: '+D.z[z]);if(s!==null)parts.push(D.s[s].n);sum.textContent=parts.length?parts.join(' · '):' ';
let m='Olá Naturelle! Vi o vosso site e quero marcar uma consulta de tricologia.';if(parts.length)m+=' Noto: '+(s!==null?D.s[s].n.toLowerCase():'alterações')+(z?', na zona '+D.z[z].toLowerCase():'')+'.';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.z').forEach(p=>p.addEventListener('click',()=>{z=p.dataset.z;upd()}));document.querySelectorAll('.zb').forEach(b=>b.addEventListener('click',()=>{z=b.dataset.z;upd()}));
document.querySelectorAll('.sb').forEach(b=>b.addEventListener('click',()=>{s=+b.dataset.s;upd()}));
const ag=document.getElementById('ag'),t=new Date(),d=new Date(2026,11,24),n=Math.ceil((d-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);
ag.textContent=n>0?'Faltam '+n+(n===1?' dia':' dias')+' até à pausa de Natal. Marca já.':(t<new Date(2027,0,11)?'Voltamos a 11 de Janeiro de 2027. Deixa já o teu pedido pelo WhatsApp.':'');})();
