(()=>{const D=window.DB,q=new Array(D.pr.length).fill(0);
const lines=document.getElementById('lines'),tot=document.getElementById('tot'),send=document.getElementById('send');
const d=new Date();document.getElementById('rcd').textContent=d.toLocaleDateString('pt-PT')+'  '+d.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
const mt=n=>n.toLocaleString('pt-PT').replace(/\s/g,'.')+' MT';
function render(changed){let t=0;const old=lines.querySelectorAll('li[data-i]');const had=new Set([...old].map(l=>l.dataset.i));lines.innerHTML='';
 q.forEach((n,i)=>{if(!n)return;const [nm,p]=D.pr[i];t+=n*p;const li=document.createElement('li');li.dataset.i=i;li.innerHTML='<span>'+n+'x '+nm+'</span><span>'+mt(n*p)+'</span>';
  if(had.has(String(i))&&String(i)!==String(changed))li.style.animation='none';lines.appendChild(li)});
 if(!t)lines.innerHTML='<li class="empty">Ainda sem serviços. Carrega no + ao lado.</li>';
 tot.textContent=mt(t);tot.classList.remove('bump');void tot.offsetWidth;tot.classList.add('bump');
 const its=q.map((n,i)=>n?'• '+n+'x '+D.pr[i][0]+' ('+mt(n*D.pr[i][1])+')':null).filter(Boolean);
 const msg=t?'Olá Didy Beauty! Fiz o meu talão no vosso site:\n'+its.join('\n')+'\nTotal: '+mt(t)+'\nQue dia e hora têm livre?':'Olá Didy Beauty! Vi o vosso site e quero marcar.';
 send.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(msg);
 document.querySelectorAll('.q').forEach(s=>{const i=+s.dataset.i;s.querySelector('output').textContent=q[i];s.closest('li').classList.toggle('has',q[i]>0)})}
document.querySelectorAll('.q').forEach(s=>{const i=+s.dataset.i;s.querySelector('.pl').addEventListener('click',()=>{if(q[i]<9){q[i]++;render(i)}});s.querySelector('.mi').addEventListener('click',()=>{if(q[i]>0){q[i]--;render(i)}})});
document.getElementById('clr').addEventListener('click',()=>{q.fill(0);render()});
render();
})();
