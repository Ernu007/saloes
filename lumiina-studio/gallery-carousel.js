/* #galeria pinned gallery: sticky-driver card-deck, same mechanism as every
   other site in this batch. See ernesto-web-engineering/SKILL.md 2026-12-10
   entries for why GSAP pin:true is avoided here. */
(() => {
  'use strict';
  const PHOTOS = [
    { file: 'nail-0.webp', num: '01', label: 'Rosa clássico, selo Lumiina', alt: 'Unhas rosa amendoado com selo Lumiina beauty studio no fundo, trabalho real' },
    { file: 'nail-1.webp', num: '02', label: 'Rosa com francesinha dourada', alt: 'Unhas rosa amendoado com ponta francesa dourada, trabalho real da Lumiina Studio' },
    { file: 'nail-2.webp', num: '03', label: 'Rosa, outro ângulo', alt: 'Unhas rosa amendoado sobre o papel de embrulho da Lumiina Studio' },
    { file: 'nail-3.webp', num: '04', label: 'Menta com borboletas', alt: 'Unhas verde-menta com acento de borboleta, trabalho real da Lumiina Studio' },
    { file: 'nail-4.webp', num: '05', label: 'Menta, segundo ângulo', alt: 'Unhas verde-menta com pedras e acento de borboleta, outro ângulo' }
  ];

  const stage = document.querySelector('.lumiina-carousel') || (() => {
    const track = document.getElementById('lumiina-track');
    if (!track) return null;
    const wrap = document.createElement('div');
    wrap.className = 'lumiina-carousel';
    track.parentElement.insertBefore(wrap, track);
    wrap.appendChild(track);
    return wrap;
  })();
  const track = document.getElementById('lumiina-track');
  if (!stage || !track) return;

  const pad = n => String(n).padStart(2, '0');

  track.innerHTML = PHOTOS.map((p, i) => `
    <li class="lumiina-slide" data-index="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
      <button type="button" data-full="assets/${p.file}" tabindex="${i === 0 ? '0' : '-1'}">
        <img src="assets/${p.file}" alt="${p.alt}" loading="${i === 0 ? 'eager' : 'lazy'}">
        <span class="lumiina-card-label">${p.label}</span>
      </button>
    </li>`).join('');

  stage.insertAdjacentHTML('beforeend', `
    <div class="lumiina-progress" aria-hidden="true">
      <span class="lumiina-count">01 / ${pad(PHOTOS.length)}</span>
      <div class="lumiina-meter"><i></i></div>
    </div>`);

  const slides = [...track.querySelectorAll('.lumiina-slide')];
  if (slides.length) slides[0].classList.add('is-active');
  const counter = stage.querySelector('.lumiina-count');
  const meterFill = stage.querySelector('.lumiina-meter i');

  const box = document.querySelector('#lightbox');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  track.querySelectorAll('[data-full]').forEach(button => button.addEventListener('click', () => {
    const img = box.querySelector('img');
    img.src = button.dataset.full;
    img.alt = button.querySelector('img').alt;
    box.showModal();
  }));
  box?.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target === box) box.close(); });

  if (reduceMotion.matches || !window.gsap || !window.ScrollTrigger || slides.length < 2) return;
  gsap.registerPlugin(ScrollTrigger);

  const driver = document.createElement('div');
  driver.className = 'lumiina-driver';
  stage.replaceWith(driver);
  driver.appendChild(stage);
  stage.classList.add('is-pinned');

  const last = slides.length - 1;
  let activeIndex = 0;
  let cardStep = 0;

  const measureStep = () => {
    const w = slides[0].offsetWidth || 1;
    cardStep = w * 0.76;
  };
  const sizeDriver = () => {
    driver.style.height = (stage.offsetHeight + last * Math.max(420, innerHeight * 0.8)) + 'px';
  };

  const setActive = idx => {
    if (idx === activeIndex) return;
    activeIndex = idx;
    slides.forEach((slide, i) => {
      const active = i === idx;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      slide.querySelector('button').tabIndex = active ? 0 : -1;
    });
    counter.textContent = `${pad(idx + 1)} / ${pad(slides.length)}`;
  };

  const render = progress => {
    const scaled = progress * last;
    slides.forEach((slide, i) => {
      const d = i - scaled;
      const ad = Math.min(Math.abs(d), 2.4);
      const scale = 1 - ad * 0.17;
      const opacity = Math.max(0, 1 - ad * 0.42);
      const lift = -14 * Math.max(0, 1 - ad);
      slide.style.transform = `translate3d(${d * cardStep}px, ${lift}px, 0) scale(${scale})`;
      slide.style.opacity = opacity;
      slide.style.zIndex = Math.round(20 - ad * 4);
      slide.style.pointerEvents = ad < 0.5 ? 'auto' : 'none';
    });
    meterFill.style.transform = `scaleX(${progress})`;
    setActive(Math.round(scaled));
  };

  measureStep();
  sizeDriver();
  render(0);

  ScrollTrigger.create({
    trigger: driver,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.45,
    invalidateOnRefresh: true,
    snap: { snapTo: last ? 1 / last : 1, duration: { min: 0.2, max: 0.5 }, delay: 0.05, ease: 'power2.out' },
    onUpdate(self) { render(self.progress); }
  });

  let queued;
  const refresh = () => {
    clearTimeout(queued);
    queued = setTimeout(() => { measureStep(); sizeDriver(); ScrollTrigger.refresh(); }, 120);
  };
  document.fonts.ready.then(refresh);
  track.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', refresh, { once: true }); });
  addEventListener('load', refresh, { once: true });
  addEventListener('resize', refresh);
})();
