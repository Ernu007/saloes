(function(){
  var PHOTOS = [
    { src: "assets/mx-1-branco-perolado-a.webp", cap: "Branco perolado, acabamento liso" },
    { src: "assets/mx-2-branco-perolado-b.webp", cap: "Branco perolado, outro ângulo" },
    { src: "assets/mx-3-vermelho-stiletto-flor-a.webp", cap: "Stiletto vermelho com flor 3D" },
    { src: "assets/mx-4-vermelho-stiletto-flor-b.webp", cap: "Stiletto vermelho, francesinha invertida" },
    { src: "assets/mx-5-vermelho-stiletto-flor-c.webp", cap: "Stiletto vermelho, par de mãos" },
    { src: "assets/mx-6-rosa-pulseira.webp", cap: "Rosa suave com pulseira" },
    { src: "assets/mx-7-rosa-carro.webp", cap: "Rosa suave, quadrado curto" },
    { src: "assets/mx-8-francesinha-vermelho-poa.webp", cap: "Francesinha com poás vermelhos" }
  ];

  var gallery = document.querySelector(".mx-gallery");
  if (!gallery) return;
  var stage = gallery.querySelector(".mx-carousel");
  var track = stage.querySelector(".mx-stage");
  var counter = gallery.querySelector("[data-counter]");
  var bar = gallery.querySelector(".mx-progress .bar i");
  var dialog = document.getElementById("lightbox");
  var lbImg = dialog ? dialog.querySelector("img") : null;
  var lbCap = dialog ? dialog.querySelector(".lb-cap") : null;

  track.innerHTML = PHOTOS.map(function(p, i) {
    return '<figure class="mx-slide" data-i="' + i + '"><img loading="lazy" src="' + p.src + '" alt="' + p.cap + '"><figcaption class="cap">' + p.cap + "</figcaption></figure>";
  }).join("");

  var slides = Array.prototype.slice.call(track.querySelectorAll(".mx-slide"));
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
  driver.className = "mx-driver";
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
