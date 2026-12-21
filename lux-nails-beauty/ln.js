(()=>{const D=window.LN,go=document.getElementById('go'),bt=document.getElementById('bt');
const tgs=[...document.querySelectorAll('.tg')],panels=[...document.querySelectorAll('.panel')];
let mode='salao';
function render(){tgs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
panels.forEach(p=>p.classList.toggle('show',p.dataset.mode===mode));
const info=D.modes[mode];bt.textContent=info.bar;go.textContent=info.cta;
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(info.msg)}
tgs.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;render()}));
render();})();
