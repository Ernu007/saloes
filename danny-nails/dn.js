(()=>{const D=window.DN;let T=-1;const qa=document.getElementById('qa'),note=document.getElementById('note');
function upd(){const n2=document.getElementById('n2');let m='Olá Danny! Vi o teu site e quero marcar acrílicas.';
 if(T<0){n2.textContent='e eu levo... escolhe uma dica'}else{const t=D.t[T],a=qa.value.trim();n2.textContent='e eu levo '+t.d+(a?': '+a:'');m+=' E já levo '+t.d+(a?': '+a:'')+' 😄 Quando tens vaga?'}
 if(T<0)m+=' Quando tens vaga?';document.getElementById('go').href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
document.querySelectorAll('.tp').forEach(b=>b.addEventListener('click',()=>{T=+b.dataset.i;document.querySelectorAll('.tp').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 document.getElementById('qq').textContent=D.t[T].q;document.getElementById('ql').hidden=false;qa.value='';note.classList.remove('pop');void note.offsetWidth;note.classList.add('pop');upd()}));
qa.addEventListener('input',upd);upd();
})();
