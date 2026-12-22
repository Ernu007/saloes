(function(){
  "use strict";

  /* Preloader */
  var pre = document.getElementById('preloader');
  function hidePre(){ if(pre){ pre.classList.add('hide'); setTimeout(function(){ pre.style.display='none'; }, 600); } }
  window.addEventListener('load', function(){ setTimeout(hidePre, 900); });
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

  /* Builder mechanism: monta o teu Hot Box, passo a passo */
  var captions = [
    'Passo 1: o pão e a carne na chapa',
    'Passo 2: queijo cheddar bem derretido por cima',
    'Passo 3: nachos Doritos esmagados e crocantes',
    'Passo 4: pronto! O Doritos Burger real da Hot Box'
  ];
  var stage = document.getElementById('builderStage');
  var captionEl = document.getElementById('builderCaption');
  var steps = document.querySelectorAll('#builderSteps .b-step');
  var images = stage ? stage.querySelectorAll('.b-img') : [];

  function setStep(i){
    images.forEach(function(img){
      img.classList.toggle('show', Number(img.dataset.step) === i);
    });
    steps.forEach(function(btn){
      btn.setAttribute('aria-current', Number(btn.dataset.step) === i ? 'true' : 'false');
    });
    if(captionEl) captionEl.textContent = captions[i] || captions[0];
  }

  steps.forEach(function(btn){
    btn.addEventListener('click', function(){ setStep(Number(btn.dataset.step)); });
  });

  var autoStep = 0;
  var autoTimer = setInterval(function(){
    autoStep = (autoStep + 1) % captions.length;
    setStep(autoStep);
    if(autoStep === captions.length - 1) clearInterval(autoTimer);
  }, 1800);
  steps.forEach(function(btn){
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
