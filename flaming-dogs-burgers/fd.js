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

  /* Countdown to next Monday 16:00, or active state until end of day */
  var cdEl = document.getElementById('countdown');
  var dD = document.getElementById('cd-d'), dH = document.getElementById('cd-h'), dM = document.getElementById('cd-m'), dS = document.getElementById('cd-s');
  var activeMsg = document.getElementById('cd-active-time');

  function pad(n){ return String(n).padStart(2,'0'); }

  function tick(){
    var now = new Date();
    var day = now.getDay(); // 0 = sunday, 1 = monday
    var isMondayWindow = (day === 1 && now.getHours() >= 16);

    if(isMondayWindow){
      cdEl.classList.add('is-active');
      var endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
      var diff = endOfDay - now;
      if(diff < 0) diff = 0;
      var h = Math.floor(diff / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      if(activeMsg) activeMsg.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
    } else {
      cdEl.classList.remove('is-active');
      var target = new Date(now);
      var addDays = (1 - day + 7) % 7;
      if(addDays === 0) addDays = 7; // already past monday 16h this week
      target.setDate(now.getDate() + addDays);
      target.setHours(16,0,0,0);
      var diff2 = target - now;
      if(diff2 < 0) diff2 = 0;
      var days = Math.floor(diff2 / 86400000);
      var hours = Math.floor((diff2 % 86400000) / 3600000);
      var mins = Math.floor((diff2 % 3600000) / 60000);
      var secs = Math.floor((diff2 % 60000) / 1000);
      if(dD) dD.textContent = pad(days);
      if(dH) dH.textContent = pad(hours);
      if(dM) dM.textContent = pad(mins);
      if(dS) dS.textContent = pad(secs);
    }
  }
  tick();
  setInterval(tick, 1000);

  /* Intensity ladder / cardapio interactivo */
  var menu = [
    { name:'Lite', price:'210 MT', desc:'Simples e directo ao ponto. Vorse, repolho, BBQ e maionese.', img:'assets/hotdog-molhos.webp', level:1 },
    { name:'Classic', price:'265 MT', desc:'O original que deu início a tudo. Vorse, queijo, batata palha, cebola caramelizada, BBQ, maionese, molho de tomate, mostarda e repolho.', img:'assets/menu-precos.webp', level:2 },
    { name:'Grand', price:'315 MT', desc:'O rei dos hotdogs. Vorse, carne desfiada, queijo, batata palha, cebola caramelizada, BBQ, maionese, molho de tomate, mostarda e repolho.', img:'assets/burger-duplo.webp', level:3 },
    { name:'Mozzarella', price:'370 MT', desc:'Queijo mozzarella derretido, vorse, carne desfiada, BBQ, maionese, cebola e pimentos fritos, pepino e tomate.', img:'assets/burger-bacon-batatas.webp', level:4 },
    { name:'Chimichurri Express', price:'390 MT', desc:'Um churrasco servido no pão: carne artesanal de 160g, queijo, bacon, maionese de chimichurri e cebola caramelizada.', img:'assets/burger-duplo.webp', level:5 },
    { name:'Chimichurri Furioooso', price:'Pergunta no WhatsApp', desc:'320g de pura carne suculenta. Só para os mais ousados: duas camadas de carne e molho de chimichurri intenso.', img:'assets/burger-bacon-batatas.webp', level:6 }
  ];
  var intBar = document.getElementById('intBar');
  var flameFill = document.getElementById('flameFill');
  var menuImg = document.getElementById('menuImg');
  var menuName = document.getElementById('menuName');
  var menuPrice = document.getElementById('menuPrice');
  var menuDesc = document.getElementById('menuDesc');

  function setMenu(i){
    var item = menu[i];
    if(!item) return;
    menuImg.src = item.img;
    menuImg.alt = item.name + ' da Flaming Dogs & Burgers';
    menuName.textContent = item.name;
    menuPrice.textContent = item.price;
    menuDesc.textContent = item.desc;
    flameFill.style.width = (item.level / menu.length * 100) + '%';
    intBar.querySelectorAll('.int-btn').forEach(function(b,bi){ b.setAttribute('aria-pressed', bi === i ? 'true' : 'false'); });
  }

  if(intBar){
    menu.forEach(function(item, i){
      var b = document.createElement('button');
      b.className = 'int-btn';
      b.type = 'button';
      b.setAttribute('role','tab');
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.textContent = item.name;
      b.addEventListener('click', function(){ setMenu(i); });
      intBar.appendChild(b);
    });
    setMenu(0);
  }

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
