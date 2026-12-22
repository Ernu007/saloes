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

  /* ---------- torre empilhada cinematografica ---------- */
  var driver = document.getElementById('towerDriver');
  var stage = document.getElementById('towerStage');
  var layers = Array.prototype.slice.call(document.querySelectorAll('.layer'));
  var finalCard = document.querySelector('.tower-final');
  var countEl = document.querySelector('[data-tower-count]');

  function sizeDriver(){
    if(!driver || !stage) return;
    var runway = Math.max(420, window.innerHeight * 0.62);
    var h = stage.offsetHeight + (layers.length) * runway * 0.34;
    driver.style.height = Math.round(h) + 'px';
  }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateTower(){
    if(!driver || !stage || reduceMotion) return;
    var rect = driver.getBoundingClientRect();
    var total = driver.offsetHeight - stage.offsetHeight;
    if(total <= 0) return;
    var progress = (-rect.top) / total;
    progress = Math.max(0, Math.min(1, progress));

    var n = layers.length;
    var revealed = 0;
    layers.forEach(function(layer, i){
      var t = Math.max(0, Math.min(1, progress * n - i));
      if(t > 0.5){ layer.classList.add('is-in'); revealed++; }
      else { layer.classList.remove('is-in'); }
    });
    if(countEl) countEl.textContent = Math.min(revealed, n) + ' de ' + n;
    if(finalCard){
      if(progress > 0.92) finalCard.classList.add('is-in');
      else finalCard.classList.remove('is-in');
    }
  }

  var ticking = false;
  function onScroll(){
    if(!ticking){
      ticking = true;
      requestAnimationFrame(function(){ updateTower(); ticking = false; });
    }
  }

  if(driver && stage && !reduceMotion){
    sizeDriver();
    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('resize', function(){ sizeDriver(); updateTower(); });
    updateTower();
  } else if(layers.length){
    layers.forEach(function(l){ l.classList.add('is-in'); });
    if(finalCard) finalCard.classList.add('is-in');
    if(countEl) countEl.textContent = layers.length + ' de ' + layers.length;
  }

})();
