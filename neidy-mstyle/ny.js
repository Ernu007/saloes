(()=>{const D=window.NY,sel=new Set(),bl=document.getElementById('bl'),tt=document.getElementById('tt'),dm=document.getElementById('dm'),go=document.getElementById('go');
function upd(){const xs=[...sel].sort((a,b)=>a-b);bl.innerHTML='';let t=0;if(!xs.length)bl.innerHTML='<li class="em">Ainda vazio. Toca numa etiqueta.</li>';
 xs.forEach(i=>{const x=D.t[i];t+=x.p;const li=document.createElement('li');li.innerHTML='<span></span><b></b>';li.firstChild.textContent=x.n;li.lastChild.textContent=x.p+' MT';bl.append(li)});tt.textContent=t;
 let m='Olá Neidy! Vi o teu site e quero marcar';if(xs.length)m+=': '+xs.map(i=>D.t[i].n+' ('+D.t[i].p+' MT)').join(', ')+'. Total que vi no site: '+t+' MT';if(dm.checked)m+='. Quero ao domicílio';m+='. Quando tens vaga?';
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.tg').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i,on=!sel.has(i);on?sel.add(i):sel.delete(i);b.setAttribute('aria-pressed',on?'true':'false');upd()}));dm.addEventListener('change',upd);upd();})();
