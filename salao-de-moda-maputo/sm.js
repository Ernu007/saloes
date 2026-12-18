(()=>{const ph=window.SM.phone;
// lâmpadas à volta de cada espelho
function place(m){const bs=[...m.querySelectorAll('.bulbs i')],n=bs.length,per=[5,3,5,3];let k=0;
 const r=m.getBoundingClientRect(),w=m.offsetWidth,h=m.offsetHeight,pad=Math.max(10,parseFloat(getComputedStyle(m).paddingTop)/2);
 const pts=[];for(let i=0;i<per[0];i++)pts.push([pad+(w-2*pad)*i/(per[0]-1),pad]);for(let i=1;i<=per[1];i++)pts.push([w-pad,pad+(h-2*pad)*i/(per[1]+1)]);
 for(let i=per[2]-1;i>=0;i--)pts.push([pad+(w-2*pad)*i/(per[2]-1),h-pad]);for(let i=per[3];i>=1;i--)pts.push([pad,pad+(h-2*pad)*i/(per[3]+1)]);
 bs.forEach((b,i)=>{const p=pts[i%pts.length],s=b.offsetWidth/2;b.style.left=(p[0]-s)+'px';b.style.top=(p[1]-s)+'px'})}
const mirrors=[...document.querySelectorAll('.mirror')];const doPlace=()=>mirrors.forEach(place);doPlace();addEventListener('resize',doPlace);addEventListener('load',doPlace);
// espelho principal
const mir=document.getElementById('mir'),mimg=document.getElementById('mimg'),bulbs=[...mir.querySelectorAll('.bulbs i')];
const cards=[...document.querySelectorAll('.cd')];let cur=null;
function show(cd){if(cur===cd)return;cur=cd;cards.forEach(x=>x.classList.toggle('act',x===cd));
 mimg.src=cd.dataset.s;mimg.alt=cd.dataset.n;mimg.classList.remove('sw');void mimg.offsetWidth;mimg.classList.add('sw');
 mir.classList.remove('flash');void mir.offsetWidth;mir.classList.add('flash');
 document.getElementById('mname').textContent=cd.dataset.n;document.getElementById('mdate').textContent='Feito a '+cd.dataset.d;
 document.getElementById('mwa').href='https://wa.me/258'+ph+'?text='+encodeURIComponent('Olá Salão de Moda Maputo! Quero este look: '+cd.dataset.n+' (a vossa foto de '+cd.dataset.d+'). Quanto fica e quando posso ir?');
 const vis=cards.filter(x=>!x.hidden),idx=vis.indexOf(cd),lit=Math.round((idx+1)/vis.length*bulbs.length);bulbs.forEach((b,i)=>b.classList.toggle('on',i<lit))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(e.target)}),{rootMargin:'-45% 0px -45% 0px'});
cards.forEach(cd=>{io.observe(cd);cd.querySelector('.tb').addEventListener('click',()=>{show(cd);if(innerWidth<900)scrollTo({top:document.getElementById('espelho').offsetTop+60,behavior:'smooth'})})});
show(cards[0]);
document.querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chips button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
 const f=b.dataset.f;cards.forEach(cd=>cd.hidden=!!f&&!cd.dataset.t.split(' ').includes(f));cur=null;show(cards.find(x=>!x.hidden))}));
// espelho final acende ao aparecer
const fin=document.querySelector('.fin-m');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();[...fin.querySelectorAll('.bulbs i')].forEach((b,i)=>setTimeout(()=>b.classList.add('on'),i*70))}},{threshold:.4}).observe(fin);
})();
