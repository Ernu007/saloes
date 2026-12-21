(function(){
  "use strict";

  /* preloader */
  var pre = document.getElementById('preloader');
  function hidePreloader(){
    if (!pre) return;
    pre.classList.add('done');
  }
  window.addEventListener('load', function(){ setTimeout(hidePreloader, 650); });
  setTimeout(hidePreloader, 4000); // safety timeout

  /* topbar hide on scroll down, show on scroll up */
  var topbar = document.querySelector('.topbar');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function(){
    var y = window.scrollY;
    if (topbar){
      topbar.classList.toggle('solid', y > 40);
      if (y > lastY && y > 160){ topbar.classList.add('hide'); }
      else { topbar.classList.remove('hide'); }
    }
    lastY = y;
  }, { passive:true });

  /* reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold:.14 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* ===================== Diagnóstico Dreamz (mecanismo unico) ===================== */
  var diag = document.querySelector('.diag-box');
  if (diag){
    var steps = Array.prototype.slice.call(diag.querySelectorAll('.diag-step'));
    var progress = diag.querySelectorAll('.diag-progress i');
    var resultBox = diag.querySelector('.diag-result');
    var restartBtn = diag.querySelector('.diag-restart');
    var waBtn = diag.querySelector('.diag-result .btn');
    var state = { zone:null, goal:null };

    var MATRIX = {
      cabelo: {
        label: 'Cabelo',
        hidratar:  { service:'Halal Smoothing hidratante', brand:'Strictly Curls', tip:'para fios com definição e brilho natural' },
        alisar:    { service:'Alisamento e Brushing', brand:'Mizani', tip:'para um liso que dura e protege a fibra' },
        brilho:    { service:'Coloração e Highlights', brand:'Mizani', tip:'para cor viva com cuidado profissional' },
        relaxar:   { service:'Lavagem e tratamento capilar', brand:'Strictly Curls', tip:'um momento só teu, do couro cabeludo às pontas' }
      },
      unhas: {
        label:'Unhas e pes',
        hidratar:  { service:'Pedicure spa completa', brand:'Sorbet', tip:'pés renovados com esfoliação e hidratação' },
        alisar:    { service:'Manicure com alinhamento perfeito', brand:'Sorbet', tip:'cutículas tratadas e verniz duradouro' },
        brilho:    { service:'Verniz gel com brilho prolongado', brand:'Sorbet', tip:'cor intensa que acompanha o teu ritmo' },
        relaxar:   { service:'Manicure e pedicure a dois', brand:'Sorbet', tip:'ideal para relaxar de mãos e pés ao mesmo tempo' }
      },
      rosto: {
        label:'Rosto e pele',
        hidratar:  { service:'Limpeza facial profunda', brand:'CeraVe', tip:'pele visivelmente mais luminosa e hidratada' },
        alisar:    { service:'Dermaplaning', brand:'La Roche-Posay', tip:'textura macia e produtos com absorção total' },
        brilho:    { service:'Limpeza facial com mascara iluminadora', brand:'La Roche-Posay', tip:'efeito glow para o teu próximo evento' },
        relaxar:   { service:'Limpeza facial calmante', brand:'CeraVe', tip:'para peles sensíveis que precisam de uma pausa' }
      },
      corpo: {
        label:'Corpo e spa',
        hidratar:  { service:'Spa corporal hidratante', brand:'CeraVe', tip:'pele do corpo nutrida da cabeça aos pés' },
        alisar:    { service:'Massagem de relaxamento muscular', brand:'CeraVe', tip:'alívio para tensão do dia a dia' },
        brilho:    { service:'Combo spa e maquilhagem', brand:'Sorbet', tip:'pronta para brilhar em qualquer ocasião' },
        relaxar:   { service:'Massagem e spa completo', brand:'CeraVe', tip:'o teu momento de pausa total' }
      }
    };

    function showStep(n){
      steps.forEach(function(s,i){ s.classList.toggle('on', i===n); });
      progress.forEach(function(p,i){ p.classList.toggle('on', i<=n); });
    }
    showStep(0);

    diag.addEventListener('click', function(ev){
      var btn = ev.target.closest('[data-zone]');
      if (btn){
        state.zone = btn.getAttribute('data-zone');
        showStep(1);
        return;
      }
      var gbtn = ev.target.closest('[data-goal]');
      if (gbtn){
        state.goal = gbtn.getAttribute('data-goal');
        renderResult();
        return;
      }
    });

    if (restartBtn){
      restartBtn.addEventListener('click', function(){
        state = { zone:null, goal:null };
        if (resultBox) resultBox.classList.remove('on');
        showStep(0);
      });
    }

    function renderResult(){
      if (!state.zone || !state.goal) return;
      var pick = MATRIX[state.zone][state.goal];
      if (!pick) return;
      steps.forEach(function(s){ s.classList.remove('on'); });
      progress.forEach(function(p){ p.classList.add('on'); });
      if (resultBox){
        resultBox.classList.add('on');
        resultBox.querySelector('.r-service').textContent = pick.service;
        resultBox.querySelector('.r-brand').textContent = 'Boutique: ' + pick.brand;
        resultBox.querySelector('.r-tip').textContent = pick.tip + '.';
        var msg = 'Olá! Fiz o Diagnóstico Dreamz no site e recomendaram-me ' + pick.service + ' com produtos ' + pick.brand + '. Quero marcar.';
        var a = resultBox.querySelector('.btn');
        if (a) a.href = 'https://wa.me/258845555940?text=' + encodeURIComponent(msg);
      }
    }
  }

  /* cache-bust note: bump ?v= on asset links when editing css/js */
})();
