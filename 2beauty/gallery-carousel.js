(() => {
  'use strict';

  const PHOTOS = [
    { file: 'logo-full.webp', alt: 'Sinalética real 2Beauty, Rue das Flores', caption: 'A placa que te recebe à entrada.' },
    { file: 'nail-0.webp', alt: 'Manicure vermelha real, cliente do 2Beauty', caption: 'Vermelho clássico, acabamento brilhante.' },
    { file: 'nail-1.webp', alt: 'Manicure nude com anel, cliente do 2Beauty', caption: 'Nude elegante, para o dia a dia.' },
    { file: 'nail-2.webp', alt: 'Manicure preta, cliente do 2Beauty', caption: 'Preto fosco, para quem gosta de ousar.' },
    { file: 'nail-3.webp', alt: 'Manicure rosa, cliente do 2Beauty', caption: 'Rosa suave, leveza em cada traço.' }
  ];

  const stage = document.querySelector('.beauty-carousel');
  if (!stage) return;

  stage.innerHTML = PHOTOS.map((p, i) => `
    <figure class="beauty-slide" data-i="${i}">
      <img src="assets/${p.file}" alt="${p.alt}" loading="lazy">
      <figcaption>${p.caption}</figcaption>
    </figure>
  `).join('');

  const slides = [...stage.querySelectorAll('.beauty-slide')];
  const progressFill = document.querySelector('.beauty-progress .bar i');
  const progressText = document.querySelector('.beauty-progress .count');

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
    driver.className = 'beauty-driver';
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
