(()=>{const D=window.RZ,gems=[...document.querySelectorAll('.gm')],cards=[...document.querySelectorAll('.cb')],go=document.getElementById('go');
function pick(i){gems.forEach((g,j)=>{g.classList.toggle('on',j===i);g.setAttribute('aria-pressed',j===i)});cards.forEach((c,j)=>c.classList.toggle('on',j===i));
 const c=D.c[i];go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Realeza! Vi o vosso site e quero o combo '+(i+1)+': '+c.n+' ('+c.p+' MT). Quando têm vaga?')}
gems.forEach((g,i)=>{g.addEventListener('click',()=>pick(i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}})});pick(0);
const yr=document.getElementById('yr'),dz=document.getElementById('dz'),fm=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');let cur=0,raf;
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(to){cancelAnimationFrame(raf);if(red){dz.textContent=fm(to);cur=to;return}const from=cur,t0=performance.now();
 const st=t=>{const k=Math.min(1,(t-t0)/900);cur=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));dz.textContent=fm(cur);if(k<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
const days=()=>Math.round(+yr.value*365);yr.addEventListener('input',()=>count(days()));
const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){count(days());io.disconnect()}});io.observe(dz);})();
