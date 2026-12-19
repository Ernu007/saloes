(()=>{const ph=window.LM.phone,pins=[...document.querySelectorAll('.pin')],route=document.getElementById('route'),van=document.getElementById('van'),sel=document.getElementById('bairro');
let cur=null,sv='Pestanas fio a fio',raf=0;const start=[60,490];
function go(p){cur=p;pins.forEach(x=>x.classList.toggle('on',x===p));sel.value=p.dataset.n;
 const x=+p.dataset.x,y=+p.dataset.y,mx=(start[0]+x)/2,my=Math.min(start[1],y)-120;
 route.setAttribute('d','M'+start[0]+' '+start[1]+' Q'+mx+' '+my+' '+x+' '+y);
 const L=route.getTotalLength();cancelAnimationFrame(raf);const t0=performance.now(),D=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1400;
 const step=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3),pt=route.getPointAtLength(L*e);van.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
  route.style.strokeDashoffset=0;route.setAttribute('stroke-dasharray',(L*e)+' '+L);if(k<1)raf=requestAnimationFrame(step);else route.setAttribute('stroke-dasharray','8 10')};raf=requestAnimationFrame(step);
 upd()}
function upd(){const rt=document.getElementById('rt');if(!cur){rt.textContent='Escolhe o bairro no mapa.';return}
 rt.innerHTML='A Lumea vai até <b>'+cur.dataset.n+'</b>, '+cur.dataset.c+', para '+sv.toLowerCase()+'.';
 document.getElementById('send').href='https://wa.me/258'+ph+'?text='+encodeURIComponent('Olá Lumea! Moro em '+cur.dataset.n+' ('+cur.dataset.c+') e quero '+sv.toLowerCase()+' ao domicílio. Atendes a minha zona? Que dia tens livre?')}
pins.forEach(p=>{p.addEventListener('click',()=>go(p));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(p)}})});
sel.addEventListener('change',()=>{const p=pins.find(x=>x.dataset.n===sel.value);if(p)go(p)});
document.querySelectorAll('.sv button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.sv button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');sv=b.textContent;upd()}));
})();
