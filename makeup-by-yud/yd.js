(()=>{const Y=window.YD,face=document.getElementById('face'),st=document.getElementById('stage'),ang=document.getElementById('ang'),dots=document.getElementById('dots');
let g=0,a=0;
function draw(dir){const G=Y.g[g];a=Math.max(0,Math.min(G.f.length-1,a));if(face.getAttribute('src')!==G.f[a]){face.src=G.f[a];face.style.setProperty('--dir',(dir||1)*10+'deg');face.classList.remove('turn');void face.offsetWidth;face.classList.add('turn')}
 face.alt=G.n+', ângulo '+(a+1)+' de '+G.f.length;ang.max=G.f.length-1;ang.value=a;st.setAttribute('aria-valuemax',G.f.length);st.setAttribute('aria-valuenow',a+1);
 dots.innerHTML=G.f.map((_,i)=>'<i class="'+(i===a?'on':'')+'"></i>').join('');
 document.getElementById('gname').textContent=G.n;document.getElementById('gdate').textContent='Feito a '+G.d+' · '+G.f.length+' ângulos';
 document.getElementById('want').href='https://wa.me/258'+Y.phone+'?text='+encodeURIComponent('Olá Yud! Quero uma make como esta do teu site: '+G.n+' (a tua cliente de '+G.d+'). Tens data livre?')}
// arrastar
let x0=null,a0=0;st.addEventListener('pointerdown',e=>{x0=e.clientX;a0=a;st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',e=>{if(x0===null)return;const step=Math.max(60,st.offsetWidth/4),n=a0+Math.round((x0-e.clientX)/step);if(n!==a){const d=n>a?1:-1;a=n;draw(d);st.classList.add('used')}});
['pointerup','pointercancel'].forEach(t=>st.addEventListener(t,()=>x0=null));
st.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){a++;draw(1);st.classList.add('used')}if(e.key==='ArrowLeft'){a--;draw(-1);st.classList.add('used')}});
ang.addEventListener('input',()=>{const d=+ang.value>a?1:-1;a=+ang.value;draw(d);st.classList.add('used')});
document.querySelectorAll('.th').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.th').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');g=+b.dataset.g;a=0;draw(1);
 if(innerWidth<900)st.scrollIntoView({behavior:'smooth',block:'start'})}));
// duplicar a faixa para o loop
const si=document.querySelector('.str-in');si.innerHTML+=si.innerHTML;si.querySelectorAll('img').forEach((im,i)=>{if(i>=si.children.length/2){im.alt='';im.setAttribute('aria-hidden','true')}});
draw(1);
})();
