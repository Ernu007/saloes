(()=>{const ph=window.LBS.phone,K='lbs-quadro';let saved=[];try{saved=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
const pins=[...document.querySelectorAll('.pin')],cnt=document.getElementById('cnt'),mb=document.getElementById('mybd'),dlg=document.getElementById('dlg');
function sync(pop){pins.forEach(p=>p.querySelector('.sv').setAttribute('aria-pressed',saved.includes(p.dataset.s)?'true':'false'));
 pins.forEach(p=>p.querySelector('.sv').textContent=saved.includes(p.dataset.s)?'Guardado':'Guardar');
 cnt.textContent=saved.length;if(pop){mb.classList.remove('pop');void mb.offsetWidth;mb.classList.add('pop')}
 try{localStorage.setItem(K,JSON.stringify(saved))}catch(e){}
 const dg=document.getElementById('dg');dg.innerHTML='';const by=Object.fromEntries(pins.map(p=>[p.dataset.s,p.dataset.d]));
 saved.forEach(s=>{const f=document.createElement('figure');f.innerHTML='<img src="'+s+'" alt="Foto guardada de '+by[s]+'"><button aria-label="Tirar do quadro">✕</button>';f.querySelector('button').onclick=()=>{saved=saved.filter(x=>x!==s);sync()};dg.appendChild(f)});
 document.getElementById('de').hidden=saved.length>0;
 const msg=saved.length?'Olá Liliana! Montei o meu quadro no teu site com '+saved.length+' inspiração(ões) tuas:\n'+saved.map(s=>'• a tua foto de '+by[s]).join('\n')+'\nQuanto fica e quando tens vaga?':'Olá Liliana! Vi o teu site e quero fazer as unhas.';
 document.getElementById('dsend').href='https://wa.me/258'+ph+'?text='+encodeURIComponent(msg)}
pins.forEach(p=>p.querySelector('.sv').addEventListener('click',()=>{const s=p.dataset.s;saved=saved.includes(s)?saved.filter(x=>x!==s):[...saved,s];sync(true)}));
mb.addEventListener('click',()=>dlg.showModal());document.getElementById('dx').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
saved=saved.filter(s=>pins.some(p=>p.dataset.s===s));sync();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});pins.forEach(p=>io.observe(p));
})();
