(()=>{const H=window.HN,fan=document.getElementById('fan'),cards=document.getElementById('cards');
function show(k){const F=H.f[k];document.querySelectorAll('.bl').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===k?'true':'false'));
 document.getElementById('fname').textContent=F.n;document.getElementById('fcount').textContent=F.f.length+' trabalhos reais do Helton nesta família de cor';
 cards.innerHTML=F.f.map((p,i)=>'<figure style="animation-delay:'+(i*60)+'ms"><img src="'+p.s+'" alt="'+F.n+', trabalho de '+p.d+'"><figcaption>'+p.d+'</figcaption></figure>').join('');
 document.getElementById('send').href='https://wa.me/258'+H.phone+'?text='+encodeURIComponent('Olá Helton! Abri o leque no teu site e escolhi: '+F.n.toLowerCase()+'. Quanto fica e quando tens vaga no João Mateus?')}
document.querySelectorAll('.bl').forEach(b=>b.addEventListener('click',()=>{fan.classList.add('open');show(+b.dataset.k)}));
const io=new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){fan.classList.add('open');o.disconnect()}},{threshold:.5});io.observe(fan);
show(0);
})();
