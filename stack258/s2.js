(function(){
  "use strict";

  /* Preloader */
  var pre = document.getElementById('preloader');
  function hidePre(){ if(pre){ pre.classList.add('hide'); setTimeout(function(){ pre.style.display='none'; }, 600); } }
  window.addEventListener('load', function(){ setTimeout(hidePre, 1000); });
  setTimeout(hidePre, 4000);

  /* Mobile nav */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ nav.classList.remove('open'); navToggle.setAttribute('aria-expanded','false'); });
    });
  }

  /* Stacker mechanism: empilha o teu Stack */
  var layers = document.querySelectorAll('#tower .tower-layer');
  var buttons = document.querySelectorAll('.s-btn');
  var finalCard = document.getElementById('stackerFinal');
  var stacked = {};

  function updateTower(){
    var count = 0;
    layers.forEach(function(layer){
      var n = layer.dataset.layer;
      if(stacked[n]){ layer.classList.add('on'); count++; }
      else { layer.classList.remove('on'); }
    });
    buttons.forEach(function(btn){
      btn.setAttribute('aria-pressed', stacked[btn.dataset.layer] ? 'true' : 'false');
    });
    if(finalCard){
      if(count === layers.length){ finalCard.hidden = false; }
      else { finalCard.hidden = true; }
    }
  }

  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var n = btn.dataset.layer;
      stacked[n] = !stacked[n];
      updateTower();
    });
  });

  /* auto-demo on first view */
  var autoSeq = [1,2,3];
  var autoIdx = 0;
  var autoTimer = setInterval(function(){
    if(autoIdx >= autoSeq.length){ clearInterval(autoTimer); return; }
    stacked[autoSeq[autoIdx]] = true;
    updateTower();
    autoIdx++;
  }, 900);
  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){ clearInterval(autoTimer); });
  });

  /* GSAP reveal */
  if(window.gsap){
    if(window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    var reveals = document.querySelectorAll('.reveal');
    reveals.forEach(function(el){
      gsap.to(el, {
        opacity:1, y:0, duration:0.8, ease:'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
  }
})();
