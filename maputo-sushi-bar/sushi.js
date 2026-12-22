(function(){
  "use strict";

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // preloader
  var pre = document.getElementById('preloader');
  function hidePre(){
    if (!pre) return;
    pre.style.opacity = '0';
    setTimeout(function(){ pre.hidden = true; }, 520);
  }
  if (pre){
    setTimeout(hidePre, reduced ? 200 : 1300);
    setTimeout(hidePre, 4000); // safety timeout
  }

  // header scroll state
  var top = document.querySelector('.top');
  function onScroll(){
    if (!top) return;
    if (window.scrollY > 40) top.classList.add('scrolled');
    else top.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    if (!reduced) gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('.reveal').forEach(function(el){
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
        onStart: function(){ el.classList.add('is-in'); }
      });
    });

    // number counters
    document.querySelectorAll('.stat-num').forEach(function(el){
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: function(){
          gsap.to(obj, {
            v: target, duration: 1.4, ease: 'power1.out',
            onUpdate: function(){ el.textContent = Math.round(obj.v) + suffix; }
          });
        }
      });
    });
  } else {
    // no GSAP / reduced motion: reveal everything immediately
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('is-in'); });
    document.querySelectorAll('.stat-num').forEach(function(el){
      el.textContent = (el.getAttribute('data-count') || '0') + (el.getAttribute('data-suffix') || '');
    });
  }

  // ---- monta o teu rolo ----
  var choice = { protein: null, topping: null, sauce: null };
  var groups = document.querySelectorAll('.opt-group');
  var rollName = document.getElementById('roll-name');
  var rollCta = document.getElementById('roll-cta');
  var fillProtein = document.getElementById('roll-fill-protein');
  var fillTopping = document.getElementById('roll-fill-topping');
  var fillSauce = document.getElementById('roll-fill-sauce');

  groups.forEach(function(group){
    var key = group.getAttribute('data-group');
    group.querySelectorAll('.opt').forEach(function(btn){
      btn.addEventListener('click', function(){
        group.querySelectorAll('.opt').forEach(function(b){ b.classList.remove('is-active'); b.setAttribute('aria-pressed','false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed','true');
        choice[key] = btn.getAttribute('data-value');
        if (key === 'protein' && fillProtein){
          var c = btn.getAttribute('data-color');
          if (c) fillProtein.setAttribute('fill', c);
        }
        if (key === 'topping' && fillTopping){
          fillTopping.setAttribute('stroke-dasharray', '140 300');
        }
        if (key === 'sauce' && fillSauce){
          fillSauce.style.opacity = choice.sauce === 'Sem molho' ? '0' : '1';
        }
        updateRoll();
      });
    });
  });

  function updateRoll(){
    var parts = [];
    if (choice.protein) parts.push(choice.protein);
    if (choice.topping) parts.push(choice.topping);
    if (!choice.protein && !choice.topping && !choice.sauce){
      if (rollName) rollName.textContent = 'Escolhe os três passos acima';
      return;
    }
    var name = 'O Teu Rolo';
    if (choice.protein) name += ' de ' + choice.protein;
    if (choice.topping) name += ' com ' + choice.topping;
    if (choice.sauce && choice.sauce !== 'Sem molho') name += ', molho ' + choice.sauce;
    if (rollName) rollName.textContent = name;

    if (rollCta){
      var msg = 'Ola Maputo Sushi Bar, quero pedir o meu rolo personalizado: ';
      var bits = [];
      if (choice.protein) bits.push('proteina ' + choice.protein);
      if (choice.topping) bits.push('cobertura ' + choice.topping);
      if (choice.sauce) bits.push('molho ' + choice.sauce);
      msg += bits.join(', ') + '. Pode confirmar disponibilidade e preco?';
      rollCta.href = 'https://wa.me/258844495502?text=' + encodeURIComponent(msg);
    }
  }
})();
