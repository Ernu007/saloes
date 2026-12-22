(function(){
  "use strict";

  // Reveillon 2027: 31 de dezembro de 2026, 21h, hora de Maputo (UTC+2)
  var TARGET = new Date("2026-12-31T21:00:00+02:00").getTime();

  var els = {
    d: document.getElementById("cd-d"),
    h: document.getElementById("cd-h"),
    m: document.getElementById("cd-m"),
    s: document.getElementById("cd-s")
  };

  function pad(n){ return String(n).padStart(2, "0"); }

  function tick(){
    var now = Date.now();
    var diff = TARGET - now;
    if(diff < 0) diff = 0;
    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    if(els.d) els.d.textContent = pad(days);
    if(els.h) els.h.textContent = pad(hours);
    if(els.m) els.m.textContent = pad(minutes);
    if(els.s) els.s.textContent = pad(seconds);
  }

  if(els.d){
    tick();
    setInterval(tick, 1000);
  }

  // scroll reveal, discreet
  var revealTargets = document.querySelectorAll(".agenda-card, .rev-card, .menu-grid figure");
  if("IntersectionObserver" in window && revealTargets.length){
    revealTargets.forEach(function(el){ el.style.opacity = "0"; el.style.transform = "translateY(16px)"; el.style.transition = "opacity .6s ease, transform .6s ease"; });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          io.unobserve(entry.target);
        }
      });
    }, {threshold: .15});
    revealTargets.forEach(function(el){ io.observe(el); });
  }
})();
