(()=>{const D=window.LV,chips=[...document.querySelectorAll('.chips button')],trs=[...document.querySelectorAll('.tr')],hint=document.getElementById('hint'),go=document.getElementById('go');const sel=new Set();
function upd(){chips.forEach((b,i)=>b.setAttribute('aria-pressed',sel.has(i)));const sc=D.t.map(t=>t.c.filter(c=>sel.has(c)).length);const mx=Math.max(...sc);
 trs.forEach((el,i)=>{el.classList.toggle('hit',sc[i]>0);el.classList.toggle('best',mx>0&&sc[i]===mx);el.querySelector('.mt').textContent=sc[i]?(sc[i]===1?'responde a 1 preocupação':'responde a '+sc[i]+' preocupações'):''});
 if(!sel.size){hint.textContent='Escolha pelo menos uma preocupação.';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Lumiéve! Vi o vosso site e quero agendar uma avaliação de pele.');return}
 const best=D.t.filter((t,i)=>sc[i]===mx).map(t=>t.n);hint.textContent='Mais indicado: '+best.join(' ou ')+'.';
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Lumiéve! Vi o vosso site. Preocupa-me: '+[...sel].map(i=>D.c[i].toLowerCase()).join(', ')+'. O site sugeriu '+best.join(' ou ')+'. Podemos marcar uma avaliação?')}
chips.forEach((b,i)=>b.addEventListener('click',()=>{sel.has(i)?sel.delete(i):sel.add(i);upd()}));upd();})();
