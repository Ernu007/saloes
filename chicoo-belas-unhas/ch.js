(function(){
'use strict';
var doc=document,root=doc.documentElement;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof window.gsap!=='undefined'&&typeof window.ScrollTrigger!=='undefined';
var $=function(s,c){return (c||doc).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};
var WA='https://wa.me/258848964596?text=';

/* ---------- open now, in Maputo time (Mon to Sat 08:00 to 18:00) ---------- */
try{
  var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Maputo',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
  var get=function(t){for(var i=0;i<parts.length;i++)if(parts[i].type===t)return parts[i].value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(get('weekday')),now=(+get('hour')%24)*60+(+get('minute'));
  var open=day>=1&&day<=6&&now>=480&&now<1080,msg;
  if(open)msg='<b>Aberto agora.</b> Hoje fecha às 18:00.';
  else if(day>=1&&day<=6&&now<480)msg='<b>Fechado agora.</b> Hoje abre às 08:00.';
  else msg='<b>Fechado agora.</b> '+(day===6||day===0?'Abre segunda-feira às 08:00.':'Amanhã abre às 08:00.');
  var st=$('[data-status]');if(st)st.innerHTML=msg+' Segunda a sábado, das 08:00 às 18:00.';
  var op=$('[data-open]');if(op&&open)op.textContent='Aberto agora, até às 18:00';
  var td=$('.week li[data-day="'+day+'"]');if(td)td.classList.add('is-today');
}catch(e){}

/* ---------- manifesto words (visible by default) ---------- */
var man=$('[data-words]');
if(man){man.innerHTML=man.textContent.trim().split(/\s+/).map(function(w){return '<span class="mw">'+w+'</span>'}).join(' ')}

/* ---------- MECHANISM: monta a tua unha (works without GSAP) ---------- */
var svg=$('.nail');
if(svg){
  var NS='http://www.w3.org/2000/svg';
  var SHAPES={
    quadrada:'M36 300V44Q36 22 58 22H142Q164 22 164 44V300Q100 330 36 300Z',
    coffin:'M36 300V190L60 32Q62 22 72 22H128Q138 22 140 32L164 190V300Q100 330 36 300Z',
    amendoa:'M36 300V160Q36 80 100 16Q164 80 164 160V300Q100 330 36 300Z'
  };
  var BASE={nude:'#e8bfa8',caramelo:'#c98a4b',branco:'#f2ece4',vermelho:'#c4161c'};
  var TINT={nude:'#f6e3d8',caramelo:'#f1dcc2',branco:'#efebe6',vermelho:'#f6d6d3'};
  var L={shape:{quadrada:'Quadrada',coffin:'Coffin',amendoa:'Amêndoa'},
         base:{nude:'nude',caramelo:'caramelo',branco:'branco leitoso',vermelho:'vermelho'},
         tip:{sem:'sem francesinha',branca:'francesinha branca',amarela:'francesinha amarela',invertida:'francesinha invertida',boomer:'baby boomer'},
         charm:{flor3d:'flor 3D',laco:'laço rosa',strass:'strass',florpintada:'flor pintada à mão'}};
  var LOOKS=[
    {img:'ch-1-flor-caramelo.webp',name:'Flores 3D em caramelo',shape:'quadrada',base:'caramelo',tip:'sem',charm:['flor3d','strass']},
    {img:'ch-2-francesa-amarela.webp',name:'Francesinha amarela',shape:'coffin',base:'nude',tip:'amarela',charm:[]},
    {img:'ch-3-lacos-rosa.webp',name:'Laços rosa com strass',shape:'quadrada',base:'nude',tip:'branca',charm:['laco','strass']},
    {img:'ch-4-vermelho.webp',name:'Vermelho com francesinha invertida',shape:'amendoa',base:'vermelho',tip:'invertida',charm:[]},
    {img:'ch-5-baby-boomer.webp',name:'Baby boomer',shape:'coffin',base:'nude',tip:'boomer',charm:[]},
    {img:'ch-6-flor-vermelha.webp',name:'Flor vermelha pintada à mão',shape:'quadrada',base:'branco',tip:'sem',charm:['florpintada','strass']},
    {img:'ch-7-amarela-flor-3d.webp',name:'Amarelinho com flor 3D',shape:'amendoa',base:'nude',tip:'amarela',charm:['flor3d','strass']}
  ];
  var DEF={flor3d:[100,150],laco:[100,205],strass:[100,252],florpintada:[100,112]};
  var S={shape:'quadrada',base:'nude',tip:'sem',charm:[]},pos={};
  var shape=$('[data-shape]'),outline=$('[data-shape-outline]'),layer=$('[data-charms]'),build=$('.build');
  var tipF=$('.n-tip-french'),tipI=$('.n-tip-inv'),tipB=$('.n-tip-boomer');

  function el(n,a){var e=doc.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
  function gem(g,x,y,r){g.appendChild(el('circle',{cx:x,cy:y,r:r,fill:'url(#g-gem)',stroke:'#7d8794','stroke-width':.8}))}
  function drawCharm(t){
    var g=el('g',{'class':'charm','tabindex':'0','role':'button','data-charm':t,'aria-label':L.charm[t]+', arrastável dentro da unha'});
    g.appendChild(el('circle',{'class':'ring',r:27}));
    if(t==='flor3d'){for(var i=0;i<5;i++)g.appendChild(el('ellipse',{cx:0,cy:-12,rx:9,ry:14,fill:'#fffdf9',stroke:'#e6d8cc','stroke-width':1.2,transform:'rotate('+(i*72)+')'}));gem(g,0,0,5)}
    else if(t==='laco'){g.appendChild(el('ellipse',{cx:-12,cy:0,rx:13,ry:9,fill:'#f4a9c2',stroke:'#de7d9f','stroke-width':1.4,transform:'rotate(-18 -12 0)'}));g.appendChild(el('ellipse',{cx:12,cy:0,rx:13,ry:9,fill:'#f4a9c2',stroke:'#de7d9f','stroke-width':1.4,transform:'rotate(18 12 0)'}));g.appendChild(el('circle',{r:5.5,fill:'#f8c1d3',stroke:'#de7d9f'}));gem(g,0,12,3)}
    else if(t==='strass'){gem(g,0,0,6.5);gem(g,-12,6,4);gem(g,12,6,4)}
    else{for(var j=0;j<5;j++)g.appendChild(el('path',{d:'M0 0Q-7 -12 0 -22Q7 -12 0 0Z',fill:'#d01f2a',transform:'rotate('+(j*72)+')'}));gem(g,0,0,3.5)}
    var p=pos[t]||(pos[t]=DEF[t].slice());
    g.setAttribute('transform','translate('+p[0]+' '+p[1]+')');
    wire(g,t);
    return g;
  }
  function clampP(p){p[0]=Math.max(52,Math.min(148,p[0]));p[1]=Math.max(44,Math.min(288,p[1]));return p}
  function wire(g,t){
    var drag=false;
    g.addEventListener('pointerdown',function(e){drag=true;g.setPointerCapture(e.pointerId);e.preventDefault()});
    g.addEventListener('pointermove',function(e){
      if(!drag)return;var m=svg.getScreenCTM();if(!m)return;
      var pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;pt=pt.matrixTransform(m.inverse());
      var p=clampP([pt.x,pt.y]);pos[t]=p;g.setAttribute('transform','translate('+p[0]+' '+p[1]+')');
    });
    var end=function(){drag=false};g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
    g.addEventListener('keydown',function(e){
      var d={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(!d)return;e.preventDefault();
      var p=clampP([pos[t][0]+d[0],pos[t][1]+d[1]]);pos[t]=p;g.setAttribute('transform','translate('+p[0]+' '+p[1]+')');
    });
  }
  function best(){
    var top=null,ts=-1;
    LOOKS.forEach(function(l){
      var s=(l.shape===S.shape?2:0)+(l.base===S.base?6:0)+(l.tip===S.tip?3:0);
      S.charm.forEach(function(c){if(l.charm.indexOf(c)>-1)s+=1});
      l.charm.forEach(function(c){if(S.charm.indexOf(c)<0)s-=.5});
      if(s>ts){ts=s;top=l}
    });
    return top;
  }
  function sumText(){
    var t=L.shape[S.shape]+', '+L.base[S.base]+', '+L.tip[S.tip];
    if(S.charm.length){var c=S.charm.map(function(k){return L.charm[k]});t+=', com '+(c.length>1?c.slice(0,-1).join(', ')+' e '+c[c.length-1]:c[0])}
    return t+'.';
  }
  function render(){
    shape.setAttribute('d',SHAPES[S.shape]);outline.setAttribute('d',SHAPES[S.shape]);
    svg.style.setProperty('--nb',BASE[S.base]);
    if(build)build.style.setProperty('--tint',TINT[S.base]);
    var tc=S.tip==='amarela'?'#f2c230':S.tip==='invertida'?(S.base==='nude'?'#fffaf4':'#f3d2c3'):'#fffaf4';
    svg.style.setProperty('--nt',tc);
    tipF.style.opacity=(S.tip==='branca'||S.tip==='amarela')?1:0;
    tipI.style.opacity=S.tip==='invertida'?1:0;
    tipB.style.opacity=S.tip==='boomer'?1:0;
    while(layer.firstChild)layer.removeChild(layer.firstChild);
    S.charm.forEach(function(c){layer.appendChild(drawCharm(c))});
    var s=sumText(),m=best();
    $('[data-sum]').textContent=s;
    $('[data-nail-desc]').textContent='Unha '+s.charAt(0).toLowerCase()+s.slice(1);
    var mi=$('[data-match-img]');mi.src='assets/'+m.img;mi.alt='Trabalho real da Chico: '+m.name;
    $('[data-match-name]').textContent=m.name;
    $('[data-send]').href=WA+encodeURIComponent('Olá Chico, montei o meu look no site: '+s+' Parecido com o vosso trabalho "'+m.name+'". Quanto fica e quando tens vaga?');
  }
  $$('.opts').forEach(function(box){
    var grp=box.getAttribute('data-group');
    box.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;var v=b.getAttribute('data-v');
      if(grp==='charm'){
        var i=S.charm.indexOf(v);if(i>-1)S.charm.splice(i,1);else S.charm.push(v);
        b.setAttribute('aria-pressed',i>-1?'false':'true');
      }else{
        S[grp]=v;$$('button',box).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      }
      render();
      if(hasG&&!reduced)gsap.fromTo(svg,{scale:.96},{scale:1,duration:.6,ease:'back.out(2)',transformOrigin:'50% 60%'});
    });
  });
  render();
}

/* ---------- exit: no GSAP or reduced motion ---------- */
var pre=$('.pre');
if(!hasG||reduced){root.classList.remove('js');if(pre)pre.style.display='none';return}
gsap.registerPlugin(ScrollTrigger);

/* ---------- hero: wordmark rises, the real work lands between the words ---------- */
var intro=gsap.timeline({paused:true});
intro.to('.wm-in',{y:0,duration:1.2,stagger:.14,ease:'expo.out'})
     .fromTo('.hero-card',{opacity:0,y:-120,rotation:-24},{opacity:1,y:0,rotation:-6,duration:1.3,ease:'back.out(1.5)'},'-=.7')
     .from('.hero-foot > *',{y:24,opacity:0,duration:.8,stagger:.08,ease:'power3.out'},'-=.8');
var started=false;function go(){if(started)return;started=true;intro.play()}
if(pre){setTimeout(go,2100);setTimeout(function(){if(pre.parentNode)pre.parentNode.removeChild(pre);go()},3800)}else go();
gsap.to('.hero-card',{yPercent:-18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* ---------- looks: sticky coverflow, one owner (proxy) ---------- */
var looks=$('.looks'),lst=$('.lk-stage');
if(looks&&lst){
  var cards=$$('.lk-card'),N=cards.length,nEl=$('[data-lk-n]'),nameEl=$('[data-lk-name]'),cta=$('[data-lk-cta]');
  var drv=doc.createElement('div');drv.className='lk-driver';
  lst.parentNode.insertBefore(drv,lst);drv.appendChild(lst);
  looks.classList.add('is-live');
  var sizeL=function(){drv.style.height=(lst.offsetHeight+(N-1)*Math.max(420,innerHeight*.6))+'px'};
  sizeL();
  var act=-1;
  var place=function(c){
    var step=cards[0].offsetWidth*.56;
    cards.forEach(function(card,i){
      var d=i-c,a=Math.abs(d);
      card.style.transform='translate3d('+(d*step).toFixed(1)+'px,'+(a*18).toFixed(1)+'px,0) rotate('+(d*4).toFixed(2)+'deg) scale('+(1-Math.min(a,3)*.12).toFixed(3)+')';
      card.style.opacity=a>2.3?0:(1-a*.3).toFixed(3);card.style.visibility=a>2.4?'hidden':'visible';
      card.style.zIndex=100-Math.round(a*10);
    });
    var k=Math.round(c);
    if(k!==act){act=k;var nm=cards[k].getAttribute('data-name');
      nEl.textContent=(k<9?'0':'')+(k+1);nameEl.textContent=nm;
      cta.href=WA+encodeURIComponent('Olá Chico, quero este look: '+nm+'. Quando tens vaga?');}
  };
  place(0);
  var pr={v:0};
  gsap.to(pr,{v:N-1,ease:'none',onUpdate:function(){place(pr.v)},
    scrollTrigger:{trigger:drv,start:'top top',end:function(){return '+='+(drv.offsetHeight-lst.offsetHeight)},scrub:.5,
      snap:{snapTo:function(v){return Math.round(v*(N-1))/(N-1)},inertia:false,delay:.12,duration:{min:.2,max:.45},ease:'power2.out'},onRefreshInit:sizeL}});
}

/* ---------- manifesto ---------- */
if(man){var mws=$$('.mw',man);
  ScrollTrigger.create({trigger:man,start:'top 82%',end:'bottom 50%',scrub:true,onUpdate:function(s){var n=Math.round(s.progress*mws.length);mws.forEach(function(w,i){w.classList.toggle('on',i<n)})}});}
gsap.from('.love-big em',{xPercent:-12,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.love',start:'top 70%'}});

/* ---------- reveals ---------- */
var RV='.bd-head > *, .bd-step, .st-list li, .steps > .kicker, .steps > .h2, .vs-copy > *, .week li, .faq details';
gsap.set(RV,{y:30,opacity:0});
ScrollTrigger.batch(RV,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.8,stagger:.06,ease:'power3.out',clearProps:'transform,opacity'})}});
gsap.from('.f-word',{yPercent:60,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.foot',start:'top 85%'}});

/* ---------- marquee lean (outer element) ---------- */
var mq=$('.marquee');
if(mq){var sk=gsap.quickTo(mq,'skewX',{duration:.5,ease:'power3'});
  ScrollTrigger.create({onUpdate:function(s){sk(Math.max(-8,Math.min(8,s.getVelocity()/220)))}});
  ScrollTrigger.addEventListener('scrollEnd',function(){sk(0)});}

/* ---------- magnetic buttons ---------- */
if(window.matchMedia('(hover:hover)').matches){
  $$('.mag').forEach(function(b){
    var qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.2);qy((e.clientY-r.top-r.height/2)*.3)});
    b.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
}
window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();

/* v4: livro de trabalhos */
(() => {
  const wall = document.querySelector('.bk-wall'); if (!wall) return;
  const lb = document.getElementById('bk-lb'), img = document.getElementById('bk-lb-img'), cap = document.getElementById('bk-lb-cap'), cta = document.getElementById('bk-lb-cta');
  const extra = [...wall.querySelectorAll('.bk-item.is-more')], more = document.querySelector('.bk-more');
  extra.forEach(b => b.hidden = true);
  more.addEventListener('click', () => {
    const open = more.getAttribute('aria-expanded') === 'true';
    extra.forEach(b => b.hidden = open);
    more.setAttribute('aria-expanded', String(!open));
    more.textContent = open ? 'Ver mais ' + extra.length + ' trabalhos' : 'Mostrar menos';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  wall.addEventListener('click', e => {
    const b = e.target.closest('.bk-item'); if (!b || !lb.showModal) return;
    const im = b.querySelector('img');
    img.src = im.src; img.alt = im.alt;
    cap.textContent = 'Trabalho do Chico publicado a ' + b.dataset.date + '.';
    cta.href = 'https://wa.me/258848964596?text=' + encodeURIComponent('Olá Chico, vi no site o trabalho de ' + b.dataset.date + ' e quero um look assim.');
    lb.showModal();
  });
  document.getElementById('bk-lb-x').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
