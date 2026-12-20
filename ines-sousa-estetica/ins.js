(()=>{const D=window.IS,pre=document.querySelector('.pre'),hero=document.querySelector('.hero');
const go=()=>{pre.classList.add('out');hero.classList.add('on')};setTimeout(go,1300);setTimeout(go,4000);
const A={};let cur=null;const img=document.getElementById('zimg'),zq=document.getElementById('zq'),zo=document.getElementById('zo'),fl=document.getElementById('fl'),nm=document.getElementById('nm'),btn=document.getElementById('go');
function upd(){const ks=Object.keys(A).filter(k=>A[k].length);fl.innerHTML='';
 if(!ks.length){fl.innerHTML='<li class="em">Ainda sem zonas escolhidas.</li>'}
 let m='Olá Inês! Vi o teu site e quero marcar uma consulta personalizada.';const n=nm.value.trim();if(n)m='Olá Inês! Chamo-me '+n+'. Vi o teu site e quero marcar uma consulta personalizada.';
 ks.forEach(k=>{const z=D.z.find(x=>x.k===k);const li=document.createElement('li');li.innerHTML='<b></b>';li.firstChild.textContent=z.n+' · '+z.t;li.append(A[k].join(', '));fl.append(li);m+='\n'+z.n+' ('+z.t+'): '+A[k].join(', ')});
 document.querySelectorAll('.zn').forEach(b=>b.classList.toggle('done',!!(A[b.dataset.k]&&A[b.dataset.k].length)));
 btn.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m+(ks.length?'\nQuando tens vaga?':''))}
function pick(k){cur=k;const z=D.z.find(x=>x.k===k);document.querySelectorAll('.zn').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k?'true':'false'));
 img.classList.add('fade');setTimeout(()=>{img.src='assets/'+z.ph;img.alt=z.t+': trabalho real da Inês Sousa Estética';img.classList.remove('fade')},250);
 document.getElementById('zqt').textContent=z.q;zo.innerHTML='';A[k]=A[k]||[];
 z.o.forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.setAttribute('aria-pressed',A[k].includes(o)?'true':'false');
  b.onclick=()=>{const i=A[k].indexOf(o);if(i<0)A[k].push(o);else A[k].splice(i,1);b.setAttribute('aria-pressed',i<0?'true':'false');upd()};zo.append(b)});zq.hidden=false}
document.querySelectorAll('.zn').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.k)));nm.addEventListener('input',upd);upd();
const baw=document.getElementById('baw'),bar=document.getElementById('bar');bar.addEventListener('input',()=>baw.style.setProperty('--x',bar.value+'%'));
const T=new Date(D.draw).getTime(),cd=document.getElementById('cd');function tick(){let s=Math.max(0,(T-Date.now())/1000);
 if(s<=0){cd.innerHTML='<span>Chegou o dia do sorteio. Vê o resultado no Instagram da Inês.</span>';return}
 document.getElementById('cdd').textContent=Math.floor(s/86400);document.getElementById('cdh').textContent=Math.floor(s%86400/3600);document.getElementById('cdm').textContent=Math.floor(s%3600/60);setTimeout(tick,30000)}tick();
})();
