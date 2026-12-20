(()=>{const D=window.ZF,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),60));setTimeout(()=>hero.classList.add('on'),2500);
function mz(){const n=new Date();return new Date(n.getTime()+n.getTimezoneOffset()*60000+2*3600000)}
function status(){const t=mz(),h=t.getHours()+t.getMinutes()/60,open=h>=D.open&&h<D.close;const st=document.getElementById('st'),sub=document.getElementById('sub'),l1=document.getElementById('live1');
 st.textContent=open?'Aberto agora':'Fechado agora';st.className='big '+(open?'open':'closed');
 if(open){const left=D.close-h,hh=Math.floor(left),mm=Math.round((left-hh)*60);sub.textContent='Fecha às 19:00. Ainda faltam '+(hh?hh+' h ':'')+mm+' min para fazeres as unhas hoje.'}
 else sub.textContent=h<D.open?'Abre hoje às 08:00. Já podes marcar pelo WhatsApp.':'Abre amanhã às 08:00. Já podes marcar pelo WhatsApp.';
 l1.className='live'+(open?' open':'');l1.querySelector('span').textContent=open?'Aberto até às 19:00':'Fechado, abre às 08:00';
 document.getElementById('dot').style.left=Math.max(0,Math.min(100,(h-D.open)/(D.close-D.open)*100))+'%'}
status();setInterval(status,60000);
const road=document.getElementById('road'),bus=document.getElementById('bus'),steps=document.getElementById('steps'),L=road.getTotalLength(),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let raf=0;
function place(f){const p=road.getPointAtLength(L*f),q=road.getPointAtLength(Math.min(L,L*f+2));const a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;bus.setAttribute('transform','translate('+p.x+' '+(p.y-20)+') rotate('+a*.25+')');
 steps.querySelectorAll('li').forEach((li,i)=>li.classList.toggle('on',f>=[0,.48,.97][i]))}
function route(i){const r=D.r[i];steps.innerHTML='';r.s.forEach(s=>{const li=document.createElement('li');li.textContent=s;steps.append(li)});
 cancelAnimationFrame(raf);if(rm){place(1);return}const t0=performance.now(),dur=3200;const run=t=>{const f=Math.min(1,(t-t0)/dur);place(f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2);if(f<1)raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run)}
document.querySelectorAll('.rt').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.rt').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));route(+b.dataset.i)}));
place(0);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){route(0);io.disconnect()}},{threshold:.4});io.observe(document.getElementById('chegar'));
})();
