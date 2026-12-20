(()=>{const D=window.VH,tabs=document.querySelectorAll('.sw button'),tk=document.getElementById('tk'),tn=document.getElementById('tn'),tp=document.getElementById('tp'),go=document.getElementById('go'),nt=document.getElementById('nt');
const base='https://wa.me/258'+D.phone+'?text=';
tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>x.setAttribute('aria-selected',x===b));const k=b.dataset.k;document.getElementById('rs').hidden=k!=='s';document.getElementById('re').hidden=k!=='e';
nt.textContent=k==='s'?'As marcações são feitas pelo WhatsApp e com antecedência.':'Encomendas abertas. Há escassez de material, encomenda a tempo.';}));
document.querySelectorAll('.tag').forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('.tag').forEach(x=>x.setAttribute('aria-pressed',x===t));const k=t.dataset.k,o=D[k][+t.dataset.i];
tk.textContent=k==='s'?'Marcação no salão':'Encomenda para levar';tn.textContent=o.n;tp.textContent=o.p;
const m=k==='s'?'Olá Vanylla! Vi o vosso site e quero marcar '+o.n+' ('+o.p+'). Que dia têm disponível?':'Olá Vanylla! Vi o vosso site e quero encomendar: '+o.n+' ('+o.p+'). Qual é o prazo?';
go.href=base+encodeURIComponent(m);go.textContent=k==='s'?'Marcar esta trança':'Encomendar esta peça';}));})();
