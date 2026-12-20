(()=>{const D=window.TF,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),60));setTimeout(()=>hero.classList.add('on'),2500);
let P=-1,num=Math.floor(Math.random()*40)+11;const tk=document.getElementById('tk'),led=document.getElementById('led'),tn=document.getElementById('tn'),ti=document.getElementById('ti'),td=document.getElementById('td'),pe=document.getElementById('pe'),go=document.getElementById('go');
const pad=n=>String(n).padStart(3,'0');led.textContent=pad(num);
function msg(){let m='Olá Ty Feu! Vi o teu site.';if(P>=0)m+=' Tirei a senha '+pad(num)+' e quero: '+D.p[P][1]+(pe.checked?', e também os pés':'')+'.';m+=' Como está a fila agora?';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.pk').forEach(b=>b.addEventListener('click',()=>{P=+b.dataset.i;num++;document.querySelectorAll('.pk').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 led.textContent=pad(num);tn.textContent=pad(num);ti.src='assets/'+D.p[P][0];ti.alt=D.p[P][1];ti.hidden=false;td.textContent=D.p[P][1];tk.classList.remove('print');void tk.offsetWidth;tk.classList.add('print');msg()}));
pe.addEventListener('change',msg);msg();})();
