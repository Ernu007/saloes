(function(){
  "use strict";

  /* preloader */
  var pre = document.getElementById('preloader');
  function hidePreloader(){ if (pre) pre.classList.add('done'); }
  window.addEventListener('load', function(){ setTimeout(hidePreloader, 650); });
  setTimeout(hidePreloader, 4000);

  /* topbar */
  var topbar = document.querySelector('.topbar');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function(){
    var y = window.scrollY;
    if (topbar){
      topbar.classList.toggle('solid', y > 40);
      if (y > lastY && y > 160){ topbar.classList.add('hide'); } else { topbar.classList.remove('hide'); }
    }
    lastY = y;
  }, { passive:true });

  /* reveal */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold:.14 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* ===================== Selo Qimari (mecanismo unico) ===================== */
  var seal = document.querySelector('.mech-seal');
  var sealPanel = document.querySelector('.mech-reveal');
  if (seal && sealPanel){
    var open = false;
    seal.addEventListener('click', function(){
      open = !open;
      sealPanel.classList.toggle('on', open);
      seal.setAttribute('aria-expanded', String(open));
    });
  }

  /* ===================== Antes / Depois arrastavel ===================== */
  var sliders = document.querySelectorAll('.ba-slider');
  sliders.forEach(function(slider){
    var after = slider.querySelector('.ba-after');
    var handle = slider.querySelector('.ba-handle');
    var dragging = false;

    function setPos(clientX){
      var rect = slider.getBoundingClientRect();
      var x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
      var pct = (x / rect.width) * 100;
      after.style.width = pct + '%';
      handle.style.left = pct + '%';
    }

    function start(e){ dragging = true; move(e); }
    function move(e){
      if (!dragging) return;
      var clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
      if (typeof clientX === 'number') setPos(clientX);
    }
    function end(){ dragging = false; }

    slider.addEventListener('mousedown', start);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    slider.addEventListener('touchstart', start, { passive:true });
    window.addEventListener('touchmove', move, { passive:true });
    window.addEventListener('touchend', end);

    /* keyboard accessibility */
    slider.setAttribute('tabindex', '0');
    slider.setAttribute('role', 'slider');
    slider.setAttribute('aria-label', 'Comparar antes e depois');
    slider.addEventListener('keydown', function(e){
      var rect = slider.getBoundingClientRect();
      var current = parseFloat(after.style.width) || 50;
      if (e.key === 'ArrowLeft'){ current = Math.max(0, current - 5); }
      else if (e.key === 'ArrowRight'){ current = Math.min(100, current + 5); }
      else { return; }
      after.style.width = current + '%';
      handle.style.left = current + '%';
      e.preventDefault();
    });
  });
})();
