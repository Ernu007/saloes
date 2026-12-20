(()=>{const D=window.BL,fr=document.querySelector('.fr'),imgs=[...document.querySelectorAll('.gl img')],q=document.getElementById('q'),ct=document.getElementById('ct'),go=document.getElementById('go'),dd=document.getElementById('dd'),cd=document.getElementById('cd');
let o=0,j=0;const t=new Date();dd.min=t.toISOString().slice(0,10);
function lit(){fr.classList.remove('lit');void fr.offsetWidth;const B=[...fr.querySelectorAll('.bb')];B.forEach(b=>b.style.transitionDelay='0s');if(matchMedia('(prefers-reduced-motion: reduce)').matches){fr.classList.add('lit');return}B.forEach((b,k)=>b.style.transitionDelay=(k*0.05)+'s');requestAnimationFrame(()=>fr.classList.add('lit'))}
function upd(re){imgs.forEach(im=>im.classList.toggle('on',+im.dataset.o===o&&+im.dataset.j===j));const im=imgs.find(x=>+x.dataset.o===o&&+x.dataset.j===j);if(im)im.loading='eager';
q.textContent='“'+D.o[o].q+'”';ct.textContent=(j+1)+' / '+D.o[o].c;if(re)lit();
let days='';if(dd.value){const n=Math.round((new Date(dd.value+'T12:00')-new Date(t.getFullYear(),t.getMonth(),t.getDate(),12))/864e5);if(n>=0){days=n===0?'É hoje!':'Faltam '+n+(n===1?' dia':' dias');}}cd.textContent=days;
const dt=dd.value?new Date(dd.value+'T12:00').toLocaleDateString('pt-PT',{day:'numeric',month:'long',year:'numeric'}):'';
const m='Olá Blush! Vi o vosso site e quero marcar maquilhagem: '+D.o[o].n.toLowerCase()+(dt?', para '+dt:'')+'. Gostei do look '+(j+1)+' da galeria. Têm disponibilidade?';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{o=+b.dataset.o;j=0;document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));upd(true)}));
document.getElementById('nx').addEventListener('click',()=>{j=(j+1)%D.o[o].c;upd(false)});document.getElementById('pv').addEventListener('click',()=>{j=(j-1+D.o[o].c)%D.o[o].c;upd(false)});
dd.addEventListener('input',()=>upd(false));
const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){lit();io.disconnect()}},{threshold:.4});io.observe(fr);upd(false);})();
