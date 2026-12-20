(()=>{const D=window.NM,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),80));setTimeout(()=>hero.classList.add('on'),2500);
let O=0,P=1;const phi=document.getElementById('phi'),th=document.getElementById('thumbs'),fl=document.getElementById('flash'),pp=document.getElementById('pp'),dt=document.getElementById('dt'),un=document.getElementById('un'),go=document.getElementById('go');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(src,alt){if(!rm){fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on')}phi.classList.add('out');setTimeout(()=>{phi.src='assets/'+src;phi.alt=alt;phi.classList.remove('out')},rm?0:220)}
function thumbs(){const o=D.o[O];th.innerHTML='';o.ph.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ver look '+(i+1)+' de '+o.n);b.setAttribute('aria-pressed',i===0?'true':'false');
 b.innerHTML='<img alt="">';b.firstChild.src='assets/'+p;b.onclick=()=>{th.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));show(p,'Look real do NM Glam Studio: '+o.n)};th.append(b)})}
function fmt(v){if(!v)return'';const [y,m,d]=v.split('-');return d+'/'+m+'/'+y}
function upd(){const o=D.o[O];document.getElementById('bko').textContent=o.n+(P>1?' · '+P+' pessoas':'');pp.textContent=P;
 let m='Olá NM Glam Studio! Vi o vosso site e quero marcar '+o.m;m+=P>1?' para '+P+' pessoas':' para 1 pessoa';if(dt.value)m+=', no dia '+fmt(dt.value);if(un.checked)m+='. Também quero fazer unhas';m+='. Têm disponibilidade?';
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.oc').forEach(b=>b.addEventListener('click',()=>{O=+b.dataset.i;document.querySelectorAll('.oc').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 if(D.o[O].k==='madrinhas'&&P<3)P=3;show(D.o[O].ph[0],'Look real do NM Glam Studio: '+D.o[O].n);thumbs();upd()}));
document.getElementById('mn').onclick=()=>{P=Math.max(1,P-1);upd()};document.getElementById('pl').onclick=()=>{P=Math.min(12,P+1);upd()};
const t=new Date();dt.min=t.toISOString().slice(0,10);dt.addEventListener('input',upd);un.addEventListener('change',upd);thumbs();upd();
})();
