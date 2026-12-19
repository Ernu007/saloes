(()=>{const D=window.LX;let U=-1,R=-1;
const end=new Date('2026-12-24T23:59:59+02:00');const pr=document.getElementById('promo'),cd=document.getElementById('cd');
function tick(){const ms=end-new Date();if(ms<=0){pr.hidden=true;return false}pr.hidden=false;const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;
 cd.innerHTML=[[d,'dias'],[h,'horas'],[m,'min']].map(x=>'<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>').join('');return true}
if(tick())setInterval(tick,30000);
function link(){const u=D.u[U<0?0:U];let t='Olá Luxe Spa '+u.n+'! Vi o vosso site';t+=R<0?' e quero marcar.':' e quero marcar '+D.r[R].s+(D.r[R].s==='pedicure'&&!pr.hidden?' (vi a promoção Pedicure Jelly de 1.200 MT)':'')+'. Quando têm vaga?';
 document.getElementById('go').href='https://wa.me/258'+u.p+'?text='+encodeURIComponent(t)}
document.querySelectorAll('.dr').forEach(b=>b.addEventListener('click',()=>{U=+b.dataset.u;document.querySelectorAll('.dr').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 document.getElementById('un').textContent=D.u[U].n;const s=document.getElementById('st2');const was=s.hidden;s.hidden=false;link();if(was)setTimeout(()=>s.scrollIntoView({behavior:'smooth',block:'start'}),700)}));
document.querySelectorAll('.rt').forEach(b=>b.addEventListener('click',()=>{R=+b.dataset.r;document.querySelectorAll('.rt').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 document.getElementById('fx').innerHTML=D.r[R].f.map((p,i)=>'<figure style="animation-delay:'+i*70+'ms"><img src="'+p.s+'" alt="'+D.r[R].n+' na Luxe Spa, '+p.d+'"><figcaption>'+p.d+'</figcaption></figure>').join('');link()}));
document.getElementById('pj').addEventListener('click',()=>{R=0;setTimeout(()=>document.querySelectorAll('.rt')[0].click(),0)});
})();
