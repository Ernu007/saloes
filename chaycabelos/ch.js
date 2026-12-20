(()=>{const c1=document.getElementById('c1'),c2=document.getElementById('c2'),gift=document.getElementById('gift'),go=document.getElementById('go'),cd=document.getElementById('cd'),P=window.CH.phone;
function upd(){const o=c1.checked&&c2.checked;gift.classList.toggle('open',o);const s=[c1.checked&&'unhas acrílicas nas mãos',c2.checked&&'pedicure'].filter(Boolean);
const m=o?'Olá Chay! Vi o vosso site e quero marcar o Combo 3 em 1 de Dezembro: unhas acrílicas nas mãos + pedicure (1.000 MT) com a aplicação de pestanas uma a uma grátis. Quando têm vaga?':'Olá Chay! Vi o vosso site e quero marcar '+(s.join(' e ')||'o Combo 3 em 1')+'.';go.href='https://wa.me/258'+P+'?text='+encodeURIComponent(m)}
c1.addEventListener('change',upd);c2.addEventListener('change',upd);upd();
const t=new Date(),end=new Date(2026,11,31),n=Math.round((end-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);
cd.textContent=n>1?'Faltam '+n+' dias para acabar a oferta.':n===1?'Falta 1 dia para acabar a oferta.':n===0?'Último dia da oferta!':'Oferta de Dezembro terminada. Pergunte pelas novidades.';})();
