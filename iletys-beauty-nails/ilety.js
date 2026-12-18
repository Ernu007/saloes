/* Ilety's Beauty & Nails v2 motion engine (2026-12-12).
   One owner per animated element, native scroll, sticky drivers (no GSAP pin).
   Without GSAP or with reduced motion: no .is-live, all content in flow. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = 'https://wa.me/258852915477?text=';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const narrow = () => matchMedia('(max-width: 860px)').matches;

  $$('[data-wa]').forEach(a => { a.href = WA + encodeURIComponent(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  const openLB = (src, alt, cap) => { if (!lb || !lb.showModal) return; lbImg.src = src; lbImg.alt = alt; lbCap.textContent = cap; lb.showModal(); };
  $('.lb-close', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  $$('.leaf').forEach(b => b.addEventListener('click', () => { const im = $('img', b); openLB(im.src, im.alt, b.dataset.cap); }));

  function splitEl(el) {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) return frag.appendChild(document.createTextNode(' '));
          const m = document.createElement('span'); m.className = 'mask'; m.setAttribute('aria-hidden', 'true');
          m.innerHTML = `<span class="wd">${[...p].map(c => `<span class="ch">${c}</span>`).join('')}</span>`; frag.appendChild(m);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el); return $$('.ch', el);
  }

  const G = window.gsap, ST = window.ScrollTrigger;
  const pauseBtn = $('.cover-pause');
  if (!G || !ST || reduce) { if (pauseBtn) pauseBtn.hidden = true; return; }
  G.registerPlugin(ST);

  /* ---------- cover: photos turn like pages ---------- */
  const cps = $$('.cp'), cap = $('.cp-cap b'), D = 3.6;
  let ci = 0, paused = false, inView = true, timer;
  function turn() {
    const cur = cps[ci], ni = (ci + 1) % cps.length, nxt = cps[ni];
    G.set(nxt, { opacity: 1, rotationY: 0, zIndex: 1 }); G.set(cur, { zIndex: 2 });
    G.to(cur, { rotationY: -100, opacity: 0, duration: 1.1, ease: 'power3.inOut', transformPerspective: 1600, onComplete: () => { cur.classList.remove('is-on'); G.set(cur, { rotationY: 0, zIndex: 0 }); } });
    G.fromTo(nxt, { scale: 1.06 }, { scale: 1, duration: 1.4, ease: 'power3.out' });
    nxt.classList.add('is-on'); ci = ni; cap.textContent = String(ci + 1).padStart(2, '0');
  }
  const schedule = () => { timer && timer.kill(); timer = G.delayedCall(D, () => { if (!paused && inView) turn(); schedule(); }); };
  pauseBtn.addEventListener('click', () => {
    paused = !paused; pauseBtn.setAttribute('aria-pressed', String(paused));
    $('.sr', pauseBtn).textContent = paused ? 'Retomar troca automática' : 'Pausar troca automática';
  });
  ST.create({ trigger: '.cover', start: 'top bottom', end: 'bottom top', onToggle: s => { inView = s.isActive; } });

  const titleCh = splitEl($('.cover-title'));
  const intro = G.timeline({ paused: true });
  intro.from('.masthead', { yPercent: 40, opacity: 0, letterSpacing: '.2em', duration: 1.4, ease: 'power4.out' }, 0)
    .from(titleCh, { yPercent: 115, duration: .9, stagger: .02, ease: 'power3.out' }, .3)
    .from('.issue, .lines li, .cover-actions', { y: 24, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' }, .6)
    .from('.cover-photo', { rotationY: 70, x: 80, opacity: 0, transformPerspective: 1400, transformOrigin: 'right center', duration: 1.3, ease: 'power4.out' }, .2)
    .add(schedule);
  G.to('.masthead', { backgroundPosition: '200% 0', duration: 8, ease: 'none', repeat: -1 });

  /* ---------- preloader: foil sweep, then the cover opens ---------- */
  const pre = $('.preloader');
  pre.style.animation = 'none';
  G.timeline()
    .from('.pre-logo', { scale: .7, opacity: 0, duration: .8, ease: 'power3.out' }, 0)
    .to('.foil-sweep', { xPercent: 240, duration: 1.1, ease: 'power2.inOut' }, .4)
    .from('.pre-tag', { y: 16, opacity: 0, duration: .7 }, .6)
    .to(pre, { rotationY: -96, transformPerspective: 1800, transformOrigin: 'left center', duration: 1.1, ease: 'power3.in' }, 1.6)
    .add(() => intro.play(), 2.2)
    .add(() => { pre.style.display = 'none'; }, 2.75);
  setTimeout(() => { if (pre.style.display !== 'none') { pre.style.display = 'none'; intro.play(); } }, 4400);

  /* ---------- ribbon ---------- */
  let vel = 0; ST.create({ onUpdate: s => { vel = s.getVelocity(); } });
  const rb = $('.rb'); rb.innerHTML += rb.innerHTML;
  let rx = 0, ron = false;
  ST.create({ trigger: '.ribbon', start: 'top bottom', end: 'bottom top', onToggle: s => { ron = s.isActive; } });
  G.ticker.add(() => { vel *= .92; if (!ron) return; const half = rb.scrollWidth / 2; rx -= .6 + Math.min(Math.abs(vel) / 260, 8); if (rx <= -half) rx += half; rb.style.transform = `translate3d(${rx}px,0,0)`; });

  /* ---------- titles ---------- */
  $$('[data-split]:not(.cover-title)').forEach(el => {
    const ch = splitEl(el);
    G.from(ch, { yPercent: 115, duration: .9, stagger: .018, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });
  G.from('.ed-cols p', { y: 50, opacity: 0, duration: 1, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '.ed-cols', start: 'top 80%', once: true } });

  /* ---------- specialties: sticky stack, covered cards step back ---------- */
  const specs = $('.specs'), cards = $$('.sc');
  specs.classList.add('is-live');
  cards.forEach((c, i) => {
    c.style.setProperty('--i', i);
    const next = cards[i + 1]; if (!next) return;
    G.to(c, { scale: .94 - (cards.length - i) * .005, filter: 'brightness(.72)', ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${96 + (i + 1) * 18}px`, scrub: true, invalidateOnRefresh: true } });
  });

  /* ---------- lookbook: pages turn with scroll ---------- */
  const book = $('.book'), drv = $('.bk-driver'), stage = $('.bk-stage'), leaves = $$('.leaf'), L = leaves.length, bkCount = $('.bk-count b');
  book.classList.add('is-live');
  const sizeB = () => { drv.style.height = (stage.offsetHeight + L * Math.max(420, innerHeight * .8)) + 'px'; };
  sizeB(); ST.addEventListener('refreshInit', sizeB);
  let bI = -1;
  function pages(p) {
    const t = p * L, mob = narrow();
    leaves.forEach((lf, i) => {
      const k = Math.min(1, Math.max(0, t - i));
      if (mob) { lf.style.transform = `translate3d(0,${-k * 115}%,0) rotate(${-k * 8}deg)`; lf.style.opacity = String(1 - k); lf.style.zIndex = L - i; }
      else { lf.style.transform = `rotateY(${-180 * k}deg)`; lf.style.opacity = ''; lf.style.zIndex = k > .5 ? 10 + i : L - i; }
      lf.tabIndex = k < .5 && (i === 0 || t - (i - 1) >= .5) ? 0 : -1;
    });
    const i = Math.min(L - 1, Math.floor(t + .5));
    if (i !== bI) { bI = i; bkCount.textContent = String(i + 1).padStart(2, '0'); }
  }
  ST.create({ trigger: drv, start: 'top top', end: 'bottom bottom', onUpdate: s => pages(s.progress),
    snap: { snapTo: 1 / L, duration: { min: .2, max: .6 }, ease: 'power2.out', delay: .08 } });
  pages(0);

  /* ---------- quote: gold fills the words ---------- */
  const q = $('[data-foil]');
  q.style.setProperty('--fill', '0%');
  G.to(q, { '--fill': '100%', ease: 'none', scrollTrigger: { trigger: q, start: 'top 80%', end: 'bottom 45%', scrub: true } });

  /* ---------- table of contents ---------- */
  G.from('.toc-list i', { scaleX: 0, duration: 1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.toc-list', start: 'top 80%', once: true } });
  G.from('.toc-list li', { y: 40, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.toc-list', start: 'top 80%', once: true } });

  /* ---------- contact + footer ---------- */
  G.from('.ct-list div', { x: 40, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.ct-list', start: 'top 85%', once: true } });
  G.from('.f-word', { yPercent: 35, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.f-word', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  if (fine) addEventListener('pointermove', e => { $('.f-word').style.setProperty('--fx', (e.clientX / innerWidth * 100).toFixed(1) + '%'); }, { passive: true });

  /* ---------- magnetic pills ---------- */
  if (fine) $$('.pill').forEach(p => {
    const xT = G.quickTo(p, 'x', { duration: .5, ease: 'power3' }), yT = G.quickTo(p, 'y', { duration: .5, ease: 'power3' });
    p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * .2); yT((e.clientY - r.top - r.height / 2) * .32); });
    p.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });

  addEventListener('load', () => ST.refresh());
})();
