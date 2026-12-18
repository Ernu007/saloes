/* #galeria pinned gallery: sticky-driver card-deck, same mechanism as every
   other site in this batch (position:sticky + plain-pixel .charles-driver,
   GSAP/ScrollTrigger reporting progress only, never pin:true). See
   ernesto-web-engineering/SKILL.md 2026-12-10 entries for why. */
(() => {
  'use strict';
  const PHOTOS = [
    { file: 'nail-0.webp', num: '01', label: 'Francesinha dourada e bolinhas', alt: 'Unhas com ponta francesa, pedra dourada e desenho de bolinhas, trabalho real do Salão De Unhas Charles' },
    { file: 'nail-1.webp', num: '02', label: 'Francesinha nude com folha de ouro', alt: 'Unhas nude com ponta francesa e folha de ouro, trabalho real do Salão De Unhas Charles' },
    { file: 'nail-2.webp', num: '03', label: 'Unhas florais, exemplo do curso', alt: 'Unhas com desenho floral vermelho, exemplo real usado no cartaz do curso de manicure' },
    { file: 'nail-3.webp', num: '04', label: 'Francesinha clássica, exemplo do curso', alt: 'Unhas com ponta francesa clássica, exemplo real usado no cartaz do curso de manicure' },
    { file: 'nail-4.webp', num: '05', label: 'Francesinha fina, exemplo do curso', alt: 'Unhas nude com ponta francesa fina, exemplo real usado no cartaz do curso de manicure' }
  ];

  const stage = document.querySelector('.charles-carousel') || (() => {
    const track = document.getElementById('charles-track');
    if (!track) return null;
    const wrap = document.createElement('div');
    wrap.className = 'charles-carousel';
    track.parentElement.insertBefore(wrap, track);
    wrap.appendChild(track);
    return wrap;
  })();
  const track = document.getElementById('charles-track');
  if (!stage || !track) return;

  const pad = n => String(n).padStart(2, '0');

  track.innerHTML = PHOTOS.map((p, i) => `
    <li class="charles-slide" data-index="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
      <button type="button" data-full="assets/${p.file}" tabindex="${i === 0 ? '0' : '-1'}">
        <img src="assets/${p.file}" alt="${p.alt}" loading="${i === 0 ? 'eager' : 'lazy'}">
        <span class="charles-card-label">${p.label}</span>
      </button>
    </li>`).join('');

  stage.insertAdjacentHTML('beforeend', `
    <div class="charles-progress" aria-hidden="true">
      <span class="charles-count">01 / ${pad(PHOTOS.length)}</span>
      <div class="charles-meter"><i></i></div>
    </div>`);

  const slides = [...track.querySelectorAll('.charles-slide')];
  if (slides.length) slides[0].classList.add('is-active');
  const counter = stage.querySelector('.charles-count');
  const meterFill = stage.querySelector('.charles-meter i');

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
  driver.className = 'charles-driver';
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
