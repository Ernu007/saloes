(function(){
'use strict';
var doc=document,root=doc.documentElement,body=doc.body;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof window.gsap!=='undefined'&&typeof window.ScrollTrigger!=='undefined';
var $=function(s,c){return (c||doc).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};
var WA='https://wa.me/258849800559?text=';

/* ---------- 1. three doors: intent switch ---------- */
var INTENTS={
  unhas:{h:'Unhas que se notam. <em>Feitas por quem ensina.</em>',
    p:'Manicure, pedicure e alongamento em acrílico, gel ou polygel, num espaço branco e dourado onde a equipa também forma as próximas nail designers de Maputo.',
    cta:'Marcar a minha sessão',msg:'Olá, quero marcar unhas na The Nails.',next:['#solucao','Ver o que resolvemos'],
    cap:'Trabalho real da equipa, fotograma de vídeo publicado pela The Nails.',foot:['Já sabes o que queres.','Marcar a minha sessão'],top:'Marcar'},
  aprender:{h:'Aprende o ofício <em>em 3 semanas.</em>',
    p:'Curso profissional Nail Designer com acompanhamento e material de trabalho incluídos, dado na mesma bancada onde a equipa atende clientes todos os dias. Vagas limitadas por turma.',
    cta:'Garantir vaga na formação',msg:'Olá, quero inscrever-me na formação Nail Designer.',next:['#formacao','Ver como funciona'],
    cap:'A bancada de trabalho da The Nails, fotografia da ficha pública no Google Maps.',foot:['A próxima turma pode ser a tua.','Garantir vaga na formação'],top:'Inscrever'},
  material:{h:'Compra o que a profissional <em>usa em ti.</em>',
    p:'Gel, vernizes e material de alongamento para profissionais, e o essencial para cuidares das unhas em casa. Pergunta o stock por mensagem e passa na loja.',
    cta:'Perguntar por stock',msg:'Olá, queria saber se têm este material em stock: ',next:['#loja','Ver a loja'],
    cap:'A parede de vernizes da loja, fotografia da ficha pública no Google Maps.',foot:['O material certo está na Fernão Veloso.','Perguntar por stock'],top:'Stock'}
};
var tabs=$$('.intent [role=tab]'),ink=$('.intent-ink'),cur='unhas';
var hT=$('[data-h]'),hP=$('[data-p]'),cta=$('[data-cta]'),ctaT=$('[data-cta-t]'),nxt=$('[data-next]'),cap=$('[data-cap]'),panel=$('#hero-panel');
function moveInk(btn,instant){
  if(!ink||!btn)return;
  ink.style.transition=instant?'none':'';
  ink.style.left=btn.offsetLeft+'px';ink.style.width=btn.offsetWidth+'px';
  if(hasG&&!instant&&!reduced)gsap.fromTo(ink,{scaleY:.8},{scaleY:1,duration:.5,ease:'back.out(3)'});
}
function apply(k,user){
  var d=INTENTS[k];if(!d)return;
  cur=k;body.setAttribute('data-intent',k);
  tabs.forEach(function(t){var on=t.dataset.intent===k;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;if(on)panel.setAttribute('aria-labelledby',t.id)});
  moveInk($('.intent [data-intent="'+k+'"]'),!user);
  var href=WA+encodeURIComponent(d.msg);
  function swap(){
    hT.innerHTML=d.h;hP.textContent=d.p;ctaT.textContent=d.cta;cta.href=href;
    nxt.href=d.next[0];nxt.textContent=d.next[1];cap.textContent=d.cap;
  }
  if(user&&hasG&&!reduced){
    gsap.to([hT,hP],{y:-16,opacity:0,duration:.25,ease:'power2.in',onComplete:function(){swap();gsap.fromTo([hT,hP],{y:18,opacity:0},{y:0,opacity:1,duration:.6,stagger:.06,ease:'power3.out'})}});
  }else swap();
  $$('.hero-img').forEach(function(im){im.classList.toggle('is-on',im.dataset.k===k)});
  $$('[data-intent-cta]').forEach(function(a){a.href=href});
  var tc=$('.top [data-intent-cta] span');if(tc)tc.textContent=d.top;
  var fk=$('[data-foot-k]'),ft=$('[data-foot-t]');if(fk)fk.textContent=d.foot[0];if(ft)ft.textContent=d.foot[1];
}
tabs.forEach(function(t,i){
  t.addEventListener('click',function(){apply(t.dataset.intent,true)});
  t.addEventListener('keydown',function(e){
    var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;
    e.preventDefault();var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();apply(n.dataset.intent,true);
  });
});
apply('unhas',false);
window.addEventListener('resize',function(){moveInk($('.intent [aria-selected="true"]'),true)});
if(doc.fonts&&doc.fonts.ready)doc.fonts.ready.then(function(){moveInk($('.intent [aria-selected="true"]'),true)});

/* ---------- 2. before / after with the file as handle ---------- */
var ba=$('.ba-box'),range=$('.ba-range');
if(ba&&range){range.addEventListener('input',function(){ba.style.setProperty('--p',range.value)})}

/* ---------- 3. shelves lightbox ---------- */
var lb=$('.lb'),lbImg=$('.lb-img'),lbCap=$('.lb-cap'),lastBtn=null;
$$('.sh-item').forEach(function(b){
  b.addEventListener('click',function(){
    if(!lb||!lb.showModal)return;lastBtn=b;
    var im=$('img',b);lbImg.src=b.dataset.full;lbImg.alt=im.alt;lbCap.textContent=b.dataset.cap;lb.showModal();
  });
});
if(lb){
  $('.lb-x').addEventListener('click',function(){lb.close()});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  lb.addEventListener('close',function(){if(lastBtn)lastBtn.focus()});
}

if(!hasG)return;
gsap.registerPlugin(ScrollTrigger);
if(reduced){var p0=$('.pre');if(p0)p0.style.display='none';return}

/* ---------- preloader: the file finishes the word ---------- */
var pre=$('.pre');
var intro=gsap.timeline({paused:true});
intro.from('.hero-copy > *',{y:36,opacity:0,duration:.9,stagger:.08,ease:'power3.out'})
     .from('.hero-frame',{clipPath:'inset(100% 0 0 0 round 240px 240px 28px 28px)',duration:1.2,ease:'expo.out'},'<.1')
     .from('.hero-file',{y:-220,rotation:-40,opacity:0,duration:1.2,ease:'back.out(1.4)'},'<.25')
     .from('.hero-seal',{scale:0,duration:.8,ease:'back.out(2)'},'<.2');
var started=false;function go(){if(started)return;started=true;intro.play()}
if(pre){
  var w=$('.pre-word'),file=$('.pre-file');
  var tl=gsap.timeline({onComplete:function(){pre.remove()}});
  tl.set(file,{opacity:1,x:function(){return -w.offsetWidth*.62}})
    .to(file,{x:function(){return w.offsetWidth*.62},duration:1.3,ease:'power2.inOut'})
    .to('.pre-clean',{clipPath:'inset(0 0% 0 0)',duration:1.3,ease:'power2.inOut'},'<')
    .to(file,{rotation:'+=8',yoyo:true,repeat:5,duration:.11,ease:'sine.inOut'},'<')
    .to(file,{opacity:0,duration:.3},'>-.1')
    .to(pre,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut',onStart:go},'+=.2');
  setTimeout(function(){if(doc.body.contains(pre))pre.remove();go()},4200);
}else go();

/* ---------- hero file breathes with the pointer ---------- */
var hf=$('.hero-file');
if(hf&&window.matchMedia('(hover:hover)').matches){
  var rx=gsap.quickTo(hf,'rotation',{duration:.8,ease:'power3'});
  $('.hero').addEventListener('pointermove',function(e){rx(14+(e.clientX/innerWidth-.5)*16)});
}

/* ---------- ticker speed follows scroll ---------- */
var tk=$('.tk-track');
if(tk){
  tk.innerHTML+=tk.innerHTML;
  var x=0,v=0;
  ScrollTrigger.create({onUpdate:function(s){v=s.getVelocity()}});
  gsap.ticker.add(function(){var half=tk.scrollWidth/2;x-=.7+Math.min(Math.abs(v)/240,9);v*=.92;if(x<=-half)x+=half;tk.style.transform='translate3d('+x+'px,0,0)'});
}

/* ---------- 4. "tudo tem solução": the file files each problem away ---------- */
var fix=$('.fix'),stage=$('.fix-stage');
if(fix&&stage){
  var driver=doc.createElement('div');driver.className='fix-driver';
  stage.parentNode.insertBefore(driver,stage);driver.appendChild(stage);
  fix.classList.add('is-live');
  var cards=$$('.fx'),ff=$('.fix-file'),num=$('[data-fix-n]'),lastN=-1,lastDust=0;
  function sizeDriver(){driver.style.height=(stage.offsetHeight+3*Math.max(460,innerHeight*.9))+'px'}
  sizeDriver();
  function dust(x,y){
    var d=doc.createElement('span');d.className='dust';d.style.left=x+'px';d.style.top=y+'px';stage.appendChild(d);
    gsap.to(d,{x:(Math.random()-.5)*40,y:30+Math.random()*50,opacity:0,scale:.3,duration:.9,ease:'power2.out',onComplete:function(){d.remove()}});
  }
  function draw(p){
    var t=p*3.15,active=-1;
    cards.forEach(function(c,i){
      var l=Math.max(0,Math.min(1,t-i));
      c.style.setProperty('--cut',(l*100).toFixed(2)+'%');
      if(l>0&&l<1)active=i;
    });
    var k=Math.min(2,Math.floor(Math.min(.999,p)*3));
    if(k!==lastN){lastN=k;num.textContent='0'+(k+1)}
    if(active<0){gsap.set(ff,{opacity:0});return}
    var c=cards[active],sr=stage.getBoundingClientRect(),cr=c.getBoundingClientRect(),l=t-active;
    var fx=cr.left-sr.left+l*cr.width,fy=cr.top-sr.top+cr.height/2;
    gsap.set(ff,{opacity:1,x:fx-ff.offsetWidth/2,y:fy-ff.offsetHeight/2,rotation:90+Math.sin(l*40)*7});
    var now=performance.now();if(now-lastDust>45){lastDust=now;dust(fx,fy+10)}
  }
  draw(0);
  ScrollTrigger.create({trigger:driver,start:'top top',end:function(){return '+='+(driver.offsetHeight-stage.offsetHeight)},onUpdate:function(s){draw(s.progress)},onRefreshInit:sizeDriver});
}

/* ---------- before/after: hint once when it enters ---------- */
if(ba&&range){
  ScrollTrigger.create({trigger:ba,start:'top 70%',once:true,onEnter:function(){
    var o={v:50};gsap.timeline().to(o,{v:22,duration:.8,ease:'power2.inOut',onUpdate:function(){ba.style.setProperty('--p',o.v);range.value=o.v}})
      .to(o,{v:68,duration:1,ease:'power2.inOut',onUpdate:function(){ba.style.setProperty('--p',o.v);range.value=o.v}})
      .to(o,{v:50,duration:.7,ease:'power2.out',onUpdate:function(){ba.style.setProperty('--p',o.v);range.value=o.v}});
  }});
}

/* ---------- shelves: items drop onto the shelf ---------- */
$$('.shelf').forEach(function(s){
  gsap.from($$('.sh-item',s),{y:-60,opacity:0,rotation:function(i){return (i-1)*5},duration:.9,stagger:.12,ease:'bounce.out',scrollTrigger:{trigger:s,start:'top 80%'}});
});

/* ---------- school weeks fill ---------- */
gsap.from('.sc-weeks span',{scale:.4,opacity:0,duration:.6,stagger:.18,ease:'back.out(2.5)',scrollTrigger:{trigger:'.sc-weeks',start:'top 85%'}});

/* ---------- reveals ---------- */
var RV='.menu .mn-list li, .sp-grid > *, .sc-facts li, .vs-dl div, .faq details';
gsap.set(RV,{y:34,opacity:0});
ScrollTrigger.batch(RV,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.8,stagger:.06,ease:'power3.out',clearProps:'transform,opacity'})}});

/* ---------- magnetic pills ---------- */
if(window.matchMedia('(hover:hover)').matches){
  $$('.mag').forEach(function(el){
    var qx=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.22);qy((e.clientY-r.top-r.height/2)*.3)});
    el.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
}

/* ---------- footer word ---------- */
gsap.from('.foot .f-word',{yPercent:30,opacity:0,ease:'none',scrollTrigger:{trigger:'.foot',start:'top 80%',end:'bottom bottom',scrub:.5}});

window.addEventListener('load',function(){ScrollTrigger.refresh();moveInk($('.intent [aria-selected="true"]'),true)});
})();
