(function(){
'use strict';
var doc=document,root=doc.documentElement;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof window.gsap!=='undefined'&&typeof window.ScrollTrigger!=='undefined';
var $=function(s,c){return (c||doc).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};
var WA='https://wa.me/258848684859?text=';

/* ---------- live hours (Maputo, UTC+2, no DST) ---------- */
var HOURS={1:[8.5,18.5],2:[8.5,18.5],3:[8.5,18.5],4:[8.5,18.5],5:[8.5,18.5],6:[8.5,15],0:null};
var DAYS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function fmt(h){var hh=Math.floor(h),mm=Math.round((h-hh)*60);return (hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm}
function maputoNow(){var d=new Date(Date.now()+2*3600e3);return {day:d.getUTCDay(),h:d.getUTCHours()+d.getUTCMinutes()/60}}
function nextOpen(day){for(var k=1;k<=7;k++){var dd=(day+k)%7;if(HOURS[dd])return {day:dd,k:k}}}
function status(){
  var n=maputoNow(),t=HOURS[n.day];
  if(t&&n.h>=t[0]&&n.h<t[1])return {open:true,short:'Aberto agora',long:'Aberto agora, fecha às '+fmt(t[1])+'.',sub:'Fecha às '+fmt(t[1])};
  if(t&&n.h<t[0])return {open:false,short:'Abre às '+fmt(t[0]),long:'Fechado de momento. Abre hoje às '+fmt(t[0])+'.',sub:'Hoje abre às '+fmt(t[0])};
  var no=nextOpen(n.day),when=no.k===1?'amanhã':DAYS[no.day];
  return {open:false,short:'Abre '+when+' às '+fmt(HOURS[no.day][0]),long:'Fechado de momento. Abre '+when+' às '+fmt(HOURS[no.day][0])+'. Já podes mandar mensagem para marcar.',sub:'Abre '+when+' às '+fmt(HOURS[no.day][0])};
}
function paintHours(){
  var s=status(),n=maputoNow();
  var pill=$('[data-status]');
  if(pill){pill.classList.toggle('is-open',s.open);pill.classList.toggle('is-closed',!s.open);pill.querySelector('span').textContent=s.short}
  var lv=$('[data-live-v]'),ls=$('[data-live-s]');
  if(lv)lv.textContent=s.open?'Aberto agora':'Fechado agora';
  if(ls)ls.textContent=s.sub+'. Marca já pelo WhatsApp.';
  var hn=$('[data-hr-now]');
  if(hn){hn.textContent=s.long;hn.classList.toggle('is-open',s.open);hn.classList.toggle('is-closed',!s.open)}
  $$('.wk-rows li').forEach(function(li){li.classList.toggle('is-today',+li.getAttribute('data-d')===n.day)});
  var line=$('.wk-now'),wk=$('.week'),row=$('.wk-rows li.is-today .bar');
  if(line&&wk&&row&&n.h>=6&&n.h<=21){
    var wr=wk.getBoundingClientRect(),br=row.getBoundingClientRect();
    line.style.left=(br.left-wr.left+(n.h-6)/15*br.width)+'px';
    line.classList.add('is-on');
  }else if(line){line.classList.remove('is-on')}
}
paintHours();
setInterval(paintHours,60000);
window.addEventListener('resize',paintHours);

/* ---------- header shadow ---------- */
var top=$('.top');
function onScroll(){if(top)top.classList.toggle('is-scrolled',window.scrollY>30)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- flip cards (works without gsap) ---------- */
$$('.card').forEach(function(card){
  var open=$('.flip-btn:not(.flip-back)',card),back=$('.flip-back',card),cta=$('.back .pill',card);
  var front=$('.front',card),bk=$('.back',card);
  function set(on){
    card.classList.toggle('is-flipped',on);open.setAttribute('aria-expanded',on?'true':'false');
    front.inert=on;bk.inert=!on;
    (on?cta:open).focus({preventScroll:true});
  }
  bk.inert=true;
  open.addEventListener('click',function(){set(true)});
  back.addEventListener('click',function(){set(false)});
});

/* ---------- colour picker ---------- */
var WORKS=[
  {src:'assets/nail-0.webp',w:900,h:913,t:'Vermelho stiletto',d:'Stiletto longo, vermelho vivo, brilho total.',alt:'Unhas stiletto vermelhas sobre folhagem, trabalho real da MJ_nail spa'},
  {src:'assets/nail-1.webp',w:900,h:900,t:'Francesa turquesa',d:'Amêndoa nude com ponta turquesa e fio dourado.',alt:'Unhas com ponta francesa turquesa e dourada, trabalho real da MJ_nail spa'},
  {src:'assets/nail-2.webp',w:900,h:900,t:'Nude rosado',d:'Quadrada, nude rosado. Elegante todos os dias.',alt:'Unhas nude rosado sobre tapete branco, trabalho real da MJ_nail spa'},
  {src:'assets/nail-3.webp',w:900,h:900,t:'Mármore e ouro',d:'Branco com veios de mármore e folha de ouro.',alt:'Unhas brancas com folha de ouro e efeito mármore, trabalho real da MJ_nail spa'},
  {src:'assets/nail-4.webp',w:900,h:900,t:'Amarelo manteiga',d:'Quadrada curta, amarelo pastel. Alegria nas mãos.',alt:'Unhas quadradas amarelo manteiga, trabalho real da MJ_nail spa'},
  {src:'assets/nail-5.webp',w:900,h:900,t:'Nude com coração',d:'Nude delicado com um coração branco desenhado.',alt:'Unhas nude com desenho de coração branco, trabalho real da MJ_nail spa'}
];
var sws=$$('.sw'),frame=$('.cv-frame'),cvN=$('.cv-n'),cvT=$('.cv-t'),cvD=$('.cv-d'),cvA=$('.cv-cta'),cur=0;
function pick(i,user){
  if(i===cur&&user)return;
  var w=WORKS[i],old=$('.cv-img',frame);
  sws.forEach(function(b,k){var on=k===i;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on?'true':'false')});
  root.style.setProperty('--pick',sws[i].style.getPropertyValue('--c'));
  var img=new Image();img.className='cv-img';img.src=w.src;img.alt=w.alt;img.width=w.w;img.height=w.h;
  frame.appendChild(img);
  var dir=i>cur?1:-1;cur=i;
  function done(){$$('.cv-img',frame).forEach(function(x){if(x!==img)x.remove()})}
  if(hasG&&!reduced){
    gsap.fromTo(img,{clipPath:dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)',scale:1.12},{clipPath:'inset(0 0% 0 0%)',scale:1,duration:.9,ease:'expo.out',onComplete:done});
    if(old)gsap.to(old,{scale:.94,opacity:.4,duration:.9,ease:'expo.out'});
    gsap.fromTo([cvT,cvD],{y:14,opacity:0},{y:0,opacity:1,duration:.6,stagger:.06,ease:'power3.out'});
  }else{done()}
  cvN.textContent='0'+(i+1)+' / 06';cvT.textContent=w.t;cvD.textContent=w.d;
  cvA.href=WA+encodeURIComponent('Olá MJ_, quero unhas como o trabalho "'+w.t+'" do vosso site.');
}
sws.forEach(function(b,i){
  b.addEventListener('click',function(){pick(i,true)});
  b.addEventListener('keydown',function(e){
    var k=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;
    if(!k)return;e.preventDefault();var n=(i+k+sws.length)%sws.length;sws[n].focus();pick(n,true);
  });
});

/* ---------- slot word ---------- */
var slotWs=$$('.slot-w'),si=0;
function slotNext(){
  var a=slotWs[si];si=(si+1)%slotWs.length;var b=slotWs[si];
  if(hasG){
    gsap.to(a,{yPercent:-100,opacity:0,duration:.6,ease:'power3.in',onComplete:function(){a.classList.remove('is-on');gsap.set(a,{clearProps:'all'})}});
    b.classList.add('is-on');gsap.fromTo(b,{yPercent:100,opacity:0},{yPercent:0,opacity:1,duration:.75,delay:.25,ease:'power3.out'});
  }else{a.classList.remove('is-on');b.classList.add('is-on')}
}

/* ---------- bento shuffle ---------- */
var tiles=$$('[data-shuffle]'),pool=[2,5],ti=0;
function shuffleOne(){
  var tile=tiles[ti%tiles.length];ti++;
  var old=$('img',tile),oldSrc=old.getAttribute('src'),oi=+oldSrc.match(/nail-(\d)/)[1];
  var ni=pool.shift();pool.push(oi);
  var w=WORKS[ni],img=new Image();img.src=w.src;img.alt=w.alt;img.width=w.w;img.height=w.h;
  tile.appendChild(img);
  gsap.fromTo(img,{clipPath:'inset(100% 0 0 0)',scale:1.15},{clipPath:'inset(0% 0 0 0)',scale:1,duration:1.1,ease:'expo.inOut',onComplete:function(){old.remove();gsap.set(img,{clearProps:'clipPath,transform'})}});
}

if(!hasG){return}
gsap.registerPlugin(ScrollTrigger);

if(reduced){
  var pre=$('.pre');if(pre)pre.style.display='none';
  return;
}

var timers=[];
function startLoops(){
  timers.push(setInterval(function(){if(!doc.hidden)slotNext()},2800));
  timers.push(setInterval(function(){if(!doc.hidden)shuffleOne()},3400));
}

/* ---------- preloader + intro ---------- */
var preEl=$('.pre'),tri=$('.pre-tri'),heart=$('.pre-heart');
var intro=gsap.timeline({paused:true});
intro.from('.t-title > *',{y:40,opacity:0,duration:.9,stagger:.08,ease:'power3.out'})
     .from('.bento .tile:not(.t-title)',{clipPath:'inset(100% 0 0 0 round 26px)',duration:1.1,stagger:.08,ease:'expo.out'},'<.1')
     .from('.top',{opacity:0,duration:.7,ease:'power2.out'},'<');
var started=false;
function go(){
  if(started)return;started=true;
  intro.play();startLoops();
}
if(preEl){
  var len=tri.getTotalLength();
  gsap.set(tri,{strokeDasharray:len,strokeDashoffset:len});
  gsap.set(heart,{scale:0});
  var tl=gsap.timeline({onComplete:function(){preEl.remove();}});
  tl.to(tri,{strokeDashoffset:0,duration:1,ease:'power2.inOut'})
    .to(heart,{scale:1,duration:.55,ease:'back.out(3)'},'-=.15')
    .to(heart,{scale:1.18,duration:.16,yoyo:true,repeat:1,ease:'power1.inOut'})
    .from('.pre-word',{y:20,opacity:0,duration:.5,ease:'power3.out'},'<-.3')
    .to(preEl,{clipPath:'inset(0 0 100% 0)',duration:.9,ease:'expo.inOut',onStart:go},'+=.25');
  setTimeout(function(){if(doc.body.contains(preEl)){preEl.remove()}go()},4300);
}else{go()}

/* ---------- magnetic pills ---------- */
if(window.matchMedia('(hover:hover)').matches){
  $$('.mag').forEach(function(el){
    var x=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.25);y((e.clientY-r.top-r.height/2)*.35)});
    el.addEventListener('pointerleave',function(){x(0);y(0)});
  });
}

/* ---------- ribbon velocity marquee ---------- */
var track=$('.rb-track');
if(track){
  var half=0,pos=0,boost=0;
  function measure(){half=track.scrollWidth/2}
  measure();window.addEventListener('resize',measure);
  ScrollTrigger.create({trigger:'.ribbon',start:'top bottom',end:'bottom top',onUpdate:function(s){boost=Math.min(14,Math.abs(s.getVelocity())/180)*(s.direction)}});
  gsap.ticker.add(function(){
    pos-=(1.1+Math.abs(boost))*(boost<0?-1:1);boost*=.92;
    if(pos<=-half)pos+=half;if(pos>0)pos-=half;
    track.style.transform='translate3d('+pos+'px,0,0)';
  });
}

/* ---------- route sticky driver ---------- */
var route=$('.route'),stage=$('.route-stage');
if(route&&stage){
  var driver=doc.createElement('div');driver.className='route-driver';
  stage.parentNode.insertBefore(driver,stage);driver.appendChild(stage);
  route.classList.add('is-live');
  var path=$('.m-route'),dot=$('.m-dot'),steps=$$('.step'),plen=path.getTotalLength(),last=-1;
  path.style.strokeDasharray=plen;path.style.strokeDashoffset=plen;
  var homeC=$('.m-home-c');
  function sizeDriver(){driver.style.height=(stage.offsetHeight+2*Math.max(420,innerHeight*.8))+'px'}
  sizeDriver();
  function draw(p){
    path.style.strokeDashoffset=plen*(1-p);
    var pt=path.getPointAtLength(plen*p);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);
    var k=Math.min(2,Math.floor(p*3));
    if(k!==last){last=k;steps.forEach(function(s,j){s.classList.toggle('is-on',j===k)})}
    homeC.style.fill=p>.97?'#e23d4b':'';
  }
  draw(0);
  ScrollTrigger.create({trigger:driver,start:'top top',end:function(){return '+='+(driver.offsetHeight-stage.offsetHeight)},onUpdate:function(s){draw(s.progress)},onRefreshInit:sizeDriver});
}

/* ---------- home headline word reveal ---------- */
var ht=$('[data-words]');
if(ht){
  var em=$('em',ht),emTxt=em?em.textContent:'';
  var plain=ht.childNodes[0].textContent;
  ht.setAttribute('aria-label',(plain+emTxt).replace(/\s+/g,' ').trim());
  function wrap(t){return t.trim().split(/\s+/).map(function(w){return '<span class="w" aria-hidden="true">'+w+'</span>'}).join(' ')}
  ht.innerHTML=wrap(plain)+' <em>'+wrap(emTxt)+'</em>';
  gsap.from($$('.w',ht),{yPercent:110,rotate:6,opacity:0,duration:.9,stagger:.06,ease:'power4.out',scrollTrigger:{trigger:ht,start:'top 80%'}});
}
gsap.fromTo('.home-img',{clipPath:'inset(30% 20% 30% 20% round 220px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:'.home',start:'top 85%',end:'center center',scrub:.6}});

/* ---------- hours bars ---------- */
gsap.from('.bar i',{scaleX:0,duration:1.1,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:'.week',start:'top 78%'}});

/* ---------- reveals ---------- */
var RV='[data-rv], .colors .h2, .services .h2, .hours .h2, .faq .h2, .ct-card, .faq-list details';
gsap.set(RV,{y:46,opacity:0});
ScrollTrigger.batch(RV,{
  start:'top 88%',once:true,
  onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.9,stagger:.08,ease:'power3.out',clearProps:'transform,opacity'})}
});

/* ---------- footer word ---------- */
gsap.from('.f-word',{yPercent:40,opacity:0,ease:'none',scrollTrigger:{trigger:'.foot',start:'top 85%',end:'bottom bottom',scrub:.5}});

window.addEventListener('load',function(){ScrollTrigger.refresh();paintHours()});
})();
