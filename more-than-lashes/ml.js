(()=>{const D=window.ML,rg=document.getElementById('rg'),imgs=[...document.querySelectorAll('#stk img')],lb=document.getElementById('lb'),mt=document.getElementById('mt'),go=document.getElementById('go');
imgs.forEach((im,i)=>im.style.setProperty('--r',((i%3)-1)*3+'deg'));
function upd(){const v=+rg.value;imgs.forEach((im,i)=>{im.classList.toggle('on',i===v);im.classList.toggle('nb',Math.abs(i-v)===1)});lb.textContent=D.l[v];
 const m='Olá Nanda! Vi o site da More Than Lashes e quero marcar pestanas com efeito '+D.l[v].toLowerCase()+(mt.checked?'. Já tenho extensões, é para manutenção':'')+'. Quando tens vaga?';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
rg.addEventListener('input',upd);mt.addEventListener('change',upd);upd();})();
