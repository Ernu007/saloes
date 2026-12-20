(()=>{const D=window.QE,gb=[...document.querySelectorAll('.gb')],rs=[...document.querySelectorAll('.rs')],ct=document.getElementById('ct'),sel=document.getElementById('sel'),go=document.getElementById('go');let on=[],pick=null;
function upd(){let n=0;rs.forEach(r=>{const k=r.dataset.k.split('|'),ok=on.every(g=>k.includes(g));r.classList.toggle('off',!ok);if(ok)n++;r.classList.toggle('pick',r===pick)});
ct.textContent=on.length?n+' resultados reais com '+on.join(' + ').toLowerCase()+'.':'A mostrar todos os resultados.';
const dom=document.querySelector('input[name=lc]:checked').value==='d';let m='Olá Alima! Vi o vosso site.';
if(pick)m+=' Quero um resultado como este: '+pick.dataset.t.toLowerCase().replace('o teu','o meu')+'.';if(on.length)m+=' O que quero ganhar: '+on.join(', ').toLowerCase()+'.';m+=dom?' Prefiro atendimento ao domicílio. Estou no bairro: ':' Quero marcar no estúdio da Av. Mateus Sansão.';
sel.textContent=pick?'Escolhido: '+pick.dataset.t:(on.length?'Objectivo: '+on.join(' + '):'Escolhe um objectivo ou carrega em "Quero este".');go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
gb.forEach(b=>b.addEventListener('click',()=>{const g=b.dataset.g;on=on.includes(g)?on.filter(x=>x!==g):on.concat(g);b.setAttribute('aria-pressed',on.includes(g));upd()}));
rs.forEach(r=>r.querySelector('.pk').addEventListener('click',()=>{pick=pick===r?null:r;upd()}));document.querySelectorAll('input[name=lc]').forEach(x=>x.addEventListener('change',upd));upd();})();
