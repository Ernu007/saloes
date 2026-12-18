(function(){
  var header = document.querySelector("header.site");
  function onScroll(){
    if (window.scrollY > 60) header.classList.add("solid");
    else header.classList.remove("solid");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  var counters = document.querySelectorAll("[data-count-to]");
  var counted = false;
  function runCounters(){
    if (counted) return;
    counted = true;
    counters.forEach(function(el){
      var to = parseFloat(el.dataset.countTo);
      var suffix = el.dataset.suffix || "";
      var dur = 1400, start = null;
      function step(ts){
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var val = (to * (1 - Math.pow(1 - p, 3)));
        el.textContent = (to % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  var statGrid = document.querySelector(".stat-grid");
  if (statGrid && "IntersectionObserver" in window) {
    new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) runCounters(); });
    }, { threshold: 0.4 }).observe(statGrid);
  } else { runCounters(); }

  document.querySelectorAll(".faq-item").forEach(function(item){
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function(){
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function(o){
        o.classList.remove("open");
        o.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
})();

/* galeria de prova recente */
(() => {
  const wall = document.querySelector('.pw-wall'); if (!wall) return;
  const lb = document.getElementById('pw-lb'), img = document.getElementById('pw-lb-img'), cap = document.getElementById('pw-lb-cap'), cta = document.getElementById('pw-lb-cta');
  const extra = [...wall.querySelectorAll('.pw-item.is-more')], more = document.querySelector('.pw-more');
  extra.forEach(b => b.hidden = true);
  if (more) more.addEventListener('click', () => {
    const open = more.getAttribute('aria-expanded') === 'true';
    extra.forEach(b => b.hidden = open);
    more.setAttribute('aria-expanded', String(!open));
    more.textContent = open ? 'Ver mais ' + extra.length + ' trabalhos' : 'Mostrar menos';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  wall.addEventListener('click', e => {
    const b = e.target.closest('.pw-item'); if (!b || !lb.showModal) return;
    const im = b.querySelector('img');
    img.src = im.src; img.alt = im.alt;
    cap.textContent = 'Trabalho publicado a ' + b.dataset.date + '.';
    cta.href = 'https://wa.me/258869519767?text=' + encodeURIComponent('Olá, vi no site o trabalho de ' + b.dataset.date + ' e quero um look assim.');
    lb.showModal();
  });
  document.getElementById('pw-lb-x').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
