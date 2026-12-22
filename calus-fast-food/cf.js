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

  /* Mecanismo: ranking do dia, 3 cachorros-quentes reais do menu */
  var ITEMS = [
    {
      tag: 'Best seller da casa', nome: 'Cachorro a Calú',
      desc: 'Hot dog no ponto, servido com o nosso molho especial, queijo cheddar e fiambre. O preferido da casa, sem disputa.',
      img: 'assets/calus-menu-tres-cachorros.webp',
      alt: 'Cachorro a Calu, best seller da casa, com molho especial, queijo cheddar e fiambre',
      msg: 'Ola Calu\'s, quero pedir o Cachorro a Calu.'
    },
    {
      tag: 'Para quem gosta de picante', nome: 'Spicy Hot Dog',
      desc: 'Carne de hot dog com mistura de temperos, queijo cheddar, servido com o nosso spicy sauce.',
      img: 'assets/calus-menu-tres-cachorros.webp',
      alt: 'Spicy Hot Dog, carne com mistura de temperos e queijo cheddar',
      msg: 'Ola Calu\'s, quero pedir o Spicy Hot Dog.'
    },
    {
      tag: 'O sabor de sempre', nome: 'Cachorro Clássico',
      desc: 'Carne de hot dog temperada no ponto, um sabor clássico e autêntico, para quem não quer surpresas.',
      img: 'assets/calus-menu-tres-cachorros.webp',
      alt: 'Cachorro Classico, carne temperada no ponto, sabor autentico',
      msg: 'Ola Calu\'s, quero pedir o Cachorro Classico.'
    }
  ];

  var buttons = document.querySelectorAll('#board .board-item');
  var img = document.getElementById('boardImg');
  var tagEl = document.getElementById('boardDetailTag');
  var nameEl = document.getElementById('boardDetailName');
  var descEl = document.getElementById('boardDetailDesc');
  var ctaEl = document.getElementById('boardDetailCta');

  function setItem(i){
    var it = ITEMS[i];
    buttons.forEach(function(b){ b.classList.toggle('is-open', Number(b.dataset.item) === i); });
    if(img){ img.src = it.img; img.alt = it.alt; }
    if(tagEl) tagEl.textContent = it.tag;
    if(nameEl) nameEl.textContent = it.nome;
    if(descEl) descEl.textContent = it.desc;
    if(ctaEl) ctaEl.href = 'https://wa.me/258852257860?text=' + encodeURIComponent(it.msg);
  }

  buttons.forEach(function(b){
    b.addEventListener('click', function(){ setItem(Number(b.dataset.item)); });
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
