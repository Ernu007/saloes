(()=>{const C=window.CS.d,ph=window.CS.phone,on=new Set(),cols=['#c0283c','#2f6fd1','#1f9e6a'];
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1]}
function upd(){const s=[...on].sort().map(i=>C.j[i].s.toLowerCase());
 [0,1,2].forEach(i=>{const c=document.getElementById('s'+i);c.style.fill=on.has(i)?cols[i]:'';c.style.color=cols[i];c.classList.toggle('on',on.has(i))});
 document.getElementById('ct').textContent=s.length?'A tua coroa: '+list(s)+'.':'Acende uma pedra.';
 document.getElementById('cs').textContent=s.length===3?'As três pedras acesas. Coroa completa.':on.has(0)?'Os acrílicos mais recentes do castelo:':s.length?'Sem fotos destes serviços no site ainda. Pergunta pelo WhatsApp.':'Cada pedra é um serviço do castelo: acrílico, pestanas ou pedicure. Podes acender as três.';
 document.getElementById('strip').innerHTML=on.has(0)?C.f.slice(0,8).map((p,i)=>'<img src="'+p.s+'" alt="Acrílico do Castelo das Unhas, '+p.d+'" style="animation-delay:'+i*50+'ms">').join(''):'';
 const m=s.length?'Olá Castelo das Unhas! Montei a minha coroa no vosso site: '+list(s)+'. Quando têm vaga?':'Olá Castelo das Unhas! Vi o vosso site e quero marcar.';
 document.getElementById('go').href='https://wa.me/258'+ph+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.gm').forEach(b=>b.addEventListener('click',()=>{const j=+b.dataset.j;on.has(j)?on.delete(j):on.add(j);b.setAttribute('aria-pressed',on.has(j)?'true':'false');upd()}));
upd();
})();
