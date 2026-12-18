(() => {
  'use strict';

  const PHOTOS = [
    {"file": "ig-2026-12-18__dhfkbhcljfy.webp", "alt": "Trabalho real da Salão de Moda Maputo, publicado a 18 de Dezembro de 2026", "caption": "Publicado a 18 de Dezembro de 2026."},
    {"file": "ig-2026-12-17__dhctx14rpof.webp", "alt": "Trabalho real da Salão de Moda Maputo, publicado a 17 de Dezembro de 2026", "caption": "Publicado a 17 de Dezembro de 2026."},
    {"file": "ig-2026-12-17__dhctem0kfh0.webp", "alt": "Trabalho real da Salão de Moda Maputo, publicado a 17 de Dezembro de 2026", "caption": "Publicado a 17 de Dezembro de 2026."},
    {"file": "ig-2026-12-16__dhahssmmjpt.webp", "alt": "Trabalho real da Salão de Moda Maputo, publicado a 16 de Dezembro de 2026", "caption": "Publicado a 16 de Dezembro de 2026."},
    {"file": "ig-2026-12-16__dhahqedmsxs.webp", "alt": "Trabalho real da Salão de Moda Maputo, publicado a 16 de Dezembro de 2026", "caption": "Publicado a 16 de Dezembro de 2026."},
    {"file": "ig-2026-12-15__dg9g0zdsoyc.webp", "alt": "Trabalho real da Salão de Moda Maputo, publicado a 15 de Dezembro de 2026", "caption": "Publicado a 15 de Dezembro de 2026."}
  ];

  const stage = document.querySelector('.am-carousel');
  if (!stage) return;

  stage.innerHTML = PHOTOS.map((p, i) => `
    <figure class="am-slide" data-i="${i}">
      <img src="assets/${p.file}" alt="${p.alt}" loading="lazy">
      <figcaption>${p.caption}</figcaption>
    </figure>
  `).join('');

  const slides = [...stage.querySelectorAll('.am-slide')];
  const progressFill = document.querySelector('.am-progress .bar i');
  const progressText = document.querySelector('.am-progress .count');

  function cardStep() {
    const el = slides[0];
    return el ? el.offsetWidth + 28 : 440;
  }

  function render(continuous) {
    const step = cardStep();
    slides.forEach((slide, i) => {
      const d = i - continuous;
      const abs = Math.abs(d);
      const scale = Math.max(0.72, 1 - abs * 0.14);
      const opacity = Math.max(0, 1 - abs * 0.45);
      const lift = abs * 10;
      slide.style.transform = `translate3d(${d * step}px, ${lift}px, 0) scale(${scale})`;
      slide.style.opacity = opacity.toFixed(2);
      slide.style.zIndex = String(100 - Math.round(abs * 10));
      slide.style.filter = abs > 0.5 ? `blur(${Math.min(abs, 3)}px)` : 'none';
    });
    const activeIdx = Math.round(Math.min(Math.max(continuous, 0), slides.length - 1));
    if (progressFill) progressFill.style.width = `${((activeIdx + 1) / slides.length) * 100}%`;
    if (progressText) progressText.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }

  render(0);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = window.gsap && window.ScrollTrigger;

  if (hasGsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    const driver = document.createElement('div');
    driver.className = 'am-driver';
    stage.parentNode.insertBefore(driver, stage);
    driver.appendChild(stage);
    stage.classList.add('is-pinned');

    function sizeDriver() {
      driver.style.height = `${stage.offsetHeight + (slides.length - 1) * Math.max(420, innerHeight * 0.8)}px`;
    }
    sizeDriver();
    addEventListener('resize', sizeDriver);

    ScrollTrigger.create({
      trigger: driver,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      snap: { snapTo: 1 / (slides.length - 1), duration: { min: 0.2, max: 0.5 }, ease: 'power2.out' },
      onUpdate(self) {
        render(self.progress * (slides.length - 1));
      }
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  slides.forEach((slide) => {
    slide.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      const img = slide.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.showModal();
    });
  });
  if (lightbox) {
    lightbox.querySelector('.lb-close')?.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  }
})();
