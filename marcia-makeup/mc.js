(()=>{const D=window.MC,sp=[...document.querySelectorAll('.sp')],lv=[...document.querySelectorAll('.lvl')],kn=document.getElementById('kn'),ds=document.getElementById('ds'),go=document.getElementById('go');
function set(i){sp.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));lv.forEach((l,k)=>l.hidden=k!==i);kn.style.left=(i/(sp.length-1)*100)+'%';ds.textContent=D.l[i].s;
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Marcia! Vi o vosso site e quero marcar uma maquilhagem nível '+(i+1)+': '+D.l[i].n.toLowerCase()+'. Que dias tens livres?')}
sp.forEach((b,k)=>b.addEventListener('click',()=>set(k)));set(0);})();
