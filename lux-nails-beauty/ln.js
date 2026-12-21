(()=>{const D=window.LN,go=document.getElementById('go'),bt=document.getElementById('bt'),heroInfo=document.getElementById('heroInfo'),hswitch=document.getElementById('heroSwitch');
const modeBtns=[...document.querySelectorAll('[data-mode]')],panels=[...document.querySelectorAll('.panel')];
let mode='salao';
function render(){
  modeBtns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  panels.forEach(p=>p.classList.toggle('show',p.dataset.mode===mode));
  if(hswitch)hswitch.dataset.active=mode;
  const info=D.modes[mode];
  if(bt)bt.textContent=info.bar;
  if(go){go.textContent=info.cta;go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(info.msg);}
  if(heroInfo)heroInfo.textContent=info.hero;
}
modeBtns.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;render()}));
render();

/* sticky nav solidifies on scroll */
const hd=document.getElementById('hd');
function onScroll(){if(hd)hd.classList.toggle('sc',window.scrollY>40)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* gallery carousel controls */
const car=document.getElementById('carousel'),prev=document.getElementById('carPrev'),next=document.getElementById('carNext');
if(car&&prev&&next){
  function step(){const f=car.querySelector('figure');return f?f.getBoundingClientRect().width+14:300}
  prev.addEventListener('click',()=>car.scrollBy({left:-step(),behavior:'smooth'}));
  next.addEventListener('click',()=>car.scrollBy({left:step(),behavior:'smooth'}));
}
})();
