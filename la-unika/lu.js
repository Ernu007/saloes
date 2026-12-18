(()=>{const ph=window.LU.phone,sel={cabelo:null,make:null,unhas:null};let occ='Casamento';
const send=document.getElementById('send'),cnt=document.getElementById('cnt');
function upd(){const n=Object.values(sel).filter(Boolean).length;cnt.textContent=n+' de 3 escolhidos';
 const L={cabelo:'Cabelo',make:'Maquilhagem',unhas:'Unhas'};const parts=Object.entries(sel).filter(([k,v])=>v).map(([k,v])=>'• '+L[k]+': a vossa foto de '+v);
 const msg='Olá La Unika! Montei o meu look no vosso site para '+occ.toLowerCase()+':\n'+(parts.join('\n')||'(ainda sem fotos escolhidas)')+'\nQual é o valor e que dias têm livres?';
 send.href='https://wa.me/258'+ph+'?text='+encodeURIComponent(msg)}
document.querySelectorAll('.pk').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.c,on=b.getAttribute('aria-pressed')==='true';
 document.querySelectorAll('.pk[data-c="'+k+'"]').forEach(x=>x.setAttribute('aria-pressed','false'));
 const slot=document.querySelector('[data-slot="'+k+'"]');slot.querySelector('img')?.remove();
 if(on){sel[k]=null}else{b.setAttribute('aria-pressed','true');sel[k]=b.dataset.d;const im=new Image();im.src=b.dataset.s;im.alt='Escolha para '+k+', foto de '+b.dataset.d;slot.appendChild(im)}
 upd()}));
document.querySelectorAll('.occ button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.occ button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');occ=b.textContent;upd()}));
upd();
// contadores e revelação
const fmt=n=>n.toLocaleString('pt-PT').replace(/\s/g,'.');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);
 if(t.dataset.n){const N=+t.dataset.n,t0=performance.now();const step=now=>{const k=Math.min(1,(now-t0)/1400);t.textContent=fmt(Math.round(N*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}else t.classList.add('in')}),{rootMargin:'0px 0px -10% 0px'});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('[data-n]').forEach(x=>io.observe(x));
 document.querySelectorAll('.srv-g article,.quote p,.visit>*,.row').forEach(x=>{x.classList.add('rv');io.observe(x)})}
setTimeout(()=>document.querySelector('.pre')?.remove(),4000);
})();
