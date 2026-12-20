(()=>{const D=window.PR,b=document.body,R=document.documentElement;const S=new Set(),Y=new Set(),T=new Set();let pi=0;
const oimg=document.getElementById('oimg'),hfi=document.getElementById('hfi'),lvl=document.getElementById('lvl'),osum=document.getElementById('osum'),go=document.getElementById('go'),master=document.getElementById('master');
function photo(){const ys=[...Y];if(!ys.length)return;const s=D.y[ys[ys.length-1]];const p=s.ph[pi++%s.ph.length];oimg.classList.add('fade');setTimeout(()=>{oimg.src='assets/'+p;oimg.alt=s.n+': unhas reais da Prech\'arts Nails';oimg.classList.remove('fade')},200)}
function upd(){const on=Math.min(1,(S.size?S.size/D.s.length*.5:0)+(Y.size?.5:0)+(T.size?.15:0));R.style.setProperty('--on',on);
 lvl.style.width=Math.max(0,100-S.size*25)+'%';const lit=Y.size>0;b.classList.toggle('lit',lit);master.setAttribute('aria-checked',lit?'true':'false');document.getElementById('mlab').textContent=lit?'Unhas ligadas':'Ligar as unhas';
 const ys=[...Y].map(i=>D.y[i].n),ts=[...T].map(i=>D.t[i]),ss=[...S].map(i=>D.s[i].toLowerCase());
 osum.textContent=lit?('Nails on: '+ys.join(', ')+(ts.length?' em '+ts.join(', '):'')+'.'+(ss.length?' Stress off: '+ss.join(', ')+'.':'')):'Liga pelo menos um estilo.';
 let m="Olá Prech'arts! Vi o teu site e quero marcar unhas";if(ys.length)m+=': '+ys.join(', ');if(ts.length)m+=' em '+ts.join(', ');m+='.';if(ss.length)m+=' Motivo: '+ss.join(', ')+'.';m+=' Quando tens vaga?';
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
function bind(cls,set,after){document.querySelectorAll('.sw.'+cls).forEach(x=>x.addEventListener('click',()=>{const i=+x.dataset.i;const on=x.getAttribute('aria-checked')!=='true';x.setAttribute('aria-checked',on?'true':'false');on?set.add(i):set.delete(i);if(after)after(on);upd()}))}
bind('s',S);bind('y',Y,on=>{pi=0;if(on)photo()});bind('t',T);
master.addEventListener('click',()=>{const lit=Y.size>0;const first=document.querySelector('.sw.y');if(!lit){first.click();hfi.src=oimg.src||hfi.src}else{document.querySelectorAll('.sw.y[aria-checked=true]').forEach(x=>x.click())}});
setInterval(()=>{if(Y.size&&!matchMedia('(prefers-reduced-motion:reduce)').matches)photo()},3500);
const gg=document.getElementById('gg');document.querySelectorAll('.ft2 button').forEach(x=>x.addEventListener('click',()=>{document.querySelectorAll('.ft2 button').forEach(y=>y.setAttribute('aria-pressed',y===x?'true':'false'));const k=x.dataset.k;gg.querySelectorAll('figure').forEach(f=>f.hidden=!!k&&f.dataset.k!==k)}));
upd();})();
