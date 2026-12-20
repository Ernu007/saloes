(()=>{const D=window.NB,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),60));setTimeout(()=>hero.classList.add('on'),2500);
let H=0,N=0,hi=0,ni=0;const ih=document.getElementById('ih'),inn=document.getElementById('in'),xb=document.getElementById('xb'),xp=document.getElementById('xp');
function swap(el,src,alt){el.classList.add('out');setTimeout(()=>{el.src='assets/'+src;el.alt=alt;el.classList.remove('out')},230)}
function upd(){const h=D.h[H].n,n=D.n[N].n;document.getElementById('ttl').textContent=h+' + '+n;const ex=[];if(xb.checked)ex.push('sobrancelhas e pestanas');if(xp.checked)ex.push('pés');
 document.getElementById('sum').textContent='Cabelo: '+h+'. Unhas: '+n+'.'+(ex.length?' Extra: '+ex.join(', ')+'.':'');
 const m='Olá Nelly Beauty Spa! Vi o vosso site e quero marcar este look: cabelo '+h.toLowerCase()+' e unhas '+n.toLowerCase()+(ex.length?', mais '+ex.join(' e '):'')+'. Quando têm vaga?';
 document.getElementById('go').href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.ch').forEach(b=>b.addEventListener('click',()=>{const gq=b.dataset.g,i=+b.dataset.i;document.querySelectorAll('.ch[data-g="'+gq+'"]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 if(gq==='h'){H=i;hi=0;swap(ih,D.h[H].ph[0],'Cabelo: '+D.h[H].n)}else{N=i;ni=0;swap(inn,D.n[N].ph[0],'Unhas: '+D.n[N].n)}upd()}));
document.getElementById('ph').addEventListener('click',()=>{const a=D.h[H].ph;hi=(hi+1)%a.length;swap(ih,a[hi],'Cabelo: '+D.h[H].n)});
document.getElementById('pn').addEventListener('click',()=>{const a=D.n[N].ph;ni=(ni+1)%a.length;swap(inn,a[ni],'Unhas: '+D.n[N].n)});
[xb,xp].forEach(x=>x.addEventListener('change',upd));upd();
const t=new Date(Date.now()+new Date().getTimezoneOffset()*60000+7200000),d=t.getDay(),h=t.getHours()+t.getMinutes()/60,op=d>=1&&d<=6&&h>=9&&h<19.5;
document.getElementById('open').textContent=op?'Abertos agora.':'Abrimos de segunda a sábado às 09:00.';})();
