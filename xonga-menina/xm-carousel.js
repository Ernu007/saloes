(function(){
  var PHOTOS = [
    { src: "assets/xm-8-stiletto-flores-3d-2026-12-15.webp", cap: "Stiletto nude com flores 3D e moldura dourada, 15 de Dezembro de 2026" },
    { src: "assets/xm-9-francesinha-azul-flor-2026-12-14.webp", cap: "Francesinha azul bebé com flor pintada, 14 de Dezembro de 2026" },
    { src: "assets/xm-11-stiletto-rosa-flores-2026-12-13.webp", cap: "Stiletto rosa com flores e contorno dourado, 13 de Dezembro de 2026" },
    { src: "assets/xm-10-francesinha-pintinhas-2026-12-14.webp", cap: "Francesinha bordô e branca com pintinhas, 14 de Dezembro de 2026" },
    { src: "assets/xm-13-bordo-jelly-2026-12-12.webp", cap: "Bordô jelly com flor marmorizada, 12 de Dezembro de 2026" },
    { src: "assets/xm-12-nude-amendoado-2026-12-13.webp", cap: "Nude pêssego amendoado, 13 de Dezembro de 2026" },
    { src: "assets/xm-14-pedicure-bordo-2026-12-15.webp", cap: "Pedicure com francesinha bordô, 15 de Dezembro de 2026" },
    { src: "assets/xm-1-francesinha-vermelha-floral.webp", cap: "Francesinha vermelha com flor pintada à mão" },
    { src: "assets/xm-7-stiletto-rosa-vermelho-perolas.webp", cap: "Stiletto rosa e vermelho com pérolas" },
    { src: "assets/xm-2-pe-magnetico-branco.webp", cap: "Pedicure com efeito magnético e francesinha branca" }
  ];

  var gallery = document.querySelector(".xm-gallery");
  if (!gallery) return;
  var stage = gallery.querySelector(".xm-carousel");
  var track = stage.querySelector(".xm-stage");
  var counter = gallery.querySelector("[data-counter]");
  var bar = gallery.querySelector(".xm-progress .bar i");
  var dialog = document.getElementById("lightbox");
  var lbImg = dialog ? dialog.querySelector("img") : null;
  var lbCap = dialog ? dialog.querySelector(".lb-cap") : null;

  track.innerHTML = PHOTOS.map(function(p, i) {
    return '<figure class="xm-slide" data-i="' + i + '"><img loading="lazy" src="' + p.src + '" alt="' + p.cap + '"><figcaption class="cap">' + p.cap + "</figcaption></figure>";
  }).join("");

  var slides = Array.prototype.slice.call(track.querySelectorAll(".xm-slide"));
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
  driver.className = "xm-driver";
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
