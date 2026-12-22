(function(){
  "use strict";

  /* ---------- preloader ---------- */
  var pre = document.querySelector('.preloader');
  var bar = document.querySelector('.preloader .bar');
  function finishPreloader(){ if(pre) pre.classList.add('is-done'); }
  if(pre){
    requestAnimationFrame(function(){ if(bar) bar.style.width = '100%'; });
    var done = false;
    window.addEventListener('load', function(){ done = true; setTimeout(finishPreloader, 420); });
    setTimeout(function(){ if(!done) finishPreloader(); }, 2200);
  }

  /* ---------- nav solid on scroll ---------- */
  var nav = document.querySelector('.nav');
  function onScrollNav(){
    if(!nav) return;
    if(window.scrollY > 60) nav.classList.add('is-solid');
    else nav.classList.remove('is-solid');
  }
  window.addEventListener('scroll', onScrollNav, {passive:true});
  onScrollNav();

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, {threshold:.14});
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('is-in'); });
  }

  /* ---------- termometro de picante ---------- */
  var range = document.getElementById('spiceRange');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.p-card'));
  var levelName = document.querySelector('[data-level-name]');
  var flameEls = Array.prototype.slice.call(document.querySelectorAll('.thermo-flames i'));
  var ctaBtn = document.querySelector('[data-pc-cta]');

  var LEVELS = [
    { name: 'Suave', color: '#4a7c3a', msg: 'o Classic Chicken Burger (suave)' },
    { name: 'Agradável', color: '#7a8a2f', msg: 'o Traditional BBQ (agradável)' },
    { name: 'Equilibrado', color: '#e0a630', msg: 'o Burger Squad (equilibrado)' },
    { name: 'Com personalidade', color: '#e2641f', msg: 'o Crispy Tower (com personalidade)' },
    { name: 'Tira Lágrimas', color: '#d4321f', msg: 'o Tira Lágrimas de Frango (o mais picante)' }
  ];

  function render(){
    if(!range) return;
    var v = Number(range.value);
    cards.forEach(function(c){
      c.classList.toggle('is-active', Number(c.getAttribute('data-level')) === v);
    });
    if(levelName) levelName.textContent = LEVELS[v].name;
    flameEls.forEach(function(f, i){
      f.classList.toggle('dim', i > v);
    });
    if(ctaBtn){
      ctaBtn.style.background = LEVELS[v].color;
      ctaBtn.style.borderColor = LEVELS[v].color;
      ctaBtn.href = 'https://wa.me/258867772223?text=' + encodeURIComponent('Olá Smokin\' Burgers, quero pedir ' + LEVELS[v].msg + '.');
    }
  }

  if(range){
    range.addEventListener('input', render);
    render();
  }

})();
