(()=>{
const btnFazer=document.getElementById('btn-fazer'),btnAprender=document.getElementById('btn-aprender');
const panelFazer=document.getElementById('panel-fazer'),panelAprender=document.getElementById('panel-aprender');
function showFazer(){panelFazer.classList.add('show');panelAprender.classList.remove('show');btnFazer.setAttribute('aria-pressed','true');btnAprender.setAttribute('aria-pressed','false')}
function showAprender(){panelAprender.classList.add('show');panelFazer.classList.remove('show');btnAprender.setAttribute('aria-pressed','true');btnFazer.setAttribute('aria-pressed','false');panelAprender.scrollIntoView({behavior:'smooth',block:'start'})}
btnFazer.addEventListener('click',showFazer);
btnAprender.addEventListener('click',showAprender);

const want=new Set(),cards=[...document.querySelectorAll('.cd')],bt=document.getElementById('bt'),sugg=document.getElementById('sugg');
let pick=null;

function rank(){
  cards.forEach(c=>{
    const tag=c.dataset.w,hit=want.has(tag);
    c.classList.toggle('top',want.size>0&&hit);
    c.classList.toggle('dim',want.size>0&&!hit);
    c.querySelector('.m').textContent=(want.size>0&&hit)?'✓ combina com o que escolheste':'';
  });
}

document.querySelectorAll('.ch').forEach(b=>b.addEventListener('click',()=>{
  const w=b.dataset.w;
  if(want.has(w)){want.delete(w)}else{want.add(w)}
  b.setAttribute('aria-pressed',want.has(w));
  rank();
}));

document.querySelectorAll('.pk').forEach(b=>b.addEventListener('click',()=>{
  const isSame=pick===b.dataset.i;
  document.querySelectorAll('.pk').forEach(x=>x.setAttribute('aria-pressed','false'));
  if(isSame){
    pick=null;
    bt.textContent='Escolhe um estilo acima ou fala directamente connosco';
    sugg.textContent='Sugestão de mensagem: "Olá! Vi o vosso site e quero marcar unhas."';
  }else{
    pick=b.dataset.i;
    b.setAttribute('aria-pressed','true');
    const label=b.dataset.l;
    bt.textContent='Escolheste: '+label;
    sugg.textContent='Sugestão de mensagem: "Olá! Vi o vosso site e quero marcar unhas estilo '+label+'."';
  }
}));

// carousel dots: reflect which card is in view
const track=document.getElementById('cards'),dots=[...document.querySelectorAll('#trackDots i')];
function syncDots(){
  if(!track||!dots.length)return;
  const idx=Math.round(track.scrollLeft/(track.scrollWidth/cards.length));
  dots.forEach((d,i)=>d.classList.toggle('on',i===Math.min(idx,dots.length-1)));
}
if(track){track.addEventListener('scroll',()=>{clearTimeout(track._t);track._t=setTimeout(syncDots,60)},{passive:true});syncDots()}
})();
