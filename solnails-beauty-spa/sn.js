(()=>{const D=window.SN,sky=document.getElementById('sol'),sun=document.getElementById('sun'),wrap=document.querySelector('.arc-w'),N=D.s.length;let cur=-1,t=.75;
function place(v){t=Math.max(0,Math.min(1,v));const a=Math.PI*(1-t),w=wrap.offsetWidth,sc=w/600;sun.style.left=(300+260*Math.cos(a))*sc+'px';sun.style.top=(280-260*Math.sin(a))*sc+'px';
 const i=Math.round(t*(N-1));if(i!==cur)set(i)}
function set(i){cur=i;const S=D.s[i];sky.style.setProperty('--s1',S.a);sky.style.setProperty('--s2',S.b);sky.classList.toggle('dark',i===N-1);sky.classList.toggle('light',i<3);
 sun.setAttribute('aria-valuenow',i);sun.setAttribute('aria-valuetext',S.n);
 document.querySelectorAll('.labels button').forEach(b=>b.setAttribute('aria-current',+b.dataset.i===i?'true':'false'));
 const im=document.getElementById('limg');im.src=S.s;im.alt='Look de '+S.n.toLowerCase()+' da SolNails: '+S.d;im.style.animation='none';im.offsetWidth;im.style.animation='';
 document.getElementById('lhour').textContent=S.n;document.getElementById('ldesc').textContent=S.d;document.getElementById('ldate').textContent='Trabalho real publicado a '+S.t;
 document.getElementById('lsend').href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá SolNails! No vosso site arrastei o sol até '+(i===N-1?'à noite':S.n==='Meio-dia'?'ao meio-dia':S.n==='Manhã'?'à manhã':S.n==='Tarde'?'à tarde':'ao pôr do sol')+' e gostei do look '+S.d+'. Quanto fica e quando têm vaga?')}
function fromPt(e){const b=wrap.getBoundingClientRect(),sc=b.width/600,x=(e.clientX-b.left)/sc-300,y=280-(e.clientY-b.top)/sc;let a=Math.atan2(Math.max(y,0),x);place(1-a/Math.PI)}
let drag=false;sun.addEventListener('pointerdown',e=>{drag=true;sun.setPointerCapture(e.pointerId)});sun.addEventListener('pointermove',e=>{if(drag)fromPt(e)});
sun.addEventListener('pointerup',()=>{drag=false;place(cur/(N-1))});
sun.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();place(Math.min(N-1,cur+1)/(N-1))}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();place(Math.max(0,cur-1)/(N-1))}});
document.querySelectorAll('.labels button').forEach(b=>b.addEventListener('click',()=>place(+b.dataset.i/(N-1))));
addEventListener('resize',()=>place(t));place(.75);
})();
