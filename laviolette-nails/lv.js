(()=>{const L=window.LV,hand=document.getElementById('hand'),tot=document.getElementById('tot');let col='Nude';
const mt=n=>n.toLocaleString('pt-PT').replace(/\s/g,'.')+' MT';
function upd(paint){const sv=+document.querySelector('input[name=sv]:checked').value,[nm,pr,st]=L.sv[sv];
 const pe=[...document.querySelectorAll('input[name=pe]:checked')].map(i=>L.pe[+i.value]);const t=pr+pe.reduce((a,b)=>a+b[1],0);
 hand.classList.remove('solid','french','fade');hand.classList.add(st);
 if(paint){hand.classList.remove('paint');void hand.getBoundingClientRect();hand.classList.add('paint')}
 tot.textContent=mt(t);document.getElementById('hn').textContent=nm+' · '+col;
 const msg='Olá Laviolette! Montei no teu site: '+nm+' ('+pr+' MT), cor '+col.toLowerCase()+(pe.length?', mais '+pe.map(p=>p[0].replace('Pés: ','pés com ')+' ('+p[1]+' MT)').join(' e '):'')+'. Total da tabela: '+mt(t)+'. Que dia podes vir a minha casa?';
 document.getElementById('send').href='https://wa.me/258'+L.phone+'?text='+encodeURIComponent(msg)}
document.querySelectorAll('input[name=sv],input[name=pe]').forEach(i=>i.addEventListener('change',()=>upd(true)));
document.querySelectorAll('.sw').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
 document.documentElement.style.setProperty('--nc',b.dataset.c);col=b.dataset.n;upd(true)}));
upd(false);
})();
