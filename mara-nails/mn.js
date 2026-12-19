(()=>{const ph=window.MN.phone,np=document.getElementById('np'),its=[...document.querySelectorAll('.it')];
function pick(b){document.querySelectorAll('.sh').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
 np.setAttribute('d',b.dataset.d);const s=b.dataset.s,name=b.firstChild.textContent;let n=0;
 its.forEach(it=>{const on=it.dataset.t.split(' ').includes(s);it.classList.toggle('off',!on);if(on){n++;it.classList.remove('pop');void it.offsetWidth;it.classList.add('pop')}});
 document.getElementById('cnt').textContent=n+' trabalhos reais da Mara em formato '+name.toLowerCase();
 document.getElementById('send').href='https://wa.me/258'+ph+'?text='+encodeURIComponent('Olá Mara! Vi o teu site e quero unhas em formato '+name.toLowerCase()+'. Quanto fica e que dia podes vir a minha casa?')}
document.querySelectorAll('.sh').forEach(b=>b.addEventListener('click',()=>pick(b)));
pick(document.querySelector('.sh[aria-pressed=true]'));
})();
