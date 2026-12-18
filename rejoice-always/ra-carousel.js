(function(){
  var PHOTOS = [
    { src: "assets/ra-7-unhas-vermelhas-stiletto.webp", cap: "Unhas vermelhas em stiletto, acabamento Perfect Nails" },
    { src: "assets/ra-5-unhas-nude-dourado.webp", cap: "Unhas nude com folha de ouro" },
    { src: "assets/ra-1-vestido-verde-makeup.webp", cap: "Maquiagem de evento, vestido verde esmeralda" },
    { src: "assets/ra-4-noiva-robe.webp", cap: "Preparação de noiva, robe bordado" },
    { src: "assets/ra-8-trancas-cacheadas.webp", cap: "Tranças com pontas cacheadas" },
    { src: "assets/ra-6-vestido-capulana-makeup.webp", cap: "Maquiagem de evento, vestido em capulana" },
    { src: "assets/ra-2-formatura-simples.webp", cap: "Maquiagem de formatura" }
  ];

  var gallery = document.querySelector(".ra-gallery");
  if (!gallery) return;
  var stage = gallery.querySelector(".ra-carousel");
  var track = stage.querySelector(".ra-stage");
  var counter = gallery.querySelector("[data-counter]");
  var bar = gallery.querySelector(".ra-progress .bar i");
  var dialog = document.getElementById("lightbox");
  var lbImg = dialog ? dialog.querySelector("img") : null;
  var lbCap = dialog ? dialog.querySelector(".lb-cap") : null;

  track.innerHTML = PHOTOS.map(function(p, i) {
    return '<figure class="ra-slide" data-i="' + i + '"><img loading="lazy" src="' + p.src + '" alt="' + p.cap + '"><figcaption class="cap">' + p.cap + "</figcaption></figure>";
  }).join("");

  var slides = Array.prototype.slice.call(track.querySelectorAll(".ra-slide"));
  slides.forEach(function(el) {
    el.addEventListener("click", function() {
      if (!dialog) return;
      var i = +el.dataset.i;
      lbImg.src = PHOTOS[i].src;
      lbImg.alt = PHOTOS[i].cap;
      lbCap.textContent = PHOTOS[i].cap;
      dialog.showModal();
    });
  });

  var closeBtn = dialog ? dialog.querySelector(".lb-close") : null;
  if (closeBtn) closeBtn.addEventListener("click", function() { dialog.close(); });
  if (dialog) dialog.addEventListener("click", function(e) { if (e.target === dialog) dialog.close(); });

  var hasGSAP = window.gsap && window.ScrollTrigger;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!hasGSAP || reduced || window.innerWidth < 860) return;

  gsap.registerPlugin(ScrollTrigger);
  stage.classList.add("is-pinned");

  var driver = document.createElement("div");
  driver.className = "ra-driver";
  stage.parentNode.insertBefore(driver, stage);
  driver.appendChild(stage);

  function cardStep() { return slides[0].offsetWidth + 16; }

  function render(progress) {
    var cont = progress * (slides.length - 1);
    slides.forEach(function(el, i) {
      var d = i - cont;
      var abs = Math.abs(d);
      var scale = Math.max(0.72, 1 - abs * 0.16);
      var opacity = Math.max(0.25, 1 - abs * 0.4);
      el.style.transform = "translate3d(" + (d * cardStep()) + "px, " + (abs * 10) + "px, 0) scale(" + scale + ")";
      el.style.opacity = opacity;
      el.style.zIndex = Math.round((1 - abs) * 100);
      el.style.pointerEvents = abs < 0.5 ? "auto" : "none";
      el.querySelector(".cap").style.opacity = abs < 0.3 ? "1" : "0";
    });
    var idx = Math.round(cont);
    if (counter) counter.textContent = String(idx + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    if (bar) bar.style.width = (progress * 100) + "%";
  }

  function sizeDriver() {
    driver.style.height = stage.offsetHeight + (slides.length - 1) * Math.max(420, window.innerHeight * 0.8) + "px";
  }

  sizeDriver();
  render(0);

  ScrollTrigger.create({
    trigger: driver,
    start: "top top",
    end: "bottom bottom",
    scrub: 0.45,
    snap: { snapTo: 1 / (slides.length - 1), duration: { min: 0.2, max: 0.5 }, ease: "power2.out" },
    onUpdate: function(self) { render(self.progress); }
  });

  window.addEventListener("resize", function() {
    sizeDriver();
    ScrollTrigger.refresh();
  });
})();
