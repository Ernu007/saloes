(()=>{const ph=window.JS.phone,card=document.getElementById('card');let N='',D='',G=null;
const on=()=>card.classList.add('on');document.getElementById('flip').addEventListener('click',()=>card.classList.toggle('on'));
function upd(){document.getElementById('cnm').textContent=N||'O teu nome';document.getElementById('cdy').textContent=D?'Prefere '+D.toLowerCase():'Dia por escolher';
 document.getElementById('cds').textContent=G?'Design publicado a '+G.d:'Design por escolher';const im=document.getElementById('cimg');if(G){im.src=G.s;im.hidden=false}else im.hidden=true;
 let t='Olá Jessy! '+(N?'Chamo-me '+N+'. ':'')+'Fiz o meu cartão no teu site e quero marcar';if(G)t+=' o design que publicaste a '+G.d;if(D)t+=(D==='Sábado'?', de preferência no sábado':', de preferência na '+D.toLowerCase()+'-feira');t+='. Quando tens vaga?';
 document.getElementById('go').href='https://wa.me/258'+ph+'?text='+encodeURIComponent(t)}
document.getElementById('nm').addEventListener('input',e=>{N=e.target.value.trim().slice(0,24);on();upd()});
document.querySelectorAll('.dy').forEach(b=>b.addEventListener('click',()=>{D=b.textContent;document.querySelectorAll('.dy').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));on();upd()}));
document.querySelectorAll('.gp').forEach(b=>b.addEventListener('click',()=>{G={s:b.dataset.s,d:b.dataset.d};document.querySelectorAll('.gp').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));on();upd()}));
upd();
})();
