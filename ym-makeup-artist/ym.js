(function(){
'use strict';
var doc=document;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof window.gsap!=='undefined'&&typeof window.ScrollTrigger!=='undefined';
var $=function(s,c){return (c||doc).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};
var WA='https://wa.me/258869319928?text=';

/* radio groups with arrow keys */
function radios(group,onPick){
  var bs=$$('[role=radio]',group);
  function pick(b,focus){
    bs.forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on?'true':'false');x.tabIndex=on?0:-1});
    if(focus)b.focus();onPick(b);
  }
  bs.forEach(function(b,i){
    b.addEventListener('click',function(){pick(b)});
    b.addEventListener('keydown',function(e){
      var k=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:0;if(!k)return;
      e.preventDefault();pick(bs[(i+k+bs.length)%bs.length],true);
    });
  });
  return pick;
}

/* ---------- glam meter ---------- */
var LOOKS={
  soft:{name:'Soft Glam',price:'MZN 2.600',dur:'50 min',m:'33.33%',desc:'Pele luminosa e olhar leve. Para o dia, para o trabalho ou para um evento em que queres parecer tu, só que no teu melhor.',cta:'Marcar Soft Glam',href:WA+encodeURIComponent('Olá YM, quero marcar Soft Glam (MZN 2.600).')},
  full:{name:'Full Glam',price:'MZN 2.800',dur:'1h',m:'66.66%',desc:'Olhar marcado, pestanas e contorno definidos. Pensado para a noite, para a festa e para as fotografias com flash.',cta:'Marcar Full Glam',href:WA+encodeURIComponent('Olá YM, quero marcar Full Glam (MZN 2.800).')},
  noiva:{name:'Noiva',price:'desde MZN 6.500',dur:'1 a 3 dias',m:'100%',desc:'Pacotes de 1, 2 ou 3 dias de make. Escolhe abaixo quantos dias o teu casamento precisa.',cta:'Ver pacotes de noiva',href:'#noiva'}
};
var meter=$('.meter');
if(meter){
  var lkCta=$('[data-look-cta]');
  radios(meter,function(b){
    var d=LOOKS[b.dataset.look];
    $('[data-name]').textContent=d.name;$('[data-price]').textContent=d.price;$('[data-dur]').textContent=d.dur;$('[data-desc]').textContent=d.desc;
    $('[data-look-cta-t]').textContent=d.cta;lkCta.href=d.href;
    if(d.href.charAt(0)==='#'){lkCta.removeAttribute('target');lkCta.removeAttribute('rel')}else{lkCta.target='_blank';lkCta.rel='noopener'}
    meter.style.setProperty('--m',d.m);$('.meter-bar i').style.width=d.m;
    $$('.lk-img').forEach(function(im){im.classList.toggle('is-on',im.dataset.k===b.dataset.look)});
    if(hasG&&!reduced)gsap.fromTo('.lk-price',{y:14,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'});
  });
}

/* ---------- bride calendar ---------- */
var PACK={1:['Simples','1 dia','MZN 6.500'],2:['Glam','2 dias','MZN 12.000'],3:['Full','3 dias','MZN 16.500']};
var bp=$('.br-pick');
if(bp){
  radios(bp,function(b){
    var n=+b.dataset.days,p=PACK[n];
    $$('.cal-day').forEach(function(c){c.classList.toggle('is-on',+c.dataset.d<=n)});
    $('[data-bprice]').textContent=p[2];$('[data-bname]').textContent='Pacote Noiva '+p[0]+', '+p[1];
    $('[data-bcta]').href=WA+encodeURIComponent('Olá YM, quero o Pacote Noiva '+p[0]+' ('+p[1]+'), '+p[2]+'. A data é: ');
    if(hasG&&!reduced)gsap.fromTo('[data-bprice]',{y:16,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'});
  });
  $$('.cal-day').forEach(function(c){c.classList.toggle('is-on',+c.dataset.d<=2)});
}

/* ---------- today in the hours table ---------- */
var today=$('.hours li[data-day="'+new Date().getDay()+'"]');if(today)today.classList.add('is-today');

/* ---------- strips lightbox ---------- */
var lb=$('.lb'),lbImg=$('.lb-img'),lbCap=$('.lb-cap'),lastBtn=null;
$$('.strip').forEach(function(b){
  b.addEventListener('click',function(){
    if(!lb||!lb.showModal)return;lastBtn=b;
    lbImg.src=b.dataset.full;lbImg.alt=$('img',b).alt;lbCap.textContent=b.dataset.cap;lb.showModal();
  });
});
if(lb){
  $('.lb-x').addEventListener('click',function(){lb.close()});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  lb.addEventListener('close',function(){if(lastBtn)lastBtn.focus()});
}
var strips=$$('.strip');if(strips[0])strips[0].classList.add('is-lead');

function paintAll(){$$('.paint').forEach(function(e){e.style.setProperty('--s','100%')})}
if(!hasG){paintAll();var px=$('.pre');if(px)px.style.display='none';return}
gsap.registerPlugin(ScrollTrigger);
if(reduced){paintAll();var p0=$('.pre');if(p0)p0.style.display='none';return}

/* ---------- the travelling brush paints each title ---------- */
var brush=$('.brush-fly'),busy=null;
function paint(em,delay){
  if(!em||!brush)return;
  if(busy){busy.progress(1)}
  var r=em.getBoundingClientRect(),x0=r.left+scrollX,y0=r.top+scrollY+r.height*.74;
  var bw=brush.offsetWidth,bh=brush.offsetHeight||bw*2.07;
  var o={s:0};
  busy=gsap.timeline({delay:delay||0,onComplete:function(){busy=null}})
    .set(brush,{x:x0-bw/2-40,y:y0-bh*.12-60,rotation:38,opacity:0})
    .to(brush,{x:x0-bw/2,y:y0-bh*.12,opacity:1,duration:.35,ease:'power2.out'})
    .to(brush,{x:x0+r.width-bw/2,duration:.9,ease:'power1.inOut'})
    .to(o,{s:100,duration:.9,ease:'power1.inOut',onUpdate:function(){em.style.setProperty('--s',o.s+'%')}},'<')
    .to(brush,{rotation:'+=6',yoyo:true,repeat:5,duration:.075,ease:'sine.inOut'},'<')
    .to(brush,{y:'-=70',x:'+=30',opacity:0,rotation:20,duration:.4,ease:'power2.in'});
}
$$('[data-paint]').forEach(function(h){
  var em=$('.paint',h);
  ScrollTrigger.create({trigger:h,start:'top 72%',once:true,onEnter:function(){paint(em)}});
});

/* ---------- preloader: powder bloom, then the hero ---------- */
var pre=$('.pre');
var intro=gsap.timeline({paused:true});
intro.from('.hero .ln',{yPercent:110,opacity:0,duration:1,stagger:.1,ease:'power4.out'})
     .from('.hero-fig',{clipPath:'inset(0 0 0 100%)',duration:1.3,ease:'expo.inOut'},'<')
     .from('.hero .kicker, .lede, .hero-cta, .hero-facts',{y:24,opacity:0,duration:.8,stagger:.08,ease:'power3.out'},'<.3')
     .from('.hero-brush',{y:-260,rotation:-30,opacity:0,duration:1.3,ease:'back.out(1.3)'},'<.1')
     .add(function(){paint($('.hero .paint'))},'-=.3');
var started=false;function go(){if(started)return;started=true;intro.play()}
if(pre){
  var tl=gsap.timeline({onComplete:function(){pre.remove()}});
  tl.from('.pre-mark',{y:40,opacity:0,duration:.8,ease:'power3.out'})
    .to('.pre-dust',{scale:1.5,duration:1.2,ease:'power2.out'},'<.2')
    .from('.pre-sub',{opacity:0,y:10,duration:.5},'<.3')
    .to(pre,{clipPath:'circle(0% at 50% 50%)',duration:.9,ease:'expo.inOut',onStart:go},'+=.25');
  gsap.set(pre,{clipPath:'circle(75% at 50% 50%)'});
  setTimeout(function(){if(doc.body.contains(pre))pre.remove();go()},4000);
}else go();

/* hero brush follows the pointer a little */
var hb=$('.hero-brush');
if(hb&&window.matchMedia('(hover:hover)').matches){
  var rot=gsap.quickTo(hb,'rotation',{duration:.9,ease:'power3'}),ty=gsap.quickTo(hb,'y',{duration:.9,ease:'power3'});
  $('.hero').addEventListener('pointermove',function(e){rot(24+(e.clientX/innerWidth-.5)*18);ty((e.clientY/innerHeight-.5)*24)});
}
gsap.to('.hero-fig img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* ---------- 06h to 21h: the day passes over the same face ---------- */
var day=$('.day'),stage=$('.day-stage');
if(day&&stage){
  var driver=doc.createElement('div');driver.className='day-driver';
  stage.parentNode.insertBefore(driver,stage);driver.appendChild(stage);
  day.classList.add('is-live');
  var steps=$$('.day-steps li'),clock=$('[data-clock]'),sun=$('.day-sun'),last=-1;
  // hour, sky top rgba, sky bottom rgba, night veil, sun colour
  var K=[
    [6, [80,100,190,.75],[255,150,120,.55],.42,[255,190,160]],
    [9, [255,246,228,.55],[255,228,190,.35],.06,[255,240,210]],
    [13,[255,255,255,.6],[255,244,220,.4],0,[255,252,236]],
    [17,[255,160,70,.75],[200,80,40,.55],.1,[255,170,90]],
    [21,[25,35,95,.9],[8,8,30,.75],.58,[214,222,255]]
  ];
  function mix(a,b,t){return a.map(function(v,i){return v+(b[i]-v)*t})}
  function rgba(c){return 'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+(c[3]===undefined?1:c[3].toFixed(3))+')'}
  function size(){driver.style.height=(stage.offsetHeight+4*Math.max(460,innerHeight*.9))+'px'}
  size();
  function draw(p){
    var h=6+15*p,i=0;while(i<K.length-2&&h>K[i+1][0])i++;
    var a=K[i],b=K[i+1],t=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));
    stage.style.setProperty('--sky1',rgba(mix(a[1],b[1],t)));
    stage.style.setProperty('--sky2',rgba(mix(a[2],b[2],t)));
    stage.style.setProperty('--night',(a[3]+(b[3]-a[3])*t).toFixed(3));
    stage.style.setProperty('--sun',rgba(mix(a[4],b[4],t)));
    stage.style.setProperty('--dp',p.toFixed(4));
    var mins=Math.round((h*60)/5)*5,hh=Math.floor(mins/60),mm=mins%60;
    clock.textContent=(hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm;
    var W=stage.offsetWidth,H=stage.offsetHeight,u=(h-6)/15;
    gsap.set(sun,{x:W*(.1+.8*u)-45,y:H*(.58-.42*Math.sin(Math.PI*u))-45});
    var k=0;[7.5,11,15,19].forEach(function(m,j){if(h>=m)k=j+1});
    if(k!==last){last=k;steps.forEach(function(s,j){s.classList.toggle('is-on',j===k)})}
  }
  draw(0);
  ScrollTrigger.create({trigger:driver,start:'top top',end:function(){return '+='+(driver.offsetHeight-stage.offsetHeight)},onUpdate:function(s){draw(s.progress)},onRefreshInit:size});
}

/* ---------- strips: the lead photo moves on its own while visible ---------- */
var lead=0,timer=null,sw=$('.strips');
function cycle(){strips[lead].classList.remove('is-lead');lead=(lead+1)%strips.length;strips[lead].classList.add('is-lead')}
if(sw&&window.matchMedia('(min-width:701px)').matches){
  ScrollTrigger.create({trigger:sw,start:'top 85%',end:'bottom 15%',onToggle:function(s){clearInterval(timer);if(s.isActive)timer=setInterval(cycle,2600)}});
}

/* ---------- reveals ---------- */
var RV='.lk-head > *, .bk-steps li, .faq details, .hours li, .br-head > *, .pt-head > *';
gsap.set(RV,{y:30,opacity:0});
ScrollTrigger.batch(RV,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.8,stagger:.06,ease:'power3.out',clearProps:'transform,opacity'})}});
gsap.from('.strip',{yPercent:30,opacity:0,duration:1,stagger:.06,ease:'power3.out',scrollTrigger:{trigger:'.strips',start:'top 85%'}});
gsap.from('.quote blockquote p',{yPercent:20,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.quote',start:'top 75%'}});

/* ---------- magnetic pills ---------- */
if(window.matchMedia('(hover:hover)').matches){
  $$('.mag').forEach(function(el){
    var qx=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.22);qy((e.clientY-r.top-r.height/2)*.3)});
    el.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
}
gsap.from('.foot .f-word',{yPercent:30,opacity:0,ease:'none',scrollTrigger:{trigger:'.foot',start:'top 80%',end:'bottom bottom',scrub:.5}});
window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
