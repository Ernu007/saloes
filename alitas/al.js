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

  /* Mecanismo: localizador de loja Alitas */
  var LOJAS = [
    {
      nome: 'Loja Ronil', zona: 'A.Karl Max, Maputo', tel: '258857924173', telShow: '857 924 173',
      quote: '"Boa tarde, Alitas Ronil, fala com TEDD. Em que posso ajudar?"',
      foto: 'assets/alitas-tedd-atendimento-loja.webp',
      alt: 'TEDD, atendente da loja Alitas Ronil, ao telefone dentro da loja'
    },
    {
      nome: 'Delivery MPT', zona: 'Malhangalene / Mercado Pulmão', tel: '258847104132', telShow: '847 104 132',
      quote: '"Fala com a linha de Delivery MPT da Alitas, a tua encomenda sai já a caminho."',
      foto: 'assets/alitas-estafeta-entrega-rua.webp',
      alt: 'Estafeta Alitas na rua com mochila térmica e saco de marca, equipa de delivery MPT'
    },
    {
      nome: 'Loja Matola', zona: 'Matola', tel: '258843910408', telShow: '843 910 408',
      quote: '"Fala com a tua loja Alitas Matola, as asinhas estão quentinhas à tua espera."',
      foto: 'assets/alitas-tedd-atendimento-loja.webp',
      alt: 'Atendimento Alitas ao telefone, como em todas as lojas da marca'
    },
    {
      nome: 'Loja Jardim', zona: 'Jardim, Maputo', tel: '258845191537', telShow: '845 191 537',
      quote: '"Fala com a tua loja Alitas Jardim, o pedido fica pronto num instante."',
      foto: 'assets/alitas-tedd-atendimento-loja.webp',
      alt: 'Atendimento Alitas ao telefone, como em todas as lojas da marca'
    }
  ];

  var pins = document.querySelectorAll('#locPicker .loc-pin');
  var locPhoto = document.querySelector('#locCard .loc-photo');
  var locTag = document.getElementById('locTag');
  var locQuote = document.getElementById('locQuote');
  var locPhone = document.getElementById('locPhone');
  var locCta = document.getElementById('locCta');
  var headerCta = document.getElementById('headerCta');
  var menuCta = document.getElementById('menuCta');
  var finalCta = document.getElementById('finalCta');

  function waLink(tel, msg){
    return 'https://wa.me/' + tel + '?text=' + encodeURIComponent(msg);
  }

  function setLoja(i){
    var l = LOJAS[i];
    pins.forEach(function(p){ p.setAttribute('aria-selected', Number(p.dataset.loja) === i ? 'true' : 'false'); });
    if(locPhoto){ locPhoto.src = l.foto; locPhoto.alt = l.alt; }
    if(locTag) locTag.textContent = l.nome + ' · ' + l.zona;
    if(locQuote) locQuote.textContent = l.quote;
    if(locPhone) locPhone.textContent = l.telShow;
    var msgLoja = 'Ola Alitas ' + l.nome.replace('Loja ','') + ', quero fazer um pedido.';
    if(locCta) locCta.href = waLink(l.tel, msgLoja);
    if(headerCta) headerCta.href = waLink(l.tel, msgLoja);
    if(finalCta) finalCta.href = waLink(l.tel, msgLoja);
  }

  pins.forEach(function(p){
    p.addEventListener('click', function(){ setLoja(Number(p.dataset.loja)); });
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
