(function(){
'use strict';
var doc=document,root=doc.documentElement;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof window.gsap!=='undefined'&&typeof window.ScrollTrigger!=='undefined';
var $=function(s,c){return (c||doc).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};
var pre=$('.pre');

/* manifesto words exist with or without motion (visible by default) */
var man=$('[data-words]');
if(man){man.innerHTML=man.textContent.trim().split(/\s+/).map(function(w){return '<span class="mw">'+w+'</span>'}).join(' ')}

/* exit: no GSAP or reduced motion -> plain, fully visible page */
if(!hasG||reduced){
  root.classList.remove('js');
  if(pre)pre.style.display='none';
  return;
}
gsap.registerPlugin(ScrollTrigger);

/* ---------- hero intro, after the preloader ---------- */
var intro=gsap.timeline({paused:true});
intro.to('.h-mega .w',{opacity:1,y:0,duration:1.1,stagger:.09,ease:'expo.out'})
     .fromTo('.arch-clip',{clipPath:'inset(100% 0% 0% 0% round 240px 240px 3px 3px)'},{clipPath:'inset(0% 0% 0% 0% round 240px 240px 3px 3px)',duration:1.6,ease:'expo.inOut'},'<.1')
     .from('.hero-copy .lede, .hero-copy .row',{y:24,opacity:0,duration:.9,stagger:.1,ease:'power3.out'},'-=1.1');
var started=false;function go(){if(started)return;started=true;intro.play()}
if(pre){
  gsap.from('.pre-script',{opacity:0,y:30,duration:1.1,ease:'power3.out'});
  gsap.from('.pre-sub',{opacity:0,letterSpacing:'.9em',duration:1.4,delay:.3,ease:'power3.out'});
  setTimeout(go,2400);
  setTimeout(function(){if(pre.parentNode)pre.parentNode.removeChild(pre);go()},3800);
}else go();
gsap.to('.arch-clip img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* ---------- mechanism: de liso a ondas (one owner: this proxy) ---------- */
var waves=$('.waves'),stage=$('.wv-stage');
if(waves&&stage){
  var steps=$$('.wv-step'),tagA=$('.wv-tag-a'),tagB=$('.wv-tag-b'),line=$('.wv-line');
  var driver=doc.createElement('div');driver.className='wv-driver';
  stage.parentNode.insertBefore(driver,stage);driver.appendChild(stage);
  waves.classList.add('is-live');
  var size=function(){driver.style.height=(stage.offsetHeight+3*Math.max(480,innerHeight*.85))+'px'};
  size();
  var cur=-1,clamp=function(v){return v<0?0:v>1?1:v};
  var apply=function(p){
    var k=p<.18?0:p<.5?1:p<.76?2:3;
    if(k!==cur){cur=k;steps.forEach(function(s,i){s.classList.toggle('is-on',i===k)})}
    var r=clamp((p-.14)/.42);
    waves.style.setProperty('--p',(r*100).toFixed(2)+'%');
    waves.style.setProperty('--a2',clamp((p-.6)/.18).toFixed(3));
    waves.style.setProperty('--m',r.toFixed(3));
    tagA.style.opacity=r>.92?0:1;tagB.style.opacity=r<.08?0:1;line.style.opacity=(r<.015||r>.985)?0:1;
  };
  apply(0);
  var proxy={v:0};
  gsap.to(proxy,{v:1,ease:'none',onUpdate:function(){apply(proxy.v)},
    scrollTrigger:{trigger:driver,start:'top top',end:function(){return '+='+(driver.offsetHeight-stage.offsetHeight)},scrub:.6,onRefreshInit:size}});
}

/* ---------- manifesto, word by word ---------- */
if(man){
  var mws=$$('.mw',man);
  ScrollTrigger.create({trigger:man,start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:function(s){
    var n=Math.round(s.progress*mws.length);mws.forEach(function(w,i){w.classList.toggle('on',i<n)})}});
}

/* ---------- brides: middle card drifts ---------- */
gsap.fromTo('.br-2',{y:80},{y:-40,ease:'none',scrollTrigger:{trigger:'.br-strip',start:'top bottom',end:'bottom top',scrub:true}});

/* ---------- real numbers count up ---------- */
$$('[data-count]').forEach(function(el){
  var n=+el.getAttribute('data-count'),mt=el.getAttribute('data-fmt')==='mt',o={v:0};
  var fmt=function(v){v=Math.round(v);return mt?v.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'):String(v)};
  el.textContent=fmt(0);
  ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:function(){
    gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:function(){el.textContent=fmt(o.v)},onComplete:function(){el.textContent=fmt(n)}})}});
});

/* ---------- reveals ---------- */
var RV='.sp-head > *, .sp-list li, .br-head > *, .cs-copy > *, .cs-topics li, .hr-tags li, .pr-head > *, .pr-list li, .vs-copy > *, .vs-contacts li, .faq details, .statement p';
gsap.set(RV,{y:34,opacity:0});
ScrollTrigger.batch(RV,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.85,stagger:.07,ease:'power3.out',clearProps:'transform,opacity'})}});
gsap.from('.cs-fig img',{clipPath:'inset(0 0 100% 0)',duration:1.5,ease:'expo.out',scrollTrigger:{trigger:'.cs-fig',start:'top 80%'}});
gsap.from('.br-card img',{scale:1.18,duration:1.6,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:'.br-strip',start:'top 80%'}});

/* ---------- marquee leans with scroll speed (outer element only) ---------- */
var mq=$('.marquee');
if(mq){var sk=gsap.quickTo(mq,'skewX',{duration:.5,ease:'power3'});
  ScrollTrigger.create({onUpdate:function(s){var v=s.getVelocity()/220;sk(Math.max(-8,Math.min(8,v)))}});
  ScrollTrigger.addEventListener('scrollEnd',function(){sk(0)});}

/* ---------- magnetic buttons ---------- */
if(window.matchMedia('(hover:hover)').matches){
  $$('.mag').forEach(function(el){
    var qx=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.2);qy((e.clientY-r.top-r.height/2)*.3)});
    el.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
}
window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
