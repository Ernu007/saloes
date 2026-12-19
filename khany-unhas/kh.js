(()=>{const K=window.KH;let D=-1,H=-1;const sw=document.getElementById('sw'),sl=document.getElementById('slots');
const pre=(D,n)=>['Segunda','Terça','Quarta','Quinta','Sexta'].includes(n)?'na '+n.toLowerCase()+'-feira':n==='Sábado'?'no sábado':'no domingo';
function svs(){return [...document.querySelectorAll('.sv input:checked')].map(i=>i.value.toLowerCase())}
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1]}
function upd(){const s=svs(),d=K.d[D];const txt=H<0?'Escolhe uma hora.':d.n+' às '+H+'h'+(s.length?', '+list(s):'');document.getElementById('sum').textContent=txt;
 const m=H<0?'Olá Khany! Vi o teu site e quero marcar '+pre(D,d.n)+'.':'Olá Khany! Vi o teu site e queria marcar '+pre(D,d.n)+' às '+H+'h'+(s.length?' para '+list(s):'')+'. Tens vaga?';
 document.getElementById('go').href='https://wa.me/258'+K.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.dy').forEach(b=>b.addEventListener('click',()=>{D=+b.dataset.d;H=-1;const d=K.d[D];document.querySelectorAll('.dy').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 document.getElementById('dl').textContent=d.n+': aberto das '+d.o+'h às '+d.f+'h. A que horas chegas?';
 let h='';for(let t=d.o;t<d.f;t++)h+='<button class="sl" data-h="'+t+'" aria-pressed="false" style="animation-delay:'+(t-d.o)*30+'ms">'+t+'h00</button>';sl.innerHTML=h;sw.hidden=false;upd()}));
sl.addEventListener('click',e=>{const b=e.target.closest('.sl');if(!b)return;H=+b.dataset.h;sl.querySelectorAll('.sl').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));upd()});
document.querySelectorAll('.sv input').forEach(i=>i.addEventListener('change',upd));
})();
