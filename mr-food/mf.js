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

  /* Mecanismo: relogio neon 24 horas, ao vivo no navegador de quem visita */
  var timeEl = document.getElementById('clockTime');
  var sinceEl = document.getElementById('clockSince');
  function pad(n){ return String(n).padStart(2,'0'); }
  function tick(){
    var now = new Date();
    var h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
    if(timeEl) timeEl.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
    if(sinceEl) sinceEl.textContent = 'há ' + h + 'h ' + pad(m) + 'min, aberta desde a meia-noite';
  }
  tick();
  setInterval(tick, 1000);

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
