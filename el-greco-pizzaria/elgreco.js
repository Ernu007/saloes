(function(){
  "use strict";
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';

  /* ---------- preloader ---------- */
  function hidePreloader(){
    var pl = document.getElementById('preloader');
    if (!pl) return;
    pl.classList.add('gone');
    setTimeout(function(){ pl.setAttribute('hidden',''); }, 600);
  }
  setTimeout(hidePreloader, 1500);
  setTimeout(hidePreloader, 4000); /* safety timeout */

  /* ---------- embers ---------- */
  (function embers(){
    var box = document.getElementById('embers');
    if (!box || reduced) return;
    var n = window.innerWidth < 700 ? 14 : 26;
    for (var i=0;i<n;i++){
      var e = document.createElement('i');
      e.className = 'ember';
      var left = Math.random()*100;
      var dur = 6 + Math.random()*6;
      var delay = Math.random()*8;
      var dx = (Math.random()*80 - 40) + 'px';
      e.style.left = left + '%';
      e.style.animationDuration = dur + 's';
      e.style.animationDelay = delay + 's';
      e.style.setProperty('--dx', dx);
      e.style.opacity = (0.4 + Math.random()*0.5).toFixed(2);
      box.appendChild(e);
    }
  })();

  /* ---------- decades marquee (mecanismo de contexto: linha do tempo +40 anos) ---------- */
  (function decades(){
    var track = document.getElementById('decades-track');
    if (!track) return;
    var items = ['DÉCADA DE 1980','DÉCADA DE 1990','DÉCADA DE 2000','DÉCADA DE 2010','DÉCADA DE 2020','HOJE, EM MAPUTO'];
    var html = items.map(function(t){ return '<span><b>&#9679;</b>'+t+'</span>'; }).join('');
    track.innerHTML = html + html; /* duplicated for seamless loop */
  })();

  /* ---------- reveal on scroll ---------- */
  if (hasGsap && !reduced){
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('[data-reveal]').forEach(function(el){
      gsap.fromTo(el, {autoAlpha:0, y:26}, {
        autoAlpha:1, y:0, duration:0.9, ease:'power2.out',
        scrollTrigger:{trigger:el, start:'top 86%'}
      });
    });

    /* hero letters */
    var h1 = document.querySelector('.hero-split');
    if (h1){
      var spans = h1.querySelectorAll('span');
      gsap.set(spans, {display:'inline-block'});
      gsap.from(spans, {yPercent:120, opacity:0, duration:1, ease:'power3.out', stagger:0.12, delay:0.3});
    }
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function(el){ el.style.opacity = 1; });
  }

  /* ---------- pizza builder (mecanismo unico) ---------- */
  (function pizzaBuilder(){
    var chips = document.querySelectorAll('.chip');
    var summary = document.getElementById('order-summary');
    var waBtn = document.getElementById('order-whatsapp');
    var MAX = 3;
    var selected = [];

    function iconsFor(icon){
      return document.querySelectorAll('.topping[data-top^="'+icon+'"]');
    }

    function render(){
      document.querySelectorAll('.topping').forEach(function(t){ t.classList.remove('on'); });
      selected.forEach(function(s){
        iconsFor(s.icon).forEach(function(t){ t.classList.add('on'); });
      });
      if (selected.length === 0){
        summary.textContent = 'Escolha pelo menos uma cobertura para começar.';
        waBtn.href = 'https://wa.me/258823013148?text=' + encodeURIComponent('Olá EL GRECO, quero uma pizza.');
      } else {
        var names = selected.map(function(s){ return s.name; });
        summary.textContent = 'A sua pizza: base, molho, queijo e ' + names.join(', ') + '.';
        var msg = 'Olá EL GRECO, quero uma pizza com: ' + names.join(', ') + '. Podem confirmar o preço e o prazo?';
        waBtn.href = 'https://wa.me/258823013148?text=' + encodeURIComponent(msg);
      }
    }

    chips.forEach(function(chip){
      chip.addEventListener('click', function(){
        var name = chip.getAttribute('data-topping');
        var icon = chip.getAttribute('data-icon');
        var idx = selected.findIndex(function(s){ return s.icon === icon; });
        if (idx > -1){
          selected.splice(idx,1);
          chip.classList.remove('active');
        } else {
          if (selected.length >= MAX){
            var removed = selected.shift();
            chips.forEach(function(c){ if (c.getAttribute('data-icon') === removed.icon) c.classList.remove('active'); });
          }
          selected.push({name:name, icon:icon});
          chip.classList.add('active');
        }
        render();
      });
    });
    render();
  })();
})();
