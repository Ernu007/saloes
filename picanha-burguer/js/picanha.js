(function(){
  "use strict";

  /* preloader */
  var pre = document.getElementById('preloader');
  function hidePre(){ if (pre) pre.classList.add('is-done'); }
  if (pre){
    window.addEventListener('load', function(){ setTimeout(hidePre, 600); });
    setTimeout(hidePre, 4000);
  }

  /* reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('is-in'); });
  }

  /* ---------- mecanismo: Monta o teu Picanha Burguer ---------- */
  var state = { meat: null, combo: null, price: null };
  var WA_PHONE = '258840592573';

  var steps = document.querySelectorAll('.config-step');
  var dots = document.querySelectorAll('.step-dot');
  var meatOpts = document.querySelectorAll('.meat-opt');
  var comboOpts = document.querySelectorAll('.combo-opt');
  var btnStep1 = document.getElementById('btnStep1');
  var btnStep2 = document.getElementById('btnStep2');
  var resMeat = document.getElementById('resMeat');
  var resCombo = document.getElementById('resCombo');
  var resPrice = document.getElementById('resPrice');
  var btnPedir = document.getElementById('btnPedir');

  function goToStep(n){
    steps.forEach(function(s){ s.classList.toggle('is-active', Number(s.getAttribute('data-step')) === n); });
    dots.forEach(function(d){
      var dn = Number(d.getAttribute('data-dot'));
      d.classList.toggle('is-active', dn === n);
      d.classList.toggle('is-done', dn < n);
    });
    var box = document.querySelector('.config-box');
    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  meatOpts.forEach(function(btn){
    btn.addEventListener('click', function(){
      meatOpts.forEach(function(b){ b.classList.remove('is-selected'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-pressed','true');
      state.meat = btn.getAttribute('data-meat');
      if (btnStep1) btnStep1.disabled = false;
    });
  });

  comboOpts.forEach(function(btn){
    btn.addEventListener('click', function(){
      comboOpts.forEach(function(b){ b.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      state.combo = btn.getAttribute('data-combo');
      state.price = btn.getAttribute('data-price');
      if (btnStep2) btnStep2.disabled = false;
    });
  });

  if (btnStep1) btnStep1.addEventListener('click', function(){ if (state.meat) goToStep(2); });
  if (btnStep2) btnStep2.addEventListener('click', function(){
    if (!state.combo) return;
    if (resMeat) resMeat.textContent = state.meat;
    if (resCombo) resCombo.textContent = state.combo;
    if (resPrice) resPrice.textContent = state.price;
    if (btnPedir){
      var msg = 'Ola Picanha Burguer! Montei o meu burguer no site: carne ' + state.meat + ', combo ' + state.combo + ' (' + state.price + '). Quero fazer este pedido.';
      btnPedir.href = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
    }
    goToStep(3);
  });

  document.querySelectorAll('[data-back]').forEach(function(btn){
    btn.addEventListener('click', function(){ goToStep(Number(btn.getAttribute('data-back'))); });
  });
  document.querySelectorAll('[data-restart]').forEach(function(btn){
    btn.addEventListener('click', function(){
      state = { meat: null, combo: null, price: null };
      meatOpts.forEach(function(b){ b.classList.remove('is-selected'); });
      comboOpts.forEach(function(b){ b.classList.remove('is-selected'); });
      if (btnStep1) btnStep1.disabled = true;
      if (btnStep2) btnStep2.disabled = true;
      goToStep(1);
    });
  });

})();
