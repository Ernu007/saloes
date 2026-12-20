(()=>{const D=window.IZ,mk=[...document.querySelectorAll('.mk')],st=[...document.querySelectorAll('.set')],hair=document.getElementById('hair'),nn=document.getElementById('ln-n'),dd=document.getElementById('ln-d'),go=document.getElementById('go');
function set(i){const l=D.l[i],y=l.y;hair.setAttribute('d','M62 40 Q100 0 138 40 L146 '+y+' Q100 '+(y+16)+' 54 '+y+' Z');mk.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));st.forEach((s,k)=>s.hidden=k!==i);nn.textContent=l.n;dd.textContent=l.d;
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Iza! Vi o vosso site e quero marcar tranças '+['curtas','pelos ombros','até à cintura','com ondas soltas'][i]+'. Que dias tens livres?')}
mk.forEach((b,k)=>b.addEventListener('click',()=>set(k)));set(2);})();
