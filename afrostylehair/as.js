(()=>{const D=window.AS,want=new Set(),cards=[...document.querySelectorAll('.cd')],go=document.getElementById('go'),bt=document.getElementById('bt');let pick=null;
function rank(){const sc=D.h.map((h,i)=>({i,s:h.w.filter(w=>want.has(w)).length}));const ord=[...sc].sort((a,b)=>b.s-a.s||a.i-b.i),max=ord[0].s;
ord.forEach((o,k)=>{const c=cards[o.i];c.style.order=k;c.classList.toggle('top',want.size>0&&o.s===max&&max>0);c.classList.toggle('dim',want.size>0&&o.s===0);
const hit=D.h[o.i].w.filter(w=>want.has(w)).map(w=>D.w[w]);c.querySelector('.m').textContent=hit.length?'✓ '+hit.join(' · '):''});if(pick===null)msg()}
function msg(){const l=document.querySelector('input[name=l]:checked').value,h=pick!==null?D.h[pick].n:null,ws=[...want].map(w=>D.w[w].toLowerCase());
bt.textContent=h?h+' · '+l:'Escolhe uma trança acima';go.textContent=h?'Marcar '+h:'Marcar';
let m='Olá Telma! Vi o vosso site e quero marcar tranças'+(h?' '+h:'')+(l==='Alto Maé'?' no ':' na ')+l+'.';if(ws.length)m+=' Quero: '+ws.join(', ')+'.';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.ch').forEach(b=>b.addEventListener('click',()=>{const w=b.dataset.w;want.has(w)?want.delete(w):want.add(w);b.setAttribute('aria-pressed',want.has(w));rank();msg()}));
document.querySelectorAll('.pk').forEach(b=>b.addEventListener('click',()=>{pick=+b.dataset.i;document.querySelectorAll('.pk').forEach(x=>x.setAttribute('aria-pressed',x===b));msg()}));
document.querySelectorAll('input[name=l]').forEach(r=>r.addEventListener('change',msg));msg();})();
