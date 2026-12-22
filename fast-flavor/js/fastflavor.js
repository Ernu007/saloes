(function(){
  "use strict";

  /* ---------- preloader ---------- */
  var pre = document.getElementById('preloader');
  function hidePre(){ if (pre) pre.classList.add('is-done'); }
  if (pre){
    window.addEventListener('load', function(){ setTimeout(hidePre, 650); });
    setTimeout(hidePre, 4000); // safety timeout
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('is-in'); });
  }

  /* ---------- mecanismo: localizador de loja ---------- */
  var STORES = {
    cidade: {
      tagShort: 'Loja 1 · Cidade/ISPU',
      name: 'FastFlavor Cidade',
      color: '#7fb239',
      colorInk: '#162008',
      addrFull: 'Av. Paulo Samuel Kankhomba, nº 1105 (Rua da Universidade Apolitécnica/ISPU), Maputo. Aberta de segunda a sexta das 8h00 às 20h30, e ao fim de semana das 9h00 às 18h00.',
      addrMini: '📍 Av. Paulo Samuel Kankhomba, nº 1105<br>junto ao ISPU, Maputo',
      mapsQuery: 'Av.+Paulo+Samuel+Kankhomba+1105+Maputo',
      phone: '258865555025',
      waText: 'Ola Fast Flavor (loja Cidade/ISPU)! Vi o site e quero fazer um pedido.'
    },
    zimpeto: {
      tagShort: 'Loja 2 · Zimpeto',
      name: 'FastFlavor Zimpeto',
      color: '#e2740f',
      colorInk: '#2b1300',
      addrFull: 'Em frente à Vila Olímpica, Zimpeto (antiga zona Mabor, depois da paragem Mafureira), Maputo. Aberta de segunda a sexta das 8h00 às 20h30, e ao fim de semana das 9h00 às 18h00.',
      addrMini: '📍 Em frente à Vila Olímpica<br>Zimpeto, Maputo',
      mapsQuery: 'Vila+Olimpica+Zimpeto+Maputo',
      phone: '258855555025',
      waText: 'Ola Fast Flavor (loja Zimpeto)! Vi o site e quero fazer um pedido.'
    }
  };

  var hero = document.getElementById('hero');
  var halves = hero ? hero.querySelectorAll('.half') : [];
  var pickButtons = document.querySelectorAll('[data-pick]');
  var locTag = document.getElementById('locInfoTag');
  var locName = document.getElementById('locInfoName');
  var locAddr = document.getElementById('locInfoAddr');
  var locWhats = document.getElementById('locWhats');
  var locMaps = document.getElementById('locMaps');
  var locMini = document.getElementById('locMiniMap');

  function selectStore(key){
    var s = STORES[key];
    if (!s) return;
    if (hero) hero.classList.add('has-choice');
    halves.forEach(function(h){
      var isThis = h.getAttribute('data-store') === key;
      h.classList.toggle('is-active', isThis);
      h.classList.toggle('is-inactive', !isThis);
      var btn = h.querySelector('[data-pick]');
      if (btn) btn.setAttribute('aria-pressed', isThis ? 'true' : 'false');
    });
    if (locTag){ locTag.textContent = s.tagShort; locTag.style.background = s.color; locTag.style.color = s.colorInk; }
    if (locName) locName.textContent = s.name;
    if (locAddr) locAddr.textContent = s.addrFull;
    if (locMini) locMini.innerHTML = s.addrMini;
    if (locMaps) locMaps.href = 'https://www.google.com/maps/search/?api=1&query=' + s.mapsQuery;
    if (locWhats) locWhats.href = 'https://wa.me/' + s.phone + '?text=' + encodeURIComponent(s.waText);
  }

  pickButtons.forEach(function(btn){
    btn.addEventListener('click', function(ev){
      ev.preventDefault();
      selectStore(btn.getAttribute('data-pick'));
      var loc = document.getElementById('lojas');
      if (loc) loc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // clicking the half itself (not just the button) also selects it
  halves.forEach(function(h){
    h.addEventListener('click', function(ev){
      if (ev.target.closest('[data-pick]')) return;
      selectStore(h.getAttribute('data-store'));
    });
  });

})();
