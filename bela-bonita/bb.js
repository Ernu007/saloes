(function(){
'use strict';
var doc=document;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof window.gsap!=='undefined'&&typeof window.ScrollTrigger!=='undefined';
var $=function(s,c){return (c||doc).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};

/* ---------- open / closed, in Maputo time ---------- */
var HRS={0:[600,1170],1:[480,1170],2:[480,1170],3:[480,1170],4:[480,1170],5:[480,1170],6:[480,1170]};
function fmt(m){var h=Math.floor(m/60),mm=m%60;return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm}
try{
  var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Maputo',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
  var get=function(t){for(var i=0;i<parts.length;i++)if(parts[i].type===t)return parts[i].value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(get('weekday')),now=(+get('hour')%24)*60+(+get('minute'));
  var h=HRS[day],open=now>=h[0]&&now<h[1],msg;
  if(open)msg='<b>Aberto agora.</b> Hoje fecha às '+fmt(h[1])+'.';
  else if(now<h[0])msg='<b>Fechado agora.</b> Hoje abre às '+fmt(h[0])+'.';
  else{var n=HRS[(day+1)%7];msg='<b>Fechado agora.</b> Amanhã abre às '+fmt(n[0])+'.'}
  var st=$('[data-status]');if(st)st.innerHTML=msg+' Segunda a sábado 08:00 às 19:30, domingo 10:00 às 19:30.';
  var op=$('[data-open]');if(op)op.textContent=open?'Aberto agora, até às '+fmt(h[1]):'Aberto todos os dias';
  var td=$('.week li[data-day="'+day+'"]');if(td)td.classList.add('is-today');
}catch(e){}

if(!hasG){var px=$('.pre');if(px)px.style.display='none';return}
gsap.registerPlugin(ScrollTrigger);
if(reduced){var p0=$('.pre');if(p0)p0.style.display='none';return}

/* ---------- the mirror: each scroll step shows a new reflection ---------- */
var mirror=$('.mirror'),stage=$('.mr-stage');
var CAPS=['Logótipo real da Bela Bonita.','Reflexo ilustrativo: fotografia de banco de imagens, não é trabalho do salão.','Reflexo ilustrativo: fotografia de banco de imagens, não é trabalho do salão.','Reflexo ilustrativo: fotografia de banco de imagens, não é trabalho do salão.','Reflexo ilustrativo: fotografia de banco de imagens, não é trabalho do salão.','O próximo reflexo é o teu.'];
if(mirror&&stage){
  var steps=$$('.mr-step'),refs=$$('.mr-ref'),dots=$$('.mr-dots li'),cap=$('[data-mcap]'),shine=$('.mr-shine'),cur=-1,N=steps.length;
  var driver=doc.createElement('div');driver.className='mr-driver';
  stage.parentNode.insertBefore(driver,stage);driver.appendChild(stage);
  mirror.classList.add('is-live');
  function size(){driver.style.height=(stage.offsetHeight+(N-1)*Math.max(480,innerHeight*.85))+'px'}
  size();
  function show(k){
    if(k===cur)return;cur=k;
    steps.forEach(function(s,i){s.classList.toggle('is-on',i===k)});
    refs.forEach(function(r,i){r.classList.toggle('is-on',i===k)});
    dots.forEach(function(d,i){d.classList.toggle('is-on',i===k)});
    cap.textContent=CAPS[k]||'';
    gsap.fromTo(shine,{xPercent:-70},{xPercent:70,duration:1.1,ease:'power2.inOut'});
  }
  show(0);
  ScrollTrigger.create({trigger:driver,start:'top top',end:function(){return '+='+(driver.offsetHeight-stage.offsetHeight)},
    onUpdate:function(s){show(Math.min(N-1,Math.floor(s.progress*N*0.999)))},onRefreshInit:size});
  // the mirror leans toward the pointer, like a real one on a nail
  var fig=$('.mr-fig');
  if(window.matchMedia('(hover:hover)').matches){
    gsap.set(fig,{transformPerspective:900,transformOrigin:'50% 8%'});
    var ry=gsap.quickTo(fig,'rotationY',{duration:1,ease:'power3'}),rz=gsap.quickTo(fig,'rotation',{duration:1.2,ease:'power3'});
    stage.addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5;ry(x*10);rz(x*-2)});
    stage.addEventListener('pointerleave',function(){ry(0);rz(0)});
  }
}

/* ---------- preloader, then the mirror arrives ---------- */
var pre=$('.pre');
var intro=gsap.timeline({paused:true});
intro.from('.mr-fig',{y:60,opacity:0,scale:.92,duration:1.4,ease:'expo.out'})
     .from('.mr-step.is-on > *',{y:28,opacity:0,duration:.9,stagger:.09,ease:'power3.out'},'<.15')
     .add(function(){gsap.fromTo('.mr-shine',{xPercent:-70},{xPercent:70,duration:1.4,ease:'power2.inOut'})},'-=.6');
var started=false;function go(){if(started)return;started=true;intro.play()}
if(pre){
  gsap.timeline({onComplete:function(){pre.remove()}})
    .from('.pre-script',{opacity:0,y:20,duration:.9,ease:'power3.out'})
    .from('.pre-line',{scaleX:0,duration:.8,ease:'power2.inOut'},'<.3')
    .to(pre,{clipPath:'inset(0 0 100% 0)',duration:.9,ease:'expo.inOut',onStart:go},'+=.3');
  setTimeout(function(){if(doc.body.contains(pre))pre.remove();go()},3800);
}else go();

/* ---------- reveals ---------- */
var RV='.pr-head > *, .pr-card, .spa-steps li, .week li, .faq details, .vs-copy > *';
gsap.set(RV,{y:30,opacity:0});
ScrollTrigger.batch(RV,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.8,stagger:.06,ease:'power3.out',clearProps:'transform,opacity'})}});
gsap.from('.spa-fig img',{clipPath:'inset(100% 0 0 0 round 28px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.spa',start:'top 75%'}});

/* ---------- magnetic pills ---------- */
if(window.matchMedia('(hover:hover)').matches){
  $$('.mag').forEach(function(el){
    var qx=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.22);qy((e.clientY-r.top-r.height/2)*.3)});
    el.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
}
window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
