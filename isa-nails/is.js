(()=>{const ph=window.IS.phone,st=document.getElementById('stage'),lens=document.getElementById('lens');
function r(){return Math.max(70,Math.min(140,st.offsetWidth*.2))}lens.style.setProperty('--r',r()+'px');addEventListener('resize',()=>lens.style.setProperty('--r',r()+'px'));
function mv(e){const b=st.getBoundingClientRect();lens.style.setProperty('--x',(e.clientX-b.left)+'px');lens.style.setProperty('--y',(e.clientY-b.top)+'px');st.classList.add('used')}
st.addEventListener('pointermove',mv);st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);mv(e)});
// passeio automático até a cliente mexer
let t=0,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches;const loop=()=>{if(!auto||st.classList.contains('used'))return;t+=.012;
 lens.style.setProperty('--x',(50+28*Math.cos(t))+'%');lens.style.setProperty('--y',(50+22*Math.sin(t*1.3))+'%');requestAnimationFrame(loop)};requestAnimationFrame(loop);
document.querySelectorAll('.mt').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.mt').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
 document.getElementById('pb').src=b.dataset.s;const ps=document.getElementById('ps');ps.src=b.dataset.s;ps.alt='Trabalho da Isa Nails, '+b.dataset.d;
 document.getElementById('dd').textContent='Publicado a '+b.dataset.d;
 document.getElementById('want').href='https://wa.me/258'+ph+'?text='+encodeURIComponent('Olá Isa! Vi no teu site o resultado da tua foto de '+b.dataset.d+' e quero igual. Quanto fica e quando tens vaga?')}));
document.querySelector('.mt').click();st.classList.remove('used');
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected','false'));b.setAttribute('aria-selected','true');
 document.querySelectorAll('.pl').forEach(l=>l.hidden=l.dataset.p!==b.dataset.t)}));
})();
