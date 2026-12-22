(function(){
  "use strict";

  /* ---------- preloader ---------- */
  var pre = document.querySelector('.preloader');
  var bar = document.querySelector('.preloader .bar');
  function finishPreloader(){
    if(!pre) return;
    pre.classList.add('is-done');
  }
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

  /* ---------- Menu da Semana vivo: dia real + contagem para o Jazz ---------- */
  var TZ = 'Africa/Maputo';
  var WD_NUM = {Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6,Sun:7};

  function maputoParts(d){
    var fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ, weekday:'short', year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
    });
    var parts = fmt.formatToParts(d).reduce(function(a,p){ a[p.type]=p.value; return a; }, {});
    return parts;
  }

  function pad(n){ return String(n).padStart(2,'0'); }

  function updateMenuDaSemana(){
    var parts = maputoParts(new Date());
    var wd = WD_NUM[parts.weekday] || 1; // 1 Mon .. 7 Sun
    var dayIndex = wd - 1; // 0 Mon .. 6 Sun

    var cards = document.querySelectorAll('.day-card');
    cards.forEach(function(card){
      var idx = Number(card.getAttribute('data-day'));
      var tag = card.querySelector('.today-tag');
      if(idx === dayIndex){
        card.classList.add('is-today');
        if(tag) tag.hidden = false;
      } else {
        card.classList.remove('is-today');
        if(tag) tag.hidden = true;
      }
    });

    var weekendNote = document.querySelector('[data-weekend-note]');
    if(weekendNote) weekendNote.hidden = dayIndex <= 4;

    /* countdown para a proxima sessao de Jazz (sextas, 18h, hora de Maputo) */
    var nowPseudo = Date.UTC(
      Number(parts.year), Number(parts.month)-1, Number(parts.day),
      Number(parts.hour), Number(parts.minute), Number(parts.second)
    );
    var startOfDayPseudo = nowPseudo - (Number(parts.hour)*3600 + Number(parts.minute)*60 + Number(parts.second)) * 1000;
    var daysUntilFri = (5 - wd + 7) % 7;
    var targetMs = startOfDayPseudo + daysUntilFri * 86400000 + 18*3600000;
    var liveUntilMs = startOfDayPseudo + daysUntilFri * 86400000 + 22*3600000;

    var liveNow = false;
    if(daysUntilFri === 0){
      if(nowPseudo >= targetMs && nowPseudo < liveUntilMs){
        liveNow = true;
      } else if(nowPseudo >= liveUntilMs){
        targetMs += 7*86400000;
      }
    }

    var elLive = document.querySelector('[data-jazz-live]');
    var elCountdown = document.querySelector('[data-jazz-countdown]');
    if(liveNow){
      if(elLive) elLive.hidden = false;
      if(elCountdown) elCountdown.hidden = true;
    } else {
      if(elLive) elLive.hidden = true;
      if(elCountdown) elCountdown.hidden = false;
      var diff = Math.max(0, targetMs - nowPseudo);
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      var dEl = document.querySelector('[data-cd-d]');
      var hEl = document.querySelector('[data-cd-h]');
      var mEl = document.querySelector('[data-cd-m]');
      var sEl = document.querySelector('[data-cd-s]');
      if(dEl) dEl.textContent = d;
      if(hEl) hEl.textContent = pad(h);
      if(mEl) mEl.textContent = pad(m);
      if(sEl) sEl.textContent = pad(s);
    }
  }

  updateMenuDaSemana();
  setInterval(updateMenuDaSemana, 1000);

})();
