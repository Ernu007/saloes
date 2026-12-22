(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof window.gsap !== "undefined";

  /* ---------- preloader ---------- */
  var pre = document.getElementById("preloader");
  function hidePreloader() {
    if (!pre) return;
    pre.classList.add("gone");
    setTimeout(function () { pre.hidden = true; }, 600);
  }
  if (pre) {
    setTimeout(hidePreloader, reducedMotion ? 200 : 1300);
    setTimeout(hidePreloader, 4000); // safety timeout
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reducedMotion || !hasGSAP) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    gsap.ticker.lagSmoothing(0);
    gsap.registerPlugin(ScrollTrigger);
    revealEls.forEach(function (el) {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        onEnter: function () { el.classList.add("is-in"); },
        once: true
      });
    });
  }

  /* ---------- contador de anos ---------- */
  var counterEl = document.querySelector("[data-years]");
  if (counterEl) {
    var founded = 2015;
    var years = Math.max(11, new Date().getFullYear() - founded);
    counterEl.textContent = years;
  }

  /* ---------- mesa giratoria (mecanismo) ---------- */
  var wheel = document.querySelector(".wheel");
  if (!wheel) return;

  var DISHES = [
    {
      name: "Espetada de Porco",
      desc: "Cubos de porco grelhados no espeto até ficarem dourados e suculentos. É o prato que toda a gente pede primeiro n'A Nossa Tasca.",
      img: "assets/espetada-porco.webp"
    },
    {
      name: "Bifinho de Frango Grelhado",
      desc: "Peito de frango grelhado às riscas, servido com cenoura, brócolos e couve-flor salteados. Leve, fresco e cheio de sabor.",
      img: "assets/bifinho-frango.webp"
    },
    {
      name: "Milho Frito",
      desc: "O petisco tradicional da casa: milho dourado e estaladiço, servido bem quente para acompanhar qualquer prato da mesa.",
      img: "assets/milho-frito.webp"
    },
    {
      name: "Tarte de Caju com Gelado",
      desc: "Tarte doce de caju, quentinha, com uma bola de gelado a derreter por cima. Fecha a refeição em grande estilo.",
      img: "assets/tarte-caju.webp"
    },
    {
      name: "Baba de Camelo",
      desc: "O doce português mais pedido em Moçambique: cremoso, docinho, servido fresco em taça de vidro.",
      img: "assets/baba-camelo.webp"
    }
  ];

  var plates = Array.prototype.slice.call(wheel.querySelectorAll(".plate"));
  var panelTitle = document.querySelector("[data-dish-name]");
  var panelDesc = document.querySelector("[data-dish-desc]");
  var panelCta = document.querySelector("[data-dish-cta]");
  var activeIndex = 0;
  var currentRotation = 0;
  var PHONE = "258844506174";

  function waLink(dishName) {
    var text = "Olá A Nossa Tasca, quero encomendar " + dishName + ".";
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
  }

  function updatePanel(i) {
    var d = DISHES[i];
    if (panelTitle) panelTitle.textContent = d.name;
    if (panelDesc) panelDesc.textContent = d.desc;
    if (panelCta) panelCta.setAttribute("href", waLink(d.name));
    plates.forEach(function (p, idx) {
      p.classList.toggle("is-active", idx === i);
      var btn = p.querySelector(".plate-btn");
      if (btn) btn.setAttribute("aria-pressed", idx === i ? "true" : "false");
    });
  }

  function goTo(i) {
    var n = DISHES.length;
    i = ((i % n) + n) % n;
    // shortest rotation delta so the chosen plate's angle (i*72) lands at the top (0deg, negated)
    var targetAngle = -i * 72;
    var delta = targetAngle - currentRotation;
    delta = ((delta + 180) % 360 + 360) % 360 - 180; // normalise to [-180,180]
    currentRotation += delta;
    activeIndex = i;
    if (hasGSAP && !reducedMotion) {
      gsap.to(wheel, { rotate: currentRotation, duration: 0.7, ease: "power3.out" });
      plates.forEach(function (p) {
        gsap.to(p.querySelector(".plate-btn"), { rotate: -currentRotation, duration: 0.7, ease: "power3.out" });
      });
    } else {
      wheel.style.transform = "rotate(" + currentRotation + "deg)";
      plates.forEach(function (p) {
        var btn = p.querySelector(".plate-btn");
        if (btn) btn.style.transform = "rotate(" + (-currentRotation) + "deg)";
      });
    }
    updatePanel(i);
  }

  plates.forEach(function (p, idx) {
    var btn = p.querySelector(".plate-btn");
    if (!btn) return;
    btn.setAttribute("role", "button");
    btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
    btn.addEventListener("click", function () { goTo(idx); });
  });

  var prevBtn = document.querySelector("[data-wheel-prev]");
  var nextBtn = document.querySelector("[data-wheel-next]");
  if (prevBtn) prevBtn.addEventListener("click", function () { goTo(activeIndex - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { goTo(activeIndex + 1); });

  /* drag support (pointer events). A plain tap/click never moves past the
     threshold, so it never calls goTo here: the button's own click handler
     is the only thing that runs, avoiding any race with it. */
  var dragging = false, dragMoved = false, startX = 0, startRotation = 0, activePointerId = null;
  var DRAG_THRESHOLD = 6;
  wheel.addEventListener("pointerdown", function (e) {
    dragging = true;
    dragMoved = false;
    startX = e.clientX;
    startRotation = currentRotation;
    activePointerId = e.pointerId;
  });
  wheel.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var dx = e.clientX - startX;
    if (!dragMoved && Math.abs(dx) > DRAG_THRESHOLD) {
      dragMoved = true;
      try { wheel.setPointerCapture(activePointerId); } catch (err) { /* ignore */ }
    }
    if (!dragMoved) return;
    var preview = startRotation + dx * 0.4;
    wheel.style.transform = "rotate(" + preview + "deg)";
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (!dragMoved) return;
    var dx = e.clientX - startX;
    var preview = startRotation + dx * 0.4;
    var nearest = Math.round(-preview / 72);
    dragMoved = false;
    goTo(nearest);
  }
  wheel.addEventListener("pointerup", endDrag);
  wheel.addEventListener("pointercancel", endDrag);

  updatePanel(0);
})();
